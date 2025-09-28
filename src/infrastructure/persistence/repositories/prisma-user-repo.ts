import { UserRepository } from '@/domain/repositories/user-repo';
import { User } from '@/domain/entities/user';
import { PrismaClient } from '@prisma/client';
import { injectable } from 'tsyringe';


/**
 * Repository triển khai thao tác với bảng user qua Prisma ORM
 */
@injectable()
export class PrismaUserRepository implements UserRepository {
  /**
   * Khởi tạo repository với PrismaClient
   * @param prisma PrismaClient instance
   */
  constructor(private prisma: PrismaClient) { }


  /**
   * Tìm user theo id
   * @param id User id
   * @returns User hoặc null nếu không tìm thấy
   */
  async findById(id: string): Promise<User | null> {
    const u: any = await this.prisma.user.findUnique({ where: { id } });
    return u ? new User(u.id, u.email, u.name) : null;
  }


  /**
   * Tìm user theo email
   * @param email Email user
   * @returns User hoặc null nếu không tìm thấy
   */
  async findByEmail(email: string): Promise<User | null> {
    const u = await this.prisma.user.findUnique({ where: { email } });
    return u ? new User(u.id, u.email || "email", u.username || "username") : null;
  }

  /**
   * Lưu user mới vào database
   * @param user User cần lưu
   * @returns User đã lưu
   */
  async save(user: User): Promise<User> {
    const u = await this.prisma.user.create({
      data: { id: user.id, email: user.email, username: user.username }
    });
    return new User(u.id, u.email || "email", u.username || "username");
  }
  /**
   * Lấy tất cả user
   * @returns Danh sách user
   */
  async findAll(): Promise<User[]> {
    const users = await this.prisma.user.findMany();
    return users.map((u: any) => new User(u.id, u.email, u.username));
  }

  /**
   * Xóa user theo id
   * @param id User id
   */
  async delete(id: string): Promise<void> {
    await this.prisma.user.delete({ where: { id } });
  }

  /**
   * Lọc user theo điều kiện filter
   * @param filter Điều kiện lọc (email, username, ...)
   * @returns Danh sách user phù hợp
   */
  async filter(filter: Partial<User>): Promise<User[]> {
    // Chỉ lọc theo các trường có trong filter
    const users = await this.prisma.user.findMany({ where: { ...filter } });
    return users.map((u: any) => new User(u.id, u.email, u.username));
  }
}
