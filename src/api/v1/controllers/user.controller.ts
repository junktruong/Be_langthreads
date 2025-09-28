import { FastifyReply, FastifyRequest } from 'fastify';
import { inject, injectable } from 'tsyringe';
import { UserService } from '../usecases/user.service';
import { CreateUserDTO } from '../dto/create-user.dto';
import { UpdateUserDTO } from '../dto/update-user.dto';

/**
 * Controller xử lý các request liên quan đến user
 */
@injectable()
export class UserController {
    constructor(@inject(UserService) private userService: UserService) { }

    /**
     * Tạo user mới
     */
    async create(req: FastifyRequest<{ Body: CreateUserDTO }>, reply: FastifyReply) {
        const user = await this.userService.createUser(req.body);
        return reply.status(201).send(user);
    }

    /**
     * Lấy user theo id
     */
    async getById(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        const user = await this.userService.getUserById(req.params.id);
        return reply.send(user);
    }

    /**
     * Lấy tất cả user
     */
    async getAll(req: FastifyRequest, reply: FastifyReply) {
        const users = await this.userService.getAllUsers();
        return reply.send(users);
    }

    /**
     * Cập nhật user
     */
    async update(req: FastifyRequest<{ Params: { id: string }; Body: UpdateUserDTO }>, reply: FastifyReply) {
        const updatedUser = await this.userService.updateUser(req.params.id, req.body);
        return reply.send(updatedUser);
    }

    /**
     * Xóa user theo id
     */
    async delete(req: FastifyRequest<{ Params: { id: string } }>, reply: FastifyReply) {
        await this.userService.deleteUser(req.params.id);
        return reply.status(204).send();
    }

    /**
     * Lọc user theo điều kiện filter
     */
    async filter(req: FastifyRequest, reply: FastifyReply) {
        // Lấy filter từ query string
        const filter = req.query as Partial<CreateUserDTO>;
        const users = await this.userService.filterUsers(filter);
        return reply.send(users);
    }


}
