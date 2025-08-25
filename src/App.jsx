// Importamos React y useState para manejar estados
import React, { useState } from "react";
// Importamos los estilos principales
import "./index.css";

// Importamos los robots gigantes con animación
import Ciborg from "./components/CiborgMega.jsx";    // Robot tachador (verde)
import Ciborg1 from "./components/Ciborg1Mega.jsx"; // Robot eliminador (rojo)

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

  // === Utilidad: calcula una posición visible para el robot con escala y límites ===
  function calcularPosRobot(rect, lado = "izq") {
    const escala = 0.8;                 // misma escala que usamos en el estilo
    const ancho = 280 * escala;         // ancho real del robot escalado
    const alto  = 620 * escala;         // alto real del robot escalado

    let left, top;

    if (lado === "izq") {
      // Tachador (verde): a la izquierda del item
      left = rect.left - (ancho * 0.60);
      top  = rect.top  - (alto  * 0.42);
    } else {
      // Eliminador (rojo): a la derecha del item
      left = rect.right - (ancho * 0.40);
      top  = rect.top   - (alto  * 0.42);
    }

    // Limita para que el robot nunca se salga de la pantalla
    const margen = 8;
    const maxLeft = window.innerWidth  - ancho - margen;
    const maxTop  = window.innerHeight - alto  - margen;

    left = Math.max(margen, Math.min(left, maxLeft));
    top  = Math.max(margen, Math.min(top,  maxTop));

    return { left, top };
  }

  // ===== ANIMACIÓN TACHAR (verde) =====
  const animarTachador = (indice) => {
    const li = document.getElementById(`tarea-${indice}`);
    if (!li) return;

    const rect = li.getBoundingClientRect();        // posición del elemento
    const pos = calcularPosRobot(rect, "izq");      // calcula la posición ideal
    setPosTachador(pos);                            // guardamos coordenadas
    setMostrarTachador(true);                       // mostramos el robot

    setTimeout(() => {
      alternarCompletada(indice);                   // tachamos la tarea
      setMostrarTachador(false);                    // ocultamos el robot
    }, 600);
  };

  // ===== ANIMACIÓN ELIMINAR (rojo) =====
  const animarEliminador = (indice) => {
    const li = document.getElementById(`tarea-${indice}`);
    if (!li) return;

    const rect = li.getBoundingClientRect();        // posición del elemento
    const pos = calcularPosRobot(rect, "der");      // calcula la posición ideal
    setPosEliminador(pos);                          // guardamos coordenadas
    setMostrarEliminador(true);                     // mostramos el robot

    setTimeout(() => {
      eliminarTarea(indice);                        // eliminamos la tarea
      setMostrarEliminador(false);                  // ocultamos el robot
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

      {/* Robot tachador (verde) */}
      {mostrarTachador && posTachador && (
        <Ciborg
          style={{
            position: "fixed",
            top: posTachador.top,
            left:250,
            transform: "scale(0.8)",
            transformOrigin: "top left",
            pointerEvents: "none",
            zIndex: 1000,
          }}
        />
      )}

      {/* Robot eliminador (rojo) */}
      {mostrarEliminador && posEliminador && (
        <Ciborg1
          style={{
            position: "fixed",
            left:250,
            top: posEliminador.top,
            transform: "scale(0.8)",
            transformOrigin: "top left",
            pointerEvents: "none",
            zIndex: 1000,
          }}
        />
      )}
    </div>
  );
}

export default App;
