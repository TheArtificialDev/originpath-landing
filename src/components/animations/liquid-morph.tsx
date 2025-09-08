'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface LiquidMorphProps {
  className?: string;
  colors?: string[];
  size?: { width: number; height: number };
}

export const LiquidMorph: React.FC<LiquidMorphProps> = ({
  className = '',
  colors = ['#3b82f6', '#8b5cf6', '#f59e0b'],
  size = { width: 600, height: 400 }
}) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg
        width={size.width}
        height={size.height}
        viewBox={`0 0 ${size.width} ${size.height}`}
        className="absolute inset-0"
      >
        <defs>
          <linearGradient id="liquidGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={colors[0]} stopOpacity="0.8" />
            <stop offset="50%" stopColor={colors[1]} stopOpacity="0.6" />
            <stop offset="100%" stopColor={colors[2]} stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="liquidGradient2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors[1]} stopOpacity="0.7" />
            <stop offset="100%" stopColor={colors[0]} stopOpacity="0.5" />
          </linearGradient>
        </defs>
        
        {/* Primary liquid shape */}
        <motion.path
          fill="url(#liquidGradient1)"
          initial={{
            d: `M0,${size.height * 0.7} Q${size.width * 0.25},${size.height * 0.5} ${size.width * 0.5},${size.height * 0.6} T${size.width},${size.height * 0.4} L${size.width},${size.height} L0,${size.height} Z`
          }}
          animate={{
            d: [
              `M0,${size.height * 0.7} Q${size.width * 0.25},${size.height * 0.5} ${size.width * 0.5},${size.height * 0.6} T${size.width},${size.height * 0.4} L${size.width},${size.height} L0,${size.height} Z`,
              `M0,${size.height * 0.6} Q${size.width * 0.25},${size.height * 0.8} ${size.width * 0.5},${size.height * 0.5} T${size.width},${size.height * 0.7} L${size.width},${size.height} L0,${size.height} Z`,
              `M0,${size.height * 0.8} Q${size.width * 0.25},${size.height * 0.4} ${size.width * 0.5},${size.height * 0.7} T${size.width},${size.height * 0.3} L${size.width},${size.height} L0,${size.height} Z`,
              `M0,${size.height * 0.7} Q${size.width * 0.25},${size.height * 0.5} ${size.width * 0.5},${size.height * 0.6} T${size.width},${size.height * 0.4} L${size.width},${size.height} L0,${size.height} Z`
            ]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Secondary liquid shape */}
        <motion.path
          fill="url(#liquidGradient2)"
          initial={{
            d: `M0,${size.height * 0.9} Q${size.width * 0.3},${size.height * 0.7} ${size.width * 0.6},${size.height * 0.8} T${size.width},${size.height * 0.6} L${size.width},${size.height} L0,${size.height} Z`
          }}
          animate={{
            d: [
              `M0,${size.height * 0.9} Q${size.width * 0.3},${size.height * 0.7} ${size.width * 0.6},${size.height * 0.8} T${size.width},${size.height * 0.6} L${size.width},${size.height} L0,${size.height} Z`,
              `M0,${size.height * 0.8} Q${size.width * 0.3},${size.height * 0.9} ${size.width * 0.6},${size.height * 0.6} T${size.width},${size.height * 0.8} L${size.width},${size.height} L0,${size.height} Z`,
              `M0,${size.height} Q${size.width * 0.3},${size.height * 0.6} ${size.width * 0.6},${size.height * 0.9} T${size.width},${size.height * 0.5} L${size.width},${size.height} L0,${size.height} Z`,
              `M0,${size.height * 0.9} Q${size.width * 0.3},${size.height * 0.7} ${size.width * 0.6},${size.height * 0.8} T${size.width},${size.height * 0.6} L${size.width},${size.height} L0,${size.height} Z`
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        {/* Floating particles */}
        {[...Array(8)].map((_, i) => (
          <motion.circle
            key={i}
            r="3"
            fill={colors[i % colors.length]}
            fillOpacity="0.6"
            initial={{
              cx: Math.random() * size.width,
              cy: Math.random() * size.height
            }}
            animate={{
              cx: [
                Math.random() * size.width,
                Math.random() * size.width,
                Math.random() * size.width
              ],
              cy: [
                Math.random() * size.height,
                Math.random() * size.height,
                Math.random() * size.height
              ]
            }}
            transition={{
              duration: 8 + Math.random() * 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}
      </svg>
    </div>
  );
};

interface GeometricMorphProps {
  className?: string;
  primaryColor?: string;
  secondaryColor?: string;
  size?: number;
}

export const GeometricMorph: React.FC<GeometricMorphProps> = ({
  className = '',
  primaryColor = '#6366f1',
  secondaryColor = '#8b5cf6',
  size = 300
}) => {
  const shapes = [
    // Triangle to Square
    "M150,50 L250,150 L150,250 L50,150 Z",
    "M50,50 L250,50 L250,250 L50,250 Z",
    // Square to Hexagon
    "M150,50 L230,100 L230,200 L150,250 L70,200 L70,100 Z",
    // Hexagon to Circle (approximated with many points)
    "M150,50 Q200,50 230,100 Q230,150 200,200 Q150,250 100,200 Q70,150 70,100 Q100,50 150,50 Z"
  ];

  return (
    <div className={`relative ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 300 300`}
        className="overflow-visible"
      >
        <defs>
          <linearGradient id="geometricGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.8" />
            <stop offset="100%" stopColor={secondaryColor} stopOpacity="0.6" />
          </linearGradient>
        </defs>
        
        <motion.path
          fill="url(#geometricGradient)"
          stroke={primaryColor}
          strokeWidth="2"
          initial={{ d: shapes[0] }}
          animate={{ d: shapes }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        {/* Inner rotating element */}
        <motion.rect
          x="130"
          y="130"
          width="40"
          height="40"
          fill={secondaryColor}
          fillOpacity="0.4"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            rotate: { duration: 4, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        />
      </svg>
    </div>
  );
};

const LiquidMorphComponents = { LiquidMorph, GeometricMorph };
export default LiquidMorphComponents;
