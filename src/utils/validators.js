export const validPhone = value => /^\+?[\d\s()-]+$/.test(value) && /^(?:91)?[6-9]\d{9}$/.test(value.replace(/\D/g, ''))
export const matches = (query, ...values) =>
  values.join(' ').toLowerCase().includes(query.trim().toLowerCase())
