import { FastifyError, FastifyReply, FastifyRequest, FastifyInstance } from 'fastify';
import { AppError } from '../../core/errors';

export function errorHandler(
  this: FastifyInstance,
  error: FastifyError | AppError,
  request: FastifyRequest,
  reply: FastifyReply
) {
  if (error instanceof AppError) {
    return reply.status(error.statusCode).send({ message: error.message });
  }
  request.log.error(error);
  return reply.status(500).send({ message: 'Internal Server Error' });
}
