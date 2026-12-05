const recipient = 'Deepakbhardwaj0931@gmail.com'
const maxLength = 1000

function json(statusCode, body) {
  return {statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(body)}
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g,character=>({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;',
  })[character])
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
  const safe = {fullName,email,phone,practiceArea,subject,message}
  const html = `
    <div style="margin:0;background:#f3f1ec;padding:36px 16px;font-family:Arial,Helvetica,sans-serif;color:#17263c">
      <div style="max-width:640px;margin:0 auto;overflow:hidden;border:1px solid #e4ddcf;border-radius:12px;background:#fff">
        <div style="padding:30px 34px;background:#101f35;color:#fff">
          <div style="margin-bottom:13px;color:#e3c483;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase">Bhardwaj &amp; Associates</div>
          <h1 style="margin:0;font-family:Georgia,serif;font-size:30px;font-weight:500;line-height:1.2">New website enquiry</h1>
          <p style="margin:9px 0 0;color:#d4dbe4;font-size:14px">A prospective client has submitted the contact form.</p>
        </div>
        <div style="padding:28px 34px">
          <h2 style="margin:0 0 14px;color:#80633b;font-size:12px;letter-spacing:1.5px;text-transform:uppercase">Contact details</h2>
          <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px">
            <tr><td style="width:145px;padding:10px 0;border-bottom:1px solid #eee9e0;color:#687386">Name</td><td style="padding:10px 0;border-bottom:1px solid #eee9e0;font-weight:600">${escapeHtml(safe.fullName)}</td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #eee9e0;color:#687386">Email</td><td style="padding:10px 0;border-bottom:1px solid #eee9e0"><a style="color:#17263c" href="mailto:${escapeHtml(safe.email)}">${escapeHtml(safe.email)}</a></td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #eee9e0;color:#687386">Phone</td><td style="padding:10px 0;border-bottom:1px solid #eee9e0"><a style="color:#17263c" href="tel:${escapeHtml(safe.phone)}">${escapeHtml(safe.phone)}</a></td></tr>
            <tr><td style="padding:10px 0;border-bottom:1px solid #eee9e0;color:#687386">Practice area</td><td style="padding:10px 0;border-bottom:1px solid #eee9e0">${escapeHtml(safe.practiceArea)}</td></tr>
            <tr><td style="padding:10px 0;color:#687386">Subject</td><td style="padding:10px 0;font-weight:600">${escapeHtml(safe.subject)}</td></tr>
          </table>
          <h2 style="margin:27px 0 10px;color:#80633b;font-size:12px;letter-spacing:1.5px;text-transform:uppercase">Message</h2>
          <div style="padding:18px;border:1px solid #eee9e0;border-radius:8px;background:#faf8f4;color:#364357;font-size:14px;line-height:1.7;white-space:pre-wrap">${escapeHtml(safe.message)}</div>
          <p style="margin:22px 0 0;color:#758092;font-size:12px;line-height:1.6">This enquiry was sent through the contact form at Bhardwaj &amp; Associates. Reply to this email to contact the sender.</p>
        </div>
      </div>
      <p style="margin:16px auto 0;max-width:640px;color:#87909d;text-align:center;font-size:11px">Bhardwaj &amp; Associates · Advocates &amp; Solicitors · Delhi, India</p>
    </div>`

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
        html,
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
