import { useState } from 'react'
import type { ChangeEvent } from 'react'
import type {TodoForm, Todo} from './interfaces/Form'


  const App = () => {

  /*datos internos del componente */
  // Enaganchar(hook) la variable contador a el componente
  // useState: Hook que permite crear Un Estado (variable reactiva)
  const[contador , setContador] 
                = useState<Number>(10)
  
 //Estado para el formulario
  const [formulario, setFormulario] =
                    useState<TodoForm>({
                      Titulo: '',
                      Prioridad: 'Baja'
                    })
  const[listaTodo , setListaTodo] = 
                useState<Todo[]>([])

/*funcion para incrementar la variable */
const incrementar =() => {
  //funcion del State para modificar o asignar valor al estado
  //para evitar la perdida del dato
  //se trabaja con una funcion reductora
  //prev: tomar el dato anterior del estado
  setContador((prev) => (prev + 1))

}
const decrementar = () => {
  setContador((prev) => (prev - 1))
}

  // funcion para tratar el form
  const inputChange = (event:ChangeEvent<HTMLInputElement> |
                            ChangeEvent<HTMLSelectElement>) => {
    //separar:nombre del control valor en dos variables.
    const {name , value } = event.target
    console.log(`${name} - ${value}`)

    //asignar los valores del formulario al estado:

    //operador spread: separar un objeto (form )
    setFormulario({
      ...formulario,
      [name] : value

    })
  }

//function para tratar el submit
  const envioForm=(event:any) => {
    event.preventDefault()

    //establecer el atributo: completada a la tarea del Formulario
    const Tarea: Todo = {
      ...formulario,
        completada: false
    }
    //spread: separar cada todo en el arreglo, volverlo a unir en otro arreglo pero en el nuevo TODO 
    setListaTodo([...listaTodo , Tarea])
  
  }
  return (
    <>
    <div>Mis quehaceres</div>
    <p>{contador}</p>
    <button onClick={incrementar}>Incrementar contador</button>
    <button onClick={decrementar}>Decrementar contador</button>
    {/*el formulario para registro del nuevo todo*/}
    <section>
      <h2>Registro de nueva tarea</h2>
      <form onSubmit={envioForm}>
        {/*un div por cada control de form */}
        <div>
          {/*cada control tendra un label y un input*/}
          <label>Titulo: </label>
          <input 
                type="text" 
                id= "Titulo"
                placeholder='p.ej revisar el github'
                name='Titulo'
                onChange={ inputChange }

          />
        </div>
        <div>
          <label htmlFor=''>Prioridad: </label>
          <select 
            id="Prioridad"
            name='Prioridad'
            onChange={
              inputChange
            }    
          >
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
          </select>
        </div>
        <div>
          <button type='submit'>
            Crear ToDo
          </button>
        </div>
      </form>
    </section>
  
    </>
  )
}

export default App
