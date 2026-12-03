// Una promesa es un resultado que llega DESPUES (una consulta, una peticion).
const wait = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));

async function main() {
  // Sin await no hay valor todavia: solo la promesa
  console.log(wait(100, 'curso')); // Promise { <pending> }

  // Con await se espera el valor. await solo se usa dentro de una funcion async
  console.log(await wait(100, 'curso'));

  // Una por una: 200 + 200 = 400 ms
  let start = Date.now();
  await wait(200);
  await wait(200);
  console.log('una por una:', Date.now() - start, 'ms');

  // Al mismo tiempo: 200 ms. Asi trae GET /courses la lista y el total
  start = Date.now();
  const [list, total] = await Promise.all([wait(200, ['Backend']), wait(200, 1)]);
  console.log('Promise.all:', Date.now() - start, 'ms', list, total);
}

main();
console.log('esto sale ANTES de lo que esta despues del primer await');
