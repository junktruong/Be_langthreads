import { AuthRepository } from '@/domain/repositories/auth-repo';
import { User } from '@/domain/entities/user';
import { PrismaClient } from '@prisma/client';
import { injectable } from 'tsyringe';

/**
 * Prisma implementation for AuthRepository
 */
@injectable()
export class PrismaAuthRepository implements AuthRepository {
    constructor(private prisma: PrismaClient) { }

    /**
     * Find user by provider and provider account id (e.g. for Google login)
     * @param provider Provider name (e.g. 'google')
     * @param providerAccountId Provider account id
     * @returns User or null if not found
     */
    async findByProviderAccount(provider: string, providerAccountId: string): Promise<User | null> {
        const account = await this.prisma.account.findUnique({
            where: {
                provider_provider_account_id: {
                    provider,
                    provider_account_id: providerAccountId,
                },
            },
            include: { user: true },
        });
        if (!account || !account.user) return null;
        const u = account.user;
        return new User(
            u.id,
            u.username,
            u.email || "email",
            u.password_hash || "email",
            u.avatar_url || "",
            u.bio || "",
            u.role,
            u.is_vip,
            u.vip_expires_at || undefined,
            BigInt(u.points),
            u.streak,
            (typeof u.metadata === 'object' && u.metadata !== null ? u.metadata : undefined),
            u.created_at,
            u.updated_at,
            u.deleted_at || undefined
        );
    }

    /**
     * Save provider account for a user (e.g. after Google login)
     * @param userId User id
     * @param provider Provider name
     * @param providerAccountId Provider account id
     * @param email Email (optional)
     */
    async saveProviderAccount(userId: string, provider: string, providerAccountId: string, email?: string): Promise<void> {
        await this.prisma.account.upsert({
            where: {
                provider_provider_account_id: {
                    provider,
                    provider_account_id: providerAccountId,
                },
            },
            update: {
                user_id: userId,
                email,
            },
            create: {
                user_id: userId,
                provider,
                provider_account_id: providerAccountId,
                email,
            },
        });
    }
}
