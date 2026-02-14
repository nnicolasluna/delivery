
import { Body, Controller, Delete, Get, Param, Patch, Post, Put } from '@nestjs/common';
import { CourierService } from '../../application/use-cases/courier.service';
import { CreateCourierDto } from '../../application/dtos/create-courier.dto';
import { UpdateCourierDto } from '../../application/dtos/update-courier.dto';
import { Courier } from '../../domain/entities/courier.entity';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Couriers')
@Controller('couriers')
export class CourierController {
    constructor(private readonly courierService: CourierService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new courier' })
    async create(@Body() createCourierDto: CreateCourierDto): Promise<Courier> {
        return this.courierService.create(createCourierDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all couriers' })
    async findAll(): Promise<Courier[]> {
        return this.courierService.findAll();
    }

    @Get('available')
    @ApiOperation({ summary: 'Get all available couriers' })
    async findAvailable(): Promise<Courier[]> {
        return this.courierService.findAvailable();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get courier by ID' })
    async findById(@Param('id') id: string): Promise<Courier | null> {
        return this.courierService.findById(id);
    }

    @Get('user/:userId')
    @ApiOperation({ summary: 'Get courier by user ID' })
    async findByUserId(@Param('userId') userId: string): Promise<Courier | null> {
        return this.courierService.findByUserId(userId);
    }

    @Patch(':id/location')
    @ApiOperation({ summary: 'Update courier location' })
    async updateLocation(
        @Param('id') id: string,
        @Body() body: { lat: number; lng: number },
    ): Promise<Courier> {
        return this.courierService.updateLocation(id, body.lat, body.lng);
    }

    @Patch(':id/availability')
    @ApiOperation({ summary: 'Update courier availability' })
    async updateAvailability(
        @Param('id') id: string,
        @Body() body: { available: boolean },
    ): Promise<Courier> {
        return this.courierService.updateAvailability(id, body.available);
    }

    @Put(':id')
    @ApiOperation({ summary: 'Update a courier' })
    async update(
        @Param('id') id: string,
        @Body() updateCourierDto: UpdateCourierDto,
    ): Promise<Courier> {
        return this.courierService.update(id, updateCourierDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a courier' })
    async delete(@Param('id') id: string): Promise<void> {
        return this.courierService.delete(id);
    }
}
