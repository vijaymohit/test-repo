import { PartialType } from '@nestjs/mapped-types';
import { CreateCurdDto } from './create-curd.dto';
import {   IsString } from 'class-validator';

export class UpdateCurdDto extends PartialType(CreateCurdDto) {
    @IsString()
    id:string

    @IsString()
    message:string
}
