import {IsInt, IsString, IsNumber, MinLength, IsLongitude, IsLatitude} from 'class-validator';

export class CreatePoisDto {
        @IsInt()
        id: number;
        @IsString()
        @MinLength(3)
        name: string;
        @IsInt()
        typeId: number;
        @IsInt()
        townId: number;
        @IsNumber()
        @IsLatitude()
        latitude: number;
        @IsNumber()
        @IsLongitude()
        longitude: number;
}
