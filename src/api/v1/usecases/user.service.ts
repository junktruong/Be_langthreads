import { injectable, inject } from 'tsyringe';
import { UserRepository } from '@/domain/repositories/user-repo';
import { User } from '@/domain/entities/user';
import { AppError } from '@/core/errors';
import { CreateUserDTO } from '../dto/create-user.dto';
import { EventBus } from '@/domain/services/event-bus';
import { UserFactory } from '@/domain/factories/user-factory';
import { UserCreatedEvent } from '@/domain/events/user-created.event';
import { UpdateUserDTO } from '../dto/update-user.dto';

/**
 * Service xử lý logic nghiệp vụ liên quan đến user
 */
@injectable()
export class UserService {
  constructor(
    @inject('UserRepository') private userRepo: UserRepository,
    @inject('EventBus') private eventBus: EventBus
  ) { }

  /**
   * Tạo user mới
   * @param dto Thông tin user
   * @returns User đã tạo
   */
  async createUser(dto: CreateUserDTO): Promise<User> {
    const exists = await this.userRepo.findByEmail(dto.email);
    if (exists) throw new AppError('Email already exists', 409);


    const user = await UserFactory.create({
      username: dto.username,
      email: dto.email,
      password: dto.password,
    });
    const saved = await this.userRepo.save(user);

    this.eventBus.publish(new UserCreatedEvent(saved));

    return saved;
  }

  /**
   * Lấy user theo id
   * @param id User id
   * @returns User nếu tìm thấy, lỗi nếu không
   */
  async getUserById(id: string): Promise<User> {
    const user = await this.userRepo.findById(id);
    if (!user) throw new AppError('User not found', 404);
    return user;
  }

  /**
   * Lấy tất cả user
   * @returns Danh sách user
   */
  async getAllUsers(): Promise<User[]> {
    // Giả sử UserRepository có phương thức findAll
    if (typeof (this.userRepo as any).findAll === 'function') {
      return await (this.userRepo as any).findAll();
    }
    throw new AppError('Not implemented', 501);
  }

  /**
   * Cập nhật thông tin user
   * @param id User id
   * @param dto Thông tin cập nhật
   * @returns User đã cập nhật
   */
  async updateUser(id: string, dto: UpdateUserDTO): Promise<User> {
    const user = await this.userRepo.findById(id);
    if (!user) throw new AppError('User not found', 404);
    const updatedUser = await UserFactory.update(user, dto);
    return await this.userRepo.save(updatedUser);
  }

  /**
   * Xóa user theo id
   * @param id User id
   */
  async deleteUser(id: string): Promise<void> {
    // Giả sử UserRepository có phương thức delete
    if (typeof (this.userRepo as any).delete === 'function') {
      await (this.userRepo as any).delete(id);
      return;
    }
    throw new AppError('Not implemented', 501);
  }

  /**
   * Lọc user theo điều kiện
   * @param filter Điều kiện lọc
   * @returns Danh sách user phù hợp
   */
  async filterUsers(filter: Partial<CreateUserDTO>): Promise<User[]> {
    // Giả sử UserRepository có phương thức filter
    if (typeof (this.userRepo as any).filter === 'function') {
      return await (this.userRepo as any).filter(filter);
    }
    throw new AppError('Not implemented', 501);
  }
}