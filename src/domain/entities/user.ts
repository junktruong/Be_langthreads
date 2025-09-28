import { UserRole } from "@prisma/client";

export class User {
    constructor(
    public readonly id: string,
    public username: string,
    public email?: string,
    public passwordHash?: string,
    public avatarUrl?: string,
    public bio?: string,
    public role: UserRole = UserRole.user,
    public isVip: boolean = false,
    public vipExpiresAt?: Date,
    public points: bigint = BigInt(0),
    public streak: number = 0,
    public metadata: Record<string, any> = {},
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
    public deletedAt?: Date,
    ) { }
}
