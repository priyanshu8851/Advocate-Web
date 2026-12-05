export async function submitEnquiry(values) {
  const response = await fetch('/.netlify/functions/send-enquiry', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(values),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || 'Unable to send your enquiry right now.')
  return result
}
