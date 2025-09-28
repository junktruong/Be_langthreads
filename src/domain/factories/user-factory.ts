
import { User } from '../entities/user';
import { UserRole } from '@prisma/client';
import bcrypt from 'bcryptjs';

function reverseString(str: string): string {
  return str.split('').reverse().join('');
}

function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export class UserFactory {
  /**
   * Hash mật khẩu an toàn
   */
  private static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(10);
    return bcrypt.hash(password, salt);
  }

  /**
   * Tạo user với đầy đủ trường, id duy nhất dựa trên username và email
   */
  static async create({
    username,
    email,
    password,
    avatar_url = "",
    bio = "",
    role = UserRole.user,
    is_vip = false,
    vip_expires_at,
    points = BigInt(0),
    streak = 0,
    metadata = {},
    created_at = new Date(),
    updated_at = new Date(),
    deleted_at
  }: {
    username: string,
    email: string,
    password: string,
    avatar_url?: string,
    bio?: string,
    role?: UserRole,
    is_vip?: boolean,
    vip_expires_at?: Date,
    points?: bigint,
    streak?: number,
    metadata?: Record<string, any>,
    created_at?: Date,
    updated_at?: Date,
    deleted_at?: Date
  }): Promise<User> {
    if (!email.includes('@')) throw new Error('Invalid email');

    const id = reverseString(username) + reverseString(email) + simpleHash(username + email);
    const password_hash = await this.hashPassword(password);

    return new User(
      id,
      username,
      email,
      password_hash,
      avatar_url,
      bio,
      role,
      is_vip,
      vip_expires_at,
      points,
      streak,
      metadata,
      created_at,
      updated_at,
      deleted_at
    );
  }
  /**
 * Cập nhật user với đầy đủ thuộc tính, hash lại mật khẩu nếu có
 */
  static async update(user: User, dto: {
    username?: string,
    email?: string,
    password?: string,
    avatar_url?: string,
    bio?: string,
    role?: UserRole | string,
    is_vip?: boolean,
    vip_expires_at?: Date,
    points?: bigint,
    streak?: number,
    metadata?: Record<string, any>,
    deleted_at?: Date
  }): Promise<User> {
    const passwordHash = dto.password ? await this.hashPassword(dto.password) : user.passwordHash;
    return new User(
      user.id,
      dto.username ?? user.username,
      dto.email ?? user.email,
      passwordHash,
      dto.avatar_url ?? user.avatarUrl,
      dto.bio ?? user.bio,
      (dto.role as UserRole) ?? user.role,
      dto.is_vip ?? user.isVip,
      dto.vip_expires_at ?? user.vipExpiresAt,
      dto.points ?? user.points,
      dto.streak ?? user.streak,
      dto.metadata ?? user.metadata,
      user.createdAt,
      new Date(),
      dto.deleted_at ?? user.deletedAt
    );
  }
}
