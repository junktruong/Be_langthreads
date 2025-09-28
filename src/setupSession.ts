import fastifySession from '@fastify/session';
import fastifyCookie from '@fastify/cookie';
import { FastifyInstance } from 'fastify';

export function setupSession(app: FastifyInstance) {
    app.register(fastifyCookie);
    app.register(fastifySession, {
        secret: 'your-secret-key-should-be-long-and-random',
        cookie: { secure: false }, // set secure: true in production with HTTPS
        saveUninitialized: false,
    });
}
