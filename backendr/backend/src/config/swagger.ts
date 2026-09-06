import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CureVista API",
      version: "1.0.0",
      description: "Hospital Management System Backend API",
    },
    servers: [
      {
        url: "http://localhost:5000/api",
        description: "Local Server",
      },
    ],
  },
  apis: ["./src/routes/*.ts"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;