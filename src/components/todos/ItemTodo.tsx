import React from 'react'
import type { Todo } from '../../interfaces/todos/Form'

interface ItemTodoProps{
    t: Todo

}

function ItemTodo({t} : ItemTodoProps) {
  return (
    <tr>
                        <td>{ t.id }</td>
                        <td>{ t.titulo }</td>
                        <td>{ t.prioridad }</td>
                        {/*
                          oprador ternario: ?:
                        */}
                        <td>{ (t.completada) ===true ? 
                                         <span style ={ 
                                                        { 
                                                          color:"rgb(58, 88, 172)", 
                                                          backgroundColor:"aqua" 
                                                        }
                                                      }>si</span> :
                                         <span style ={{ color: "rgb(92, 70, 187)", backgroundColor:"aqua" }}>
                                          no 
                                         </span>
                            }</td>
                    </tr>
  )
}

export default ItemTodo