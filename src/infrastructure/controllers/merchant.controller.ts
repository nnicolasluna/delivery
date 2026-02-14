
import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { MerchantService } from '../../application/use-cases/merchant.service';
import { CreateMerchantDto } from '../../application/dtos/create-merchant.dto';
import { UpdateMerchantDto } from '../../application/dtos/update-merchant.dto';
import { Merchant } from '../../domain/entities/merchant.entity';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Merchants')
@Controller('merchants')
export class MerchantController {
    constructor(private readonly merchantService: MerchantService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new merchant' })
    async create(@Body() createMerchantDto: CreateMerchantDto): Promise<Merchant> {
        return this.merchantService.create(createMerchantDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all merchants or filter by category' })
    @ApiQuery({ name: 'categoria', required: false })
    async findAll(@Query('categoria') categoria?: string): Promise<Merchant[]> {
        if (categoria) {
            return this.merchantService.findByCategory(categoria);
        }
        return this.merchantService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get merchant by ID' })
    async findById(@Param('id') id: string): Promise<Merchant | null> {
        return this.merchantService.findById(id);
    }

    @Get('admin/:adminUserId')
    @ApiOperation({ summary: 'Get merchants by admin user ID' })
    async findByAdminUserId(@Param('adminUserId') adminUserId: string): Promise<Merchant[]> {
        return this.merchantService.findByAdminUserId(adminUserId);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a merchant' })
    async update(
        @Param('id') id: string,
        @Body() updateMerchantDto: UpdateMerchantDto,
    ): Promise<Merchant> {
        return this.merchantService.update(id, updateMerchantDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a merchant' })
    async delete(@Param('id') id: string): Promise<void> {
        return this.merchantService.delete(id);
    }
}
