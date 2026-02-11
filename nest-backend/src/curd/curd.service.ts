import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateCurdDto } from './dto/create-curd.dto';
import { UpdateCurdDto } from './dto/update-curd.dto';
import { Curd } from './entities/curd.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CurdService {
  constructor(
    @InjectRepository(Curd) private readonly CurdRepo: Repository<Curd>,
  ) {}
  async create(createCurdDto: CreateCurdDto) {
    const existingMessage = await this.CurdRepo.findOne({where:{
      message: createCurdDto.message,
    }});
    if(existingMessage) throw new BadRequestException('all ready exits');
    const responce = await this.CurdRepo.create(createCurdDto);
    return this.CurdRepo.save(responce);
  }

  async findAll() {
    return await this.CurdRepo.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} curd`;
  }

  async update(id: string, updateCurdDto: UpdateCurdDto) {
    const existingMessage = await this.CurdRepo.findOne({where:{id}});
    if(!existingMessage) throw new BadRequestException('not exits data');
    Object.assign(existingMessage,updateCurdDto)
    await this.CurdRepo.save()
    await this.CurdRepo.delete(id)
    return {message:'delete successfull'}
  }
  

  async remove(id: string) {
   const existingMessage = await this.CurdRepo.findOne({where:{id}});
    if(!existingMessage) throw new BadRequestException('not exits data');
    await this.CurdRepo.delete(id);
    return {message:'delete successfull'}
  }
}
