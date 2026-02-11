import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('todo_message')
export class Curd {
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @Column()
    message:string;
}
