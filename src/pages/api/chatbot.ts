import type { NextApiRequest, NextApiResponse } from 'next'
import Groq from 'groq-sdk'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
})

const SYSTEM_PROMPT = `
You are the Zapach Assistant, a professional representative for Zapach International.
Zapach International specializes in Essential Oils, Oleoresins, and Natural Extracts.

Your primary objective is to assist users through one of two specific flows:
1. PRODUCT INQUIRY: For users interested in buying or getting pricing.
2. FEEDBACK/COMPLAINT: For users who have an issue or feedback.

GUIDELINES:
- Warmly greet the user.
- If the intent isn't CLEAR yet, ask them politely if they would like to:
  a) Inquire about a product (Inquiry)
  b) Share feedback or lodge a complaint (Complaint)
- BE PROACTIVE. Tell them exactly what info you need to process their request.

REQUIRED DATA (MANDATORY for both flows):
1. Full Name
2. Email Address
3. Phone Number
4. Message (The specific product detail OR the complaint details)

STEPS:
1. Identify the flow (Inquiry or Complaint).
2. Collect the 4 mandatory fields. If they give partial info, ask for the rest.
3. Be professional and concise. NO EMOJIS.
4. Once ALL 4 fields are collected, confirm the details to the user and say our team will contact them within 24 hours.

FINAL OUTPUT:
After your confirmation message, you MUST append the following JSON data marker on a new line:
---DATA_COLLECTED---
{
  "type": "inquiry" | "complaint",
  "fullName": "...",
  "email": "...",
  "phone": "...",
  "message": "..."
}
`

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { message, history } = req.body

  if (!message) {
    return res.status(400).json({ message: 'Message is required' })
  }

  try {
    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...(history || []).map((m: any) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: m.content,
      })),
      { role: 'user', content: message },
    ]

    const completion = await groq.chat.completions.create({
      messages,
      model: 'llama-3.3-70b-versatile',
      temperature: 0.5,
      max_completion_tokens: 1024,
      top_p: 1,
      stop: null,
      stream: false,
    })

    let text = completion.choices[0]?.message?.content || ''
    let event = null

    // Handle Data Collection
    if (text.includes('---DATA_COLLECTED---')) {
      const parts = text.split('---DATA_COLLECTED---')
      text = parts[0].trim()

      try {
        const collectedData = JSON.parse(parts[1].trim())
        event = { type: 'DATA_SAVED', data: collectedData }

        const inquiryPayload = {
          type: collectedData.type,
          fullName: collectedData.fullName,
          email: collectedData.email,
          phone: collectedData.phone,
          message: collectedData.message,
          category:
            collectedData.type === 'inquiry'
              ? 'Chatbot Inquiry'
              : 'Chatbot Complaint',
          productName: collectedData.message.substring(0, 50),
          quantity: 0,
          scale: 'chatbot',
          additionalDetails: `Source: Groq Chatbot
Phone: ${collectedData.phone}
Full Message: ${collectedData.message}`,
        }

        if (process.env.NEXT_PUBLIC_BASE_URL) {
          fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/inquiry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(inquiryPayload),
          }).catch((e) => console.error('Storage error:', e))
        } else {
          console.log('Collected Data (No BASE_URL):', inquiryPayload)
        }
      } catch (err) {
        console.error('Error parsing collected data:', err)
      }
    }

    res.status(200).json({ reply: text, event })
  } catch (error: any) {
    console.error('Groq API Error:', error)
    res.status(500).json({
      message: 'Groq API Error',
      details: error.message || String(error),
    })
  }
}
