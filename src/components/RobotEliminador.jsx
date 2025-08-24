import React from "react";
import "./RobotEliminador.css";

function RobotEliminadorMega({ style }) {
  return (
    <div className="robot-eliminador" style={style}>
      <div className="head">
        <div className="helmet"></div>
        <div className="eyes">
          <div className="eye"><div className="visor"></div></div>
          <div className="eye"><div className="visor"></div></div>
        </div>
        <div className="mouth"></div>
      </div>
      <div className="body">
        <div className="armor-chest"></div>
        <div className="power-core"></div>
      </div>
      <div className="arms">
        <div className="arm"><div className="eliminador-cannon"></div></div>
        <div className="arm"><div className="shield"></div></div>
      </div>
      <div className="legs">
        <div className="leg"></div>
        <div className="leg"></div>
      </div>
    </div>
  );
}

export default RobotEliminadorMega;
