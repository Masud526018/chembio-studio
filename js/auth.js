const SESSION_KEY = 'chembio_session';

const USERS = [
  { email: 'teacher@chembio.com', password: 'teacher123', role: 'teacher', name: 'Teacher Admin' },
  { email: 'student@chembio.com', password: 'student123', role: 'student', name: 'GCSE Student' }
];

function loginUser(email, password) {
  const user = USERS.find(u => u.email === email.trim().toLowerCase() && u.password === password);
  if (!user) return { ok: false, message: 'Email ba password bhul hoyeche!' };
  localStorage.setItem(SESSION_KEY, JSON.stringify({ email: user.email, role: user.role, name: user.name }));
  return { ok: true, role: user.role };
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function requireRole(expectedRole) {
  const session = getSession();
  if (!session) {
    window.location.href = 'index.html';
    return null;
  }
  if (session.role !== expectedRole) {
    window.location.href = session.role === 'teacher' ? 'teacher.html' : 'student.html';
    return null;
  }
  return session;
}

function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'index.html';
}
