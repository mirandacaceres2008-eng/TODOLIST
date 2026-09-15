import { useState } from 'react'
import type { ChangeEvent } from 'react'
import type { Priority, TodoForm } from '../../interfaces/todos/Form'

//interface en la cual definimos un prop funcion
interface FormTodoProps{
    addToDo: (titulo: string, prioridadd: Priority) =>void
}

function FormTodo({addToDo} :FormTodoProps) {

    //Estado para el formulario
    const [formulario, setFormulario] =
                        useState<TodoForm>({
                        titulo: '',
                        prioridad: 'Baja'
                        })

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
       addToDo(formulario.titulo,
               formulario.prioridad)
        //limpiar Form
       setFormulario({
            titulo: "",
            prioridad: "Baja"
       })
     }

    
  return (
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
      backgroundColor: '#5E3A8C',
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
  )
}

export default FormTodo