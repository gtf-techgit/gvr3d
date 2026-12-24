"use client";
import {  useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useEffect, useMemo, useRef} from "react";
import { useTexture } from "@react-three/drei";
import WaterPool from "./Pool/WaterPool";
import gsap from "gsap";
import { useBreakpointValue } from "@/utils/useBreakpointValue";
import { prefix } from "../../config";
import { useIsMobile } from "./hooks/useIsMobile";
// import LocationSection from "./LocationSection";

const Scene2 = ({ setTexturesLoaded ,slideIndex,speed,setSpeed}) => {
  
  const isMobile = useIsMobile();
  const textPosition = isMobile ? [0, 1.3, 0] : [0, 2.1, 0];

  // Refs
  const skyRef = useRef();
  const sceneRef = useRef();
  const scene2BgRef = useRef();
  const poolGroupRef = useRef();
  const dateGroupRef = useRef();

  // Load textures
  const tileTexture = useTexture(`${prefix}textures/tile2.jpg`);
  const imgTexture = useTexture(isMobile ? `${prefix}textures/panaromic-mobile.webp` : `${prefix}textures/panaromic.webp`);
  const imgArgs = isMobile ? [4, 4, 15, 32] :[8, 8, 30, 64] ;
  const imgPosition = isMobile ? [3, 100, -5] : [3, 200, -5] ;
  const imgScale = isMobile ? 10 : 100 ;
  // const img2Texture = useTexture(`${prefix}textures/scene2env3.webp`);
  const img2Texture = useTexture(isMobile ? `${prefix}textures/scene2-mobile.webp` : `${prefix}textures/scene2env3.webp`);
  const img2Args = isMobile ? [1, 1, 5, 32] :[1, 1, 5, 64] ;
  const img2Position = isMobile ? [3, 150, -5] : [3, 300, -5] ;
  const img2Scale = isMobile ? 100 : 200 ;
  const railingTexture = useTexture(`${prefix}textures/railing3.png`);
  const ladyTexture = useTexture(`${prefix}textures/lady.png`);
  const scene2PlaneTexture = useTexture(`${prefix}textures/2_new.png`);
  const textFirstTexture = useTexture(`${prefix}textures/text.png`);
  const textSecondTexture = useTexture(`${prefix}textures/text-white.png`);
  

// Put them in an array
const textures = [
  tileTexture,
  imgTexture,
  railingTexture,
  img2Texture,
  ladyTexture,
  scene2PlaneTexture,
  textFirstTexture,
  textSecondTexture
];


// Apply SRGBColorSpace and needsUpdate
textures.forEach(tex => {
  if (tex) {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
  }
});


// Notify parent when all textures are loaded
useEffect(() => {
  if (textures.every(tex => tex?.image)) {
    setTexturesLoaded(true);
  }
}, [textures, setTexturesLoaded]);
  // const textTexture = slideIndex == 0 ? textFirstTexture : textSecondTexture;
  const textTexture = useMemo(() => slideIndex === 0 ? textFirstTexture : textSecondTexture, [slideIndex, textFirstTexture, textSecondTexture]);



  // Scroll speed
  // useEffect(() => {
  //   let timeoutId;
  //   const handleScroll = () => {
  //     setSpeed(0.3);
  //     clearTimeout(timeoutId);
  //     timeoutId = setTimeout(() => setSpeed(0.02), 3000);
  //   };
  //   window.addEventListener("wheel", handleScroll, { passive: true });
  //   return () => {
  //     window.removeEventListener("wheel", handleScroll);
  //     clearTimeout(timeoutId);
  //   };
  // }, []);

  // Rotate background
  useFrame((_, delta) => {
    if (skyRef.current && slideIndex === 0) skyRef.current.rotation.y += delta * speed;
    if (scene2BgRef.current && slideIndex === 1) scene2BgRef.current.rotation.y += delta * speed;
  });

  // Texture repeats
  tileTexture.wrapS = tileTexture.wrapT = THREE.RepeatWrapping;
  tileTexture.repeat.set(10, 10);
  img2Texture.wrapS = img2Texture.wrapT = THREE.RepeatWrapping;
  img2Texture.repeat.set(2, 2);

  // Breakpoints
  const textscale = useBreakpointValue({ base: [0.7, 0.7, 0.7], sm: [0.7, 0.7, 0.7], lg: [1.2, 1.2, 1.2] });
  const ladyscale = useBreakpointValue({ base: [0.5, 0.5, 0.5], sm: [0.5, 0.5, 0.5], lg: [0.8, 0.8, 0.8] });
  const secondSceneArgs = useBreakpointValue({ base: [9, 2.8], md: [18, 5], lg: [28, 8] });
  const secondScenePos = useBreakpointValue({ base: [0, -3, -5.5], md: [0, -3.7, -5.5], lg: [0, -6.6, -14.8] });
  const secondRainlingPos = useBreakpointValue({ base: [14.5, -5.4, -16.3], md: [24.5, -3.8, -16.3], lg: [20.5, -3.8, -16.3] });
  const secondRainlingArgs = useBreakpointValue({ base: [14, 1.5], md: [18, 1.8], lg: [18, 1.5] });
  const ladyposition = useBreakpointValue({ base: [0, -1.05, -0.4], sm: [0, -1.05, -0.4], lg: [0, -0.8, -0.4] });

useEffect(() => {
  if (slideIndex === 0 && skyRef.current) {
    gsap.to(skyRef.current.scale, {
      duration: 1,
      x: skyRef.current.scale.x + 0.2,
      y: skyRef.current.scale.y + 0.2,
      z: skyRef.current.scale.z + 0.2,
      delay: 0.5,
      ease: "power3.inOut"
    });
    gsap.to(skyRef.current.material, {
      duration: 1,
      opacity: 1,
      ease: "power3.inOut"
    });
  }

  if (slideIndex === 1 && scene2BgRef.current) {
    gsap.to(scene2BgRef.current.scale, {
      duration: 1,
      x: scene2BgRef.current.scale.x + 0.2,
      y: scene2BgRef.current.scale.y + 0.2,
      z: scene2BgRef.current.scale.z + 0.2,
      delay: 0.5,
      ease: "power3.inOut"
    });
    gsap.to(scene2BgRef.current.material, {
      duration: 1,
      opacity: 1,
      ease: "power3.inOut"
    });
  }

}, [slideIndex]);


  return (
    <group ref={sceneRef}>
      {/* Scene 1 bg */}
      <mesh ref={skyRef} position={imgPosition} scale={imgScale} visible={slideIndex === 0}>
        <cylinderGeometry args={imgArgs} />
        <meshBasicMaterial map={imgTexture} side={THREE.BackSide} transparent />
      </mesh>

      {/* Scene 2 bg */}
      <mesh ref={scene2BgRef} position={img2Position} scale={img2Scale} visible={slideIndex === 1}>
        <cylinderGeometry args={img2Args} />
        <meshBasicMaterial map={img2Texture} side={THREE.BackSide} transparent />
      </mesh>

      {/* Text */}
       {slideIndex !== 2 && (
      <mesh position={textPosition} scale={textscale}>
        <planeGeometry args={[5, 1.5]} />
        <meshStandardMaterial transparent depthWrite={false} map={textTexture} />
      </mesh>
       )}

      {/* Scene 1 pool */}
      {slideIndex === 0 && (
        <group ref={poolGroupRef}>
          <mesh castShadow receiveShadow position={ladyposition} scale={ladyscale}>
            <planeGeometry args={[7.5, 2]} />
            <meshStandardMaterial transparent depthWrite={false} side={THREE.DoubleSide} map={ladyTexture} />
          </mesh>

          <WaterPool />

          <group position={[0, 0, 3.45]} scale={2}>
            <mesh scale={5} position={[0, -3.5, -2]}>
              <planeGeometry args={[3, 1]} />
              <meshStandardMaterial map={tileTexture} color="#5abcd8" side={THREE.DoubleSide} transparent opacity={0.1} />
            </mesh>
            <mesh scale={5} position={[0, -3.3199, -2.3]}>
              <planeGeometry args={[3, 1]} />
              <meshStandardMaterial side={THREE.DoubleSide} transparent color={"#18374c"} />
            </mesh>
          </group>
        </group>
      )}

      {/* Scene 2 date scene */}
      {slideIndex === 1 && (
        <group ref={dateGroupRef} position={[0, -0.9, -1.2]}>
          <mesh scale={5} position={secondRainlingPos} rotation={[0, Math.PI / 9, 0]} renderOrder={2}>
            <planeGeometry args={secondRainlingArgs} />
            <meshStandardMaterial map={railingTexture} transparent opacity={0.9} side={THREE.DoubleSide} alphaTest={0.3} depthWrite={false} depthTest={true} />
          </mesh>
          <mesh castShadow receiveShadow position={secondScenePos} scale={2.5} renderOrder={99}>
            <planeGeometry args={secondSceneArgs} />
            <meshStandardMaterial transparent depthWrite={false} side={THREE.DoubleSide} map={scene2PlaneTexture} />
          </mesh>
        </group>
      )}

    </group>
  );
};

export default Scene2;
