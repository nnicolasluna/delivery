
import { IsNotEmpty, IsString } from 'class-validator';

export class AssignCourierDto {
    @IsString()
    @IsNotEmpty()
    courierId: string;
}
