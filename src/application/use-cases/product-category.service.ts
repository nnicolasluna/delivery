
import { Injectable, Inject } from '@nestjs/common';
import { ProductCategory } from '../../domain/entities/product-category.entity';
import { ProductCategoryRepository } from '../../domain/repositories/product-category.repository';
import { CreateProductCategoryDto } from '../dtos/create-product-category.dto';
import { UpdateProductCategoryDto } from '../dtos/update-product-category.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProductCategoryService {
    constructor(
        @Inject('ProductCategoryRepository') private readonly productCategoryRepository: ProductCategoryRepository,
    ) { }

    async create(createProductCategoryDto: CreateProductCategoryDto): Promise<ProductCategory> {
        const newCategory = new ProductCategory(
            uuidv4(),
            createProductCategoryDto.merchantId,
            createProductCategoryDto.nombre,
            new Date(),
        );

        return this.productCategoryRepository.create(newCategory);
    }

    async findAll(): Promise<ProductCategory[]> {
        return this.productCategoryRepository.findAll();
    }

    async findById(id: string): Promise<ProductCategory | null> {
        return this.productCategoryRepository.findById(id);
    }

    async findByMerchantId(merchantId: string): Promise<ProductCategory[]> {
        return this.productCategoryRepository.findByMerchantId(merchantId);
    }

    async update(id: string, updateProductCategoryDto: UpdateProductCategoryDto): Promise<ProductCategory> {
        return this.productCategoryRepository.update(id, updateProductCategoryDto);
    }

    async delete(id: string): Promise<void> {
        return this.productCategoryRepository.delete(id);
    }
}
