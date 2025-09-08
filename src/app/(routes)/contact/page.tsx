import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, Users, Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ContactPage() {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'hello@originpath.in',
      description: 'Get a response within 24 hours',
      action: 'mailto:hello@originpath.in',
      primary: true
    },
    {
      icon: Phone,
      title: 'Schedule Call',
      value: '+91 98765 43210',
      description: 'Book a free consultation',
      action: 'tel:+919876543210',
      primary: false
    },
    {
      icon: MessageSquare,
      title: 'WhatsApp',
      value: '+91 98765 43210',
      description: 'Quick questions & support',
      action: 'https://wa.me/919876543210',
      primary: false
    },
    {
      icon: MapPin,
      title: 'Office Location',
      value: 'Remote First',
      description: 'We operate across India',
      action: '#location',
      primary: false
    }
  ];

  const inquiryTypes = [
    {
      icon: Building,
      title: 'Startup Services',
      description: 'MVP development, strategy consulting, fundraising support',
      badges: ['Foundation', 'Growth', 'Scale', 'Enterprise']
    },
    {
      icon: Users,
      title: 'Partnership Opportunities',
      description: 'Strategic partnerships, collaboration opportunities, joint ventures',
      badges: ['Strategic', 'Technical', 'Investment']
    },
    {
      icon: MessageSquare,
      title: 'Media & Press',
      description: 'Press inquiries, interviews, speaking opportunities',
      badges: ['Press Kit', 'Interviews', 'Events']
    },
    {
      icon: Mail,
      title: 'General Inquiry',
      description: 'Questions about our services, research, or general information',
      badges: ['Support', 'Information', 'Feedback']
    }
  ];

  const offices = [
    {
      city: 'Bangalore',
      region: 'Primary Hub',
      address: 'Remote-First Operations',
      description: 'Our main operational base for South India',
      timezone: 'IST (UTC+5:30)',
      coverage: ['Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Kerala']
    },
    {
      city: 'Mumbai',
      region: 'Western Region',
      address: 'Co-working Partnership',
      description: 'Strategic presence for Western India operations',
      timezone: 'IST (UTC+5:30)',
      coverage: ['Maharashtra', 'Gujarat', 'Goa', 'Rajasthan']
    },
    {
      city: 'Delhi NCR',
      region: 'Northern Region',
      address: 'Partner Network',
      description: 'Access to Northern India startup ecosystem',
      timezone: 'IST (UTC+5:30)',
      coverage: ['Delhi', 'Punjab', 'Haryana', 'UP']
    }
  ];

  const faqs = [
    {
      question: 'How quickly can we start working together?',
      answer: 'Most projects can begin within 1-2 weeks after initial consultation and agreement finalization.'
    },
    {
      question: 'Do you work with early-stage startups?',
      answer: 'Yes! Our Foundation tier is specifically designed for early-stage startups and idea validation.'
    },
    {
      question: 'What is your typical project timeline?',
      answer: 'Depending on scope, projects range from 4-12 weeks for MVP development to 3-6 months for comprehensive acceleration programs.'
    },
    {
      question: 'Do you provide ongoing support after project completion?',
      answer: 'Absolutely! We offer maintenance packages and long-term strategic partnerships to ensure continued success.'
    }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-muted/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Mail className="w-4 h-4" />
              Ready to Transform Your Startup
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Let&apos;s Build <span className="text-gradient">Something Great</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              Whether you&apos;re starting your entrepreneurial journey or scaling your existing business, 
              we&apos;re here to provide the strategic guidance and technical expertise you need.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8">
                <Send className="w-5 h-5 mr-2" />
                Start Your Project
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8">
                <Clock className="w-5 h-5 mr-2" />
                Schedule Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Choose your preferred way to connect with our team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {contactMethods.map((method) => {
              const Icon = method.icon;
              return (
                <Card 
                  key={method.title} 
                  className={`text-center cursor-pointer transition-all duration-300 hover:scale-105 ${
                    method.primary ? 'border-2 border-primary bg-primary/5' : 'border-2 border-transparent hover:border-primary/30'
                  }`}
                >
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                      method.primary ? 'bg-primary text-white' : 'bg-primary/10 text-primary'
                    }`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-lg">{method.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-primary mb-2">{method.value}</p>
                    <p className="text-sm text-muted-foreground">{method.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inquiry Types */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              What Can We <span className="text-gradient">Help You With?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Tell us about your project and we&apos;ll connect you with the right team member.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {inquiryTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card key={type.title} className="p-6 border-2 hover:border-primary/30 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-2">{type.title}</h3>
                      <p className="text-muted-foreground mb-4">{type.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {type.badges.map((badge) => (
                          <Badge key={badge} variant="secondary" className="text-xs">
                            {badge}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6">
                Ready to <span className="text-gradient">Get Started?</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
            </div>

            <Card className="p-8 border-2">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Full Name *</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address *</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Company/Startup Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Enter company name"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Service Interest *</label>
                  <select className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent" required>
                    <option value="">Select a service tier</option>
                    <option value="foundation">Foundation - Idea Validation & MVP</option>
                    <option value="growth">Growth - Market Entry & Scaling</option>
                    <option value="scale">Scale - Expansion & Optimization</option>
                    <option value="enterprise">Enterprise - Full Acceleration</option>
                    <option value="custom">Custom - Specific Requirements</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project Budget Range</label>
                  <select className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option value="">Select budget range</option>
                    <option value="under-5">Under ₹5 Lakhs</option>
                    <option value="5-15">₹5-15 Lakhs</option>
                    <option value="15-50">₹15-50 Lakhs</option>
                    <option value="50-plus">₹50+ Lakhs</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Project Details *</label>
                  <textarea 
                    rows={6}
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                    required
                  ></textarea>
                </div>

                <div className="flex items-center gap-3">
                  <input type="checkbox" id="newsletter" className="w-4 h-4 text-primary" />
                  <label htmlFor="newsletter" className="text-sm text-muted-foreground">
                    I&apos;d like to receive updates about OriginPath research and insights
                  </label>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button type="submit" size="lg" className="flex-1 text-lg">
                    <Send className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>
                  <Button type="button" variant="outline" size="lg" className="flex-1 text-lg">
                    <Phone className="w-5 h-5 mr-2" />
                    Schedule Call Instead
                  </Button>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-gradient">Presence</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              While we operate remotely, we maintain strategic presence across major Indian cities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {offices.map((office) => (
              <Card key={office.city} className="p-6 border-2 hover:border-primary/30 transition-colors">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-semibold mb-2">{office.city}</h3>
                  <Badge variant="outline" className="mb-4">{office.region}</Badge>
                  <p className="text-muted-foreground text-sm mb-2">{office.address}</p>
                  <p className="text-sm font-medium text-primary">{office.timezone}</p>
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 text-center">
                  {office.description}
                </p>
                
                <div className="space-y-2">
                  <p className="text-sm font-medium">Coverage Areas:</p>
                  <div className="flex flex-wrap gap-1">
                    {office.coverage.map((area) => (
                      <Badge key={area} variant="secondary" className="text-xs">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-6">
                Frequently Asked <span className="text-gradient">Questions</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Quick answers to common questions about working with OriginPath.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-primary">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-4">
                Can&apos;t find what you&apos;re looking for?
              </p>
              <Button variant="outline">
                <MessageSquare className="w-4 h-4 mr-2" />
                Ask a Question
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
