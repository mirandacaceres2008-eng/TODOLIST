import React from 'react'

import { useState, useEffect } from 'react'

//subcomponentes
import ListTodo from '../../components/todos/ListTodo'
import type { Priority, Todo } from '../../interfaces/todos/Form'
import FormTodo from '../../components/todos/FormTodo'
import { consultarTodosAxios, crearTodoAxios, crearTodoFetch } from '../../services/TodoService'


const TodoPage = () => { //componente

    const[listaTodo , setListaTodo] = 
                    useState<Todo[]>([])
  //useEffect: hook: método para controlar el ciclo de vida del componente
  //Controlar lo que pase cuando se carga el componente(App) por primera vez
    useEffect(() => {
        const consultar = async() => {
      //llame al servicio para traer datos
        const datos = await consultarTodosAxios()
      //cargar el estado con los datos traidos
        setListaTodo(datos)
    }
    consultar()
  }, [])

 //crear función para añadir nueva tarea a listaTodo 
  // pero de manera aislada, que no tenga nada que ver con el form
  //Necesita los atributos de la nueva tarea como parámetros
    const addToDo = async ( titulo: string, 
                    prioridad: Priority ) => {
      //nueva tarea
        const Tarea: Todo = {
       //UUID: es un tipo de dato ID unico y niversal
       id: crypto.randomUUID(),
       titulo: titulo,
       prioridad: prioridad,
       completada: false
     }

     //guardar el nuevo todo en la api 
     const nuevaData = await crearTodoAxios(Tarea)

     //poner la nueva tarea en la lista
     setListaTodo((prev) => [...prev , nuevaData])
  }

  return (
    <>
    {/*aquí se pone el subcomponente del formulario */}
    <FormTodo addToDo={addToDo}/>
  
    {/*el formulario para registro del nuevo todo*/}

      {/*aqui se pone el subcomponente ListTodo(tabla) */}
      <ListTodo TodoLista={listaTodo}/>
  
    </>
  )
}

export default TodoPage