import { User } from '../entities/user';

export interface AuthRepository {
    // Có thể mở rộng cho các provider khác ngoài password/google
    findByProviderAccount(provider: string, providerAccountId: string): Promise<User | null>;
    saveProviderAccount(userId: string, provider: string, providerAccountId: string, email?: string): Promise<void>;
}
