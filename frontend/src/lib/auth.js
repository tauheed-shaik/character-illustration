export function setSession(token, user) {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user))
}
export function clearSession() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
export function getUser() {
  try { return JSON.parse(localStorage.getItem('user') || 'null') } catch { return null }
}
export function isAuthed() {
  return !!localStorage.getItem('token')
}
