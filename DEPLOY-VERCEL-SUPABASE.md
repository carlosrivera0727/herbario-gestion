# Vercel + Supabase

Herbario funciona en modo local cuando se abre como archivo HTML. Para guardar datos en una cuenta y sincronizarlos entre dispositivos, sigue estos pasos:

1. Crea un proyecto en Supabase y abre **SQL Editor**.
2. Copia y ejecuta el contenido de `supabase-schema.sql`.
3. En Supabase, deja habilitado el inicio de sesión por correo y contraseña (Authentication → Providers → Email). Si la confirmación por correo está activa, confirma el correo al registrarte.
4. Importa el repositorio de GitHub en Vercel como un proyecto nuevo. En la configuración del proyecto, establece **Root Directory** en `outputs` si el repositorio conserva esa carpeta; si Herbario está en la raíz, deja `./`.
5. En **Settings → Environment Variables** de Vercel, crea:
   - `SUPABASE_URL`: URL del proyecto Supabase.
   - `SUPABASE_PUBLISHABLE_KEY`: clave publicable `sb_publishable_...` de Supabase (la antigua clave `anon` también funciona).
6. Redeploy. Abre el sitio y crea una cuenta con correo y contraseña.

La clave publicable se entrega al navegador para conectar Supabase. La tabla aplica RLS y cada cuenta solo puede leer o cambiar su propio registro. **No pongas una `service_role` ni una `secret` key en Vercel para esta aplicación.** Si usabas el modo local, al entrar por primera vez puedes copiar esos datos a tu cuenta. Los cambios en la nube se guardan tras una breve pausa; para usar la misma tienda en varios dispositivos, inicia sesión con la misma cuenta.

El modo en la nube guarda el catálogo y el historial como un estado de tienda por cuenta. Evita editar la misma tienda simultáneamente en varios dispositivos; el guardado de la última sesión puede reemplazar cambios concurrentes.
