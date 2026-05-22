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

---

## 🛠️ Solución de Errores Comunes (Para Principiantes)

Si es tu primera vez levantando el proyecto o configurando Prisma 7, podrías encontrarte con alguno de estos errores. ¡Aquí te explicamos qué significan y cómo solucionarlos fácilmente!

### 1. Error de TypeScript: `Property '...' does not exist on type 'PrismaService'`
**¿Por qué ocurre?** 
TypeScript no reconoce las tablas de tu base de datos porque el "Prisma Client" (el código que conecta tu app con la base de datos) aún no se ha generado o está desactualizado con respecto a tu archivo `schema.prisma`.
**¿Cómo solucionarlo?**
Simplemente dile a Prisma que lea tu esquema y genere el cliente de nuevo ejecutando este comando en tu terminal:
```bash
npx prisma generate
```

### 2. Error: `The datasource property url is no longer supported in schema files.`
**¿Por qué ocurre?**
En versiones antiguas de Prisma, la URL de conexión se ponía dentro del archivo `prisma/schema.prisma`. A partir de Prisma 7, esto ya no está permitido y lanzará un error si intentas generar el cliente con la URL ahí.
**¿Cómo solucionarlo?**
1. Abre tu archivo `prisma/schema.prisma`.
2. Asegúrate de que el bloque `datasource` se vea exactamente así (sin la línea de `url`):
```prisma
datasource db {
  provider = "postgresql"
}
```
3. La URL de la base de datos ahora se lee desde `prisma.config.ts` y tu archivo `.env`.

### 3. Error: `PrismaClientInitializationError: PrismaClient needs to be constructed with a non-empty, valid PrismaClientOptions`
**¿Por qué ocurre?**
Prisma 7 eliminó su antiguo motor interno y ahora exige que le pases un "Adaptador" (Driver Adapter) nativo para conectarse a PostgreSQL.
**¿Cómo solucionarlo?**
1. Asegúrate de tener instalados los adaptadores: `pnpm install pg @prisma/adapter-pg`
2. El archivo de conexión (`src/infrastructure/prisma/prisma.service.ts`) ya viene configurado en este proyecto para crear un "Pool" de PostgreSQL y pasárselo a Prisma. Si llegas a ver el error, asegúrate de no haber borrado este constructor:
```typescript
  constructor() {
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    const adapter = new PrismaPg(pool);
    super({ adapter }); 
  }
```
