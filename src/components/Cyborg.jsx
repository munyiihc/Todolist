import React from "react";
import "./Cyborg.css";

export default function Cyborg() {
  return (
    <div className="skeleton">
      {/* Cabeza */}
        <div className="head">
        <div className="skull">
            <div className="panel-front"></div>
            <div className="screw tl"></div>
            <div className="screw tr"></div>
            <div className="screw bl"></div>
            <div className="screw br"></div>
            <div className="fore-groove g1" />
            <div className="fore-groove g2" />
            <div className="brow" />
            <div className="socket l" />
            <div className="socket r" />
            <div className="eye l" />
            <div className="eye r" />
            <div className="brow"></div>
            <div className="nose"></div>
            <div className="cheek l"></div>
            <div className="cheek r"></div>
        </div>

        {/* Orejas */}
        <div className="temple l"><span className="amber" /></div>
        <div className="temple r"><span className="amber" /></div>

        {/* Mandibula */}
        <div className="jaw" />
        <div className="chin-port" />
        </div>


      {/* Tronco */}
        <div className="torso">
            
        {/* Hombros */}
        <div className="pec l"><span className="core" /></div>
        <div className="pec r"><span className="core" /></div>
        

        {/* Esternón / columna anterior */}
        <div className="sternum">
            <div className="panel-front1"></div>
        </div>
        


        {/* Abdomen segmentado */}
        <div className="abdomen">
            <span className="vent v1" />
            <span className="vent v2" />
            <span className="vent v3" />
        </div>

        {/* Pelvis / cinturón */}
        <div className="pelvis" />
        <div className="screw tl1"></div>
        <div className="screw tr1"></div>
        <div className="screw bl1"></div>
        <div className="screw br1"></div>
        </div>


      {/* Brazos */}
      <div className="arm left">
        <div className="upper-arm"></div>
        <div className="elbow"><span className="core1" /></div>
        <div className="forearm"></div>
        <div className="hand"></div>
      </div>
      <div className="arm right">
        <div className="upper-arm"></div>
        <div className="elbow"><span className="core1" /></div>
        <div className="forearm"></div>
        <div className="hand"></div>
      </div>

      {/* Piernas */}
      <div className="leg left">
        <div className="thigh"></div>
        <div className="knee"><span className="core2" /></div>
        <div className="shin"></div>
        <div className="foot"></div>
      </div>
      <div className="leg right">
        <div className="thigh"></div>
        <div className="knee"><span className="core2" /></div>
        <div className="shin"></div>
        <div className="foot"></div>
      </div>
    </div>
  );
}
