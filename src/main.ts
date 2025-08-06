import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import cors from '@fastify/cors';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { VersioningType } from '@nestjs/common';

import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // const app = await NestFactory.create(AppModule); // Express.js
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  );
  app.enableVersioning({
  type: VersioningType.URI, // or VersioningType.HEADER, VersioningType.MEDIA_TYPE
  defaultVersion: '1',
});

  const config = new DocumentBuilder()
    .setTitle('Users API')
    .setDescription('Simple User CRUD API')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('v1/doc', app, document);
  
   await app.register(cors, {
    origin: '*', // change for production
  });

  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));

  await app.listen(3000, '0.0.0.0'); // 0.0.0.0 allows external access
}
bootstrap();
