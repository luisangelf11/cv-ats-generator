import { NestFactory } from '@nestjs/core';
import { AppModule } from '@/app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { HOST_CLIENT, PORT } from './config/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //Swagger Docs
  const config = new DocumentBuilder()
    .setTitle('CV-ATS-PI')
    .setDescription('Está API es para un mini-proyecto de generar CV en formato ATS.')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  //Validation
  app.useGlobalPipes(new ValidationPipe());

  //Security
  app.enableCors({
    origin: HOST_CLIENT,
    methods: 'POST',
  });

  //Run server
  await app.listen(PORT);
}
void bootstrap();
