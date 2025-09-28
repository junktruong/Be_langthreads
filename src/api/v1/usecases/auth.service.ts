import { injectable, inject } from 'tsyringe';
import { AuthRepository } from '@/domain/repositories/auth-repo';
import { UserRepository } from '@/domain/repositories/user-repo';
import { User } from '@/domain/entities/user';
import { SignUpDTO } from '../dto/sign-up.dto';
import { SignInDTO } from '../dto/sign-in.dto';
import { AppError } from '@/core/errors';
import { compare } from 'bcryptjs';
import { AuthFactory } from '@/domain/factories/auth-factory';
import { FastifyReply, FastifyRequest } from 'fastify';

@injectable()
export class AuthService {
    constructor(
        @inject('AuthRepository') private authRepo: AuthRepository,
        @inject('UserRepository') private userRepo: UserRepository
    ) { }

    /**
     * Đăng ký tài khoản mới
     */
    async signUp(dto: SignUpDTO, req: FastifyRequest, reply: FastifyReply): Promise<User> {
        const exists = await this.userRepo.findByEmail(dto.email);
        if (exists) throw new AppError('Email already exists', 409);
        const user = await AuthFactory.createUser(dto);
        const saved = await this.userRepo.save(user);
        // Tạo session
        (req.session as any).userId = saved.id;
        return saved;
    }

    /**
     * Đăng nhập bằng email/password
     */
    async signIn(dto: SignInDTO, req: FastifyRequest, reply: FastifyReply) {
        const user: User | null = await this.userRepo.findByEmail(dto.email);
        if (!user) throw new AppError('Invalid credentials', 401);
        const ok = await compare(dto.password, user.passwordHash || "");
        if (!ok) throw new AppError('Invalid credentials', 401);
        (req.session as any).userId = user.id;
        return { userId: user.id };
    }

    /**
     * Đăng nhập bằng Google
     */
    async googleSignIn(req: FastifyRequest, reply: FastifyReply) {
        // Giả sử đã có middleware xác thực Google, user info nằm trong req.user
        const user = (req as any).user as User;
        (req.session as any).userId = user.id;
        return { userId: user.id };
    }

    /**
     * Đăng xuất
     */
    async signOut(req: FastifyRequest, reply: FastifyReply) {
        await req.session.destroy();
    }
}
