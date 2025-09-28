import { IsEmail, IsNotEmpty } from 'class-validator';

export class UpdateUserDTO {
    @IsNotEmpty()
    username!: string;

    @IsEmail()
    email!: string;

    password?: string;

    avatar_url?: string;

    bio?: string;

    role?: string;

    is_vip?: boolean;

    vip_expires_at?: Date;

    points?: bigint;

    streak?: number;

    metadata?: Record<string, any>;

    deleted_at?: Date;
}
