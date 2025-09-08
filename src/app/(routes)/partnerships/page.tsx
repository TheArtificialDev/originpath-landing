import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Handshake, TrendingUp, Users, Award, Target, Zap, Globe, Shield, ArrowRight, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function PartnershipsPage() {
  const strategicPartners = [
    {
      id: 'strategen',
      name: 'Strategen Consulting',
      logo: 'STR',
      tagline: 'Strategic Management Excellence',
      type: 'Strategic Partner',
      established: '2023',
      description: 'Leading management consultancy specializing in strategic planning, organizational development, and business transformation for high-growth companies.',
      services: [
        'Strategic Planning & Roadmapping',
        'Business Model Innovation',
        'Market Entry Strategies',
        'Organizational Design',
        'Performance Optimization'
      ],
      benefits: [
        'Access to C-level strategic consultants',
        'Proven frameworks for scaling businesses',
        'Industry-specific expertise across 15+ sectors',
        'International expansion guidance'
      ],
      stats: {
        clients: '200+',
        success: '92%',
        revenue: '₹150Cr+',
        markets: '8'
      },
      website: 'https://strategen.in',
      featured: true
    },
    {
      id: 'jacbs',
      name: 'JACBS Business Solutions',
      logo: 'JACBS',
      tagline: 'Operational Excellence Partner',
      type: 'Operational Partner',
      established: '2023',
      description: 'Specialized in business process optimization, financial management, and operational scaling for startups and SMEs across India.',
      services: [
        'Financial Planning & Analysis',
        'Business Process Optimization',
        'Compliance & Legal Support',
        'HR & Talent Management',
        'Technology Integration'
      ],
      benefits: [
        'End-to-end operational support',
        'Regulatory compliance expertise',
        'Cost optimization strategies',
        'Scalable process frameworks'
      ],
      stats: {
        clients: '150+',
        success: '89%',
        savings: '35%',
        processes: '500+'
      },
      website: 'https://jacbs.co.in',
      featured: true
    }
  ];

  const partnershipTypes = [
    {
      title: 'Strategic Partnerships',
      description: 'Deep collaboration for comprehensive startup acceleration and strategic guidance.',
      icon: Target,
      benefits: ['Joint service delivery', 'Shared expertise', 'Integrated solutions', 'Enhanced value proposition'],
      count: 2
    },
    {
      title: 'Technology Partners',
      description: 'Advanced technology solutions and platforms to enhance our service capabilities.',
      icon: Zap,
      benefits: ['Cutting-edge tools', 'Technical expertise', 'Platform integrations', 'Innovation access'],
      count: 8
    },
    {
      title: 'Ecosystem Partners',
      description: 'Broader startup ecosystem connections including accelerators, VCs, and industry networks.',
      icon: Globe,
      benefits: ['Network access', 'Funding connections', 'Market opportunities', 'Industry insights'],
      count: 15
    },
    {
      title: 'Academic Partners',
      description: 'Research institutions and educational organizations for knowledge sharing and talent development.',
      icon: Award,
      benefits: ['Research collaboration', 'Talent pipeline', 'Academic insights', 'Innovation labs'],
      count: 5
    }
  ];

  const partnershipBenefits = [
    {
      title: 'Enhanced Service Portfolio',
      description: 'Access to specialized services and expertise beyond our core offerings',
      icon: TrendingUp
    },
    {
      title: 'Proven Track Record',
      description: 'Combined success stories and validated methodologies from multiple partners',
      icon: Award
    },
    {
      title: 'Cost Efficiency',
      description: 'Optimized service delivery and competitive pricing through strategic collaboration',
      icon: Shield
    },
    {
      title: 'Faster Implementation',
      description: 'Reduced time-to-value through integrated teams and streamlined processes',
      icon: Zap
    },
    {
      title: 'Comprehensive Support',
      description: 'End-to-end support across strategy, operations, technology, and market access',
      icon: Users
    },
    {
      title: 'Global Perspective',
      description: 'International best practices and market insights through partner networks',
      icon: Globe
    }
  ];

  const successStories = [
    {
      client: 'TechFlow Solutions',
      challenge: 'Needed strategic planning and operational scaling for Series A preparation',
      solution: 'Combined OriginPath strategy with Strategen planning and JACBS operations',
      result: 'Raised ₹12Cr Series A, 3x revenue growth in 8 months',
      partnership: ['Strategen', 'JACBS']
    },
    {
      client: 'EcoCart India',
      challenge: 'Required market entry strategy and technology platform development',
      solution: 'OriginPath MVP development with Strategen market analysis',
      result: 'Successfully launched in 4 cities, 50K+ users in 6 months',
      partnership: ['Strategen']
    },
    {
      client: 'FinanceFirst',
      challenge: 'Needed compliance framework and financial process optimization',
      solution: 'JACBS compliance setup with OriginPath technology integration',
      result: 'Achieved regulatory approval, reduced operational costs by 40%',
      partnership: ['JACBS']
    }
  ];

  const partnershipProcess = [
    {
      step: 1,
      title: 'Partner Evaluation',
      description: 'Rigorous assessment of potential partners based on expertise, values alignment, and client value creation.'
    },
    {
      step: 2,
      title: 'Integration Planning',
      description: 'Detailed planning of service integration, workflow coordination, and quality standards alignment.'
    },
    {
      step: 3,
      title: 'Joint Execution',
      description: 'Collaborative project delivery with unified teams, shared accountability, and integrated reporting.'
    },
    {
      step: 4,
      title: 'Continuous Optimization',
      description: 'Regular review and optimization of partnership effectiveness and client outcome improvement.'
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-muted/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Handshake className="w-4 h-4" />
              Strategic Collaborations • Enhanced Value Delivery
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Strategic <span className="text-gradient">Partnerships</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-12">
              We collaborate with industry-leading partners to deliver comprehensive solutions 
              that accelerate your startup&apos;s growth. Our strategic partnerships ensure you receive 
              world-class expertise across every aspect of business development.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">30+</div>
                <div className="text-sm text-muted-foreground">Strategic Partners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">95%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">₹50Cr+</div>
                <div className="text-sm text-muted-foreground">Combined Value Created</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">18</div>
                <div className="text-sm text-muted-foreground">Months Avg. Partnership</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Partners */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Featured <span className="text-gradient">Partners</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet our strategic partners who bring specialized expertise and proven track records to enhance your startup journey.
            </p>
          </div>

          <div className="space-y-12">
            {strategicPartners.map((partner) => (
              <Card key={partner.id} className="border-2 border-primary/20 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-8">
                  {/* Partner Info */}
                  <div className="lg:col-span-1">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                        {partner.logo}
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold">{partner.name}</h3>
                        <p className="text-muted-foreground">{partner.tagline}</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-6">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-primary/10 text-primary border-primary/20">
                          {partner.type}
                        </Badge>
                        <Badge variant="outline">Since {partner.established}</Badge>
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {partner.description}
                      </p>
                    </div>

                    <Button variant="outline" className="w-full">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visit Partner Website
                    </Button>
                  </div>

                  {/* Services & Benefits */}
                  <div className="lg:col-span-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-lg font-semibold mb-4">Core Services</h4>
                        <ul className="space-y-2">
                          {partner.services.map((service) => (
                            <li key={service} className="flex items-center gap-2 text-sm">
                              <div className="w-2 h-2 bg-primary rounded-full"></div>
                              {service}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold mb-4">Partnership Benefits</h4>
                        <ul className="space-y-2">
                          {partner.benefits.map((benefit) => (
                            <li key={benefit} className="flex items-center gap-2 text-sm">
                              <div className="w-2 h-2 bg-accent rounded-full"></div>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8 pt-6 border-t border-border">
                      {Object.entries(partner.stats).map(([key, value]) => (
                        <div key={key} className="text-center">
                          <div className="text-2xl font-bold text-primary mb-1">{value}</div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {key === 'clients' ? 'Clients Served' : 
                             key === 'success' ? 'Success Rate' :
                             key === 'revenue' ? 'Revenue Generated' :
                             key === 'savings' ? 'Cost Savings' :
                             key === 'markets' ? 'Markets' :
                             key === 'processes' ? 'Processes Optimized' : key}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Partnership <span className="text-gradient">Ecosystem</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our diverse partnership network spans strategic consulting, technology, ecosystem connections, and academic collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {partnershipTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card key={type.title} className="text-center border-2 hover:border-primary/30 transition-colors group">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {type.title}
                    </CardTitle>
                    <Badge variant="outline" className="w-fit mx-auto">
                      {type.count} Partners
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      {type.description}
                    </p>
                    <div className="space-y-1">
                      {type.benefits.map((benefit) => (
                        <div key={benefit} className="text-xs text-muted-foreground flex items-center gap-1">
                          <div className="w-1 h-1 bg-primary rounded-full"></div>
                          {benefit}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Why Our <span className="text-gradient">Partnerships Matter</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategic partnerships enable us to deliver comprehensive solutions that would be impossible for any single organization to provide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partnershipBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} className="p-6 border-2 hover:border-primary/30 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                        {benefit.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Partnership <span className="text-gradient">Success Stories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real results from collaborative partnerships that delivered exceptional value to our clients.
            </p>
          </div>

          <div className="space-y-8 max-w-5xl mx-auto">
            {successStories.map((story, index) => (
              <Card key={index} className="p-8 border-2 border-primary/20">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-primary">{story.client}</h3>
                    <div className="flex flex-wrap gap-2">
                      {story.partnership.map((partner) => (
                        <Badge key={partner} variant="secondary" className="text-xs">
                          {partner}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Challenge</h4>
                    <p className="text-sm leading-relaxed">{story.challenge}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Solution</h4>
                    <p className="text-sm leading-relaxed">{story.solution}</p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2 text-sm text-muted-foreground uppercase tracking-wide">Result</h4>
                    <p className="text-sm leading-relaxed font-medium text-success">{story.result}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Process */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Partnership <span className="text-gradient">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our structured approach ensures seamless collaboration and maximum value delivery through strategic partnerships.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {partnershipProcess.map((step, index) => (
                <div key={step.step} className="relative">
                  <Card className="p-6 h-full border-2 hover:border-primary/30 transition-colors">
                    <div className="text-center mb-4">
                      <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold">
                        {step.step}
                      </div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed text-center">
                      {step.description}
                    </p>
                  </Card>
                  
                  {index < partnershipProcess.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="w-6 h-6 text-primary" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Leverage Our <span className="text-gradient">Partnership Network?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Connect with our team to explore how our strategic partnerships can accelerate your startup&apos;s growth and success.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                <Handshake className="w-5 h-5 mr-2" />
                Explore Partnership Benefits
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <Users className="w-5 h-5 mr-2" />
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
