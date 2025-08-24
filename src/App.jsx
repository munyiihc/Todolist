import React, { useState } from "react";
import "./index.css";


// Importamos los robots gigantes con animación
import RobotTachadorMega from "./components/RobotTachador";
import RobotEliminadorMega from "./components/RobotEliminador";

function App() {
  // Estado de tareas: cada tarea tiene texto y si está completada
  const [tareas, setTareas] = useState([]);
  // Estado del input de nueva tarea
  const [nuevaTarea, setNuevaTarea] = useState("");
  // Índice de la tarea sobre la que se está pasando el ratón
  const [hoverIndex, setHoverIndex] = useState(null);

  // Estado para mostrar el robot tachador y su posición
  const [posTachador, setPosTachador] = useState(null);
  const [mostrarTachador, setMostrarTachador] = useState(false);

  // Estado para mostrar el robot eliminador y su posición
  const [posEliminador, setPosEliminador] = useState(null);
  const [mostrarEliminador, setMostrarEliminador] = useState(false);

  // Función para actualizar el input de la nueva tarea
  const manejarCambio = (e) => setNuevaTarea(e.target.value);

  // Función para añadir la tarea al presionar Enter
  const manejarEnter = (e) => {
    if (e.key === "Enter" && nuevaTarea.trim() !== "") {
      setTareas([...tareas, { texto: nuevaTarea.trim(), completada: false }]);
      setNuevaTarea(""); // Limpiamos el input
    }
  };

  // Función para alternar si una tarea está completada
  const alternarCompletada = (indice) => {
    setTareas(
      tareas.map((t, i) =>
        i === indice ? { ...t, completada: !t.completada } : t
      )
    );
  };

  // Función para eliminar una tarea
  const eliminarTarea = (indice) =>
    setTareas(tareas.filter((_, i) => i !== indice));

  // Calculamos cuántas tareas pendientes hay
  const tareasPendientes = tareas.filter((t) => !t.completada).length;

  // Función para animar el robot tachador al marcar tarea
  const animarTachador = (indice) => {
    const li = document.getElementById(`tarea-${indice}`);
    if (!li) return;

    // Obtenemos posición de la tarea
    const rect = li.getBoundingClientRect();
    setPosTachador({ left: rect.left + window.scrollX - 100, top: rect.top + window.scrollY - 300 });
    setMostrarTachador(true); // Mostramos el robot

    // Después de la animación, marcamos la tarea como completada y ocultamos el robot
    setTimeout(() => {
      alternarCompletada(indice);
      setMostrarTachador(false);
    }, 600);
  };

  // Función para animar el robot eliminador al borrar tarea
  const animarEliminador = (indice) => {
    const li = document.getElementById(`tarea-${indice}`);
    if (!li) return;

    // Obtenemos posición de la tarea
    const rect = li.getBoundingClientRect();
    setPosEliminador({ left: rect.left + window.scrollX - 150, top: rect.top + window.scrollY - 300 });
    setMostrarEliminador(true); // Mostramos el robot

    // Después de la animación, eliminamos la tarea y ocultamos el robot
    setTimeout(() => {
      eliminarTarea(indice);
      setMostrarEliminador(false);
    }, 800);
  };

  return (
    
    <div className="contenedor-principal">
      {/* Libreta holográfica */}
      <div className="libreta-holografica">
        <h1 className="titulo-libreta">Lista de Tareas</h1>

        {/* Input para añadir nueva tarea */}
        <input
          type="text"
          placeholder="Añade una tarea y presiona Enter"
          value={nuevaTarea}
          onChange={manejarCambio}
          onKeyDown={manejarEnter}
          className="input-libreta"
        />

        {/* Contador de tareas pendientes */}
        <div className="contador-tareas">
          {tareasPendientes === 0
            ? "No hay tareas pendientes"
            : tareasPendientes === 1
            ? "1 tarea pendiente"
            : `${tareasPendientes} tareas pendientes`}
        </div>

        {/* Lista de tareas */}
        <ul className="lista-tareas">
          {tareas.length === 0 ? (
            <li className="sin-tareas">No hay tareas, añadir tareas</li>
          ) : (
            tareas.map((tarea, i) => (
              <li
                key={i}
                id={`tarea-${i}`} // ID para posicionar robots
                className="tarea"
                onMouseEnter={() => setHoverIndex(i)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                {/* Texto de la tarea, al pulsar llama a animar el tachador */}
                <span
                  className={`texto-tarea ${tarea.completada ? "completada" : ""}`}
                  onClick={() => animarTachador(i)}
                >
                  {tarea.texto}
                </span>

                {/* Botón eliminar visible solo al pasar el ratón */}
                {hoverIndex === i && (
                  <button
                    className="btn-eliminar"
                    onClick={() => animarEliminador(i)}
                  >
                    X
                  </button>
                )}
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Robot tachador */}
      {mostrarTachador && posTachador && (
      <RobotTachadorMega
        style={{
          position: "absolute",
          left: 250, // a la izquierda
          top: 250
        }}
      />
    )}

    {mostrarEliminador && posEliminador && (
      <RobotEliminadorMega
        style={{
          position: "absolute",
          right: 250, // a la derecha
          top: 250
        }}
      />
    )}

    </div>
    
  );
}

export default App;
