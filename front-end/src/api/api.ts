import axios from "axios";
import { toast } from "react-toastify";

const axiosHeader = axios.create({
  baseURL: import.meta.env.VITE_API_ROUTE, // change to your API URL
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

export const getAllmessage = async () => {
  try {
    const responce = await axiosHeader.get("/curd");
    return responce?.data;
  } catch (error) {
    console.log(error);
  }
};

export const CreateMessage = async (message:string) => {
  try {
    console.log(message)
    const responce = await axiosHeader.post("/curd",{message:message});
    if(responce.status == 201){
      toast.success('message add successfull')
    }
    return responce?.data;
  } catch (error) {
    toast.error('message add failed')
    console.log(error);
  }
};


export const deleteMessage = async (id:string) => {
  try {
    console.log(id)
    const responce = await axiosHeader.delete(`/curd/${id}`);
    if(responce.status == 201){
      toast.success('message delete successfull')
    }
    return responce?.data;
  } catch (error) {
    toast.error('message add failed')
    console.log(error);
  }
};
