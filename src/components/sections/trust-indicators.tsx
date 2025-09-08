'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Users, Award, CheckCircle, Star, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import MagneticComponents from '@/components/animations/magnetic-effects';
import { fadeInUp, staggerContainer, scrollReveal } from '@/lib/animations/config';

const { TiltCard } = MagneticComponents;

const TrustIndicatorsSection = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Founder, TechStart Solutions',
      company: 'B2B SaaS Platform',
      content: 'OriginPath transformed our idea into a fully functional MVP in just 12 weeks. Their research-driven approach helped us secure ₹2.5 crores in seed funding.',
      rating: 5,
      result: '₹2.5Cr Funding Raised'
    },
    {
      name: 'Rajesh Kumar',
      role: 'CTO, FinanceFlow',
      company: 'Fintech Startup',
      content: 'The strategic insights and technical expertise provided by OriginPath were game-changing. We achieved 10x user growth within 6 months of launch.',
      rating: 5,
      result: '10x User Growth'
    },
    {
      name: 'Anita Desai',
      role: 'CEO, EduTech Innovations',
      company: 'EdTech Platform',
      content: 'From market research to product development, OriginPath delivered exceptional value. Our platform now serves 50,000+ students across India.',
      rating: 5,
      result: '50K+ Active Users'
    }
  ];

  const achievements = [
    {
      icon: Users,
      title: 'Clients Served',
      value: '100+',
      description: 'Startups and enterprises transformed'
    },
    {
      icon: TrendingUp,
      title: 'Success Rate',
      value: '95%',
      description: 'Projects delivered successfully'
    },
    {
      icon: Award,
      title: 'Value Created',
      value: '₹25Cr+',
      description: 'Total funding raised by clients'
    },
    {
      icon: Shield,
      title: 'Retention Rate',
      value: '92%',
      description: 'Clients continue with us'
    }
  ];

  const partnerships = [
    {
      name: 'Strategen',
      type: 'Strategic Partner',
      description: 'Digital strategy and transformation expertise'
    },
    {
      name: 'JACBS',
      type: 'Research Partner',
      description: 'Academic research and publication support'
    },
    {
      name: 'TechHub India',
      type: 'Ecosystem Partner',
      description: 'Startup incubation and mentorship'
    },
    {
      name: 'InvestorConnect',
      type: 'Funding Partner',
      description: 'Access to investor networks'
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="whileInView"
          variants={scrollReveal}
          viewport={{ once: true }}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </motion.h2>
          
          <motion.p
            variants={fadeInUp}
            className="text-xl text-muted-foreground max-w-3xl mx-auto"
          >
            Join hundreds of successful entrepreneurs who have transformed their visions 
            into thriving businesses with our proven methodology.
          </motion.p>
        </motion.div>

        {/* Success Metrics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            
            return (
              <motion.div key={achievement.title} variants={fadeInUp}>
                <TiltCard className="text-center" intensity={8}>
                  <Card className="border-0 bg-background/50 backdrop-blur-sm">
                    <CardContent className="p-8">
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      
                      <motion.div
                        className="text-4xl font-bold text-primary mb-2"
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ 
                          delay: index * 0.2, 
                          duration: 0.6,
                          type: "spring",
                          stiffness: 200
                        }}
                        viewport={{ once: true }}
                      >
                        {achievement.value}
                      </motion.div>
                      
                      <h3 className="text-lg font-semibold mb-2">
                        {achievement.title}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground">
                        {achievement.description}
                      </p>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Client Testimonials */}
        <motion.div
          className="mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-center mb-12"
          >
            What Our Clients Say
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div key={testimonial.name} variants={fadeInUp}>
                <TiltCard intensity={6}>
                  <Card className="h-full border-primary/10 hover:border-primary/30 transition-colors">
                    <CardContent className="p-8">
                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      
                      {/* Result Badge */}
                      <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 bg-success/10 border border-success/20 rounded-full text-sm font-medium text-success">
                        <CheckCircle className="w-4 h-4" />
                        {testimonial.result}
                      </div>
                      
                      {/* Testimonial Content */}
                      <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                        &ldquo;{testimonial.content}&rdquo;
                      </blockquote>
                      
                      {/* Author */}
                      <div className="border-t pt-4">
                        <div className="font-semibold text-foreground">
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role}
                        </div>
                        <div className="text-sm text-primary font-medium">
                          {testimonial.company}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Strategic Partnerships */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-center mb-12"
          >
            Strategic Partnerships
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {partnerships.map((partner) => (
              <motion.div key={partner.name} variants={fadeInUp}>
                <Card className="text-center border-muted hover:border-primary/30 transition-colors group">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl group-hover:scale-110 transition-transform">
                      {partner.name.charAt(0)}
                    </div>
                    
                    <h4 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                      {partner.name}
                    </h4>
                    
                    <div className="text-sm text-primary font-medium mb-2">
                      {partner.type}
                    </div>
                    
                    <p className="text-sm text-muted-foreground">
                      {partner.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustIndicatorsSection;
