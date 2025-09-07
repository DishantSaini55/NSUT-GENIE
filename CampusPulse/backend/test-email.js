const nodemailer = require("nodemailer");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

console.log("Testing email configuration...");
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "✓ App password is set" : "❌ No app password");

// Email transporter setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Test email function
async function testEmail() {
  try {
    console.log("\n🔄 Testing email connection...");
    
    // Verify the connection
    await transporter.verify();
    console.log("✅ SMTP connection successful!");
    
    // Send a test email
    console.log("\n📧 Sending test email...");
    const testMailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Send to yourself
      subject: "🧪 CampusPulse Email Test",
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 10px;">
            <h2 style="color: #2563eb;">✅ Email Configuration Test</h2>
            <p>Congratulations! Your CampusPulse email system is working correctly.</p>
            <p><strong>Test Details:</strong></p>
            <ul>
              <li>Email Service: Gmail</li>
              <li>From: ${process.env.EMAIL_USER}</li>
              <li>Time: ${new Date().toLocaleString()}</li>
            </ul>
            <p style="color: #16a34a; font-weight: bold;">🎉 Contact form emails will now be delivered successfully!</p>
          </div>
        </div>
      `,
    };

    const result = await transporter.sendMail(testMailOptions);
    console.log("✅ Test email sent successfully!");
    console.log("📬 Check your inbox:", process.env.EMAIL_USER);
    console.log("Message ID:", result.messageId);
    
  } catch (error) {
    console.error("❌ Email test failed:");
    console.error("Error:", error.message);
    
    if (error.code === 'EAUTH') {
      console.log("\n🔧 AUTHENTICATION ERROR - Possible fixes:");
      console.log("1. Double-check your App Password in .env file");
      console.log("2. Make sure 2-Factor Authentication is enabled");
      console.log("3. Try generating a new App Password");
    } else if (error.code === 'ENOTFOUND') {
      console.log("\n🌐 NETWORK ERROR - Check your internet connection");
    }
  }
}

// Run the test
testEmail();
