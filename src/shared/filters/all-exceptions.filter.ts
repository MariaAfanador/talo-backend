import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);
  catch(exception: HttpException | Error, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();
    let message = exception.message ?? 'Error interno del servidor';
    let statusCode = exception.message
      ? HttpStatus.BAD_REQUEST
      : HttpStatus.INTERNAL_SERVER_ERROR;
    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const response = exception.getResponse();
      if (typeof response === 'string') message = response;
      if (typeof response === 'object') {
        message = (response as HttpException).message ?? message;
      }
    }
    const path = request.url;
    this.logger.error(
      `🧨 ${JSON.stringify(message)} | ${statusCode} | ${path} 🧨`,
    );
    return response.status(statusCode).json({
      message,
      statusCode,
      path,
      time: new Date().toISOString(),
    });
  }
}
