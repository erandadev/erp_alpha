import { UserRole } from '@prisma/client';
export declare class UserResponseDto {
    id: number;
    companyId: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    isActive: boolean;
    lastLoginAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    passwordHash: string;
    constructor(partial: Partial<UserResponseDto>);
}
