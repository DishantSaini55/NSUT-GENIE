import emailjs from '@emailjs/browser';

// Your EmailJS configuration
const EMAILJS_CONFIG = {
  SERVICE_ID: 'service_7lhg03k',
  TEMPLATE_ID: 'template_tjqrj59',
  PUBLIC_KEY: 'bpdNYzocssKARVeag'
};

// Test function
async function testEmailJS() {
  try {
    console.log('🧪 Testing EmailJS configuration...');
    
    // Initialize EmailJS
    emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    
    // Test template parameters
    const templateParams = {
      from_name: 'Test User',
      from_email: 'test@example.com',
      phone: '1234567890',
      message: 'This is a test message from EmailJS integration.',
      to_email: 'Nishant30488@gmail.com',
      reply_to: 'test@example.com',
      subject: 'EmailJS Test Message',
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    console.log('📧 Sending test email...', templateParams);

    const response = await emailjs.send(
      EMAILJS_CONFIG.SERVICE_ID,
      EMAILJS_CONFIG.TEMPLATE_ID,
      templateParams
    );

    console.log('✅ EmailJS test successful!', response);
    console.log('📬 Check your email: Nishant30488@gmail.com');
    
  } catch (error) {
    console.error('❌ EmailJS test failed:', error);
  }
}

// Run test when page loads
if (typeof window !== 'undefined') {
  window.testEmailJS = testEmailJS;
  console.log('🎯 EmailJS test function loaded. Run testEmailJS() in console to test.');
}

export { testEmailJS, EMAILJS_CONFIG };
