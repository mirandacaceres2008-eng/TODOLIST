//los servicios controlan operaciones de logica de negocio (CRUD)
//se hace una funcion por cada operacion (de la letra de CRUD)

import axios from "axios"
import type { Todo } from "../interfaces/todos/Form"

//1. consultar los todos
export const consultarTodosFetch = async() => {
    //se puede utilizar una dependencia para realizar operaciones asyncronas
    //fetch
    const response = await fetch("http://localhost:3006/todos")
    //extraemos los datos del response
    const datos = await response.json()
    return datos
}
//1.1 Consultar los Todos con axios
export const consultarTodosAxios = async() => {
    //se puede utilizar una dependencia para realizar operaciones asyncronas
    //axios
    const response = await axios.get("http://localhost:3006/todos")
    //extraemos los datos del response
    const datos = await response.data
    return datos
}


//2. crear un todo Fetch
export const crearTodoFetch = async(t: Todo) => {
    const response = await fetch("http://localhost:3006/todos",{
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(t)
    })
    const datos = await response.json()
    return datos
}

//2.2 crear un todo Axios
export const crearTodoAxios = async(t: Todo) => {
    const response = await axios.post("http://localhost:3006/todos",
        t
    )
    return response.data
}


 //crear un objeto tarea
//  const nuevoTodo: Todo ={
//     titulo: "Ejemplo 2000",
//     prioridad: "Alta",
//     completada: false,
//     id: "1000"
//  }
// crearTodoFetch(nuevoTodo)

