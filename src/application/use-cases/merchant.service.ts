
import { Injectable, Inject } from '@nestjs/common';
import { Merchant } from '../../domain/entities/merchant.entity';
import { MerchantRepository } from '../../domain/repositories/merchant.repository';
import { CreateMerchantDto } from '../dtos/create-merchant.dto';
import { UpdateMerchantDto } from '../dtos/update-merchant.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class MerchantService {
    constructor(
        @Inject('MerchantRepository') private readonly merchantRepository: MerchantRepository,
    ) { }

    async create(createMerchantDto: CreateMerchantDto): Promise<Merchant> {
        const newMerchant = new Merchant(
            uuidv4(),
            createMerchantDto.adminUserId,
            createMerchantDto.nombre,
            createMerchantDto.categoria,
            createMerchantDto.direccion,
            createMerchantDto.ubicacionLat,
            createMerchantDto.ubicacionLng,
            createMerchantDto.rating ?? 0.0,
            new Date(),
            createMerchantDto.configHorarios,
        );

        return this.merchantRepository.create(newMerchant);
    }

    async findAll(): Promise<Merchant[]> {
        return this.merchantRepository.findAll();
    }

    async findById(id: string): Promise<Merchant | null> {
        return this.merchantRepository.findById(id);
    }

    async findByCategory(categoria: string): Promise<Merchant[]> {
        return this.merchantRepository.findByCategory(categoria);
    }

    async findByAdminUserId(adminUserId: string): Promise<Merchant[]> {
        return this.merchantRepository.findByAdminUserId(adminUserId);
    }

    async update(id: string, updateMerchantDto: UpdateMerchantDto): Promise<Merchant> {
        return this.merchantRepository.update(id, updateMerchantDto);
    }

    async delete(id: string): Promise<void> {
        return this.merchantRepository.delete(id);
    }
}
