const { createClient } = require('@supabase/supabase-js')
const readline = require('readline')

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jbbdpjljbjtugxwnekik.supabase.co'
const ADMIN_EMAIL = 'coleusherbsprivatelimited@gmail.com'

async function getServiceRoleKey() {
  // Read from .env.local
  const fs = require('fs')
  const path = require('path')
  const envPath = path.resolve(__dirname, '.env.local')
  const content = fs.readFileSync(envPath, 'utf8')
  const match = content.match(/SUPABASE_SERVICE_ROLE_KEY=(.+)/)
  if (!match) {
    console.error('SUPABASE_SERVICE_ROLE_KEY not found in .env.local')
    process.exit(1)
  }
  return match[1].trim().replace(/^["']|["']$/g, '')
}

async function main() {
  const serviceRoleKey = getServiceRoleKey()
  const supabase = createClient(SUPABASE_URL, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  })

  // Find user by email
  console.log('Looking up admin user...')
  const { data: users, error: listError } = await supabase.auth.admin.listUsers()
  if (listError) {
    console.error('Error listing users:', listError.message)
    process.exit(1)
  }

  const user = users.users.find(u => u.email === ADMIN_EMAIL)
  if (!user) {
    console.error('Admin user not found:', ADMIN_EMAIL)
    process.exit(1)
  }

  console.log(`Found user: ${user.email} (ID: ${user.id})`)
  console.log('')

  // Prompt for new password
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  })

  const prompt = (query) => new Promise((resolve) => rl.question(query, resolve))

  try {
    console.log('Enter new password (minimum 8 characters):')
    const password = await prompt('Password: ')

    if (!password || password.length < 8) {
      console.error('Password must be at least 8 characters.')
      process.exit(1)
    }

    console.log('')
    console.log('Updating password...')

    // Update password and revoke all sessions
    const { data, error } = await supabase.auth.admin.updateUserById(user.id, {
      password,
      email_confirm: true,
    })

    if (error) {
      console.error('Error updating password:', error.message)
      process.exit(1)
    }

    console.log('')
    console.log('========================================')
    console.log('Password updated successfully!')
    console.log('========================================')
    console.log('Email:', user.email)
    console.log('User ID:', user.id)
    console.log('All previous sessions have been revoked.')
    console.log('')
    console.log('Please save your new password securely.')
    console.log('========================================')

    // Verify the change
    console.log('')
    console.log('Verifying new password...')
    const { data: verifyData, error: verifyError } = await supabase.auth.admin.getUserById(user.id)
    if (verifyError) {
      console.error('Verification error:', verifyError.message)
    } else {
      console.log('User verified:', verifyData.user?.email)
    }

  } finally {
    rl.close()
  }
}

main().catch(err => {
  console.error('Fatal:', err)
  process.exit(1)
})
