import { useState } from 'react'
import type { ChangeEvent } from 'react'
import type { Rol, IUserForm } from '../../interfaces/users/IUser'

//interface en la cual definimos un prop funcion 
interface FormUserProps{
    addUser: (nombre: string, email: string, rol: Rol) =>void
}

function FormUser({addUser} :FormUserProps) {

    //Estado para el formulario
    const [formulario, setFormulario] =
                        useState<IUserForm>({
                        nombre: '',
                        email: '',
                        rol: 'Dev'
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
       addUser(formulario.nombre,
               formulario.email,
               formulario.rol)
        //limpiar Form
       setFormulario({
            nombre: "",
            email: "",
            rol: "Dev"
       })
     }

    
  return (
       <section>
  <h2 style={{
    textAlign: 'center',
    color: '#020202',
    marginBottom: '20px'
  }}>
  
    Registro de nuevo usuario
  </h2>

  <form 
    onSubmit={envioForm}
    style={{
      width: '400px',
      margin: '0 auto',
      padding: '25px',
      backgroundColor: '#9B72CF',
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
        Nombre:
      </label>

      <input 
        type="text" 
        id="nombre"
        placeholder="p.ej Emily"
        name="nombre"
        onChange={inputChange}
        value={formulario.nombre}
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
        htmlFor="email"
        style={{
          display: 'block',
          marginBottom: '5px',
          fontWeight: 'bold',
          color: "#ffffff"
        }}
      >
        Email:
      </label>

      <input 
        type="email" 
        id="email"
        placeholder="p.ej usuario@gmail.com"
        name="email"
        onChange={inputChange}
        value={formulario.email}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          boxSizing: 'border-box'
        }}
      />
    </div>

    <div style={{
      marginBottom: '20px'
    }}>

      <label 
        htmlFor="rol"
        style={{
          display: 'block',
          marginBottom: '5px',
          fontWeight: 'bold',
          color: "#ffffff"
        }}
      >
        Rol:
      </label>

      <select 
        id="rol"
        name="rol"
        onChange={inputChange}
        value={formulario.rol}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          backgroundColor: 'white'
        }}
      >
        <option value="Admin">Admin</option>
        <option value="Dev">Dev</option>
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
        Crear Usuario
      </button>
    </div>

  </form>
</section>
  )
}

export default FormUser