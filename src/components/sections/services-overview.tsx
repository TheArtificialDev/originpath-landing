'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Building, Rocket, TrendingUp, Crown, IndianRupee } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MagneticComponents from '@/components/animations/magnetic-effects';
import { fadeInUp, staggerContainer, scrollReveal } from '@/lib/animations/config';

const { MagneticButton, TiltCard } = MagneticComponents;

const ServicesOverviewSection = () => {
  const serviceTiers = [
    {
      title: 'Foundation Tier',
      description: 'Essential startup services to validate your idea and build strong foundations',
      priceRange: '₹25K - ₹1.5L',
      icon: Building,
      color: 'from-blue-500 to-cyan-500',
      features: [
        'Business Model Validation',
        'MVP Planning & Roadmap',
        'Market Research & Analysis',
        'Pitch Deck Creation',
        'Financial Modeling'
      ],
      cta: 'Start Your Journey',
      href: '/services/foundation',
      badge: 'Most Popular'
    },
    {
      title: 'Growth Tier',
      description: 'Advanced solutions for startups ready to scale and capture market opportunities',
      priceRange: '₹1.5L - ₹5L',
      icon: Rocket,
      color: 'from-purple-500 to-pink-500',
      features: [
        'Complete MVP Development',
        'Go-to-Market Strategy',
        'Advanced Market Research',
        'Product Analytics Setup',
        'Digital Transformation'
      ],
      cta: 'Scale Your Business',
      href: '/services/growth',
      badge: 'Best Value'
    },
    {
      title: 'Scale Tier',
      description: 'Enterprise-grade solutions for established businesses entering new markets',
      priceRange: '₹5L - ₹15L',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
      features: [
        'Enterprise Product Development',
        'Business Intelligence Platform',
        'Digital Ecosystem Integration',
        'International Market Strategy',
        'Innovation Lab Setup'
      ],
      cta: 'Transform Digitally',
      href: '/services/scale',
      badge: 'Enterprise Ready'
    },
    {
      title: 'Enterprise Tier',
      description: 'Custom transformation programs for large organizations and corporate innovation',
      priceRange: '₹15L+',
      icon: Crown,
      color: 'from-emerald-500 to-teal-500',
      features: [
        'Complete Digital Transformation',
        'Custom Technology Solutions',
        'Strategic Advisory Services',
        'Innovation Strategy',
        'Change Management'
      ],
      cta: 'Get Custom Solution',
      href: '/services/enterprise',
      badge: 'White Glove'
    }
  ];

  const impactMetrics = [
    {
      title: 'Faster Time-to-Market',
      description: 'Our proven frameworks reduce development time by 60%, getting your product to customers faster.',
      metric: '60%',
      metricLabel: 'Time Saved'
    },
    {
      title: 'Higher Success Rate',
      description: 'Data-driven approach and comprehensive research ensure 95% of our clients achieve their goals.',
      metric: '95%',
      metricLabel: 'Success Rate'
    },
    {
      title: 'ROI-Focused Solutions',
      description: 'Every solution is designed to deliver measurable impact and strong return on investment.',
      metric: '5x',
      metricLabel: 'Average ROI'
    },
    {
      title: 'Cost-Effective Scaling',
      description: 'Our tiered approach means you only pay for what you need, when you need it.',
      metric: '40%',
      metricLabel: 'Cost Reduction'
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial="initial"
          whileInView="whileInView"
          variants={scrollReveal}
          viewport={{ once: true }}
        >
          <motion.div
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-2 mb-6 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary"
          >
            <IndianRupee className="w-4 h-4" />
            Transparent Pricing • Proven Results
          </motion.div>
          
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Choose Your <span className="text-gradient">Growth Path</span>
          </motion.h2>
          
          <motion.p
            variants={fadeInUp}
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            From early-stage validation to enterprise transformation, our comprehensive service tiers 
            are designed to deliver maximum impact at every stage of your journey.
          </motion.p>
        </motion.div>

        {/* Service Tiers */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {serviceTiers.map((tier) => {
            const Icon = tier.icon;
            
            return (
              <motion.div key={tier.title} variants={fadeInUp} className="h-full">
                <TiltCard className="h-full" intensity={5}>
                  <Card className="h-full relative overflow-hidden border-2 hover:border-primary/20 transition-all duration-300 group">
                    {/* Badge */}
                    {tier.badge && (
                      <div className="absolute top-4 right-4 z-10">
                        <span className="px-2 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full">
                          {tier.badge}
                        </span>
                      </div>
                    )}
                    
                    {/* Gradient Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${tier.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                    
                    <CardHeader className="relative z-10 pb-4">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${tier.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      
                      <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                        {tier.title}
                      </CardTitle>
                      
                      <div className="text-2xl font-bold text-primary">
                        {tier.priceRange}
                      </div>
                      
                      <CardDescription className="text-sm leading-relaxed">
                        {tier.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="relative z-10">
                      <ul className="space-y-3 mb-8">
                        {tier.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <MagneticButton
                        className="w-full"
                        strength={0.2}
                      >
                        <Button 
                          className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                          variant="outline"
                        >
                          {tier.cta}
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </MagneticButton>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Impact Metrics */}
        <motion.div
          className="mb-16"
          initial="initial"
          whileInView="animate"
          variants={staggerContainer}
          viewport={{ once: true }}
        >
          <motion.div
            variants={fadeInUp}
            className="text-center mb-12"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Why Our Clients <span className="text-gradient">Choose Impact</span>
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We don&apos;t just build products – we create transformation that drives real business results.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {impactMetrics.map((impact, index) => (
              <motion.div
                key={impact.title}
                variants={fadeInUp}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <motion.div
                    className="text-5xl md:text-6xl font-bold text-primary mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.2, duration: 0.6, type: "spring" }}
                    viewport={{ once: true }}
                  >
                    {impact.metric}
                  </motion.div>
                  <div className="text-sm font-medium text-muted-foreground">
                    {impact.metricLabel}
                  </div>
                </div>
                
                <h4 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                  {impact.title}
                </h4>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {impact.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial="initial"
          whileInView="whileInView"
          variants={scrollReveal}
          viewport={{ once: true }}
        >
          <Card className="max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardContent className="p-12">
              <h3 className="text-3xl font-bold mb-4">
                Ready to Transform Your <span className="text-gradient">Digital Journey?</span>
              </h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Book a free consultation to discover which service tier aligns with your goals 
                and get a custom roadmap for your success.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton strength={0.3}>
                  <Button 
                    size="lg" 
                    className="px-8 py-4 bg-gradient-primary text-white text-lg font-semibold"
                  >
                    Book Free Consultation
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </MagneticButton>
                
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="px-8 py-4 text-lg font-semibold border-2"
                >
                  View All Services
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesOverviewSection;
