import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { SearchModule } from './search.module';
import { Transport } from '@nestjs/microservices/enums/transport.enum';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'search';

  const logger = new Logger('SearchBootstrap');
  const rmqUrl = process.env.RABBITMQ_URL ?? 'amqp://localhost:5672';
  const queue = process.env.SEARCH_QUEUE ?? 'search_queue';
  // create a microservice using RMQ transport
  const app = await NestFactory.createMicroservice(SearchModule, {
    transport: Transport.RMQ,
    options: {
      urls: [rmqUrl],
      queue: queue,
      queueOptions: {
        durable: false,
      },
    },
  });
  app.enableShutdownHooks();
  await app.listen();
  logger.log(`Search microservice (RMQ) listening on ${queue} via ${rmqUrl}`);
}
bootstrap();
