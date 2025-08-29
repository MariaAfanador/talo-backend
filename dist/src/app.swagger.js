"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_1 = require("@nestjs/swagger");
const initSwagger = (app) => {
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle('Talo')
        .setDescription('Talo API Documentation')
        .setVersion('1.0')
        .addBearerAuth()
        .build();
    const customOptions = {
        swaggerOptions: {
            filter: true,
            persistAuthorization: true,
            showRequestDuration: true,
        },
    };
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup('docs', app, document, customOptions);
};
exports.default = initSwagger;
//# sourceMappingURL=app.swagger.js.map