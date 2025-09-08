import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Lightbulb, Target, Users, Check, Clock, Star, ArrowRight, Zap, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function FoundationTierPage() {
  const features = [
    {
      title: 'Idea Validation Framework',
      description: 'Comprehensive market research and idea validation using proven methodologies.',
      included: true
    },
    {
      title: 'MVP Development Planning',
      description: 'Detailed technical roadmap and feature prioritization for your first product.',
      included: true
    },
    {
      title: 'Market Research & Analysis',
      description: 'In-depth competitor analysis and target market identification.',
      included: true
    },
    {
      title: 'Business Model Design',
      description: 'Revenue model development and business model canvas creation.',
      included: true
    },
    {
      title: 'Go-to-Market Strategy',
      description: 'Launch strategy and initial marketing approach development.',
      included: true
    },
    {
      title: 'Financial Projections',
      description: 'Basic financial modeling and funding requirement estimation.',
      included: true
    },
    {
      title: 'Team Building Guidance',
      description: 'Co-founder and early team hiring strategies and frameworks.',
      included: true
    },
    {
      title: 'Legal Foundation Setup',
      description: 'Company incorporation guidance and basic legal framework setup.',
      included: true
    }
  ];

  const deliverables = [
    {
      title: 'Validated Business Concept',
      description: 'Research-backed validation of your startup idea with market evidence',
      timeline: 'Week 1-2'
    },
    {
      title: 'MVP Development Roadmap',
      description: 'Detailed technical roadmap with feature prioritization and timeline',
      timeline: 'Week 2-3'
    },
    {
      title: 'Market Analysis Report',
      description: 'Comprehensive market research with competitor analysis and opportunities',
      timeline: 'Week 1-2'
    },
    {
      title: 'Business Model Framework',
      description: 'Complete business model canvas with revenue streams and cost structure',
      timeline: 'Week 3-4'
    },
    {
      title: 'Go-to-Market Plan',
      description: 'Launch strategy with marketing channels and customer acquisition plan',
      timeline: 'Week 4'
    },
    {
      title: 'Financial Model',
      description: '3-year financial projections with funding requirements and milestones',
      timeline: 'Week 4'
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Discovery & Research',
      description: 'Deep dive into your idea, market research, and competitive landscape analysis.',
      duration: '1 week',
      activities: ['Idea evaluation', 'Market research', 'Competitor analysis', 'Customer interviews']
    },
    {
      step: 2,
      title: 'Validation & Planning',
      description: 'Validate your concept and create detailed development and business plans.',
      duration: '1 week',
      activities: ['Concept validation', 'MVP planning', 'Technical roadmap', 'Resource planning']
    },
    {
      step: 3,
      title: 'Strategy Development',
      description: 'Develop comprehensive business strategy and go-to-market approach.',
      duration: '1 week',
      activities: ['Business model design', 'GTM strategy', 'Financial modeling', 'Team planning']
    },
    {
      step: 4,
      title: 'Foundation Setup',
      description: 'Establish legal and operational foundation for your startup.',
      duration: '1 week',
      activities: ['Legal setup guidance', 'Operational framework', 'Next steps planning', 'Handover']
    }
  ];

  const benefits = [
    {
      title: 'Reduced Risk',
      description: 'Validate your idea before significant investment',
      icon: Shield
    },
    {
      title: 'Clear Direction',
      description: 'Detailed roadmap for next 12-18 months',
      icon: Target
    },
    {
      title: 'Expert Guidance',
      description: 'Learn from experience of 100+ successful startups',
      icon: Star
    },
    {
      title: 'Fast Execution',
      description: 'Complete foundation setup in just 4 weeks',
      icon: Zap
    }
  ];

  const testimonials = [
    {
      name: 'Rahul Patel',
      company: 'EcoDelivery',
      feedback: 'OriginPath helped us validate our idea and create a solid foundation. We raised ₹2Cr seed funding within 6 months of completing the Foundation program.',
      result: '₹2Cr raised'
    },
    {
      name: 'Priya Sharma',
      company: 'HealthTech Solutions',
      feedback: 'The MVP roadmap was exactly what we needed. We launched our product 3 months ahead of schedule and gained 10K users in the first month.',
      result: '10K users'
    }
  ];

  const faqs = [
    {
      question: 'How long does the Foundation tier take to complete?',
      answer: 'The Foundation tier is designed as a 4-week intensive program. We can accommodate accelerated timelines if needed for urgent projects.'
    },
    {
      question: 'What if we already have some research done?',
      answer: 'We&apos;ll review your existing research and incorporate it into our framework, focusing our efforts on gaps and validation areas.'
    },
    {
      question: 'Do you help with actual company incorporation?',
      answer: 'We provide guidance and connect you with our legal partners, but actual incorporation is handled through our partnership network.'
    },
    {
      question: 'What happens after the Foundation tier is complete?',
      answer: 'Most clients progress to our Growth tier for MVP development and market entry, though you&apos;re free to implement independently.'
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-muted/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
                  <Lightbulb className="w-4 h-4" />
                  Foundation Tier • Idea to Strategy
                </div>
                
                <h1 className="text-4xl md:text-5xl font-bold mb-6">
                  Transform Your <span className="text-gradient">Idea</span> Into a Validated Business
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Perfect for early-stage entrepreneurs ready to validate their idea and build a solid 
                  foundation. Get comprehensive market research, MVP planning, and strategic guidance 
                  to de-risk your startup journey.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Button size="lg" className="text-lg px-8">
                    Start Foundation Program
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8">
                    <Clock className="w-5 h-5 mr-2" />
                    Schedule Consultation
                  </Button>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">4 Weeks</div>
                    <div className="text-sm text-muted-foreground">Duration</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">₹5-8L</div>
                    <div className="text-sm text-muted-foreground">Investment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">95%</div>
                    <div className="text-sm text-muted-foreground">Success Rate</div>
                  </div>
                </div>
              </div>

              <div>
                <Card className="p-8 border-2 border-primary/20 bg-primary/5">
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">Foundation Tier</h3>
                    <p className="text-muted-foreground">Complete idea validation and strategic foundation</p>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-success" />
                      <span>Comprehensive idea validation</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-success" />
                      <span>MVP development roadmap</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-success" />
                      <span>Market research & competitive analysis</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-success" />
                      <span>Business model framework</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-success" />
                      <span>Financial projections & planning</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-success" />
                      <span>Go-to-market strategy</span>
                    </div>
                  </div>

                  <div className="border-t border-border pt-6">
                    <div className="text-center mb-4">
                      <div className="text-3xl font-bold text-primary">₹5-8 Lakhs</div>
                      <div className="text-sm text-muted-foreground">One-time investment</div>
                    </div>
                    <Button className="w-full" size="lg">
                      Get Started Now
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Why Choose <span className="text-gradient">Foundation Tier?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Designed specifically for early-stage entrepreneurs who want to validate their ideas and build on solid ground.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <Card key={benefit.title} className="text-center p-6 border-2 hover:border-primary/30 transition-colors">
                  <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              What&apos;s <span className="text-gradient">Included</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive services and deliverables designed to give your startup the strongest possible foundation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 border-2">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              4-Week <span className="text-gradient">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our structured approach ensures comprehensive coverage while maintaining momentum and delivering results quickly.
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {processSteps.map((step) => (
                <Card key={step.step} className="p-6 border-2 hover:border-primary/30 transition-colors">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold">
                      {step.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <Badge variant="outline" className="text-xs">{step.duration}</Badge>
                  </div>

                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed text-center">
                    {step.description}
                  </p>

                  <div className="space-y-2">
                    {step.activities.map((activity) => (
                      <div key={activity} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                        <span className="text-muted-foreground">{activity}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Key <span className="text-gradient">Deliverables</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tangible outputs that provide immediate value and serve as the foundation for your startup&apos;s next phase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {deliverables.map((deliverable, index) => (
              <Card key={index} className="p-6 border-2 hover:border-primary/30 transition-colors group">
                <div className="mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-xs mb-3">{deliverable.timeline}</Badge>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {deliverable.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {deliverable.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Foundation <span className="text-gradient">Success Stories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real results from entrepreneurs who started with our Foundation tier.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 border-2 border-primary/20">
                <div className="mb-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    &quot;{testimonial.feedback}&quot;
                  </p>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                  </div>
                  <Badge className="bg-success/10 text-success border-success/20">
                    {testimonial.result}
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Common questions about our Foundation tier program.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-primary">{faq.question}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Build Your <span className="text-gradient">Foundation?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Join 50+ entrepreneurs who have successfully validated their ideas and built solid foundations with our program.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button size="lg" className="text-lg px-8">
                <ArrowRight className="w-5 h-5 mr-2" />
                Start Foundation Program
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <Users className="w-5 h-5 mr-2" />
                Schedule Free Consultation
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              30-day money-back guarantee • Free consultation included
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
