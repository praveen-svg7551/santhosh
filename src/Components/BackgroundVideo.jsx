import { useEffect, useRef } from "react";
import "../Styles/BackgroundVideo.css";
import Beams from '../components/Beams';

export default function BackgroundVideo() {
  


  return (
   <div style={{ width: '100%', height: '100%', position: 'relative' }}>
  <Beams
    beamWidth={1.9}
    beamHeight={30}
    beamNumber={20}
    lightColor="#ffffff"
    speed={2}
    noiseIntensity={1.75}
    scale={0.2}
    rotation={30}
  />
</div>
  );
}
