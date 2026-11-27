export const formatDate = date => new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium', timeZone: 'UTC',
}).format(new Date(date))
