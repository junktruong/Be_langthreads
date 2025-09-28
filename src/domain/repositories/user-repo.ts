import { User } from '../entities/user';


/**
 * Interface cho repository thao tác với user entity
 */
export interface UserRepository {
    /**
     * Tìm user theo id
     * @param id User id
     * @returns User hoặc null nếu không tìm thấy
     */
    findById(id: string): Promise<User | null>;

    /**
     * Tìm user theo email
     * @param email Email user
     * @returns User hoặc null nếu không tìm thấy
     */
    findByEmail(email: string): Promise<User | null>;

    /**
     * Lưu user vào database
     * @param user User cần lưu
     * @returns User đã lưu
     */
    save(user: User): Promise<User>;

    /**
     * Lấy tất cả user
     * @returns Danh sách user
     */
    findAll(): Promise<User[]>;

    /**
     * Xóa user theo id
     * @param id User id
     */
    delete(id: string): Promise<void>;

    /**
     * Lọc user theo điều kiện
     * @param filter Điều kiện lọc (theo thuộc tính User)
     * @returns Danh sách user phù hợp
     */
    filter(filter: Partial<User>): Promise<User[]>;
}
