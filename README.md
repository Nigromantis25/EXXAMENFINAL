
# Universidad Privada Domingo Savio - Plataforma Académica

Scaffold de plataforma académica usando React + Vite + Bootstrap. Incluye assets SVG de ejemplo y esquema SQL para estudiantes, materias y notas.

Instalación y ejecución (Windows / PowerShell):

Supabase (opcional)
 - Este proyecto soporta integrar Supabase. Para habilitarlo define las variables de entorno en Vite:
	 - `VITE_SUPABASE_URL`
	 - `VITE_SUPABASE_ANON_KEY`
 - Instala el cliente y configura:
 ```powershell
 cd "c:\Users\ithan\OneDrive\Escritorio\examenfinal"
 npm install @supabase/supabase-js
 ```
 - El cliente está en `src/lib/supabaseClient.js`. Las páginas `Home`, `RegistrarNota` y `NotasEstudiante` usarán Supabase si las variables están presentes.

```powershell
cd "c:\Users\ithan\OneDrive\Escritorio\examenfinal"
npm install
npm run dev
```

Estructura principal:

- `public/index.html` - plantilla HTML con Bootstrap CDN
- `public/assets/*` - logos, hero y placeholders SVG de productos
- `src/main.jsx` - punto de entrada
- `src/App.jsx` - layout principal
- `src/components/*` - componentes (`Header`, `Footer`, `Dashboard`)
- `src/styles/main.css` - estilos profesionales y tema institucional
- `database/schema.sql` - esquema y datos de ejemplo (incluye tabla `products`)

Notas:
- Las imágenes son SVG de placeholder en `public/assets` pensadas para demostración. Reemplaza por fotos reales cuando las tengas.
- Para producción ejecutar `npm run build`.
# EXAMENFINAL
# EXXAMENFINAL
