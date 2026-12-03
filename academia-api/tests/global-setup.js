const { execSync } = require('node:child_process');

// Crea la base de prueba si no existe y le aplica las migraciones.
module.exports = () => {
  require('./setup-env');
  execSync('npx prisma migrate deploy', { stdio: 'pipe', env: process.env });
};
