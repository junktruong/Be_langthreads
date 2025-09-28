import 'reflect-metadata';
import { createServer } from './server';
import { registerDependencies } from './shared/di/register';
import { container } from 'tsyringe';

async function bootstrap() {
    registerDependencies(container);
    const server = await createServer();
    await server.listen({ port: 8888, host: '0.0.0.0' });
}

bootstrap();
  