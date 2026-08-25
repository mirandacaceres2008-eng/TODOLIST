import { useState } from 'react'

//subcomponentes
import ListTodo from './components/ListTodo'
import type { Priority, Todo } from './interfaces/Form'
import FormTodo from './components/FormTodo'


  const App = () => {

  const[listaTodo , setListaTodo] = 
                useState<Todo[]>([])

  //crear función para añadir nueva tarea a listaTodo 
  // pero de manera aislada, que no tenga nada que ver con el form
  //Necesita los atributos de la nueva tarea como parámetros
  const addToDo = ( titulo: string, 
                    prioridad: Priority ) => {
      //nueva tarea
      const Tarea: Todo = {
       //UUID: es un tipo de dato ID unico y niversal
       id: crypto.randomUUID(),
       titulo: titulo,
       prioridad: prioridad,
       completada: false
     }
     //poner la nueva tarea en la lista
     setListaTodo((prev) => [...prev , Tarea])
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

export default App
