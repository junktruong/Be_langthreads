import { FastifyInstance } from 'fastify';
import fastifyPassport from '@fastify/passport';
import { Strategy as GoogleStrategy, Profile } from 'passport-google-oauth20';
import { UserRepository } from '@/domain/repositories/user-repo';
import { UserFactory } from '@/domain/factories/user-factory';
import { User } from '@/domain/entities/user';

export function setupGoogleStrategy(app: FastifyInstance, userRepo: UserRepository) {
    fastifyPassport.use(
        new GoogleStrategy(
            {
                clientID: process.env.GOOGLE_CLIENT_ID!,
                clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
                callbackURL: process.env.GOOGLE_CALLBACK_URL!,
            },
            async (accessToken: string, refreshToken: string, profile: Profile, done) => {
                try {
                    // Tìm user theo email
                    const email = profile.emails?.[0]?.value;
                    let user = email ? await userRepo.findByEmail(email) : null;
                    if (!user && email) {
                        // Nếu chưa có user thì tạo mới
                        user = await UserFactory.create({
                            username: profile.displayName || email.split('@')[0],
                            email,
                            password: Math.random().toString(36).slice(-8), // random password
                            avatar_url: profile.photos?.[0]?.value,
                        });
                        user = await userRepo.save(user);
                    }
                    return done(null, user ?? undefined);
                } catch (err) {
                    return done(err);
                }
            }
        )
    );

    app.register(fastifyPassport.initialize());
    app.register(fastifyPassport.secureSession());
}
