import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CompanyService } from './company.service';
export declare class CompanyController {
    private companyService;
    constructor(companyService: CompanyService);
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
    findOne(id: string): {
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
    update(id: string, updateCompanyDto: UpdateCompanyDto): {
        leagal_name: string;
        short_code: string;
        phone_number: string;
        id: string;
    };
    remove(id: string): void;
}
