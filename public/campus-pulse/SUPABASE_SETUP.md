# Supabase Authentication Setup

## Prerequisites
- Supabase project created
- Project URL and anon key available

## Setup Steps

### 1. Database Setup
1. Open your Supabase project dashboard
2. Go to SQL Editor
3. Copy and paste the contents of `supabase/schema.sql`
4. Execute the SQL script

### 2. Environment Variables
Create a `.env` file in your project root with:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Authentication Configuration
1. In Supabase Dashboard → Authentication → Settings
2. Configure Site URL: `http://localhost:5173` (for development)
3. Configure redirect URLs if using email confirmation
4. Email confirmation is optional for testing

## Implementation Notes

- **Signup Metadata**: User role and profile data are passed via `options.data` during signup
- **Trigger Population**: The `handle_new_user()` trigger automatically creates profile rows
- **RLS Security**: All policies use `auth.uid()` for user identification
- **Email Confirmation**: May delay immediate session availability

## Test Checklist

### Student Role Test
1. Sign up with role='student'
2. Verify profile row exists with role=student  
3. Test student can read only own student_courses
4. Verify student cannot access vendor_listings

### Vendor Role Test  
1. Sign up with role='vendor'
2. Verify profile row exists with role=vendor
3. Test vendor can manage only own vendor_listings
4. Verify vendor cannot access student_courses

### Cross-Access Security
1. Attempt to access other users' data
2. Verify RLS policies deny unauthorized access
3. Test role-based route protection

## Troubleshooting

### Trigger Creation Issues
If creating triggers on `auth.users` is restricted in UI:
- Execute SQL directly in SQL Editor
- Ensure SECURITY DEFINER function has correct permissions

### Profile Creation Failures
If profiles aren't created automatically:
- Check trigger function exists and is enabled
- Verify `search_path = ''` in function definition
- Ensure RLS policies allow inserts

### Alternative: Edge Function Fallback
If trigger approach fails, implement profile creation in an Edge Function:

```javascript
// Edge Function: create-profile
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  Deno.env.get('SUPABASE_URL'),
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
)

export default async function createProfile(req) {
  const { user_id, email, full_name, role } = await req.json()
  
  const { data, error } = await supabase
    .from('profiles')
    .insert({ id: user_id, email, full_name, role })
    
  return new Response(JSON.stringify({ data, error }))
}
```

### Policy Debugging
1. Test policies in SQL Editor with specific user IDs
2. Use `SELECT auth.uid()` to verify authentication context
3. Check policy conditions match your data structure

### Common Issues
- **Missing environment variables**: Check `.env` file and restart dev server
- **RLS blocking operations**: Verify policies allow required actions
- **Email confirmation delays**: Disable for testing or handle pending states
- **Role mismatch**: Ensure signup metadata matches expected role values
