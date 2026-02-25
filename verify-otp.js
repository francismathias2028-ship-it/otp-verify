// api/verify-otp.js
module.exports = async (req, res) => {
  // Enable CORS for testing
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const { otp } = req.body;

  // ⚠️ IMPORTANT: For this demo, we accept "123456"
  // In production, you MUST check a database (Supabase/Firebase)
  if (otp === '123456') {
    return res.status(200).json({ success: true, message: 'Verified Successfully!' });
  } else {
    return res.status(400).json({ success: false, message: 'Invalid OTP' });
  }
};