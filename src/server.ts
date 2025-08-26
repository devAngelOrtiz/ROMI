import Fastify from 'fastify';
import { services } from "./service.decorator.js";
import { patientRoutes } from "./patients/adapters/patient.routes.js";
import { server } from "./config/env.js";
import { connectDB, closeDB } from './config/db.js';

const fastify = Fastify({});

fastify.decorate("services", services);

async function start() {
  try {
    // Conectar a MongoDB
    await connectDB();

    // Registrar rutas
    patientRoutes(fastify);

    // Iniciar servidor
    await fastify.listen({ port: server.PORT });
    console.log(`Server running on port ${server.PORT}`);
    console.log(fastify.printRoutes());
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

// Cerrar DB al apagar el servidor
process.on('SIGINT', async () => {
  console.log('Cerrando servidor...');
  await closeDB();
  process.exit(0);
});

start();
