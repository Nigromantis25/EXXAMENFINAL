# Backend Examen Final

## Requisitos
- Node.js
- MySQL (base de datos `examenfinal` creada)

## Instalación
```powershell
cd backend
npm install
```

## Configuración
- Edita usuario/contraseña en `index.js` si tu MySQL no usa `root` sin contraseña.
- Crea la base de datos en MySQL:
```sql
CREATE DATABASE examenfinal;
```

## Ejecución
```powershell
npm start
```

La API estará en http://localhost:3001

## Endpoints
- `GET /estudiantes` — lista de estudiantes
- `GET /materias` — lista de materias
- `POST /notas` — registrar nota (body: estudiante_id, materia_id, nota)
- `GET /notas/estudiante/:id` — consultar notas y promedio por estudiante

## Modelos
- estudiantes: id, nombre, ci, email
- materias: id, nombre
- notas: id, estudiante_id, materia_id, nota
