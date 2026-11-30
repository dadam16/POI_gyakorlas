import { IsNumber, IsString, MinLength } from "class-validator";

export class CreatePoisDto {
    @IsString()
    @MinLength(3)
    name:string;

    @IsNumber()
    latitude:number;

    @IsNumber()
     longitude: number;
    
    typeId:number;
    townId:number;
}
