import { IsString, MinLength } from "class-validator";

export class CreatePoiTypeDto {
    @IsString()
    @MinLength(2)
    type:string
}
