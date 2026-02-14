
import { Injectable, Inject } from '@nestjs/common';
import { Courier } from '../../domain/entities/courier.entity';
import { CourierRepository } from '../../domain/repositories/courier.repository';
import { CreateCourierDto } from '../dtos/create-courier.dto';
import { UpdateCourierDto } from '../dtos/update-courier.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class CourierService {
    constructor(
        @Inject('CourierRepository') private readonly courierRepository: CourierRepository,
    ) { }

    async create(createCourierDto: CreateCourierDto): Promise<Courier> {
        const newCourier = new Courier(
            uuidv4(),
            createCourierDto.userId,
            createCourierDto.tipoVehiculo,
            createCourierDto.placa,
            createCourierDto.estaDisponible ?? true,
            new Date(),
            createCourierDto.latActual,
            createCourierDto.lngActual,
        );

        return this.courierRepository.create(newCourier);
    }

    async findAll(): Promise<Courier[]> {
        return this.courierRepository.findAll();
    }

    async findById(id: string): Promise<Courier | null> {
        return this.courierRepository.findById(id);
    }

    async findByUserId(userId: string): Promise<Courier | null> {
        return this.courierRepository.findByUserId(userId);
    }

    async findAvailable(): Promise<Courier[]> {
        return this.courierRepository.findAvailable();
    }

    async updateLocation(id: string, lat: number, lng: number): Promise<Courier> {
        return this.courierRepository.updateLocation(id, lat, lng);
    }

    async updateAvailability(id: string, available: boolean): Promise<Courier> {
        return this.courierRepository.updateAvailability(id, available);
    }

    async update(id: string, updateCourierDto: UpdateCourierDto): Promise<Courier> {
        return this.courierRepository.update(id, updateCourierDto);
    }

    async delete(id: string): Promise<void> {
        return this.courierRepository.delete(id);
    }
}
