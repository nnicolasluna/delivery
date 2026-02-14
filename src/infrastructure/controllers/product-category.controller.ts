
import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ProductCategoryService } from '../../application/use-cases/product-category.service';
import { CreateProductCategoryDto } from '../../application/dtos/create-product-category.dto';
import { UpdateProductCategoryDto } from '../../application/dtos/update-product-category.dto';
import { ProductCategory } from '../../domain/entities/product-category.entity';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Product Categories')
@Controller('product-categories')
export class ProductCategoryController {
    constructor(private readonly productCategoryService: ProductCategoryService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new product category' })
    async create(@Body() createProductCategoryDto: CreateProductCategoryDto): Promise<ProductCategory> {
        return this.productCategoryService.create(createProductCategoryDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all product categories or filter by merchant ID' })
    @ApiQuery({ name: 'merchantId', required: false })
    async findAll(@Query('merchantId') merchantId?: string): Promise<ProductCategory[]> {
        if (merchantId) {
            return this.productCategoryService.findByMerchantId(merchantId);
        }
        return this.productCategoryService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get product category by ID' })
    async findById(@Param('id') id: string): Promise<ProductCategory | null> {
        return this.productCategoryService.findById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a product category' })
    async update(
        @Param('id') id: string,
        @Body() updateProductCategoryDto: UpdateProductCategoryDto,
    ): Promise<ProductCategory> {
        return this.productCategoryService.update(id, updateProductCategoryDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a product category' })
    async delete(@Param('id') id: string): Promise<void> {
        return this.productCategoryService.delete(id);
    }
}
