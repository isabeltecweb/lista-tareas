//1. IMPORTAMOS LA MEMORIA : 'useState' para recordar datos
import { useState } from "react";

import './App.css';
function App() {
  
  //Zona de memoria (ESTADOS)

  //Memoria 1 : Lo que el usuario escribe en el input Ahora mismo
  //Empieza con un texto vacio
  const [textoInput, setTextoInput] = useState("");
  //Memoria 2 : La lista oficial de tareas guardadas
  //Empieza conmo un array vacio []
  const [ListaTareas, setListaTareas] = useState([])

  //Zona Lógica
  const manejarClick = () =>{
    //Seguridad: Si el input está vacío o solo tiene espacios
    if(textoInput.trim() === "") return;
    //MAGIA REACT: Cogemos la lista vieja (...listaTareas y la pegamos)
    setListaTareas([...ListaTareas, textoInput]);
    // Limpiamso el input dejándolo vacío para la siguiente tarea
    setTextoInput("");
  };

  // Zona Visual (Lo que ve el Usuario)
  return(
    <main className="contenedor-app">
      <h1>Entrenamiento de Memoria</h1>
      {/*ZONA DE ENTRADA DE DATOS */}
      <div className="caja-formulario">
        <input
          type="text"
          placeholder="Escribe una tarea..."
          value={textoInput} // conectamos el input a la Memoria 1
          //Cada pulsacion de tecla actualiza la memoria
          onChange={(e)=> setTextoInput(e.target.value)}
        />
        <button onClick={manejarClick}>Añadir Tarea</button>
      </div>
        {/* ZONA DE SALIDA (LA IMPRESORA) */}
        <ul className="caja-lista">
          {/* Si la lista está vacía. mostramos un mensaje amistoso*/}
          {ListaTareas === 0 ?(
            <p className="mensaje-vacío">No hay tareas. ¡Añade una!</p>
          ) : (
            // Usamos .map() para fabricar un <li> por cada tarea guardada
            ListaTareas.map((tarea, indice) =>(
              <li key={indice} className="tarea-item">
                {tarea}
              </li>
            ))
          )}
        </ul>
    </main>
  );
}
export default App;