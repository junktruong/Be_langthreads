import { User } from '../entities/user';
import { SignUpDTO } from '@/api/v1/dto/sign-up.dto';
import { UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

export class AuthFactory {
    static async createUser(dto: SignUpDTO): Promise<User> {
        const passwordHash = await bcrypt.hash(dto.password, 10);
        return new User(
            '', // id sẽ được sinh ở tầng repository hoặc service
            dto.username,
            dto.email,
            passwordHash,
            undefined,
            undefined,
            UserRole.user,
            false,
            undefined,
            BigInt(0),
            0,
            {},
            new Date(),
            new Date(),
            undefined
        );
    }
}
