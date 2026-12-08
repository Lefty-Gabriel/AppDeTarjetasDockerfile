## 1. Título

**Desarrollo y despliegue local de una aplicación web Pokédex mediante React, consumo de PokeAPI y contenedores Docker Compose.**

## 2. Tiempo de duración

**Tiempo empleado:** 120 minutos (2 horas).

## 3. Fundamentos

En esta práctica se desarrolla una Pokédex, es decir, una interfaz que organiza información de Pokémon en tarjetas. Cada tarjeta debe mostrar el nombre, una imagen y una descripción. Para construir la interfaz se utiliza React, una biblioteca de JavaScript que permite dividir la aplicación en componentes y actualizar lo que se presenta en pantalla a partir de los datos disponibles.

La URL base del servicio se configura mediante una variable de entorno llamada `VITE_POKEAPI_BASE_URL`. El archivo `.env` contiene el valor utilizado durante el desarrollo o la construcción, mientras que `.env.example` sirve como referencia de configuración. Vite permite acceder a esta variable en el código mediante `import.meta.env`. Las variables que comienzan con `VITE_` se incorporan al código del cliente durante la compilación.

Docker permite empaquetar la aplicación y sus archivos de ejecución en una imagen, para después iniciarla como un contenedor. El `Dockerfile` de esta práctica utiliza una construcción de varias etapas. En la primera etapa se emplea Node.js para instalar dependencias con `npm ci` y generar la versión compilada con `npm run build`. En la segunda etapa se utiliza Nginx para servir los archivos generados en la carpeta `dist`. Así, el contenedor final no necesita ejecutar el servidor de desarrollo de Vite para entregar la aplicación compilada.

Docker Compose facilita la configuración y ejecución del servicio mediante el archivo `compose.yaml`. En este caso, toma la URL configurada en `.env`, la pasa como argumento de construcción y publica el puerto 80 del contenedor en el puerto 8080 del equipo local, enlazado a `127.0.0.1`. Entonces, la aplicación puede abrirse desde el navegador usando `http://localhost:8080`. Finalmente, los comandos de Compose permiten revisar el estado del servicio, consultar sus registros y detener el entorno cuando termina la práctica. La documentación de Vite y Docker amplía estos conceptos de configuración, construcción por etapas e interpolación de variables.

**Figura 1.** Arquitectura general de la aplicación y comunicación con PokeAPI.

<img width="1200" height="520" alt="figura-1-arquitectura" src="https://github.com/user-attachments/assets/7df60f5a-f757-4396-9196-be612fcab994" /># Informe de 



**Figura 2.** Flujo de construcción por etapas y ejecución de la aplicación con Docker.

<img width="1200" height="600" alt="figura-2-construccion-docker" src="https://github.com/user-attachments/assets/9266caad-5faf-4a81-928a-6e9b77b01eca" />

## 4. Conocimientos previos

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
- Preparar el proyecto para su construcción con Docker.
- Construir una imagen Docker en varias etapas, utilizando Node.js para compilar la aplicación y Nginx para servir los archivos generados.
- Utilizar Docker Compose para construir, iniciar, revisar y detener el contenedor de la aplicación.
- Comprobar desde el navegador que la aplicación se encuentre disponible en el puerto local configurado.

## 6. Equipo necesario

- Computador.
- Node.js y npm instalados.
- Docker Desktop instalado.
- Navegador web.

## 7. Material de apoyo

- Repositorio oficial de PokeAPI [1].
- Documentación de variables de entorno y modos de Vite [2].
- Documentación de Docker sobre construcciones en varias etapas [3].
- Documentación de Docker Compose sobre interpolación de variables de entorno [4].
- Archivos fuente de la práctica y guía de comandos de PowerShell, npm y Docker.

## 8. Procedimiento

### Paso 1. Preparar el proyecto React

Comprobar que Node.js esté instalado e instalar las dependencias con los siguientes comandos:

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

Revisar `src/api.js`, que consulta `pokemon?limit=10&offset=0` y obtiene los detalles y la información de especie de cada resultado.  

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

<img width="1007" height="460" alt="image" src="https://github.com/user-attachments/assets/08d5fbb2-723b-4f9c-bd57-ff503160e4f0" />

**Captura 2.** Estado del contenedor después de ejecutar Docker Compose.
<img width="1746" height="177" alt="image" src="https://github.com/user-attachments/assets/8783a8b6-e2e9-4f1c-9a05-d2a7716d2dfc" />


### Paso 7. Validar la aplicación desde el navegador

Abrir la dirección `http://localhost:8080`. Esperar a que cargue la Pokédex y comprobar que aparezcan diez Pokémon.



**Captura 3.** Aplicación Pokédex mostrando las diez tarjetas.

<img width="1396" height="1015" alt="Captura de pantalla 2026-12-08 000510" src="https://github.com/user-attachments/assets/f0f06de9-5af7-4172-a5ef-1c1023dd2905" />


### Paso 8. Detener el entorno

Una vez finalizadas las comprobaciones, detener y retirar los recursos creados para la práctica mediante:

```powershell
docker compose down
docker compose ps
```

El comando `docker compose down` detiene y elimina el contenedor de la práctica y la red creada por Compose. El listado final debería quedar sin servicios activos.

**Captura 4.** Estado de Docker Compose después de detener el entorno.

><img width="1772" height="301" alt="image" src="https://github.com/user-attachments/assets/e5677931-a47c-4fc0-a2d3-a0e12d4bf0e5" />


## 9. Resultados esperados

- Se ejecutó correctamente la aplicación utilizando Docker.
- Se comprobó desde el navegador que la Pokédex carga y muestra los diez Pokémon.
- Las tarjetas presentan el nombre, la imagen y la descripción de cada Pokémon.


## 10. Bibliografía

[1] PokeAPI. (s. f.). *PokeAPI: The RESTful Pokémon API*. GitHub. https://github.com/PokeAPI/pokeapi

[2] Vite. (s. f.). *Env Variables and Modes*. https://vite.dev/guide/env-and-mode

[3] Docker. (s. f.). *Multi-stage builds*. Docker Documentation. https://docs.docker.com/build/building/multi-stage/

[4] Docker. (s. f.). *Interpolation*. Docker Docs. https://docs.docker.com/compose/how-tos/environment-variables/variable-interpolation/
