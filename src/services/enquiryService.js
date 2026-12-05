export async function submitEnquiry(values) {
  const payload = {
    name: values.fullName,
    email: values.email,
    phone: values.phone,
    'Area of enquiry': values.practiceArea,
    subject: values.subject,
    message: values.message,
    _subject: `Website enquiry: ${values.subject || values.practiceArea || 'General enquiry'}`,
    _replyto: values.email,
    _template: 'table',
  }

  // Prefer the branded server email. If Netlify/Resend is not configured,
  // use FormSubmit's AJAX endpoint so the visitor stays on this page.
  try {
    const response = await fetch('/.netlify/functions/send-enquiry', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify(values),
    })
    const result = await response.json().catch(() => ({}))
    if (response.ok && result.ok === true) return result
  } catch { /* Fall through to the external form delivery service. */ }

  let response
  try {
    response = await fetch('https://formsubmit.co/ajax/Deepakbhardwaj0931@gmail.com', {
      method: 'POST',
      headers: {'Content-Type': 'application/json',Accept: 'application/json'},
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Could not connect to the email service. Please try again or call the firm.')
  }
  const result = await response.json().catch(() => ({}))
  if (!response.ok || (result.success !== true && result.success !== 'true')) {
    throw new Error(result.message || 'The email service could not accept your enquiry. Please try again or call the firm.')
  }
  return result
}
