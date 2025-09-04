import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //
  // Swagger config
  const config = new DocumentBuilder()
    .setTitle('Expander API')
    .setDescription('API documentation for Clients, Projects, Vendors, Matches, Docs')
    .setVersion('1.0')
    .addTag('docs')  // you can add tags for groups
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
