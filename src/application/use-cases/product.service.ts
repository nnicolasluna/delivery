
import { Injectable, Inject } from '@nestjs/common';
import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { CreateProductDto } from '../dtos/create-product.dto';
import { UpdateProductDto } from '../dtos/update-product.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProductService {
    constructor(
        @Inject('ProductRepository') private readonly productRepository: ProductRepository,
    ) { }

    async create(createProductDto: CreateProductDto): Promise<Product> {
        const newProduct = new Product(
            uuidv4(),
            createProductDto.merchantId,
            createProductDto.nombre,
            createProductDto.descripcion,
            createProductDto.precio,
            createProductDto.estaDisponible ?? true,
            new Date(),
            createProductDto.imagenUrl,
        );

        return this.productRepository.create(newProduct);
    }

    async findAll(): Promise<Product[]> {
        return this.productRepository.findAll();
    }

    async findById(id: string): Promise<Product | null> {
        return this.productRepository.findById(id);
    }

    async findByMerchantId(merchantId: string): Promise<Product[]> {
        return this.productRepository.findByMerchantId(merchantId);
    }

    async findAvailableByMerchantId(merchantId: string): Promise<Product[]> {
        return this.productRepository.findAvailableByMerchantId(merchantId);
    }

    async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
        return this.productRepository.update(id, updateProductDto);
    }

    async delete(id: string): Promise<void> {
        return this.productRepository.delete(id);
    }
}
