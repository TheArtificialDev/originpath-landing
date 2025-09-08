import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Users, Globe, Target, Heart, Award, TrendingUp, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Digital-First Approach',
      description: 'Everything we do is optimized for the digital economy and remote-first operations.'
    },
    {
      icon: TrendingUp,
      title: 'Research-Driven Insights', 
      description: 'Data and comprehensive research inform all our recommendations and strategies.'
    },
    {
      icon: Users,
      title: 'Collaborative Growth',
      description: 'Success through strategic partnerships and community building across the ecosystem.'
    },
    {
      icon: Heart,
      title: 'Accessibility',
      description: 'Making premium startup resources available to all entrepreneurs, regardless of location.'
    },
    {
      icon: Shield,
      title: 'Quality Excellence',
      description: 'Uncompromising commitment to delivering exceptional results and customer satisfaction.'
    },
    {
      icon: Globe,
      title: 'Remote Excellence',
      description: 'Leveraging distributed teams for maximum efficiency and access to top talent.'
    }
  ];

  const milestones = [
    {
      year: '2023',
      title: 'Company Founded',
      description: 'OriginPath established with a vision to democratize startup acceleration in India.'
    },
    {
      year: '2023',
      title: 'First 10 Clients',
      description: 'Successfully helped first cohort of startups with MVP development and strategy.'
    },
    {
      year: '2024',
      title: 'Strategic Partnerships',
      description: 'Formed key partnerships with Strategen and JACBS for enhanced service delivery.'
    },
    {
      year: '2024',
      title: '100+ Projects',
      description: 'Crossed milestone of 100 successful projects with 95% client satisfaction rate.'
    },
    {
      year: '2024',
      title: '₹25Cr+ Funding',
      description: 'Our clients collectively raised over ₹25 crores in funding across various stages.'
    }
  ];

  const team = [
    {
      name: 'Rahul Sharma',
      role: 'Founder & CEO',
      bio: 'Former startup founder with 12+ years in tech. Led 3 successful exits and passionate about empowering the next generation of entrepreneurs.',
      expertise: ['Strategic Planning', 'Fundraising', 'Product Strategy']
    },
    {
      name: 'Priya Patel',
      role: 'Head of Research',
      bio: 'PhD in Economics with specialization in startup ecosystems. Published 20+ research papers on Indian digital transformation.',
      expertise: ['Market Research', 'Data Analysis', 'Industry Insights']
    },
    {
      name: 'Arjun Kumar',
      role: 'Technology Lead',
      bio: 'Full-stack architect with expertise in scalable systems. Previously led engineering teams at 2 unicorn startups.',
      expertise: ['MVP Development', 'System Architecture', 'Technical Strategy']
    },
    {
      name: 'Sneha Reddy',
      role: 'Head of Operations',
      bio: 'Operations specialist with experience scaling remote teams. Expert in process optimization and quality assurance.',
      expertise: ['Operations Excellence', 'Team Management', 'Quality Assurance']
    }
  ];

  const stats = [
    { number: '100+', label: 'Startups Accelerated', icon: Users },
    { number: '₹25Cr+', label: 'Funding Raised', icon: TrendingUp },
    { number: '95%', label: 'Success Rate', icon: Award },
    { number: '15+', label: 'Industries Served', icon: Globe }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-muted/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Heart className="w-4 h-4" />
              Remote-First • Research-Driven • Results-Focused
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Empowering India&apos;s <span className="text-gradient">Digital Future</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-12">
              We&apos;re on a mission to democratize access to world-class startup resources and 
              strategic guidance, helping entrepreneurs across India build successful digital businesses.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <Badge className="w-fit mb-4">Our Mission</Badge>
                <CardTitle className="text-2xl">
                  Democratizing Startup Success
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  To eliminate the digital vacuum in India&apos;s startup ecosystem by providing accessible, 
                  high-quality resources, mentorship, and practical support to entrepreneurs building 
                  technology-driven solutions. We believe every great idea deserves the right foundation 
                  to succeed.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-4">Our Vision</Badge>
                <CardTitle className="text-2xl">
                  India&apos;s Premier Digital Platform
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  To become India&apos;s premier digital-first startup acceleration platform, fostering 
                  innovation and empowering entrepreneurs with cutting-edge research, strategic partnerships, 
                  and comprehensive operational support that drives measurable impact.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-gradient">Core Values</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              These principles guide every decision we make and every solution we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <Card key={value.title} className="text-center border-2 hover:border-primary/30 transition-colors group">
                  <CardHeader>
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Our <span className="text-gradient">Journey</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From vision to reality - key milestones in our mission to transform India&apos;s startup ecosystem.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone) => (
                <div key={milestone.year} className="flex gap-8 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-white font-bold text-lg">
                      {milestone.year.slice(-2)}
                    </div>
                  </div>
                  <Card className="flex-1">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline">{milestone.year}</Badge>
                        <CardTitle className="text-xl">{milestone.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experienced professionals passionate about empowering entrepreneurs and driving digital transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="text-center border-2 hover:border-primary/30 transition-colors">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-primary rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-2xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <CardTitle className="text-lg">{member.name}</CardTitle>
                  <Badge variant="secondary" className="w-fit mx-auto">{member.role}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="space-y-1">
                    {member.expertise.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs mr-1">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
