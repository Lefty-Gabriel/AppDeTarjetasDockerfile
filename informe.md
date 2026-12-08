<img width="1200" height="520" alt="figura-1-arquitectura" src="https://github.com/user-attachments/assets/7df60f5a-f757-4396-9196-be612fcab994" /># Informe de práctica: Desarrollo y despliegue de una Pokédex con React, PokeAPI y Docker Compose

## 1. Título

**Desarrollo y despliegue local de una aplicación web Pokédex mediante React, consumo de PokeAPI y contenedores Docker Compose.**

## 2. Tiempo de duración

**Tiempo empleado:** 120 minutos (2 horas).

## 3. Fundamentos

En esta práctica se desarrolla una Pokédex, es decir, una interfaz que organiza información de Pokémon en tarjetas. Cada tarjeta debe mostrar el nombre, una imagen y una descripción. Para construir la interfaz se utiliza React, una biblioteca de JavaScript que permite dividir la aplicación en componentes y actualizar lo que se presenta en pantalla a partir de los datos disponibles. En el proyecto, el archivo `src/main.jsx` se encarga de mostrar los estados de carga, error y resultados; de esta manera, el usuario recibe una respuesta visual mientras se consultan los datos o cuando ocurre un problema.

La información se obtiene de PokeAPI, un servicio externo que ofrece datos de Pokémon mediante direcciones URL. La aplicación consulta el recurso `pokemon?limit=10&offset=0` para solicitar los primeros diez registros y, posteriormente, obtiene información más detallada y datos de la especie. Las respuestas permiten construir las tarjetas con nombre, imagen y descripción. El código utiliza la ilustración oficial cuando está disponible y recurre al sprite como alternativa. Para la descripción, intenta localizar primero un texto en español y, si no lo encuentra, utiliza uno en inglés. Este mecanismo de consulta separa la obtención de datos de la presentación de la interfaz.

La URL base del servicio se configura mediante una variable de entorno llamada `VITE_POKEAPI_BASE_URL`. El archivo `.env` contiene el valor utilizado durante el desarrollo o la construcción, mientras que `.env.example` sirve como referencia de configuración. Vite permite acceder a esta variable en el código mediante `import.meta.env`. Las variables que comienzan con `VITE_` se incorporan al código del cliente durante la compilación, por lo que este tipo de valor no debe contener contraseñas ni información privada: en esta práctica se utiliza una URL pública.

Docker permite empaquetar la aplicación y sus archivos de ejecución en una imagen, para después iniciarla como un contenedor. El `Dockerfile` de esta práctica utiliza una construcción de varias etapas. En la primera etapa se emplea Node.js para instalar dependencias con `npm ci` y generar la versión compilada con `npm run build`. En la segunda etapa se utiliza Nginx para servir los archivos generados en la carpeta `dist`. Así, el contenedor final no necesita ejecutar el servidor de desarrollo de Vite para entregar la aplicación compilada.

Docker Compose facilita la configuración y ejecución del servicio mediante el archivo `compose.yaml`. En este caso, toma la URL configurada en `.env`, la pasa como argumento de construcción y publica el puerto 80 del contenedor en el puerto 8080 del equipo local, enlazado a `127.0.0.1`. Por ello, la aplicación puede abrirse desde el navegador usando `http://localhost:8080`. Finalmente, los comandos de Compose permiten revisar el estado del servicio, consultar sus registros y detener el entorno cuando termina la práctica. La documentación de Vite y Docker amplía estos conceptos de configuración, construcción por etapas e interpolación de variables [2–4].

**Figura 1.** Arquitectura general de la aplicación y comunicación con PokeAPI.

