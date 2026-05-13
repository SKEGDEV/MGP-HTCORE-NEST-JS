# Microservicio: core-service

Microservicio desarrollado en NestJS bajo Clean Architecture. Este servicio reemplaza la lógica legacy de base de datos, sirviendo data de forma aislada y segura mediante un `userId` inyectado por el API Gateway.

## Requisitos Previos
- Node.js (v18+)
- PostgreSQL (v14+)
- Gestor de paquetes: `pnpm` (recomendado), `yarn` o `npm`

## Instalación y Configuración

1. Clonar el repositorio.
2. Copiar el archivo de entorno: `cp .env.example .env` y configurar las credenciales de PostgreSQL.
3. Instalar dependencias:
   ```bash
   # Usando pnpm (Recomendado)
   pnpm install
   
   # Usando yarn
   yarn install
   
   # Usando npm
   npm install
   ```

## Configuración de Base de Datos
Este proyecto utiliza Prisma como ORM. 

**Paso 1: Migraciones de Prisma**
Para aplicar el esquema a la base de datos de desarrollo:
```bash
npx prisma migrate dev
```

**Paso 2: Script SQL Manual (Opcional/Para DBA)**
Si se requiere ejecución manual o auditoría, el script DDL inicial generado a partir del esquema se encuentra en `/database/init.sql`. Este script contiene la estructura de tablas y relaciones para PostgreSQL. Ejecútalo en tu cliente SQL antes de arrancar la app si no usaste el comando de Prisma.

## Ejecución del Proyecto

```bash
# Desarrollo
pnpm run start:dev

# Producción
pnpm run build
pnpm run start:prod
```

## Pruebas (Unit Tests)
Las pruebas cubren la capa de Casos de Uso (Application Layer) asegurando que las reglas de negocio, ahora en código, funcionen correctamente.
```bash
pnpm run test
pnpm run test:cov # Ver cobertura
```

## Documentación de la API (Swagger)
La documentación interactiva de los endpoints, payloads esperados y la estructura de respuesta estándar (Interceptor) está disponible arrancando el proyecto e ingresando a:
`http://localhost:3000/api/docs`
