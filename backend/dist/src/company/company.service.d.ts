import { CreateCompanyDto } from './dto/create-company.dto';
import { PrismaService } from '../prisma/prisma.service';
import "dotenv/config";
export declare class CompanyService {
    private prisma;
    constructor(prisma: PrismaService);
    private companies;
    findAll(): import("../../generated/prisma/internal/prismaNamespace").PrismaPromise<{
        id: number;
        leagalName: string;
        shortCode: string;
        phoneNumber: string;
        regisredAddress: string;
        brNumber: string;
        tinNumber: string;
        createdAt: Date;
        createdById: number;
        updatedById: number | null;
    }[]>;
    fineOne(id: string): {
        id: string;
        leagal_name: string;
        short_code: string;
        phone_number: string;
        registred_address: string;
        br_number: string;
        tin_number: string;
        created_at: string;
        created_by: string;
    };
    createOne(createCompanyDto: CreateCompanyDto): void;
}