![Uploading figura-1-arquitect<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="520" viewBox="0 0 1200 520">
  <defs>
    <marker id="arrow" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto"><path d="M0,0 L12,6 L0,12 z" fill="#355c7d"/></marker>
    <style>
      .box{fill:#f3f7fb;stroke:#355c7d;stroke-width:3;rx:18;}
      .title{font: bold 27px Arial,sans-serif; fill:#17324d}
      .body{font: 21px Arial,sans-serif; fill:#243746}
      .small{font: 18px Arial,sans-serif; fill:#465b6b}
      .arrow{stroke:#355c7d;stroke-width:4;fill:none;marker-end:url(#arrow)}
    </style>
  </defs>
  <rect width="1200" height="520" fill="#ffffff"/>
  <text x="600" y="48" text-anchor="middle" class="title">Arquitectura de la aplicación Pokédex</text>
  <rect class="box" x="55" y="145" width="315" height="220"/>
  <text class="title" x="212" y="190" text-anchor="middle">Navegador</text>
  <text class="body" x="212" y="235" text-anchor="middle">Interfaz React</text>
  <text class="body" x="212" y="270" text-anchor="middle">10 tarjetas Pokémon</text>
  <text class="small" x="212" y="315" text-anchor="middle">Nombre · imagen · descripción</text>
  <rect class="box" x="445" y="145" width="310" height="220"/>
  <text class="title" x="600" y="190" text-anchor="middle">Lógica de consulta</text>
  <text class="body" x="600" y="235" text-anchor="middle">src/api.js</text>
  <text class="body" x="600" y="270" text-anchor="middle">Solicita lista y detalles</text>
  <text class="small" x="600" y="315" text-anchor="middle">URL base desde variable VITE_</text>
  <rect class="box" x="830" y="145" width="315" height="220"/>
  <text class="title" x="987" y="190" text-anchor="middle">PokeAPI</text>
  <text class="body" x="987" y="235" text-anchor="middle">API externa</text>
  <text class="body" x="987" y="270" text-anchor="middle">Datos de Pokémon</text>
  <text class="small" x="987" y="315" text-anchor="middle">Detalles y especie</text>
  <path class="arrow" d="M370 255 H435"/>
  <path class="arrow" d="M755 255 H820"/>
  <text class="small" x="600" y="420" text-anchor="middle">Las peticiones se realizan desde el navegador y la interfaz presenta los datos recibidos.</text>
</svg>
ura.svg…]()


**Figura 2.** Flujo de construcción por etapas y ejecución de la aplicación con Docker.

![Construcción de la aplicación con Docker](imagenes/figura-2-construccion-docker.svg)

## 4. Conocimientos previos

Para realizar esta práctica, el estudiante debe tener conocimientos básicos de los siguientes temas:

- Manejo de PowerShell y ejecución de comandos desde una terminal.
- Uso básico de Node.js y npm para instalar dependencias y ejecutar scripts.
- Conceptos básicos de JavaScript y estructura de un proyecto React.
- Uso de archivos de configuración y variables de entorno, especialmente archivos `.env`.
- Conceptos de API, solicitudes HTTP y lectura de información recibida en formato JSON.
- Conceptos fundamentales de Docker: imágenes, contenedores, puertos y archivos `Dockerfile`.
- Uso de Docker Compose para construir y ejecutar servicios.
- Manejo de un navegador web para comprobar el funcionamiento de una aplicación.

## 5. Objetivos a alcanzar

- Desarrollar y ejecutar una aplicación web que muestre exactamente diez Pokémon obtenidos desde PokeAPI.
- Presentar para cada Pokémon su nombre, imagen y descripción.
- Configurar la URL base de PokeAPI mediante una variable de entorno de Vite.
- Preparar el proyecto para su construcción con Docker, excluyendo del contexto los archivos locales innecesarios mediante `.dockerignore`.
- Construir una imagen Docker en varias etapas, utilizando Node.js para compilar la aplicación y Nginx para servir los archivos generados.
- Utilizar Docker Compose para construir, iniciar, revisar y detener el contenedor de la aplicación.
- Comprobar desde el navegador que la aplicación se encuentre disponible en el puerto local configurado.

## 6. Equipo necesario

- Computador con Windows, Linux o macOS. El procedimiento descrito utiliza PowerShell.
- Node.js y npm instalados.
- Docker Desktop instalado, con el motor de contenedores Linux en ejecución.
- Navegador web actualizado.
- Conexión a Internet para consultar PokeAPI y obtener dependencias cuando sea necesario.
- Archivos del proyecto React, incluidos `package.json`, `package-lock.json`, `Dockerfile`, `compose.yaml`, `.dockerignore`, `.env.example` y el código fuente de la aplicación.

## 7. Material de apoyo

- Repositorio oficial de PokeAPI [1].
- Documentación de variables de entorno y modos de Vite [2].
- Documentación de Docker sobre construcciones en varias etapas [3].
- Documentación de Docker Compose sobre interpolación de variables de entorno [4].
- Archivos fuente de la práctica y guía de comandos de PowerShell, npm y Docker.

## 8. Procedimiento

### Paso 1. Preparar el proyecto React

Extraer el archivo ZIP del proyecto y abrir PowerShell en la carpeta que contiene `package.json`. Comprobar que Node.js esté instalado e instalar las dependencias con los siguientes comandos:

```powershell
node --version
npm.cmd install
```

El archivo `package.json` declara React, React DOM y Vite. La instalación genera `package-lock.json`, que registra las dependencias para que la construcción pueda instalarlas de forma reproducible mediante `npm ci`.

### Paso 2. Configurar la URL base de PokeAPI

Crear el archivo `.env` a partir del ejemplo proporcionado y revisar su contenido:

```powershell
Copy-Item .env.example .env
Get-Content .env
```

El archivo debe contener la siguiente variable:

```env
VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2
```

La aplicación accede a este valor mediante `import.meta.env`. Vite incorpora al código del navegador las variables que utilizan el prefijo `VITE_` durante la compilación.

### Paso 3. Revisar la interfaz y el consumo de datos

Revisar `src/api.js`, que consulta `pokemon?limit=10&offset=0` y obtiene los detalles y la información de especie de cada resultado. El código selecciona la ilustración oficial cuando está disponible y utiliza el sprite como alternativa. Para la descripción, busca primero un texto en español y, si no existe, intenta utilizar uno en inglés.

Revisar también `src/main.jsx`, donde se presentan los estados de carga, error con opción de reintento y visualización de las diez tarjetas cuando se completan las consultas.

Como prueba opcional antes de utilizar Docker, se puede iniciar el servidor de desarrollo:

```powershell
npm.cmd run dev
```

Abrir en el navegador la dirección que muestre Vite. Al finalizar esta prueba, detener el servidor con **Ctrl+C**.

### Paso 4. Revisar la exclusión de archivos

Comprobar el contenido de `.dockerignore`. Este archivo excluye `node_modules`, `dist`, `.git` y los archivos de entorno locales del contexto de construcción. Se conserva `.env.example` como referencia. Docker Compose puede leer `.env` desde el equipo anfitrión y pasar la URL como argumento de construcción.

### Paso 5. Revisar el Dockerfile y la construcción en dos etapas

Verificar que el `Dockerfile` esté organizado en dos etapas:

1. **Etapa de construcción:** utiliza Node.js, instala las dependencias con `npm ci`, recibe la URL mediante `ARG` y ejecuta `npm run build` para generar la carpeta `dist`.
2. **Etapa de ejecución:** utiliza Nginx y copia la carpeta `dist` para servir los archivos compilados mediante el puerto 80.

### Paso 6. Construir y ejecutar con Docker Compose

Abrir Docker Desktop y esperar a que el motor de contenedores esté listo. Desde PowerShell, ubicado en la carpeta del proyecto, ejecutar:

```powershell
docker version
docker compose config
docker compose up --build -d
docker compose ps
```

El archivo `compose.yaml` toma la URL desde `.env`, la pasa a la etapa de construcción y publica el puerto 80 del contenedor en `127.0.0.1:8080`. Si el puerto 8080 ya está ocupado, cambiarlo por 8082 en `compose.yaml` y utilizar ese puerto al abrir la aplicación en el navegador. Si se modifica la URL de PokeAPI, volver a ejecutar `docker compose up --build -d` para reconstruir la aplicación.

**Captura 1.** Configuración de Docker Compose o salida del proceso de construcción.

> **Insertar evidencia:** agregar aquí la captura real de la terminal que muestre `docker compose config` o la construcción de la imagen.

**Captura 2.** Estado del contenedor después de ejecutar Docker Compose.

> **Insertar evidencia:** agregar aquí la captura real de `docker compose ps`, donde se observe el contenedor activo y la publicación del puerto.

### Paso 7. Validar la aplicación desde el navegador

Abrir la dirección `http://localhost:8080` (o el puerto alternativo configurado). Esperar a que cargue la Pokédex y comprobar que aparezcan diez Pokémon, desde Bulbasaur hasta Caterpie, cada uno con nombre, imagen y descripción.

Para comprobar el número de tarjetas, abrir las herramientas de desarrollador del navegador, seleccionar la consola y ejecutar:

```javascript
document.querySelectorAll('.card').length
```

El resultado esperado es `10`. Si la página abre, pero la consulta a PokeAPI falla, revisar la pestaña **Red** del navegador, porque las solicitudes a la API se realizan desde el navegador. Si la página no abre, comprobar el puerto configurado y consultar los registros del servicio:

```powershell
docker compose logs pokedex
```

**Captura 3.** Aplicación Pokédex mostrando las diez tarjetas.

> **Insertar evidencia:** agregar una captura de página completa o dos capturas si la cuadrícula ocupa más de una pantalla.

### Paso 8. Detener el entorno

Una vez finalizadas las comprobaciones, detener y retirar los recursos creados para la práctica mediante:

```powershell
docker compose down
docker compose ps
```

El comando `docker compose down` detiene y elimina el contenedor de la práctica y la red creada por Compose. El listado final debería quedar sin servicios activos.

**Captura 4.** Estado de Docker Compose después de detener el entorno.

> **Insertar evidencia:** agregar aquí la captura real de los comandos anteriores, mostrando que ya no quedan servicios activos.

## 9. Resultados esperados

Al finalizar correctamente la práctica, se espera disponer de una aplicación web Pokédex accesible desde el navegador mediante `http://localhost:8080` (o el puerto alternativo configurado). La interfaz debe mostrar exactamente diez Pokémon, desde Bulbasaur hasta Caterpie, con su nombre, imagen y descripción. La URL base de PokeAPI debe gestionarse mediante la variable `VITE_POKEAPI_BASE_URL`, y el proyecto debe ejecutarse en un contenedor construido con Docker y administrado mediante Docker Compose.

**Resultados de la comprobación práctica:**

- Se ejecutó correctamente la aplicación utilizando Docker.
- Se comprobó desde el navegador que la Pokédex carga y muestra los diez Pokémon.
- Las tarjetas presentan el nombre, la imagen y la descripción de cada Pokémon.

Con esta comprobación se confirma el funcionamiento de la aplicación desplegada en el contenedor. Para completar la presentación del informe, todavía deben incorporarse las capturas reales tomadas durante la ejecución; los marcadores de evidencia de la sección 8 y los elementos indicados a continuación deben reemplazarse por esas imágenes.

**Evidencias que deben incorporarse en esta sección:**

- Captura del contenedor activo y del puerto publicado.
- Captura de la Pokédex cargada con las diez tarjetas visibles.
- Captura de la consola del navegador mostrando el resultado `10` de la consulta de tarjetas, si se utiliza como comprobación.
- Captura de Docker Compose después de detener el entorno.

**Entrega adicional:** el documento original indica que el audio de explicación, de al menos 60 segundos, debe entregarse por separado en formato MP3. También señala que las capturas deben subirse al repositorio de GitHub y que los marcadores del informe deben reemplazarse por las rutas correspondientes.

## 10. Bibliografía

[1] PokeAPI. (s. f.). *PokeAPI: The RESTful Pokémon API*. GitHub. https://github.com/PokeAPI/pokeapi

[2] Vite. (s. f.). *Env Variables and Modes*. https://vite.dev/guide/env-and-mode

[3] Docker. (s. f.). *Multi-stage builds*. Docker Documentation. https://docs.docker.com/build/building/multi-stage/

[4] Docker. (s. f.). *Interpolation*. Docker Docs. https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/
