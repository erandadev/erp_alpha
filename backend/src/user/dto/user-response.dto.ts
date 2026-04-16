import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { UserRole } from '@prisma/client';

/**
 * Shape of every User response.
 * The ClassSerializerInterceptor (applied globally or at controller level)
 * will drop any @Exclude() field before the response is sent.
 */
export class UserResponseDto {
  @ApiProperty() @Expose() id: number;
  @ApiProperty() @Expose() companyId: string;
  @ApiProperty() @Expose() email: string;
  @ApiProperty() @Expose() firstName: string;
  @ApiProperty() @Expose() lastName: string;
  @ApiProperty({ enum: UserRole }) @Expose() role: UserRole;
  @ApiProperty() @Expose() isActive: boolean;
  @ApiProperty({ nullable: true }) @Expose() lastLoginAt: Date | null;
  @ApiProperty() @Expose() createdAt: Date;
  @ApiProperty() @Expose() updatedAt: Date;

  /** Never exposed — excluded from every serialized response. */
  @Exclude()
  passwordHash: string;

  constructor(partial: Partial<UserResponseDto>) {
    Object.assign(this, partial);
  }
}