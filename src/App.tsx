import { useState } from 'react'
import type { ChangeEvent } from 'react'
import type {TodoForm, Todo} from './interfaces/Form'


  const App = () => {

  
  
 //Estado para el formulario
  const [formulario, setFormulario] =
                    useState<TodoForm>({
                      titulo: '',
                      prioridad: 'Baja'
                    })
  const[listaTodo , setListaTodo] = 
                useState<Todo[]>([])


  // funcion para tratar el form
  const inputChange = (event:ChangeEvent<HTMLInputElement> |
                            ChangeEvent<HTMLSelectElement>) => {
    //separar:nombre del control valor en dos variables.
    const {name , value } = event.target
  

    //asignar los valores del formulario al estado:

    //operador spread: separar un objeto (form )
    setFormulario({
      ...formulario,
      [name] : value

    })
  }

//function para tratar el submit
  const envioForm=(event:any) => {
    //  quitar el comportamiento por defecto del form submit
    event.preventDefault()

    //establecer el atributo: completada a la tarea del Formulario
    const Tarea: Todo = {
      //UUID: es un tipo de dato ID unico y niversal
      id: crypto.randomUUID(),
      ...formulario,
        completada: false
    }
    //spread: separar cada todo en el arreglo, volverlo a unir en otro arreglo pero en el nuevo TODO 
    setListaTodo([...listaTodo , Tarea])
    //cambiar el estado del formulario a vacio
    setFormulario({
      titulo: "",
      prioridad: "Baja"
    })
  }

  return (
    <>
  
    {/*el formulario para registro del nuevo todo*/}
   <section>
  <h2 style={{
    textAlign: 'center',
    color: '#020202',
    marginBottom: '20px'
  }}>
    Registro de nueva tarea
  </h2>

  <form 
    onSubmit={envioForm} 
    style={{
      width: '400px',
      margin: '0 auto',
      padding: '25px',
      backgroundColor: '#199bd8',
      borderRadius: '20px',
      boxShadow: '9 15px 20px rgba(3, 3, 3, 0.2)'
    }}
  >

    {/* un div por cada control de form */}
    <div style={{
      marginBottom: '15px'
    }}>

      {/* cada control tendra un label y un input */}
      <label 
        style={{
          display: 'block',
          marginBottom: '5px',
          fontWeight: 'bold',
          color: "#ffffff"
        }}
      >
        Titulo:
      </label>

      <input 
        type="text" 
        id="titulo"
        placeholder="p.ej revisar el github"
        name="titulo"
        onChange={inputChange}
        value={formulario.titulo}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid hsl(0, 16%, 10%)',
          borderRadius: '5px',
          boxSizing: 'border-box'
        }}
      />
    </div>

    <div style={{
      marginBottom: '20px'
    }}>

      <label 
        htmlFor="prioridad"
        style={{
          display: 'block',
          marginBottom: '5px',
          fontWeight: 'bold',
          color: "#ffffff"
        }}
      >
        Prioridad:
      </label>

      <select 
        id="prioridad"
        name="prioridad"
        onChange={inputChange}
        value={formulario.prioridad}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          backgroundColor: 'white'
        }}
      >
        <option value="Alta">Alta</option>
        <option value="Media">Media</option>
        <option value="Baja">Baja</option>
      </select>
    </div>

    <div>
      <button 
        type="submit"
        style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#152341',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          fontSize: '16px',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        Crear ToDo
      </button>
    </div>

  </form>
</section>
        <section>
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
                  listaTodo.map((todo: Todo)=>(
                    <tr>
                        <td>{ todo.id }</td>
                        <td>{ todo.titulo }</td>
                        <td>{ todo.prioridad }</td>
                        {/*
                          oprador ternario: ?:
                        */}
                        <td>{ (todo.completada) ===true ? 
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
                  ))
                }
              </tbody>
              <tfoot></tfoot>
            </table>
    </section>
  
    </>
  )
}

export default App
