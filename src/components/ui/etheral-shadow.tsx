"use client";

import React, { CSSProperties } from 'react';
import { cn } from "@/lib/utils";

interface ShadowOverlayProps {
    className?: string;
    style?: CSSProperties;
    color?: string; 
    animation?: any;
    noise?: any;
    sizing?: any;
    children?: React.ReactNode;
}

export function EtheralShadow({
    className,
    style,
    color = '#A1887F', // Default to the Darker Mocha we set earlier
    noise,
    children
}: ShadowOverlayProps) {
    
    return (
        <div
            className={cn("relative w-full h-full overflow-hidden", className)}
            style={{
                ...style,
                // We don't set bg color here, we let the layers handle it
            }}
        >
            {/* 
                Layer 1: The "Shape" Mask 
                We use the original mask image to define the boundaries of our ethereal form.
                Inside, we use CSS animations to create the "liquid" feel without heavy SVG filters.
            */}
            <div 
                className="absolute inset-0 w-full h-full"
                style={{
                    maskImage: `url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')`,
                    WebkitMaskImage: `url('https://framerusercontent.com/images/ceBGguIpUU8luwByxuQz79t7To.png')`,
                    maskSize: "cover",
                    WebkitMaskSize: "cover",
                    maskRepeat: "no-repeat",
                    WebkitMaskRepeat: "no-repeat",
                    maskPosition: "center",
                    WebkitMaskPosition: "center",
                    opacity: 0.8, // Slightly transparent
                }}
            >
                {/* Animated Gradient Background */}
                <div 
                    className="absolute inset-[-50%] w-[200%] h-[200%] animate-aurora-1"
                    style={{
                        background: `conic-gradient(from 0deg at 50% 50%, ${color} 0deg, transparent 60deg, transparent 300deg, ${color} 360deg)`,
                        opacity: 0.7,
                        filter: "blur(60px)",
                    }}
                />
                
                {/* Secondary Moving Blobs for "Internal Flow" */}
                <div 
                    className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full mix-blend-overlay filter blur-[40px] animate-aurora-2"
                    style={{ backgroundColor: color }}
                />
                <div 
                    className="absolute bottom-1/4 right-1/4 w-1/2 h-1/2 rounded-full mix-blend-multiply filter blur-[40px] animate-aurora-3"
                    style={{ backgroundColor: color }}
                />
            </div>

            {/* 
                Layer 2: Noise Texture
                Restored the original noise image for that specific grainy look
            */}
            <div
                className="absolute inset-0 pointer-events-none mix-blend-overlay"
                style={{
                    backgroundImage: `url("https://framerusercontent.com/images/g0QcWrxr87K0ufOxIUFBakwYA8.png")`,
                    backgroundSize: "100px 100px", // Scaled down for tighter noise
                    backgroundRepeat: "repeat",
                    opacity: noise?.opacity || 0.1, // Use prop or default
                }}
            />

            {/* Content Container */}
            <div className="relative z-10 w-full h-full">
                {children}
            </div>
        </div>
    );
}
