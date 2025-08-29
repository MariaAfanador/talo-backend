import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import { NodeEnv } from './shared/enums/environment.enum';
import { AppModule } from './app.module';
import { TimeoutInterceptor } from './shared/interceptors/timeout.interceptor';
import { AllExceptionsFilter } from './shared/filters/all-exceptions.filter';
import initSwagger from './app.swagger';
import helmet from 'helmet';

async function bootstrap() {
  const env = process.env;
  const nodeEnv = env.NODE_ENV;
  const port = env.PORT ?? 5000;
  const logger = new Logger();
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.use(helmet());
  app.enableCors({
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });
  app.useBodyParser('json', { limit: '50mb' });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalInterceptors(new TimeoutInterceptor());
  app.useGlobalFilters(new AllExceptionsFilter());
  if (nodeEnv !== NodeEnv.PRODUCTION) initSwagger(app);
  await app.listen(port);
  logger.log(`Server is running in ${await app.getUrl()}`);
}

bootstrap();
