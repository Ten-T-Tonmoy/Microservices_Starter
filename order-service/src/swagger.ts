import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerOptions } from "swagger-jsdoc";

const options: SwaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My API",
      version: "1.0.0",
      description: "API documentation for my Express TypeScript app",
    },
    servers: [
      {
        url: "http://localhost:3000/api",
      },
    ],
  },
  // Path to the API docs
  apis: ["./src/routes/*.ts"], // adjust path as needed
};

export const swaggerSpec = swaggerJSDoc(options);
