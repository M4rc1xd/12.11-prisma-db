import {IsInt, IsString} from 'class-validator';

export class createPoiType {
    @IsInt()
    id: number;
    @IsString()
    name: string;
}