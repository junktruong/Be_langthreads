import pino from 'pino';
import type { FastifyBaseLogger } from 'fastify';

const pinoLogger = pino({
  transport: { target: 'pino-pretty', options: { colorize: true } }
});

export const logger = pinoLogger as unknown as FastifyBaseLogger;
