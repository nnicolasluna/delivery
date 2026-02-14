
import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ProductService } from '../../application/use-cases/product.service';
import { CreateProductDto } from '../../application/dtos/create-product.dto';
import { UpdateProductDto } from '../../application/dtos/update-product.dto';
import { Product } from '../../domain/entities/product.entity';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';

@ApiTags('Products')
@Controller('products')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new product' })
    async create(@Body() createProductDto: CreateProductDto): Promise<Product> {
        return this.productService.create(createProductDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all products or filter by merchant ID' })
    @ApiQuery({ name: 'merchantId', required: false })
    @ApiQuery({ name: 'available', required: false, type: Boolean })
    async findAll(
        @Query('merchantId') merchantId?: string,
        @Query('available') available?: string,
    ): Promise<Product[]> {
        if (merchantId) {
            if (available === 'true') {
                return this.productService.findAvailableByMerchantId(merchantId);
            }
            return this.productService.findByMerchantId(merchantId);
        }
        return this.productService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get product by ID' })
    async findById(@Param('id') id: string): Promise<Product | null> {
        return this.productService.findById(id);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a product' })
    async update(
        @Param('id') id: string,
        @Body() updateProductDto: UpdateProductDto,
    ): Promise<Product> {
        return this.productService.update(id, updateProductDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a product' })
    async delete(@Param('id') id: string): Promise<void> {
        return this.productService.delete(id);
    }
}
