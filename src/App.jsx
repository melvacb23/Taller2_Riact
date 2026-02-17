import './App.css' 
import Variables from "./Variables"
import Edad from "./Edad"
import Estado from "./Estado"
import Arreglo_Productos from './Arreglo_Productos'
import Arreglo_Productos2 from './Arreglo_Productos2'
import Saludo_Usuario from './Saludo_Usuario'
import Perfil from './Perfil'
import Logeo_Rol from './Logeo_Rol'
import Arreglo_Notificaciones from './Arreglo_Notificaciones'
import Arreglo_Usuarios from './Arreglo_Usuarios'


function App() {


  return (
    
      <div>
        <Variables></Variables>
        <Edad></Edad>
        <Estado></Estado>
        <Arreglo_Productos></Arreglo_Productos>
        <Arreglo_Productos2></Arreglo_Productos2>
        <Saludo_Usuario mensaje="Hola" nombre="Juan"></Saludo_Usuario>
        <Saludo_Usuario mensaje="Buenos días" nombre="María"></Saludo_Usuario>
        <Saludo_Usuario mensaje="Hasta mañana" nombre="Pedro"></Saludo_Usuario>
        <Perfil nombre="Ana" edad="25" ciudad="Madrid"></Perfil>
        <Perfil nombre="Luis" edad="30" ciudad=""></Perfil>
        <Logeo_Rol></Logeo_Rol>
        <Arreglo_Notificaciones></Arreglo_Notificaciones>
        <Arreglo_Usuarios></Arreglo_Usuarios>
        
      </div>
      
  )
}

export default App
