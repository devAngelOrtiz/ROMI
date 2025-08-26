import { ServicesI } from "./service.decorator.js";

declare module "fastify" {
  interface FastifyInstance {
    services: ServicesI;
  }
}