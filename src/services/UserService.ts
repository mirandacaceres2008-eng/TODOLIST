import axios from 'axios';

const API_URL = "http://localhost:3006/users"

export const getAllUsers = async() => {
    const  response = await axios.
                            get(API_URL)
    const data = await response.data
    return data 
}


export const createUsers = async(nombre: string, email: string, rol: string) => {
    const response = await axios.post(API_URL, {
        nombre: nombre,
        email: email,
        rol: rol
    })

    return response.data
}