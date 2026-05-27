import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { MediaModule } from './media.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'media';

  const logger = new Logger('MediaBootstrap');
  const port = Number(process.env.MEDIA_TCP_PORT) || 4012;

  // create a microservice using TCP transport
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    MediaModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0',
        port,
      },
    },
  );
  app.enableShutdownHooks();
  await app.listen();
  logger.log(`Media microservice (TCP) listening on port ${port}`);
}
bootstrap();
