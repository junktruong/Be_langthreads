import { FastifyReply, FastifyRequest } from 'fastify';
import { inject, injectable } from 'tsyringe';
import { AuthService } from '../usecases/auth.service';
import { SignUpDTO } from '../dto/sign-up.dto';
import { SignInDTO } from '../dto/sign-in.dto';

/**
 * Controller xử lý các request liên quan đến xác thực (auth)
 */
@injectable()
export class AuthController {
    constructor(@inject(AuthService) private authService: AuthService) { }

    /**
     * Đăng ký tài khoản bằng email/password
     */
    async signUp(req: FastifyRequest<{ Body: SignUpDTO }>, reply: FastifyReply) {
        const user = await this.authService.signUp(req.body, req, reply);
        return reply.status(201).send(user);
    }

    /**
     * Đăng nhập bằng email/password
     */
    async signIn(req: FastifyRequest<{ Body: SignInDTO }>, reply: FastifyReply) {
        const session = await this.authService.signIn(req.body, req, reply);
        return reply.send(session);
    }

    /**
     * Đăng nhập bằng Google
     */
    async googleSignIn(req: FastifyRequest, reply: FastifyReply) {
        const session = await this.authService.googleSignIn(req, reply);
        return reply.send(session);
    }

    /**
     * Đăng xuất
     */
    async signOut(req: FastifyRequest, reply: FastifyReply) {
        await this.authService.signOut(req, reply);
        return reply.status(204).send();
    }
}
