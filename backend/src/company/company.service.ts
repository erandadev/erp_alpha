import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto'
import { CreateCompanyDto } from './dto/create-company.dto';
import { PrismaService } from '../prisma/prisma.service';
import "dotenv/config";

@Injectable()
export class CompanyService {
      constructor(private prisma: PrismaService) {}

    private companies = [
        // {
        //     id: "1",
        //     leagal_name: "Biseka Pvt Ltd",
        //     short_code: "BIS",
        //     phone_number: "94768978541",
        //     registred_address: "No 06, Sri maaha vihara road, Kalubowaila, Dehiwala",
        //     br_number: "PV568936",
        //     tin_number: "565668715",
        //     created_at: "",
        //     created_by: ""
        // },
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
    ]

    findAll() {
        // return this.companies
        return this.prisma.company.findMany()
    }

    fineOne(id: string) {
        const matchingCompany = this.companies.find(coompany => coompany.id == id)
        
        if(matchingCompany) return matchingCompany 

        throw new Error(`Company with ${id} not found.`)
    }

    createOne(createCompanyDto: CreateCompanyDto) {
        const createdCompany = {
            
            ...createCompanyDto
        }

        // this.companies.push(createdCompany)
        // return createdCompany

        // return this.prisma.company.create(createdCompany)
    }

    
}
