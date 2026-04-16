import {
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { UserRole } from '@prisma/client';
import * as bcrypt from 'bcrypt';

/** Cost factor for bcrypt. 12 is the industry sweet-spot: ~300 ms on modern
 *  hardware — slow enough to frustrate brute-force, fast enough for UX. */
const BCRYPT_SALT_ROUNDS = 12;

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Creates a new user scoped to the caller's company.
   *
   * @param dto       - Validated input from the controller
   * @param companyId - Taken from the authenticated JWT, NOT from the request body
   * @returns         - Serializable user object (no passwordHash)
   */
  async create(dto: CreateUserDto, companyId: string): Promise<UserResponseDto> {
    // 1. Reject duplicate emails up-front with a clear 409 — don't let the DB
    //    throw a raw unique-constraint error that leaks implementation details.
    const existing = await this.prisma.user.findUnique({
      where: { email: dto.email },
      select: { id: true }, // minimal projection — we only need to know it exists
    });

    if (existing) {
      throw new ConflictException('A user with this email already exists');
    }

    // 2. Hash the password — NEVER store plain text.
    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_SALT_ROUNDS);

    // 3. Persist.
    try {
      const user = await this.prisma.user.create({
        data: {
          companyId,
          email: dto.email, // already lowercased + trimmed by the DTO transform
          passwordHash,
          firstName: dto.firstName,
          lastName: dto.lastName,
          role: dto.role ?? UserRole.VIEWER,
        },
      });

      this.logger.log(`User created: id=${user.id} company=${companyId}`);

      // 4. Return a sanitized DTO — passwordHash is @Exclude()'d by the
      //    ClassSerializerInterceptor, but we construct UserResponseDto here
      //    as an extra safety net so callers can't accidentally spread the raw entity.
      return new UserResponseDto(user);
    } catch (error) {
      // Prisma unique-constraint race condition (extremely rare after the check above)
      if ((error as { code?: string }).code === 'P2002') {
        throw new ConflictException('A user with this email already exists');
      }

      this.logger.error('Failed to create user', (error as Error).stack);
      throw new InternalServerErrorException('Could not create user');
    }
  }
}