# 🚀 Guía de Despliegue en Railway (RenderByte Landing Generator)

El proyecto está **100% configurado** y listo para ser subido a un repositorio de Git (como GitHub) e implementado en **Railway**. Hemos automatizado la generación del cliente Prisma y la compilación de Next.js, además de crear una base limpia de commits.

A continuación, tienes los pasos exactos para subir tu código y ponerlo en producción en menos de 5 minutos.

---

## 📁 Estado Actual del Repositorio
* **Git Inicializado:** Sí, tu espacio de trabajo local está limpio y todos los archivos de código fuente han sido confirmados en la rama principal (`master`).
* **Automatización de Builds:** Modificamos tu [package.json](./package.json) para incluir scripts de post-instalación de Prisma (`prisma generate`) y simplificar la sincronización de base de datos.
* **Seguridad de Secretos:** `.gitignore` está configurado para evitar subir tus claves privadas o credenciales locales (`.env`).
* **Plantilla de Entorno:** Creamos [.env.example](./.env.example) para servir como plantilla de las variables requeridas en Railway.

---

## 🧭 Paso 1: Subir el Código a GitHub

1. Crea un repositorio vacío en tu cuenta de [GitHub](https://github.com/new) (por ejemplo, llámalo `renderbyte-landing-generator`).
   > [!IMPORTANT]
   > Deja el repositorio completamente vacío (no marques las casillas para agregar README, .gitignore ni licencias, ya que el proyecto ya cuenta con ellos).

2. Abre una terminal en la carpeta del proyecto y ejecuta los siguientes comandos para enlazar tu repositorio local y subir tu código:
   ```bash
   # 1. Renombra la rama actual a 'main' si lo deseas (opcional pero recomendado)
   git branch -M main

   # 2. Agrega tu repositorio remoto de GitHub (Reemplaza con tu URL real)
   git remote add origin https://github.com/TU_USUARIO/renderbyte-landing-generator.git

   # 3. Sube el código
   git push -u origin main
   ```

---

## ⚡ Paso 2: Crear el Proyecto en Railway

1. Inicia sesión en tu cuenta de [Railway](https://railway.app/).
2. Haz clic en **"New Project"** (Nuevo Proyecto) en la esquina superior derecha del panel de control.
3. Selecciona **"Deploy from GitHub repo"** (Desplegar desde repositorio de GitHub) y dale permisos para acceder a tu repositorio recién creado `renderbyte-landing-generator`.
4. Selecciona la rama `main` y haz clic en **"Deploy"**.

---

## 🗄️ Paso 3: Proveer la Base de Datos PostgreSQL

Railway levantará el contenedor de Next.js pero necesitarás una base de datos PostgreSQL en vivo. Puedes crearla dentro del mismo entorno con un solo clic:

1. Dentro de tu canvas de proyecto en Railway, haz clic en **"New"** (el botón flotante con el signo "+").
2. Selecciona **"Database"** y luego elige **"Add PostgreSQL"**.
3. Railway creará automáticamente la base de datos y generará las variables de conexión por ti.

---

## 🔑 Paso 4: Configurar Variables de Entorno

Debes indicarle a tu aplicación de Next.js cómo conectarse a la base de datos y a OpenAI.

1. Ve a la caja del servicio de tu aplicación Next.js en el canvas de Railway.
2. Selecciona la pestaña **"Variables"**.
3. Haz clic en **"New Variable"** y agrega:
   * **`DATABASE_URL`**: En el campo de valor selecciona la variable provista automáticamente por PostgreSQL de Railway (usualmente se ve como `${{ Postgres.DATABASE_URL }}`).
   * **`OPENAI_API_KEY`**: Pega tu clave de API real de OpenAI.
4. Railway reiniciará automáticamente el despliegue para aplicar los cambios de entorno.

---

## 🔄 Paso 5: Sincronizar el Esquema de Base de Datos (Prisma)

Dado que es una base de datos nueva, necesitamos crear las tablas requeridas.

* **Opción A (Recomendada y Automatizada):**
  Puedes ejecutar la sincronización de manera local apuntando temporalmente a tu base de datos de producción de Railway:
  1. Ve a tu servicio PostgreSQL en Railway y en la sección **"Variables"** copia el valor de `DATABASE_URL`.
  2. Reemplaza temporalmente esa URL en tu archivo `.env` local.
  3. Ejecuta el comando simplificado que añadimos para ti:
     ```bash
     npm run db:push
     ```
  4. ¡Listo! Tu base de datos en Railway tendrá todas las tablas creadas y listas para operar. *(Recuerda revertir el .env local a tu base local al finalizar).*

* **Opción B (Automático en Railway):**
  Si prefieres que Railway aplique los cambios de base de datos en cada despliegue, puedes modificar la línea `build` en tu `package.json` para que sea:
  ```json
  "build": "prisma generate && prisma db push --accept-data-loss && next build"
  ```
  *(Nota: `--accept-data-loss` se utiliza para que no se detenga el build por alertas de cambios en tablas vacías).*

---

## 🎉 ¡Listo para Usar!
Una vez que Railway finalice el despliegue exitoso, te proveerá un dominio público gratuito (ej. `landing-generator-production.up.railway.app`) en la sección **"Settings" -> "Domains"** del servicio.

¡El generador de landings inteligente de RenderByte ya está en producción!
