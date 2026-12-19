const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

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

async function main() {
  const email = 'coleusherbsprivatelimited@gmail.com'
  const password = 'ColeusAdmin#2025'

  console.log('Creating admin user...')
  const { data, error } = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name: 'COLEUS Admin' }
  })

  if (error) {
    console.error('Error:', error.message)
    if (error.message.includes('already registered')) {
      console.log('User already exists, checking profile...')
      const { data: existing } = await supabase.auth.admin.listUsers()
      const user = existing.users.find(u => u.email === email)
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        if (!profile) {
          await supabase.from('profiles').insert({
            id: user.id,
            email: user.email,
            name: 'COLEUS Admin',
            role: 'admin',
            phone: ''
          })
          console.log('Profile created with admin role')
        } else if (profile.role !== 'admin') {
          await supabase.from('profiles').update({ role: 'admin' }).eq('id', user.id)
          console.log('Profile updated to admin role')
        } else {
          console.log('Admin profile already exists')
        }
      }
    }
    return
  }

  console.log('User created:', data.user.id)

  // Create profile
  const { error: profileError } = await supabase.from('profiles').insert({
    id: data.user.id,
    email: data.user.email,
    name: 'COLEUS Admin',
    role: 'admin',
    phone: ''
  })

  if (profileError) {
    console.error('Profile error:', profileError.message)
  } else {
    console.log('Admin profile created successfully')
  }
}

main().catch(err => {
  console.error('Fatal:', err)
  process.exit(1)
})
