import { IsString } from "class-validator";

export class CreateCurdDto {
   

    @IsString()
    message:string
    
}
