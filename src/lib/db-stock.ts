/**
 * Server-side DB helper: safely decrement inventory stock.
 * Called from API routes via supabaseAdmin.rpc().
 */
import { supabaseAdmin } from '@/supabase/server'

export async function decrement_stock(p_product_id: number, p_qty: number) {
  await supabaseAdmin.rpc('decrement_stock', { p_product_id, p_qty })
}
