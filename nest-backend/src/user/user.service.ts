import { Injectable } from '@nestjs/common';
interface user  {
    id: number;
    name: string;
    email: string;
    age: number;
    role: string;
}
let data = [
  {
    id: 1,
    name: "Mohit Vijay",
    email: "mohit@example.com",
    age: 24,
    role: "admin",
  },
  {
    id: 2,
    name: "Amit Sharma",
    email: "amit@example.com",
    age: 26,
    role: "user",
  },
  {
    id: 3,
    name: "Priya Singh",
    email: "priya@example.com",
    age: 23,
    role: "user",
  },
  {
    id: 4,
    name: "Rahul Verma",
    email: "rahul@example.com",
    age: 28,
    role: "manager",
  },
  {
    id: 5,
    name: "Neha Patel",
    email: "neha@example.com",
    age: 22,
    role: "user",
  },
];

@Injectable()
export class UserService {
    getUser(){
        return data
    }

    getUserById(id:number){
        const user = data.find((item)=>item.id==id);
        return user;
    }

    CreateUser(userData){
        const newUser = {...userData};
        data.push(newUser);
        return {
            status:true,
            message:"New user create successfull",
            data:newUser
        }
    }

     UpdateUser(id,userData){
        const findUserId = data.findIndex((item)=>item.id == id);
        data[findUserId] = {...userData};
        return {
            status:true,
            message:"User update successfull",
            data:data[findUserId]
        }
    }
    UpdateUserRole(id,role){
        const findUserData = data.find((item)=>item.id == id);
        if(!findUserData){
            return {
                status:404,
                message:'User is not found'
            }
        }

        findUserData.role = role
        return {
            status:true,
            message:"Update user role successfull",
            data:findUserData
        }
    }

    deleteUser(id){
        const findUserData = data.find((item)=>item.id == id);
        if(!findUserData){
            return {
                status:404,
                message:'User is not found'
            }
        }
        const newData = data.splice(id,1)
        console.log(newData)
        data = data.filter((item)=>item.id !==id)
        return {
            status:true,
            message:"Delete user successfull",
            data:findUserData
        }
    }

}
