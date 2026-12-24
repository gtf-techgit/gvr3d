"use client";
import { Html } from "@react-three/drei";

export default function LoaderSecond() {

  return (
    // <Html fullscreen>
      <div className="relative z-2 w-full h-screen bg-white flex flex-col items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-[#007837] border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-2 text-sm text-[#007837]">Loading...</p>
      </div>
    // </Html>
  );
}