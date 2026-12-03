// ---------- 1. Elementos de la pagina y sesion ----------
const $ = (selector) => document.querySelector(selector);

let token = localStorage.getItem('token');
let user = null;
let enrolledIds = []; // cursos en los que el estudiante ya esta

// ---------- 2. Hablar con la API ----------
// Todas las peticiones pasan por aqui: agrega el token y revisa si hubo error.
async function api(path, { method = 'GET', body } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  let res;
  try {
    res = await fetch(API_URL + path, { method, headers, body: body && JSON.stringify(body) });
  } catch {
    throw new Error('No hay conexión con la API. ¿Está encendida?');
  }

  const data = res.status === 204 ? null : await res.json();
  if (!res.ok) {
    // fetch NO lanza error con un 400 o un 500: hay que mirar res.ok.
    const error = new Error(data.error.message);
    error.code = data.error.code;
    error.details = data.error.details ?? [];
    throw error;
  }
  return { data, total: Number(res.headers.get('X-Total-Count')) };
}

// ---------- 3. Mensajes para la persona ----------
const TEXTOS = {
  INVALID_CREDENTIALS: 'El correo o la contraseña no son correctos.',
  TOO_MANY_REQUESTS: 'Demasiados intentos. Espere 15 minutos.',
  COURSE_FULL: 'Ese curso ya no tiene cupos.',
  ALREADY_ENROLLED: 'Ya está matriculado en ese curso.',
};

function showMessage(text, isError = false) {
  $('#mensaje').textContent = text;
  $('#mensaje').className = isError ? 'error' : 'ok';
  $('#mensaje').hidden = false;
}

function showError(error) {
  if (error.code === 'TOKEN_INVALID') {
    logout();
    return showMessage('Su sesión terminó. Entre de nuevo.', true);
  }
  const detalles = (error.details ?? []).map((d) => d.mensaje).join('. ');
  showMessage(TEXTOS[error.code] ?? (detalles || error.message), true);
}

// ---------- 4. Dibujar ----------
function createItem(text, buttonText, onClick) {
  const li = document.createElement('li');
  const span = document.createElement('span');
  span.textContent = text; // textContent y no innerHTML: lo que venga de la base no se ejecuta
  li.append(span);
  if (buttonText) {
    const button = document.createElement('button');
    button.textContent = buttonText;
    button.addEventListener('click', onClick);
    li.append(button);
  }
  return li;
}

function drawSession() {
  $('#form-login').hidden = user !== null;
  $('#sesion').hidden = user === null;
  $('#mis-matriculas').hidden = user?.role !== 'STUDENT';
  $('#usuario').textContent = user ? `${user.name} (${user.role})` : '';
}

async function loadEnrollments() {
  enrolledIds = [];
  if (user?.role !== 'STUDENT') return;
  const { data } = await api('/enrollments/mine');
  const confirmed = data.filter((e) => e.status === 'CONFIRMED');
  enrolledIds = confirmed.map((e) => e.courseId);
  const items = confirmed.map((e) =>
    createItem(e.course.title, 'Cancelar', () => change(`/enrollments/${e.id}/cancel`, 'PATCH', 'Matrícula cancelada.')));
  $('#lista-matriculas').replaceChildren(...(items.length ? items : [createItem('Aún no tiene matrículas.')]));
}

async function loadCourses() {
  const search = new FormData($('#form-buscar')).get('search');
  const { data, total } = await api(`/courses?search=${encodeURIComponent(search)}`);
  $('#conteo').textContent = total === 1 ? '1 curso' : `${total} cursos`;
  const items = data.map((c) => {
    const free = c.capacity - c.enrolled;
    const canEnroll = user?.role === 'STUDENT' && !enrolledIds.includes(c.id);
    return createItem(`${c.title} · ${free} cupos libres`, canEnroll && 'Matricularme', () =>
      change('/enrollments', 'POST', `Quedó matriculado en ${c.title}.`, { courseId: c.id }));
  });
  $('#lista-cursos').replaceChildren(...items);
}

async function refresh() {
  drawSession();
  await loadEnrollments(); // primero las matriculas: los cursos necesitan saber cuales ya tiene
  await loadCourses();
}

// ---------- 5. Acciones ----------
async function change(path, method, okText, body) {
  try {
    await api(path, { method, body });
    showMessage(okText);
    await refresh();
  } catch (error) {
    showError(error);
  }
}

function logout() {
  token = null;
  user = null;
  localStorage.removeItem('token');
  refresh().catch(showError);
}

$('#form-login').addEventListener('submit', async (event) => {
  event.preventDefault(); // que el formulario no recargue la pagina
  const body = Object.fromEntries(new FormData(event.target));
  try {
    const { data } = await api('/auth/login', { method: 'POST', body });
    token = data.token;
    localStorage.setItem('token', token);
    user = (await api('/auth/me')).data;
    event.target.reset();
    showMessage(`Hola, ${user.name}.`);
    await refresh();
  } catch (error) {
    showError(error);
  }
});

$('#form-buscar').addEventListener('submit', (event) => {
  event.preventDefault();
  loadCourses().catch(showError);
});

$('#salir').addEventListener('click', () => {
  $('#mensaje').hidden = true;
  logout();
});

// ---------- 6. Al abrir la pagina ----------
async function start() {
  try {
    if (token) user = (await api('/auth/me')).data; // sigue con la sesion guardada
    await refresh();
  } catch (error) {
    showError(error);
  }
}

start();
