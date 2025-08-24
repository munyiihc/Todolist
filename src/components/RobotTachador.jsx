import React from "react";
import "./RobotTachador.css";

function RobotTachadorMega({ style }) {
  return (
    <div className="robot-tachador" style={style}>
      <div className="head">
        <div className="hair"></div>
        <div className="eyes">
          <div className="eye"><div className="pupil"></div></div>
          <div className="eye"><div className="pupil"></div></div>
        </div>
        <div className="mouth"></div>
      </div>
      <div className="body">
        <div className="armor-chest"></div>
        <div className="neon-core"></div>
      </div>
      <div className="arms">
        <div className="arm"><div className="tachador-laser"></div></div>
        <div className="arm"></div>
      </div>
      <div className="legs">
        <div className="leg"></div>
        <div className="leg"></div>
      </div>
    </div>
  );
}

export default RobotTachadorMega;
