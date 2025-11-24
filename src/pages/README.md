# Frontend Universidad - Notas

## Estructura
- Home: lista de estudiantes, botones para ver notas y registrar nota
- Registrar Nota: formulario con selects y validación
- Notas por Estudiante: tabla de materias y notas, promedio

## Instalación
```powershell
cd .. # raíz del proyecto
npm install
npm run dev
```

## Requisitos
- Backend corriendo en http://localhost:3001
- MySQL con la base de datos y tablas creadas

## Notas
- El frontend consume la API del backend y muestra errores si la API responde con fallo.
- Los selects y tablas se llenan con datos reales.
- El promedio se calcula en el backend y se muestra en la pantalla de notas.
