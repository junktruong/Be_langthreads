import Fastify, { FastifyInstance } from 'fastify';
import { registerRoutes } from '../api/v1/routes/user.routes';
import { registerAuthRoutes } from '../api/v1/routes/auth.routes';
import { setupGoogleStrategy } from '../config/googleStrategy';
import { container } from 'tsyringe';
import { UserRepository } from '../domain/repositories/user-repo';
import { errorHandler } from '../shared/middlewares/error-handler';
import { logger } from '../shared/logger';

export async function createServer(): Promise<FastifyInstance> {
    const app = Fastify({ logger });


    // Get userRepo from DI container
    const userRepo = container.resolve<UserRepository>('UserRepository');

    // Register Google Strategy
    setupGoogleStrategy(app, userRepo);

    // Register routes
    await registerRoutes(app);
    await registerAuthRoutes(app);

    // Error handler
    app.setErrorHandler(errorHandler);

    // Health check
    app.get('/health', async () => ({ status: 'ok' }));

    return app;
}
