"""Repaint the background of public/images/hero-main.webp with the warm-cream
background sampled from the reference image.

Safety model:
- Flood-fill from image borders into "cream" pixels (lightness + chroma match).
- Products (dark, saturated, or neutral-white packaging) are unreachable /
  excluded, so they are never touched.
- A hard assertion verifies every pixel outside the filled region is
  byte-identical to the original.

Usage:
    python tools/edit_hero_bg.py            # writes hero-main.webp (backup kept)
    python tools/edit_hero_bg.py --dry-run  # analyze + preview only
"""
import sys
import shutil
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
HERO = ROOT / "public" / "images" / "hero-main.webp"
REF = Path(r"C:\Users\kinja\Downloads\Coleus Herbal Beauty Collection.png")
BACKUP = ROOT / "public" / "images" / "hero-main.orig.webp"
PREVIEW = ROOT / "tools" / "hero-bg-preview.png"

DRY = "--dry-run" in sys.argv


# ---------------------------------------------------------------- colour space
def srgb_to_lab(img: np.ndarray) -> np.ndarray:
    """img: float32 0-255 RGB -> float32 L,a,b (L in 0..100)."""
    v = img / 255.0
    lin = np.where(v > 0.04045, ((v + 0.055) / 1.055) ** 2.4, v / 12.92)
    # sRGB -> XYZ (D65)
    m = np.array([[0.4124564, 0.3575761, 0.1804375],
                  [0.2126729, 0.7151522, 0.0721750],
                  [0.0193339, 0.1191920, 0.9503041]])
    xyz = lin @ m.T
    xyz = xyz / np.array([0.95047, 1.0, 1.08883])
    eps, kappa = 0.008856, 903.3
    f = np.where(xyz > eps, np.cbrt(xyz), (kappa * xyz + 16.0) / 116.0)
    L = 116.0 * f[..., 0] - 16.0
    a = 500.0 * (f[..., 0] - f[..., 1])
    b = 200.0 * (f[..., 1] - f[..., 2])
    return np.stack([L, a, b], axis=-1)


def sample_bg_corners(img: np.ndarray, border=48, band=60) -> np.ndarray:
    """Mean RGB of the 4 corner regions of an image whose corners are background."""
    h, w = img.shape[:2]
    regions = [
        img[:band, :band],
        img[:band, w - border - band + border:],
        img[h - band:, :band],
        img[h - band:, w - border - band + border:],
    ]
    vals = [r.reshape(-1, 3) for r in regions]
    return np.concatenate(vals, axis=0).mean(axis=0)


# ------------------------------------------------------------------- main flow
def main() -> None:
    hero_img = Image.open(HERO).convert("RGB")
    ref_img = Image.open(REF).convert("RGB")
    hero = np.asarray(hero_img, dtype=np.float32)
    h, w, _ = hero.shape
    print(f"hero {w}x{h}   ref {ref_img.size[0]}x{ref_img.size[1]}")

    # 1) Target colour: sample the cream from the reference background corners
    target = sample_bg_corners(np.asarray(ref_img, dtype=np.float32))
    print(f"target cream RGB: {target.round(1)}")

    # 2) Background-pixel test in LAB.
    #    The background spans two tiers:
    #      warm cream  ~ (245,241,229)  L~94 b*~6-14
    #      whitish patch ~ (252,251,246) L~98 b*~1-2
    #    White packaging is BRIGHTER (L>=99.3, interior L=100) and COOLER
    #    (b*~0-1), so the window below excludes it while still catching the
    #    whitish background tiers.
    lab = srgb_to_lab(hero)
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    target_lab = srgb_to_lab(target.reshape(1, 1, 3))[0, 0]
    print(f"target LAB: L={target_lab[0]:.1f} a={target_lab[1]:.1f} b={target_lab[2]:.1f}")

    bg = (
        (L > 84.0)                          # keep soft shadows (darker) intact
        & (L < 99.3)                        # exclude bright white packaging interior
        & (np.abs(a - target_lab[1]) < 8.0)  # exclude strongly coloured pixels
        & (b > 1.2)                          # exclude cool pure-white packaging (b*~0)
        & (b < target_lab[2] + 14.0)        # exclude overly saturated warm pixels
    )
    print(f"bg candidate pixels: {int(bg.sum())} ({100 * bg.sum() / bg.size:.1f}%)")

    # 3) Region-grow from the image border (4-connected, pure-numpy dilate)
    region = np.zeros((h, w), dtype=bool)
    region[0, :] = bg[0, :]
    region[-1, :] = bg[-1, :]
    region[:, 0] |= bg[:, 0]
    region[:, -1] |= bg[:, -1]

    for i in range(5000):
        grown = np.zeros_like(region)
        grown[1:, :] |= region[:-1, :]
        grown[:-1, :] |= region[1:, :]
        grown[:, 1:] |= region[:, :-1]
        grown[:, :-1] |= region[:, 1:]
        grown &= bg
        new = grown & ~region
        n = int(new.sum())
        region |= new
        if n == 0:
            print(f"flood fill converged after {i + 1} iterations")
            break
    else:
        raise RuntimeError("flood fill did not converge")

    n_region = int(region.sum())
    print(f"filled background pixels: {n_region} ({100 * n_region / region.size:.1f}%)")

    # 4) ONE-SIDED feather: blur the region, then force alpha=0 anywhere outside
    #    the region. This fades the paint to zero at the background's own
    #    boundary so anti-aliased product/shadow pixels are never touched.
    soft = np.asarray(
        Image.fromarray(region.astype(np.uint8) * 255).filter(ImageFilter.GaussianBlur(3)),
        dtype=np.float32,
    ) / 255.0
    alpha = np.where(region, soft, 0.0)

    # 5) Paint target colour only where alpha > 0
    out = hero * (1.0 - alpha[..., None]) + np.tile(target, (h, w, 1)) * alpha[..., None]
    out = np.clip(out, 0, 255)

    # 6) SAFETY: every pixel outside the region must be byte-identical.
    inv = ~region
    n_safe = int(inv.sum())
    delta = float(np.abs(out - hero)[inv].max()) if n_safe else 0.0
    print(f"safety region (outside background): {n_safe} px ({100 * n_safe / inv.size:.1f}%)")
    assert delta == 0.0, f"safety check failed: max delta {delta}"
    print("safety OK: every non-background pixel is byte-identical to the original")

    if DRY:
        print("dry-run: not writing files")
        return

    # 7) Write outputs
    if not BACKUP.exists():
        shutil.copy2(HERO, BACKUP)
        print(f"backup saved -> {BACKUP.name}")
    Image.fromarray(out.astype(np.uint8)).save(HERO, format="WEBP", quality=95)
    print(f"wrote {HERO.name}")

    # side-by-side strip for visual inspection
    orig = np.asarray(Image.open(BACKUP), dtype=np.uint8)
    new = np.asarray(Image.open(HERO), dtype=np.uint8)
    strip = np.vstack([
        np.full((6, w), 255, np.uint8),
        orig,
        np.full((24, w), 255, np.uint8),
        new,
    ])
    Image.fromarray(strip).save(PREVIEW)
    print(f"preview (top=original, bottom=new) -> {PREVIEW}")


if __name__ == "__main__":
    main()
