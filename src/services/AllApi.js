import { BaseUrl } from "./BaseUrl"
import commonApi from "./commonApi"

export const getTodo=async()=>{
    return await commonApi('GET',`${BaseUrl}/todo`,"")
}

export const createTodo=async(reqBody)=>{
    return await commonApi('POST',`${BaseUrl}/todo`,reqBody)
}

export const deleteTodo=async(id)=>{
    return await commonApi('DELETE',`${BaseUrl}/todo/${id}`,{})
}

export const editTodo=async(id,reqBody)=>{
    return await commonApi('PUT',`${BaseUrl}/todo/${id}`,reqBody)
} 