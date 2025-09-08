'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Download, BarChart3, TrendingUp, Globe, Lightbulb, FileText, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MagneticComponents from '@/components/animations/magnetic-effects';
import { fadeInUp, staggerContainer, scrollReveal } from '@/lib/animations/config';

const { TiltCard, MagneticButton } = MagneticComponents;

const ResearchHighlightsSection = () => {
  const researchReports = [
    {
      title: 'Indian Startup Ecosystem 2024',
      description: 'Comprehensive analysis of funding trends, market opportunities, and growth patterns in India\'s startup landscape.',
      category: 'Market Analysis',
      publishDate: 'Dec 2024',
      readTime: '15 min read',
      downloads: '2.5K+',
      icon: BarChart3,
      color: 'from-blue-500 to-cyan-500',
      highlights: [
        '₹8.2L Cr total funding in 2024',
        '43% growth in B2B SaaS startups',
        'Tier 2 cities emerging as hubs'
      ]
    },
    {
      title: 'Digital Transformation ROI Study',
      description: 'Impact analysis of digital transformation initiatives across 500+ Indian SMEs and their measurable business outcomes.',
      category: 'Industry Insight',
      publishDate: 'Nov 2024',
      readTime: '12 min read',
      downloads: '1.8K+',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      highlights: [
        '340% average ROI within 18 months',
        '60% reduction in operational costs',
        '85% improvement in customer satisfaction'
      ]
    },
    {
      title: 'Future of Work in Tech Startups',
      description: 'Analysis of remote work trends, productivity patterns, and talent acquisition strategies in Indian tech startups.',
      category: 'Workforce Study',
      publishDate: 'Oct 2024',
      readTime: '10 min read',
      downloads: '3.1K+',
      icon: Globe,
      color: 'from-purple-500 to-pink-500',
      highlights: [
        '78% startups now fully remote',
        '45% increase in productivity',
        'Access to global talent pool'
      ]
    }
  ];

  const insights = [
    {
      title: 'Market Opportunity',
      value: '₹45L Cr',
      description: 'Total addressable market for digital services in India',
      icon: BarChart3
    },
    {
      title: 'Success Rate',
      value: '73%',
      description: 'Higher success rate for research-driven startups',
      icon: TrendingUp
    },
    {
      title: 'Time to Market',
      value: '40%',
      description: 'Faster launch with proper market research',
      icon: Lightbulb
    },
    {
      title: 'Funding Success',
      value: '2.3x',
      description: 'Higher funding success with solid research',
      icon: FileText
    }
  ];

  const partnerships = [
    {
      name: 'JACBS Research Institute',
      description: 'Academic research collaboration for industry insights',
      type: 'Academic Partner'
    },
    {
      name: 'Strategen Analytics',
      description: 'Strategic market intelligence and competitive analysis',
      type: 'Strategy Partner'
    }
  ];

  return (
    <section className="py-20 bg-background">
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
            <FileText className="w-4 h-4" />
            Research-Driven Intelligence
          </motion.div>
          
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Data-Powered <span className="text-gradient">Insights</span>
          </motion.h2>
          
          <motion.p
            variants={fadeInUp}
            className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8"
          >
            Our research initiatives provide actionable insights that drive strategic decisions 
            and accelerate growth for startups across India&apos;s evolving digital landscape.
          </motion.p>
        </motion.div>

        {/* Key Insights */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {insights.map((insight, index) => {
            const Icon = insight.icon;
            
            return (
              <motion.div key={insight.title} variants={fadeInUp}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  
                  <motion.div
                    className="text-3xl md:text-4xl font-bold text-primary mb-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      delay: index * 0.1, 
                      duration: 0.6,
                      type: "spring",
                      stiffness: 200
                    }}
                    viewport={{ once: true }}
                  >
                    {insight.value}
                  </motion.div>
                  
                  <h3 className="font-semibold mb-2">{insight.title}</h3>
                  <p className="text-sm text-muted-foreground">{insight.description}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Featured Research Reports */}
        <motion.div
          className="mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-center mb-12"
          >
            Latest Research Reports
          </motion.h3>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {researchReports.map((report) => {
              const Icon = report.icon;
              
              return (
                <motion.div key={report.title} variants={fadeInUp}>
                  <TiltCard className="h-full" intensity={5}>
                    <Card className="h-full border-2 hover:border-primary/20 transition-all duration-300 group">
                      {/* Header with gradient */}
                      <div className={`h-2 bg-gradient-to-r ${report.color}`} />
                      
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${report.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                            <Icon className="w-6 h-6 text-white" />
                          </div>
                          
                          <span className="inline-flex items-center justify-center rounded-md border border-transparent bg-secondary text-secondary-foreground px-2 py-0.5 text-xs font-medium">
                            {report.category}
                          </span>
                        </div>
                        
                        <CardTitle className="text-lg leading-tight group-hover:text-primary transition-colors">
                          {report.title}
                        </CardTitle>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{report.publishDate}</span>
                          <span>•</span>
                          <span>{report.readTime}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Download className="w-3 h-3" />
                            {report.downloads}
                          </span>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="pt-0">
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {report.description}
                        </p>
                        
                        {/* Key Highlights */}
                        <div className="space-y-2 mb-6">
                          <h4 className="font-medium text-sm text-foreground">Key Highlights:</h4>
                          <ul className="space-y-1">
                            {report.highlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <MagneticButton className="w-full" strength={0.2}>
                          <Button 
                            variant="outline" 
                            className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            Download Report
                          </Button>
                        </MagneticButton>
                      </CardContent>
                    </Card>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Research Partnerships */}
        <motion.div
          className="mb-16"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h3
            variants={fadeInUp}
            className="text-3xl font-bold text-center mb-12"
          >
            Research Partnerships
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {partnerships.map((partnership) => (
              <motion.div key={partnership.name} variants={fadeInUp}>
                <Card className="text-center border-2 hover:border-primary/30 transition-colors group">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl group-hover:scale-110 transition-transform">
                      <Users className="w-8 h-8" />
                    </div>
                    
                    <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {partnership.name}
                    </h4>
                    
                    <span className="inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium mb-4 bg-primary text-primary-foreground">
                      {partnership.type}
                    </span>
                    
                    <p className="text-muted-foreground">
                      {partnership.description}
                    </p>
                  </CardContent>
                </Card>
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
                Access Premium <span className="text-gradient">Research Intelligence</span>
              </h3>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Get exclusive access to our research reports, market insights, and strategic intelligence 
                to make data-driven decisions for your business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <MagneticButton strength={0.3}>
                  <Button 
                    size="lg" 
                    className="px-8 py-4 bg-gradient-primary text-white text-lg font-semibold"
                  >
                    Subscribe to Research
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </MagneticButton>
                
                <Link href="/research">
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="px-8 py-4 text-lg font-semibold border-2"
                  >
                    Browse All Reports
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default ResearchHighlightsSection;
