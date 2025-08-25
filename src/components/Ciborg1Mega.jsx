import React from "react"; // Importa React para JSX
import "./Ciborg1.css";    // Importa la hoja de estilos del cíborg B (naranja)

// Componente del segundo cíborg (castellano, recibe 'style' para posicionarlo)
export default function Ciborg1Mega({ style }) { // Recibe 'style' para controlar posición desde App
  return ( // Devuelve JSX a renderizar
    <div className="cib1" style={style}> {/* Contenedor raíz con clase base y estilo aplicado */}
      <div className="esqueleto"> {/* Marco relativo para las piezas */}

        {/* ===== CABEZA ===== */}
        <div className="cabeza"> {/* Bloque de cabeza */}
          <div className="craneo"> {/* Capa interna del cráneo */}
            <div className="placa-frontal"></div> {/* Placa metálica frontal */}

            {/* Tornillos de la placa frontal */}
            <div className="tornillo si"></div> {/* Superior izquierda */}
            <div className="tornillo sd"></div> {/* Superior derecha */}
            <div className="tornillo ii"></div> {/* Inferior izquierda */}
            <div className="tornillo id"></div> {/* Inferior derecha */}

            {/* Ranuras de la frente */}
            <div className="ranura-frente g1" /> {/* Ranura 1 */}
            <div className="ranura-frente g2" /> {/* Ranura 2 */}

            {/* Ceja y cuencas */}
            <div className="ceja" /> {/* Ceja */}
            <div className="cuenca izq" /> {/* Hueco ojo izquierdo */}
            <div className="cuenca der" /> {/* Hueco ojo derecho */}

            {/* Ojos luminosos */}
            <div className="ojo izq" /> {/* Ojo izquierdo */}
            <div className="ojo der" /> {/* Ojo derecho */}

            {/* Refuerzo de ceja */}
            <div className="ceja"></div> {/* Segunda capa de ceja */}

            {/* Rasgos faciales */}
            <div className="nariz"></div> {/* Nariz */}
            <div className="mejilla izq"></div> {/* Pómulo izquierdo */}
            <div className="mejilla der"></div> {/* Pómulo derecho */}
          </div>

          {/* Sienes/módulos laterales con LED */}
          <div className="sien izq"><span className="ambar" /></div> {/* Sien izquierda */}
          <div className="sien der"><span className="ambar" /></div> {/* Sien derecha */}

          {/* Mandíbula y puerto en el mentón */}
          <div className="mandibula" /> {/* Mandíbula */}
          <div className="puerto-menton" /> {/* Conector en el mentón */}
        </div>

        {/* ===== TRONCO ===== */}
        <div className="torso"> {/* Zona del torso */}
          {/* Pectorales con núcleo */}
          <div className="pectoral izq"><span className="nucleo" /></div> {/* Pectoral izquierdo */}
          <div className="pectoral der"><span className="nucleo" /></div> {/* Pectoral derecho */}

          {/* Esternón con panel luminoso */}
          <div className="esternon"> {/* Esternón */}
            <div className="placa-frontal-pecho"></div> {/* Panel luminoso */}
          </div>

          {/* Abdomen con rejillas */}
          <div className="abdomen"> {/* Abdomen */}
            <span className="rejilla r1" /> {/* Rejilla superior */}
            <span className="rejilla r2" /> {/* Rejilla inferior */}
            <span className="rejilla r3" /> {/* Rejilla central */}
          </div>

          {/* Pelvis + tornillos inferiores */}
          <div className="pelvis" /> {/* Pelvis */}
          <div className="tornillo si2"></div> {/* Tornillo SI */}
          <div className="tornillo sd2"></div> {/* Tornillo SD */}
          <div className="tornillo ii2"></div> {/* Tornillo II */}
          <div className="tornillo id2"></div> {/* Tornillo ID */}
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
