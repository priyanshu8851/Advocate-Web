export function imageUrl(name) {
  const supplied = {
    library: '/Assets/supreme%20court.jpeg',
    court: '/Assets/court.jpeg',
    'supreme-court': '/Assets/supremecourt.jpeg',
    advocate: '/Assets/courtuniform.jpeg',
  }
  return supplied[name] || supplied.court
}
