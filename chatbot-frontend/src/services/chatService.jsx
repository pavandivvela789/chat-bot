import axios from "axios";

const API_URL= "http://localhost:8080/api/ollama";

export const sendMessage=async(message)=>{
    const response=await axios.get(`${API_URL}/${message}`)
    return response.data;
}