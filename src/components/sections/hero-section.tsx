'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, Zap, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LiquidMorph, GeometricMorph } from '@/components/animations/liquid-morph';
import MagneticComponents from '@/components/animations/magnetic-effects';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, textStagger, letterAnimation } from '@/lib/animations/config';

const { MagneticButton, FloatingElement } = MagneticComponents;

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
      {/* Background Animations */}
      <div className="absolute inset-0 opacity-30">
        <LiquidMorph 
          className="absolute -top-20 -left-20"
          size={{ width: 800, height: 600 }}
          colors={['oklch(0.25 0.15 240)', 'oklch(0.65 0.25 290)', 'oklch(0.7 0.2 25)']}
        />
        <GeometricMorph 
          className="absolute top-20 right-20"
          size={400}
          primaryColor="oklch(0.65 0.25 290)"
          secondaryColor="oklch(0.7 0.2 25)"
        />
      </div>

      {/* Floating Elements */}
      <FloatingElement className="absolute top-1/4 left-1/4" intensity={15} duration={4} delay={0}>
        <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-lg" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-1/4 right-1/4" intensity={20} duration={5} delay={1}>
        <div className="w-24 h-24 bg-gradient-to-r from-secondary/20 to-primary/20 rounded-full blur-lg" />
      </FloatingElement>
      <FloatingElement className="absolute top-1/3 right-1/3" intensity={12} duration={3.5} delay={2}>
        <div className="w-12 h-12 bg-gradient-to-r from-accent/30 to-secondary/30 rounded-full blur-lg" />
      </FloatingElement>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          className="max-w-6xl mx-auto text-center"
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          {/* Badge */}
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary"
          >
            <Sparkles className="w-4 h-4" />
            India&apos;s Premier Remote-First Acceleration Platform
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-primary rounded-full ml-2"
            />
          </motion.div>

          {/* Main Headline */}
          <motion.div
            variants={textStagger}
            className="mb-8"
          >
            <motion.h1 
              variants={letterAnimation}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight"
            >
              <span className="block">Accelerate Your</span>
              <span className="block text-gradient bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Digital Journey
              </span>
              <span className="block">from Idea to Impact</span>
            </motion.h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8 leading-relaxed"
          >
            Transform your startup vision into reality with comprehensive MVP development, 
            strategic insights, and research-driven solutions that deliver measurable impact 
            for digital-first entrepreneurs across India.
          </motion.p>

          {/* Value Propositions */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12"
          >
            <motion.div variants={fadeInLeft} className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-foreground">Fast MVP Development</h3>
                <p className="text-sm text-muted-foreground">8-16 weeks to market</p>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-foreground">Research-Driven Strategy</h3>
                <p className="text-sm text-muted-foreground">Data-backed decisions</p>
              </div>
            </motion.div>
            
            <motion.div variants={fadeInRight} className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-secondary" />
              </div>
              <div className="text-left">
                <h3 className="font-semibold text-foreground">End-to-End Support</h3>
                <p className="text-sm text-muted-foreground">From ₹25K to ₹25L+</p>
              </div>
            </motion.div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={staggerContainer}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          >
            <MagneticButton
              className="group px-8 py-4 bg-gradient-primary text-white rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
              strength={0.4}
            >
              <span className="flex items-center gap-2">
                Explore Our Services
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </span>
            </MagneticButton>

            <motion.div
              variants={fadeInUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-4 text-lg font-semibold border-2 hover:bg-muted/50 transition-all duration-300"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          {/* Success Metrics */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            {[
              { number: '50+', label: 'Startups Accelerated' },
              { number: '₹12Cr+', label: 'Value Created' },
              { number: '95%', label: 'Success Rate' },
              { number: '8', label: 'Avg. Weeks to MVP' }
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                className="text-center"
              >
                <motion.div
                  className="text-3xl md:text-4xl font-bold text-primary mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + index * 0.2 }}
                >
                  {metric.number}
                </motion.div>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-primary/30 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [2, 6, 2] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="w-1 h-2 bg-primary rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
