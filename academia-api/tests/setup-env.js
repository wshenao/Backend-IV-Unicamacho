// Las pruebas borran datos: por eso usan SU PROPIA base, que debe terminar en _test.
require('dotenv').config({ quiet: true });

const url =
  process.env.DATABASE_URL_TEST || 'postgresql://academia:academia123@localhost:5432/academia_db_test';

if (!new URL(url).pathname.endsWith('_test')) {
  throw new Error('DATABASE_URL_TEST debe apuntar a una base que termine en _test');
}

process.env.DATABASE_URL = url;
process.env.JWT_SECRET = 'secreto-solo-para-pruebas';
process.env.CORS_ORIGIN = 'http://localhost:5500';
process.env.NODE_ENV = 'test';
