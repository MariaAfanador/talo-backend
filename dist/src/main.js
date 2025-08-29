"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const environment_enum_1 = require("./shared/enums/environment.enum");
const app_module_1 = require("./app.module");
const timeout_interceptor_1 = require("./shared/interceptors/timeout.interceptor");
const all_exceptions_filter_1 = require("./shared/filters/all-exceptions.filter");
const app_swagger_1 = require("./app.swagger");
const helmet_1 = require("helmet");
async function bootstrap() {
    const env = process.env;
    const nodeEnv = env.NODE_ENV;
    const port = env.PORT ?? 5000;
    const logger = new common_1.Logger();
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    app.use((0, helmet_1.default)());
    app.enableCors({
        credentials: true,
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    });
    app.useBodyParser('json', { limit: '50mb' });
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    app.useGlobalInterceptors(new timeout_interceptor_1.TimeoutInterceptor());
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    if (nodeEnv !== environment_enum_1.NodeEnv.PRODUCTION)
        (0, app_swagger_1.default)(app);
    await app.listen(port);
    logger.log(`Server is running in ${await app.getUrl()}`);
}
bootstrap();
//# sourceMappingURL=main.js.map