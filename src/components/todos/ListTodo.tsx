
import type { Todo } from '../../interfaces/todos/Form'
import ItemTodo from './ItemTodo'

interface ListTodoProps{
    TodoLista:Todo[]
}
 
/*ListTodo: va a mostrar la lista de tareas: viene del papá(App.tsx)
 y llega aqui
el hijo por medio de un prop */

/*Recibir lista de tareas */
function ListTodo({TodoLista}:ListTodoProps) {
  return (
    <section>
        {/*@por hacer: cortar y pegar la tabla de tareas*/}
            <h1> Mis Tareas </h1>
            <table className='blueTable'>
              <thead>
                <tr>
                  <th>id</th>
                  <th>titulo</th>
                  <th>prioridad</th>
                  <th>completada</th>
                </tr>
              </thead>
              <tbody>
                {
                  TodoLista.map((todo: Todo)=>(
                    <ItemTodo t={todo}/>
                  ))
                }
              </tbody>
              <tfoot></tfoot>
            </table>
      </section>
  )
}

export default ListTodo