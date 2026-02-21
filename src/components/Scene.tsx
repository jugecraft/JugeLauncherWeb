"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, PerspectiveCamera, Stars } from "@react-three/drei";
import LauncherModel from "./LauncherModel";

const Scene = () => {
    return (
        <div className="fixed top-0 left-0 w-full h-full -z-10 bg-[#0D0D10]">
            <Canvas shadows dpr={[1, 2]}>
                <Suspense fallback={null}>
                    <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color="#4B7BFF" />
                    <spotLight
                        position={[-10, 10, 10]}
                        angle={0.15}
                        penumbra={1}
                        intensity={2}
                        color="#7B2BFF"
                        castShadow
                    />

                    <LauncherModel />

                    <Stars
                        radius={100}
                        depth={50}
                        count={5000}
                        factor={4}
                        saturation={0}
                        fade
                        speed={1}
                    />

                    <Environment preset="city" />
                </Suspense>
            </Canvas>

            {/* Overlay gradient for depth */}
            <div className="absolute inset-0 bg-radial-[at_center_center] from-transparent via-transparent to-[#0D0D10]/80 pointer-events-none" />
        </div>
    );
};

export default Scene;
