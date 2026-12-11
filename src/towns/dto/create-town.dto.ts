import { IsString, IsInt, IsNumber, MinLength, IsPositive } from 'class-validator';

export class CreateTownDto {
        @IsInt()
        id: number;
        @IsString()
        @MinLength(2)
        name: string;
        @IsNumber()
        @IsPositive()
        population: number;
        @IsNumber()
        area: number;
}
