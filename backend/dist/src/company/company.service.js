"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CompanyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
require("dotenv/config");
let CompanyService = class CompanyService {
    constructor(prisma) {
        this.prisma = prisma;
        this.companies = [
            {
                id: "2",
                leagal_name: "Love and Lab Pvt Ltd",
                short_code: "LNL",
                phone_number: "947456214789",
                registred_address: "No 06, Sri maaha vihara road, Kalubowaila, Dehiwala",
                br_number: "PV5635656",
                tin_number: "789898989",
                created_at: "",
                created_by: ""
            },
        ];
    }
    findAll() {
        return this.prisma.company.findMany();
    }
    fineOne(id) {
        const matchingCompany = this.companies.find(coompany => coompany.id == id);
        if (matchingCompany)
            return matchingCompany;
        throw new Error(`Company with ${id} not found.`);
    }
    createOne(createCompanyDto) {
        const createdCompany = {
            ...createCompanyDto
        };
    }
};
exports.CompanyService = CompanyService;
exports.CompanyService = CompanyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CompanyService);
//# sourceMappingURL=company.service.js.map