import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS with secure defaults
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'https://aatithya360.com',
      'https://www.aatithya360.com',
    ],
    credentials: true,
  });

  // Enable global validations
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  const port = process.env.PORT || 4000;
  await app.listen(port);
  console.log(`🚀 AATITHYA360 API Server is running on: http://localhost:${port}`);
}
bootstrap();
