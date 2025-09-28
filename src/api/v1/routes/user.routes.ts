import { FastifyInstance } from 'fastify';
import { container } from 'tsyringe';
import { UserController } from '../controllers/user.controller';


/**
 * Đăng ký các route cho user
 */
export async function registerRoutes(app: FastifyInstance) {
    const controller = container.resolve(UserController);

    /**
     * Tạo user mới
     * POST /v1/users
     */
    app.post('/v1/users', controller.create.bind(controller));

    /**
     * Lấy tất cả user
     * GET /v1/users
     */
    app.get('/v1/users', controller.getAll.bind(controller));

    /**
     * Lọc user theo điều kiện filter
     * GET /v1/users/filter
     */
    app.get('/v1/users/filter', controller.filter.bind(controller));

    /**
     * Lấy user theo id
     * GET /v1/users/:id
     */
    app.get('/v1/users/:id', controller.getById.bind(controller));

    /**
     * Cập nhật user
     * PUT /v1/users/:id
     */
    app.put('/v1/users/:id', controller.update.bind(controller));

    /**
     * Xóa user theo id
     * DELETE /v1/users/:id
     */
    app.delete('/v1/users/:id', controller.delete.bind(controller));
}
