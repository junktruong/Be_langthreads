import { container } from 'tsyringe';
import { PrismaClient } from '@prisma/client';
import { UserRepository } from '../../domain/repositories/user-repo';
import { PrismaUserRepository } from '../../infrastructure/persistence/repositories/prisma-user-repo';
import { UserService } from '../../api/v1/usecases/user.service';
import { UserController } from '../../api/v1/controllers/user.controller';
import { EventBus, SimpleEventBus } from '@/domain/services/event-bus';

// Thêm các import liên quan đến Auth
import { AuthRepository } from '../../domain/repositories/auth-repo';
import { PrismaAuthRepository } from '../../infrastructure/persistence/repositories/prisma-auth-repo';
import { AuthService } from '../../api/v1/usecases/auth.service';
import { AuthController } from '../../api/v1/controllers/auth.controller';

export function registerDependencies(c = container) {
    c.registerInstance(PrismaClient, new PrismaClient());

    // User
    c.register<UserRepository>('UserRepository', { useClass: PrismaUserRepository });
    c.register(UserService, { useClass: UserService });
    c.register(UserController, { useClass: UserController });

    // Auth
    c.register<AuthRepository>('AuthRepository', { useClass: PrismaAuthRepository });
    c.register(AuthService, { useClass: AuthService });
    c.register(AuthController, { useClass: AuthController });

    // Event bus
    c.register<EventBus>('EventBus', { useClass: SimpleEventBus });
}
