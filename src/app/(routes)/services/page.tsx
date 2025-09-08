import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import ServicesOverviewSection from '@/components/sections/services-overview';
import { ArrowRight, CheckCircle, Users, Zap, Target, Crown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-muted/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Target className="w-4 h-4" />
              Comprehensive Service Portfolio
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Transform Your Vision into <span className="text-gradient">Digital Reality</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              From initial concept validation to enterprise-scale digital transformation, 
              our tiered service approach ensures you get exactly what you need, when you need it.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-primary text-white">
                Book Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline">
                Download Service Guide
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <ServicesOverviewSection />
      
      {/* Service Process */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our Proven <span className="text-gradient">Service Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every engagement follows our battle-tested methodology that ensures maximum impact and measurable results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Discovery & Analysis',
                description: 'Deep dive into your business goals, market position, and technical requirements.',
                icon: Target
              },
              {
                step: '02', 
                title: 'Strategic Planning',
                description: 'Develop comprehensive roadmap with clear milestones and success metrics.',
                icon: Zap
              },
              {
                step: '03',
                title: 'Execution & Development',
                description: 'Implement solutions using agile methodology with regular progress updates.',
                icon: Users
              },
              {
                step: '04',
                title: 'Launch & Optimization',
                description: 'Deploy, monitor, and continuously optimize for maximum performance.',
                icon: Crown
              }
            ].map((process) => {
              const Icon = process.icon;
              return (
                <Card key={process.step} className="text-center border-2 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">{process.step}</div>
                    <CardTitle className="text-lg">{process.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{process.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">
                Why Choose <span className="text-gradient">OriginPath</span>
              </h2>
              
              <div className="space-y-6">
                {[
                  {
                    title: 'Research-Driven Approach',
                    description: 'Every decision backed by comprehensive market research and data analysis.'
                  },
                  {
                    title: 'Transparent Pricing',
                    description: 'No hidden costs. Clear pricing tiers with detailed scope and deliverables.'
                  },
                  {
                    title: 'Proven Track Record',
                    description: '95% success rate with clients raising ₹25Cr+ in total funding.'
                  },
                  {
                    title: 'End-to-End Support',
                    description: 'From ideation to scaling, we support you at every stage of your journey.'
                  },
                  {
                    title: 'Remote-First Excellence',
                    description: 'Distributed team model ensures access to best talent across India.'
                  }
                ].map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-muted-foreground">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { metric: '100+', label: 'Projects Completed' },
                { metric: '95%', label: 'Success Rate' },
                { metric: '₹25Cr+', label: 'Client Funding Raised' },
                { metric: '8 Weeks', label: 'Avg. MVP Timeline' }
              ].map((stat) => (
                <Card key={stat.label} className="text-center p-6">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.metric}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
