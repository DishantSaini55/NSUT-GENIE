// Test script to verify email backend connectivity
// Use this in browser console or as a separate test file

const testEmailBackend = async () => {
  const API_URL = 'https://nsut-genie-email-backend.onrender.com'
  
  console.log('🧪 Testing Email Backend Connection...')
  
  try {
    // Test 1: Health Check
    console.log('1️⃣ Testing health endpoint...')
    const healthResponse = await fetch(`${API_URL}/health`)
    const healthData = await healthResponse.json()
    console.log('✅ Health Check:', healthData)
    
    // Test 2: CORS Check
    console.log('2️⃣ Testing CORS...')
    const corsResponse = await fetch(`${API_URL}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Origin': window.location.origin
      }
    })
    console.log('✅ CORS Check:', corsResponse.status === 200 ? 'PASSED' : 'FAILED')
    
    // Test 3: Test Email Submission (with fake data)
    console.log('3️⃣ Testing email submission...')
    const testEmailResponse = await fetch(`${API_URL}/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        form_type: 'contact',
        name: 'Test User',
        email: 'test@example.com',
        message: 'This is a test message from frontend integration'
      })
    })
    
    const testEmailData = await testEmailResponse.json()
    console.log('📧 Email Test Result:', testEmailData)
    
    if (testEmailResponse.ok) {
      console.log('🎉 All tests passed! Email backend is working correctly.')
    } else {
      console.log('❌ Email test failed:', testEmailData.error)
    }
    
  } catch (error) {
    console.error('❌ Connection failed:', error)
    console.log('🔧 Possible issues:')
    console.log('   - Backend service is down')
    console.log('   - CORS not configured properly')
    console.log('   - Network connectivity issues')
  }
}

// Auto-run test if in browser
if (typeof window !== 'undefined') {
  console.log('📧 NSUT Email Backend Test Loaded!')
  console.log('Run testEmailBackend() to test the connection')
  window.testEmailBackend = testEmailBackend
}

// Export for module use
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { testEmailBackend }
}
