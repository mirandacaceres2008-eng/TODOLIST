//tipos de usuario
export type Rol = 'Admin' | 'Dev' //se ponen los roles que uno quiera

//Interface para el formulario
export interface IUserForm{
    nombre: string,
    email: string,
    rol: Rol
}

//Interface para el usuario a guardar
export interface IUser{
    id: string,
    nombre: string,
    email: string,
    rol: Rol
}