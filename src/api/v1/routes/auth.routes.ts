import { FastifyInstance } from 'fastify';
import { container } from 'tsyringe';
import { AuthController } from '../controllers/auth.controller';

/**
 * Register authentication routes
 */
export async function registerAuthRoutes(app: FastifyInstance) {
    const controller = container.resolve(AuthController);

    /**
     * Register new account
     * POST /v1/auth/signup
     */
    app.post('/v1/auth/signup', controller.signUp.bind(controller));

    /**
     * Sign in with email/password
     * POST /v1/auth/signin
     */
    app.post('/v1/auth/signin', controller.signIn.bind(controller));

    /**
     * Sign in with Google (redirect to Google)
     * GET /v1/auth/google
     */
    app.get('/v1/auth/google',
        (req, reply) => (app as any).passport.authenticate('google', { scope: ['profile', 'email'] })(req, reply)
    );

    /**
     * Google callback
     * GET /v1/auth/google/callback
     */
    app.get('/v1/auth/google/callback',
        (req, reply) => (app as any).passport.authenticate('google', { session: true }, (err: any, user: any) => {
            if (err || !user) return reply.status(401).send({ error: 'Google login failed' });
            // Đăng nhập thành công, user đã có trong req.user
            (req.session as any).userId = user.id;
            return reply.send({ user });
        })(req, reply)
    );

    /**
     * Sign out
     * POST /v1/auth/signout
     */
    app.post('/v1/auth/signout', controller.signOut.bind(controller));
}
