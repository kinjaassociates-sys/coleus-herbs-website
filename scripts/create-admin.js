const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const envPath = path.resolve(__dirname, '..', '.env.local')
const content = fs.readFileSync(envPath, 'utf8')
const vars = {}
for (const line of content.split('\n')) {
  const match = line.match(/^([A-Z_]+)=(.*)$/)
  if (match) vars[match[1]] = match[2].replace(/^"|"$/g, '')
}

const supabase = createClient(vars.NEXT_PUBLIC_SUPABASE_URL, vars.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false }
})

function generatePassword(length = 16) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%'
  return Array.from(crypto.randomBytes(length)).map(b => chars[b % chars.length]).join('')
}

async function main() {
  const email = process.env.ADMIN_EMAIL || 'coleusherbsprivatelimited@gmail.com'
  const password = process.env.ADMIN_PASSWORD || generatePassword()

  console.log('Creating/updating admin user...')
  console.log('Email:', email)

  const { data: existingUsers, error: listError } = await supabase.auth.admin.listUsers()
  if (listError) {
    console.error('Error listing users:', listError.message)
    return
  }

  const existing = existingUsers.users.find(u => u.email === email)
  let userId: string

  if (existing) {
    console.log('User exists, resetting password...')
    const { error: resetError } = await supabase.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true
    })
    if (resetError) {
      console.error('Password reset error:', resetError.message)
      return
    }
    userId = existing.id
    console.log('Password reset successful')
  } else {
    console.log('Creating new admin user...')
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name: 'COLEUS Admin' }
    })
    if (error) {
      console.error('Error:', error.message)
      return
    }
    userId = data.user.id
    console.log('User created')
  }

  const { data: profile } = await supabase.from('profiles').select('*').eq('id', userId).single()
  if (!profile) {
    await supabase.from('profiles').insert({
      id: userId,
      email,
      name: 'COLEUS Admin',
      role: 'admin',
      phone: ''
    })
    console.log('Admin profile created')
  } else if (profile.role !== 'admin') {
    await supabase.from('profiles').update({ role: 'admin' }).eq('id', userId)
    console.log('Profile updated to admin role')
  } else {
    console.log('Admin profile already exists')
  }

  console.log('\n=== Admin Credentials ===')
  console.log('Email:', email)
  console.log('Password:', password)
  console.log('Save this password securely. It will not be shown again.')
  console.log('========================\n')
}

main().catch(err => {
  console.error('Fatal:', err)
  process.exit(1)
})
