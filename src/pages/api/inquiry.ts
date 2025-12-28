import { NextApiRequest, NextApiResponse } from 'next'
import { Inquiry } from '../../types'

const SHEET_ID = process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID
const BREVO_API_KEY = process.env.BREVO_API_KEY
const COMPANY_EMAIL = process.env.COMPANY_EMAIL || 'info@zapachinternational.com'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    // Check if this is a complaint/contact form submission
    if (req.body.type === 'complaint') {
      const { fullName, email, message } = req.body
      if (!fullName || !email || !message) {
        return res.status(400).json({ error: 'Missing required fields' })
      }

      const complaintData = {
        fullName,
        email,
        message,
        submittedAt: new Date().toISOString()
      }

      // Save to "Complaints" sheet
      await saveToGoogleSheet({
        action: 'addComplaint',
        data: complaintData
      })

      // Send simplified email logic (reuse inquiry email or custom)
      // For now, we reuse the inquiry structure but map fields for simplicity:
      // We can mock an Inquiry object to reuse the existing email function, or create a new one.
      // Let's create a minimal mocked inquiry object to send a generic confirmation.
      const mockedInquiry: Inquiry = {
        category: 'Contact Form',
        productName: 'General Inquiry',
        quantity: 0,
        scale: 'N/A' as any,
        email: email,
        phone: 'N/A',
        additionalDetails: `Name: ${fullName}\nMessage: ${message}`,
        submittedAt: new Date().toISOString()
      }
      await sendConfirmationEmail(mockedInquiry)

      return res.status(200).json({ success: true })
    }

    const { category, productName, quantity, scale, email, phone, additionalDetails } = req.body

    // Validate required fields
    if (!category || !productName || quantity === undefined || !scale || !email) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const inquiry: Inquiry = {
      category,
      productName,
      quantity: parseFloat(quantity),
      scale,
      email,
      phone: phone || 'N/A',
      additionalDetails: additionalDetails || '',
      submittedAt: new Date().toISOString(),
    }

    // 1. Save to Google Sheets
    await saveToGoogleSheet({
      action: 'addInquiry',
      data: inquiry
    })



    // 2. Send confirmation email via Brevo
    await sendConfirmationEmail(inquiry)

    return res.status(200).json({ success: true, message: 'Inquiry submitted successfully' })
  } catch (error) {
    console.error('Error processing inquiry:', error)
    return res.status(500).json({ error: 'Failed to process inquiry' })
  }
}

async function saveToGoogleSheet(payload: { action: string, data: any }): Promise<void> {
  if (!SHEET_ID) {
    console.warn('Google Sheet ID not configured, skipping sheet save')
    return
  }

  // Using Google Sheets API via Apps Script Web App
  // You'll need to deploy a Google Apps Script as web app
  const APPS_SCRIPT_URL = process.env.GOOGLE_APPS_SCRIPT_URL

  if (!APPS_SCRIPT_URL) {
    console.warn('Google Apps Script URL not configured')
    return
  }

  try {
    const response = await fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Failed to save to sheet: ${response.statusText}`)
    }
  } catch (error) {
    console.error('Error saving to Google Sheet:', error)
    // Don't throw - we still want to send the email
  }
}

async function sendConfirmationEmail(inquiry: Inquiry): Promise<void> {
  if (!BREVO_API_KEY) {
    console.warn('Brevo API key not configured, skipping email')
    return
  }

  const emailContent = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #059669, #10b981); padding: 30px; border-radius: 12px 12px 0 0; text-align: center; }
    .header h1 { color: white; margin: 0; font-size: 24px; }
    .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
    .product-card { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border: 1px solid #e5e7eb; }
    .detail-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; }
    .detail-label { color: #6b7280; font-size: 14px; }
    .detail-value { font-weight: 600; color: #111827; }
    .footer { background: #1f2937; padding: 20px; border-radius: 0 0 12px 12px; text-align: center; color: #9ca3af; font-size: 12px; }
    .footer a { color: #10b981; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✓ Inquiry Received</h1>
    </div>
    <div class="content">
      <p>Dear Customer,</p>
      <p>Thank you for your interest in our products. We have received your inquiry and our team will review it shortly.</p>
      
      <div class="product-card">
        <h3 style="margin-top: 0; color: #059669;">Inquiry Details</h3>
        <div class="detail-row">
          <span class="detail-label">Category</span>
          <span class="detail-value">${inquiry.category}</span>
        </div>
        <div class="detail-row">
          <span class="detail-label">Product</span>
          <span class="detail-value">${inquiry.productName}</span>
        </div>
        ${inquiry.quantity > 0 ? `
        <div class="detail-row">
          <span class="detail-label">Quantity</span>
          <span class="detail-value">${inquiry.quantity} ${inquiry.scale}</span>
        </div>
        ` : ''}
        ${inquiry.additionalDetails ? `
        <div class="detail-row" style="border-bottom: none;">
          <span class="detail-label">Additional Notes</span>
          <span class="detail-value">${inquiry.additionalDetails}</span>
        </div>
        ` : ''}
      </div>
      
      <p><strong>What happens next?</strong></p>
      <ul>
        <li>Our team will review your inquiry within 24-48 hours</li>
        <li>You'll receive a detailed quote via email</li>
        <li>For urgent requests, call us at +91 9978264123</li>
      </ul>
      
      <p>Best regards,<br><strong>Zapach International Team</strong></p>
    </div>
    <div class="footer">
      <p>Zapach International | Mahesana, Gujarat, India</p>
      <p><a href="https://zapachinternational.com">www.zapachinternational.com</a></p>
    </div>
  </div>
</body>
</html>
`

  try {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'api-key': BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: {
          name: 'Zapach International',
          email: COMPANY_EMAIL,
        },
        to: [{ email: inquiry.email }],
        bcc: [{ email: COMPANY_EMAIL }], // BCC company for record
        subject: `Inquiry Received - ${inquiry.productName}`,
        htmlContent: emailContent,
      }),
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(`Brevo API error: ${JSON.stringify(errorData)}`)
    }
  } catch (error) {
    console.error('Error sending email:', error)
    throw error
  }
}
