# NetKingdom CCNA — Academia Interactiva de Redes Cisco

Aplicación web completa construida con **Next.js 15 (App Router)**, **Tailwind CSS**, **Supabase (Auth + PostgreSQL con RLS privado por usuario)** y **Gemini API** para analizar presentaciones `.pptx`, `.pdf` y apuntes de clase automáticamente.

## Características
- **3 Modos Visuales**: Princesa 8-bit (con Vestidor + Fondos desbloqueables), Caballero 8-bit (con Armería + Fondos de Batalla) y Stickman personalizable (con Bailes de Victoria + Fondos).
- **Controles Independientes**: Botón **Diálogo** para prender/apagar solo el globo de texto y botón **Personaje** debajo para ocultar o mostrar al personaje completo.
- **Temario Cisco CCNA 1, 2 y 3**: Flashcards, Selección Múltiple, Unir Conceptos, Subnetting IPv4 infinito y Escoge la Correcta (CLI de Cisco IOS).
- **Sistema de 3 Corazones + Finales de Derrota**: Al perder las 3 vidas se dispara uno de los tres finales de redes (Router Cisco 2911, Switch Catalyst 2960 o Cable Ethernet RJ-45 serpiente).
- **Cuentas Privadas (Supabase)** y **Subida de PPT/PDF (Gemini API)**: Todo el progreso, logros y apuntes subidos quedan privados para cada cuenta.

---

## Guía Paso a Paso para Publicar en GitHub + Vercel

### Paso 1: Configurar Supabase (Base de datos y cuentas)
1. Crea un proyecto gratuito en [supabase.com](https://supabase.com).
2. En el panel izquierdo entra a **SQL Editor → New Query**.
3. Copia y pega todo el contenido del archivo `supabase/schema.sql` de este repositorio y haz clic en **Run**.
4. Ve a **Project Settings → API** y guarda:
   - `Project URL` (`NEXT_PUBLIC_SUPABASE_URL`)
   - `anon public key` (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)

### Paso 2: Conseguir tu clave gratuita de Gemini API
1. Entra a [aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Haz clic en **Create API key** y copia la clave (`GEMINI_API_KEY`).

### Paso 3: Subir a GitHub
```bash
git init
git add .
git commit -m "Versión inicial de NetKingdom CCNA"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/netkingdom-ccna.git
git push -u origin main
```

### Paso 4: Desplegar en Vercel
1. Entra a [vercel.com](https://vercel.com), haz clic en **Add New → Project** e importa tu repositorio `netkingdom-ccna` desde GitHub.
2. En la sección **Environment Variables**, agrega estas 3 variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `GEMINI_API_KEY`
3. Haz clic en **Deploy** y listo: en ~1 minuto tendrás tu página pública funcionando.

### Desarrollo local (opcional)
```bash
cp .env.example .env.local
# Pega tus 3 claves en .env.local
npm install
npm run dev
```
Abre `http://localhost:3000`.
