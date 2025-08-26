# API - Arquitectura del Proyecto

Este proyecto utiliza una **combinación de Screaming Architecture y Clean Architecture** para organizar el código de manera clara, escalable y mantenible.

## ¿Qué es Screaming Architecture?

La Screaming Architecture se basa en que la estructura de carpetas "grita" el dominio del negocio. Por ejemplo, en este proyecto, la carpeta principal es `patients/`, lo que indica que el sistema gestiona pacientes. Esto facilita identificar rápidamente el propósito de cada módulo.

## ¿Qué es Clean Architecture?

Clean Architecture propone separar el código en capas según su responsabilidad técnica:

- **Domain:** Modelos y entidades del dominio.
- **Application:** Lógica de negocio y casos de uso.
- **Infrastructure:** Implementaciones concretas, como acceso a bases de datos.
- **Adapters:** Interfaces externas, como controladores y rutas.

## Estructura del Proyecto

```
src/
│
├── server.ts
├── config/
│   ├── db.ts
│   ├── env.ts
│   └── logger.ts
│
└── patients/
│   ├── adapters/
│   │   ├── patient.controller.ts
│   │   └── patient.routes.ts
│   ├── application/
│   │   └── patient.service.ts
│   ├── domain/
│   │   └── patient.ts
│   └── infrastructure/
│       └── patient.repository.ts
└──...
```

### Explicación de Carpetas

- **patients/**  
  Representa el dominio principal del negocio (Screaming Architecture).

  - **domain/**  
    Define las entidades y modelos del dominio.

  - **application/**  
    Contiene la lógica de negocio y los servicios.

  - **infrastructure/**  
    Implementa detalles técnicos como el acceso a datos.

  - **adapters/**  
    Expone la funcionalidad del dominio a través de controladores y rutas.

- **config/**  
  Configuración general de la aplicación (base de datos, entorno, logger).

- **server.ts**  
  Punto de entrada de la aplicación.

## Ventajas de esta Arquitectura

- **Claridad:** Es fácil identificar qué parte del sistema corresponde a cada dominio.
- **Escalabilidad:** Permite agregar nuevos dominios siguiendo la misma estructura.
- **Mantenibilidad:** La separación de responsabilidades facilita el desarrollo y las pruebas.

## Ejecución del Proyecto

Para levantar el entorno de desarrollo, sigue estos pasos:

### 1. Base de Datos con Docker (opcional)

Este proyecto utiliza Docker para gestionar la base de datos y asegurar un entorno consistente.

1.  Asegúrate de tener Docker y Docker Compose instalados en tu sistema.
2.  En la raíz del proyecto, ejecuta el siguiente comando para iniciar el contenedor de la base de datos en segundo plano:

    ```bash
    docker-compose --profile db up
    ```

### 2. Ejecución de la API en localhost

1.  **Instalar dependencias:**
    Abre una terminal en la raíz del proyecto e instala las dependencias de Node.js.
    ```bash
    npm install
    ```

2.  **Variables de entorno:**
    Copia el archivo de ejemplo `.env.example` a un nuevo archivo llamado `.env`. Este archivo contendrá las credenciales y configuraciones de tu entorno.
    ```bash
    cp .env.example .env
    ```
    Asegúrate de que las variables dentro de `.env` (como las de la base de datos) coincidan con la configuración de tu contenedor Docker o de el local de tu base de datos.

3.  **Iniciar el servidor de desarrollo:**
    Ejecuta el siguiente comando para iniciar la API en modo de desarrollo con recarga automática.
    ```bash
    npm run dev
    ```

La API estará disponible en la URL que hayas configurado en tu archivo `.env` (generalmente `http://localhost:3000`).
