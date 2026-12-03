// Con la API encendida y el seed cargado:  node 07-fetch.js
const API_URL = 'http://localhost:3000';

async function main() {
  // GET
  const res = await fetch(`${API_URL}/courses?limit=2`);
  console.log(res.status, res.ok, res.headers.get('x-total-count'));
  console.log(await res.json()); // json() tambien es una promesa

  // POST: metodo, cabecera y cuerpo convertido a texto
  const login = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'ana@estudiante.edu', password: 'Clave123*' }),
  });
  const { token } = await login.json();

  // Peticion con token
  const me = await fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
  console.log(await me.json());

  // fetch NO lanza error con un 404: hay que mirar res.ok
  const wrong = await fetch(`${API_URL}/courses/9999`);
  console.log(wrong.ok, wrong.status, (await wrong.json()).error.code);
}

main().catch((error) => console.log('La API no responde:', error.message));
