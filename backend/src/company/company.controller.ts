import { Controller, Get, Post, Query, Param, Body, Put, Delete, HttpCode, HttpStatus, HttpException, NotFoundException, ParseUUIDPipe } from '@nestjs/common';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { CompanyService } from './company.service';
import type { UUID } from 'crypto';

@Controller('company')
export class CompanyController {
    constructor(private companyService: CompanyService) {

    }
    // GET /company
    @Get()
    findAll() {
        return this.companyService.findAll();
    }
    
 
    // GET /company:Id
    @Get(':id')
    findOne(@Param('id') id: string) {
        try {
            return this.companyService.fineOne(id);
            // throw new NotFoundException()
        } catch(err) {
            throw new NotFoundException(err.message)
        }
    }

    // GET POST / company
    @Post()
    createOne(@Body() createCompanyDto: CreateCompanyDto) {
        return this.companyService.createOne(createCompanyDto)
    }

    // PUT /company/:id-
    @Put(":id")
    update(
        @Param('id') id: string,
        @Body() updateCompanyDto: UpdateCompanyDto
    ) {
        return {
            id,
            ...updateCompanyDto
        }
    }


    // DELETE /company/:id
    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string) {

    }
}