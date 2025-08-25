import React from "react"; // Importa React para poder usar JSX
import "./Ciborg.css";     // Importa la hoja de estilos específica del cíborg A

// Componente principal del cíborg A (castellano, recibe 'style' para posicionarlo)
export default function CiborgMega({ style }) { // Recibe la prop 'style' desde App para colocar el robot
  return ( // Devuelve el JSX a renderizar
    <div className="cib" style={style}> {/* Contenedor raíz con clase base y estilo inyectado */}
      <div className="esqueleto"> {/* Marco relativo para ubicar todas las piezas */}

        {/* ===== CABEZA ===== */}
        <div className="cabeza"> {/* Bloque principal de la cabeza */}
          <div className="craneo"> {/* Capa interior que hereda el borde de la cabeza */}
            <div className="placa-frontal"></div> {/* Placa metálica en la frente */}

            {/* Tornillos de la placa frontal */}
            <div className="tornillo si"></div> {/* Tornillo superior izquierda */}
            <div className="tornillo sd"></div> {/* Tornillo superior derecha */}
            <div className="tornillo ii"></div> {/* Tornillo inferior izquierda */}
            <div className="tornillo id"></div> {/* Tornillo inferior derecha */}

            {/* Ranuras en la frente (decorativas) */}
            <div className="ranura-frente g1" /> {/* Ranura 1 */}
            <div className="ranura-frente g2" /> {/* Ranura 2 */}

            {/* Ceja y cuencas (huecos) de los ojos */}
            <div className="ceja" /> {/* Ceja superior */}
            <div className="cuenca izq" /> {/* Hueco ojo izquierdo */}
            <div className="cuenca der" /> {/* Hueco ojo derecho */}

            {/* Ojos luminosos */}
            <div className="ojo izq" /> {/* Ojo izquierdo */}
            <div className="ojo der" /> {/* Ojo derecho */}

            {/* Repetimos ceja para grosor/relieve adicional */}
            <div className="ceja"></div> {/* Segunda capa de ceja */}

            {/* Rasgos faciales */}
            <div className="nariz"></div> {/* Nariz */}
            <div className="mejilla izq"></div> {/* Pómulo izquierdo */}
            <div className="mejilla der"></div> {/* Pómulo derecho */}
          </div>

          {/* Módulos laterales (sienes con LED) */}
          <div className="sien izq"><span className="ambar" /></div> {/* Sien izquierda con LED */}
          <div className="sien der"><span className="ambar" /></div> {/* Sien derecha con LED */}

          {/* Mandíbula inferior y puerto en el mentón */}
          <div className="mandibula" /> {/* Mandíbula */}
          <div className="puerto-menton" /> {/* Conector/puerto en el mentón */}
        </div>

        {/* ===== TRONCO ===== */}
        <div className="torso"> {/* Contenedor general del torso */}
          {/* Pectorales (cada uno con un núcleo luminoso) */}
          <div className="pectoral izq"><span className="nucleo" /></div> {/* Pectoral izquierdo */}
          <div className="pectoral der"><span className="nucleo" /></div> {/* Pectoral derecho */}

          {/* Esternón con panel luminoso central */}
          <div className="esternon"> {/* Esternón */}
            <div className="placa-frontal-pecho"></div> {/* Panel luminoso del pecho */}
          </div>

          {/* Abdomen con tres rejillas de ventilación */}
          <div className="abdomen"> {/* Abdomen */}
            <span className="rejilla r1" /> {/* Rejilla superior */}
            <span className="rejilla r2" /> {/* Rejilla inferior */}
            <span className="rejilla r3" /> {/* Rejilla central inferior */}
          </div>

          {/* Pelvis y segunda serie de tornillos estructurales */}
          <div className="pelvis" /> {/* Pelvis */}
          <div className="tornillo si2"></div> {/* Tornillo superior izq pelvis */}
          <div className="tornillo sd2"></div> {/* Tornillo superior der pelvis */}
          <div className="tornillo ii2"></div> {/* Tornillo inferior izq abdomen */}
          <div className="tornillo id2"></div> {/* Tornillo inferior der abdomen */}
        </div>

        {/* ===== BRAZOS ===== */}
        <div className="brazo izq"> {/* Brazo izquierdo */}
          <div className="brazo-superior"></div> {/* Segmento superior */}
          <div className="codo"><span className="nucleo-brazo" /></div> {/* Codo con núcleo */}
          <div className="antebrazo"></div> {/* Antebrazo */}
          <div className="mano"></div> {/* Mano */}
        </div>
        <div className="brazo der"> {/* Brazo derecho */}
          <div className="brazo-superior"></div> {/* Segmento superior */}
          <div className="codo"><span className="nucleo-brazo" /></div> {/* Codo con núcleo */}
          <div className="antebrazo"></div> {/* Antebrazo */}
          <div className="mano"></div> {/* Mano */}
        </div>

        {/* ===== PIERNAS ===== */}
        <div className="pierna izq"> {/* Pierna izquierda */}
          <div className="muslo"></div> {/* Muslo */}
          <div className="rodilla"><span className="nucleo-pierna" /></div> {/* Rodilla con núcleo */}
          <div className="espinilla"></div> {/* Espinilla */}
          <div className="pie"></div> {/* Pie */}
        </div>
        <div className="pierna der"> {/* Pierna derecha */}
          <div className="muslo"></div> {/* Muslo */}
          <div className="rodilla"><span className="nucleo-pierna" /></div> {/* Rodilla con núcleo */}
          <div className="espinilla"></div> {/* Espinilla */}
          <div className="pie"></div> {/* Pie */}
        </div>
      </div>
    </div>
  );
}
