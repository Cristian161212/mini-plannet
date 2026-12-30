# Mini Plannet

App de práctica para gestionar alumnos, sesiones y reservas de un centro deportivo. La hago para aprender las tecnologías que usaré en mis prácticas de desarrollo.

## Tecnologías

- TypeScript y Node.js
- Express

## Requisitos

- [Node.js](https://nodejs.org) (versión LTS)
- [Git](https://git-scm.com)

## Instalación

```bash
git clone https://github.com/Cristian161212/mini-plannet.git
cd mini-plannet
npm install
```

## Arrancar el servidor

```bash
npx tsx watch src/servidor.ts
```

La API queda disponible en http://localhost:3000/alumnos. Para pararla, pulsa Ctrl + C.

## API

| Método | Ruta | Qué hace | Respuestas |
| --- | --- | --- | --- |
| GET | `/alumnos` | Lista todos los alumnos | 200 |
| GET | `/alumnos/:id` | Devuelve un alumno | 200, 404 si no existe |
| POST | `/alumnos` | Crea un alumno | 201, 400 si falta el nombre |

### Ejemplos

Con el servidor encendido, desde otra terminal (Git Bash en Windows):

```bash
# Listar alumnos
curl http://localhost:3000/alumnos

# Ver un alumno
curl http://localhost:3000/alumnos/2

# Crear un alumno
curl -X POST http://localhost:3000/alumnos -H "Content-Type: application/json" -d '{"nombre":"Martina"}'
```

Los datos se guardan en memoria, así que se pierden al reiniciar el servidor.

## Estructura

| Archivo | Contenido |
| --- | --- |
| `src/servidor.ts` | API de alumnos con Express |
| `src/modelos.ts` | Tipos de alumno y sesión, y la lógica de reservas |
| `src/promesas.ts` | Ejercicio de promesas y `async/await` |

## Comprobar los tipos

```bash
npx tsc --noEmit --strict src/servidor.ts
```

## Próximos pasos

- [x] Git y GitHub
- [x] TypeScript
- [x] API con Express
- [ ] PostgreSQL
- [ ] Prisma
- [ ] React
- [ ] Next.js
- [ ] Tests con Vitest