import { IsInt, IsString, MinLength } from "class-validator";

export class CreatePoitypeDto {
    @IsInt()
    id: number;
    @IsString()
    @MinLength(3)
    type: string;
}
