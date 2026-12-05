const recipient = 'Deepakbhardwaj0931@gmail.com'
const maxLength = 1000

function json(statusCode, body) {
  return {statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)}
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') return json(405,{error:'Method not allowed.'})
  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_FROM_EMAIL) {
    console.error('Email delivery is not configured: set RESEND_API_KEY and CONTACT_FROM_EMAIL.')
    return json(503,{error:'The enquiry form is temporarily unavailable. Please call the firm directly.'})
  }

  let values
  try { values = JSON.parse(event.body || '{}') }
  catch { return json(400,{error:'Invalid form submission.'}) }

  // Honeypot field catches basic automated submissions without affecting people.
  if (values.website) return json(200,{ok:true})

  const fullName = String(values.fullName || '').trim().slice(0,120)
  const email = String(values.email || '').trim().slice(0,254)
  const phone = String(values.phone || '').trim().slice(0,30)
  const practiceArea = String(values.practiceArea || '').trim().slice(0,120)
  const subject = String(values.subject || '').trim().slice(0,160)
  const message = String(values.message || '').trim().slice(0,maxLength)
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const validPhone = /^[+]?[0-9\s().-]{8,20}$/.test(phone)

  if (!fullName || !validEmail || !validPhone || !practiceArea || !subject || !message || values.consent !== true) {
    return json(400,{error:'Please check the required form fields and try again.'})
  }

  const text = [
    `Name: ${fullName}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Area of enquiry: ${practiceArea}`,
    `Subject: ${subject}`,
    '',
    'Message:',
    message,
  ].join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,'Content-Type':'application/json'},
      body:JSON.stringify({
        from:process.env.CONTACT_FROM_EMAIL,
        to:[recipient],
        reply_to:email,
        subject:`Website enquiry: ${subject}`,
        text,
      }),
    })
    if (!response.ok) {
      console.error('Resend rejected the enquiry email:',response.status,await response.text())
      return json(502,{error:'We could not send your enquiry right now. Please call the firm directly.'})
    }
    return json(200,{ok:true})
  } catch (error) {
    console.error('Enquiry email request failed:',error)
    return json(502,{error:'We could not send your enquiry right now. Please call the firm directly.'})
  }
}
