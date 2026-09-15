import {useState, 
        useEffect
} from 'react'
import ListUsers from '../../components/users/ListUsers'
import FormUser from '../../components/users/FormUser'
import type { IUser, Rol } from '../../interfaces/users/IUser'
import { getAllUsers, createUsers } from '../../services/UserService'

const UserPage = () => {
    //crear un estado del listado de usuarios
    const [listaUsers,
            setlistaUsers
    ] = useState<IUser[]>([])

     const addUser = async(nombre: string, email: string, rol: Rol) => {
        const nuevoUsuario = await createUsers(nombre, email, rol)

        setlistaUsers([
            ...listaUsers,
            nuevoUsuario
        ])
    }

    //useEffect: hook: método para controlar el ciclo de vida del componente
      //Controlar lo que pase cuando se carga el componente(App) por primera vez
    useEffect(() => {
        const consultar = async() => {
        //llame al servicio para traer datos
        const datos = await getAllUsers()
        //cargar el estado con los datos traidos
        setlistaUsers(datos)
        }
        consultar()
    }, [])
    
  return (
    <>
        <FormUser addUser={addUser} />
        <ListUsers u={listaUsers}/>
    </>
  )
}

export default UserPage