export function submitEnquiry(values, recipient) {
  const subject = `Website enquiry: ${values.subject || values.practiceArea || 'General enquiry'}`
  const body = [
    `Name: ${values.fullName || ''}`,
    `Email: ${values.email || ''}`,
    `Phone: ${values.phone || ''}`,
    `Area of enquiry: ${values.practiceArea || ''}`,
    `Subject: ${values.subject || ''}`,
    '',
    'Message:',
    values.message || '',
  ].join('\n')
  const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.location.href = mailto
}
