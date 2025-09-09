import emailjs from '@emailjs/browser';

// EmailJS Configuration
const EMAILJS_CONFIG = {
  serviceId: 'service_7lhg03k',
  templateId: 'template_tjqrj59',
  publicKey: 'bpdNYzocssKARVeag'
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.publicKey);

// Send contact form email
export const sendContactEmail = async (formData) => {
  try {
    console.log('📧 Sending email with EmailJS...');
    console.log('📝 Form data:', formData);
    
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone || 'Not provided',
      message: formData.message,
      to_name: 'Lost & Found Team',
      reply_to: formData.email,
      timestamp: new Date().toLocaleString('en-US', {
        timeZone: 'Asia/Kolkata',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    console.log('📤 Sending with template params:', templateParams);

    const response = await emailjs.send(
      EMAILJS_CONFIG.serviceId,
      EMAILJS_CONFIG.templateId,
      templateParams
    );

    console.log('✅ Email sent successfully:', response);
    return {
      success: true,
      message: '✅ Message sent successfully! We\'ll get back to you soon.',
      status: response.status
    };
    
  } catch (error) {
    console.error('❌ EmailJS Error:', error);
    return {
      success: false,
      message: '❌ Failed to send message. Please try again later.',
      error: error.message
    };
  }
};

export default EMAILJS_CONFIG;
