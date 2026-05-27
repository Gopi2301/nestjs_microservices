import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { SearchModule } from './search.module';
import { Transport } from '@nestjs/microservices/enums/transport.enum';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'search';

  const logger = new Logger('SearchBootstrap');
  const port = Number(process.env.SEARCH_TCP_PORT || 4012);
  // create a microservice using TCP transport
  const app = await NestFactory.createMicroservice(SearchModule, {
    transport: Transport.TCP,
    options: {
      host: '0.0.0.0',
      port,
    },
  });
  app.enableShutdownHooks();
  await app.listen();
  logger.log(`Search microservice (TCP) listening on port ${port}`);
}
bootstrap();
