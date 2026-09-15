import {  Routes,
          Route,
          NavLink,
          Navigate
      } from 'react-router-dom'
import TodoPage from './pages/todos/TodoPage'
import UserPage from './pages/users/UserPage'


const App = () => {

  return(
    //Bloque de navegacion global
    //flex mueve los elementos al horizontal
    <>
    <nav style={{ display: "flex", 
                  gap: "10px", 
                  paddingBottom: "30px",
                  paddingTop: "30px",
                  backgroundColor: "aqua"
                   }}> 
        <NavLink to="/todos"> 
          Tareas
        </NavLink>
        <NavLink to="/users"> 
          User
        </NavLink>
    </nav>
    <hr />
    <main>
      <Routes> //agrupa los componentes en react
          <Route 
            path='/todos'
            element={<TodoPage/>}
          />
          <Route
            path='/users'
            element={<UserPage/>}
          />
      </Routes>
    </main>
    </>

  )

}

export default App
