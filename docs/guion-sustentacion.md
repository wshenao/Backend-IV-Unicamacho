# Guion de la sustentación (8 minutos)

| Parte | Tiempo | Qué decimos o mostramos | Quién |
|---|---|---|---|
| 1. Problema | 30 s | Una academia necesita controlar cursos, cupos y matrículas sin sobrevender cupos | Nombre |
| 2. Demo | 3 a 4 min | Entrar como estudiante → buscar un curso → matricularse → error de cupo lleno → cancelar. Entrar como instructor en Swagger → ver matriculados → editar un curso ajeno (403) | Nombre |
| 3. Decisiones técnicas | 2 a 3 min | Capas; transacción con bloqueo para el último cupo; JWT y dueño del recurso; pruebas | Nombre |
| 4. Aprendizajes | 1 min | Una cosa que costó y cómo se resolvió | Todos |
| 5. Cierre | 30 s | URL pública y qué sigue | Nombre |

**Plan B:** si Render o el internet fallan, la demo se hace en local con `docker compose up`.
