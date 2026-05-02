const swaggerJSDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Email App API",
      version: "1.0.0",
      description: "API documentation for Email Management System",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  },

  apis: ["./routes/*.js"], // where your endpoints are
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;