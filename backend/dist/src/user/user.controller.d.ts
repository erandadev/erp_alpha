import { UserRole } from '@prisma/client';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
interface AuthenticatedRequest extends Request {
    user: {
        sub: number;
        companyId: string;
        role: UserRole;
    };
}
export declare class UserController {
    private readonly usersService;
    constructor(usersService: UsersService);
    create(dto: CreateUserDto, req: AuthenticatedRequest): Promise<UserResponseDto>;
}
export {};
