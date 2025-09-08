import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { TrendingUp, FileText, Download, Calendar, Users, Eye, BookOpen, BarChart3, Target, Globe } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ResearchPage() {
  const featuredReports = [
    {
      id: 1,
      title: 'Indian Startup Ecosystem 2024: Digital Transformation Trends',
      description: 'Comprehensive analysis of digital adoption patterns, funding trends, and growth opportunities across Indian startups.',
      category: 'Industry Report',
      publishDate: '2024-01-15',
      readTime: '45 min',
      downloads: 2840,
      featured: true,
      tags: ['Digital Transformation', 'Funding', 'Growth']
    },
    {
      id: 2,
      title: 'AI & ML Adoption in Indian Startups: Opportunities and Challenges',
      description: 'Deep dive into artificial intelligence implementation, challenges faced, and success stories from Indian startup ecosystem.',
      category: 'Technology Trends',
      publishDate: '2024-02-20',
      readTime: '32 min',
      downloads: 1950,
      featured: true,
      tags: ['AI/ML', 'Technology', 'Implementation']
    },
    {
      id: 3,
      title: 'Remote-First Operations: Building Scalable Teams in India',
      description: 'Strategic insights on building and managing remote teams, operational efficiency, and cultural considerations.',
      category: 'Operational Insights',
      publishDate: '2024-03-10',
      readTime: '28 min',
      downloads: 1625,
      featured: true,
      tags: ['Remote Work', 'Team Building', 'Operations']
    }
  ];

  const categories = [
    {
      title: 'Industry Reports',
      description: 'Comprehensive analysis of startup ecosystem trends, market opportunities, and growth patterns.',
      icon: BarChart3,
      count: 12,
      color: 'bg-primary/10 text-primary'
    },
    {
      title: 'Technology Trends',
      description: 'Latest technology adoption patterns, emerging tools, and digital transformation insights.',
      icon: TrendingUp,
      count: 18,
      color: 'bg-accent/10 text-accent'
    },
    {
      title: 'Startup Insights',
      description: 'Success stories, case studies, and practical learnings from Indian startup journeys.',
      icon: Target,
      count: 15,
      color: 'bg-secondary/10 text-secondary'
    },
    {
      title: 'Operational Excellence',
      description: 'Best practices for scaling operations, team management, and process optimization.',
      icon: Users,
      count: 9,
      color: 'bg-success/10 text-success'
    }
  ];

  const whitepapers = [
    {
      title: 'The Future of Fintech in India: Opportunities Beyond Payments',
      description: 'Exploring emerging fintech verticals and their growth potential.',
      downloadCount: 1205
    },
    {
      title: 'Sustainable Startups: Building Green Tech Solutions in India',
      description: 'Climate tech opportunities and sustainable business model frameworks.',
      downloadCount: 890
    },
    {
      title: 'B2B SaaS Playbook: Scaling Software Solutions in Indian Market',
      description: 'Complete guide to building and scaling B2B SaaS products in India.',
      downloadCount: 1560
    },
    {
      title: 'Healthcare Innovation: Digital Health Transformation Roadmap',
      description: 'Strategic approaches to healthcare digitization and innovation.',
      downloadCount: 720
    }
  ];

  const insights = [
    {
      title: '78% Growth',
      description: 'in remote-first startup adoption since 2023',
      icon: TrendingUp
    },
    {
      title: '₹2.1L Cr',
      description: 'total funding raised by Indian startups in 2024',
      icon: BarChart3
    },
    {
      title: '45% Faster',
      description: 'time-to-market with strategic planning',
      icon: Target
    },
    {
      title: '12+ Sectors',
      description: 'experiencing significant digital disruption',
      icon: Globe
    }
  ];

  const recentInsights = [
    {
      title: 'Quick Win: 5 Essential Tools for Early-Stage Startups',
      type: 'Quick Insight',
      readTime: '5 min',
      publishDate: '2024-03-25'
    },
    {
      title: 'Funding Landscape Update: Q1 2024 Trends',
      type: 'Market Update',
      readTime: '8 min',
      publishDate: '2024-03-20'
    },
    {
      title: 'Case Study: From Idea to ₹5Cr Revenue in 18 Months',
      type: 'Success Story',
      readTime: '12 min',
      publishDate: '2024-03-18'
    },
    {
      title: 'Tech Stack Decisions: React vs Flutter for MVP Development',
      type: 'Technical Guide',
      readTime: '10 min',
      publishDate: '2024-03-15'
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
              <BookOpen className="w-4 h-4" />
              Research-Driven Insights • Data-Backed Strategies
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Research & <span className="text-gradient">Insights Hub</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-12">
              Access comprehensive research, industry reports, and actionable insights that empower 
              your startup&apos;s strategic decisions. Our data-driven analysis helps you navigate 
              the Indian startup ecosystem with confidence.
            </p>

            {/* Key Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {insights.map((insight) => {
                const Icon = insight.icon;
                return (
                  <div key={insight.title} className="text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-primary mb-2">{insight.title}</div>
                    <div className="text-sm text-muted-foreground">{insight.description}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Reports */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Featured <span className="text-gradient">Research</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our most comprehensive and impactful research reports, downloaded by thousands of entrepreneurs and business leaders.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredReports.map((report) => (
              <Card key={report.id} className="border-2 hover:border-primary/30 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-primary/10 text-primary border-primary/20">
                      {report.category}
                    </Badge>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Download className="w-4 h-4" />
                      {report.downloads.toLocaleString()}
                    </div>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {report.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {report.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {report.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(report.publishDate).toLocaleDateString('en-IN', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      {report.readTime}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button className="flex-1">
                      <FileText className="w-4 h-4 mr-2" />
                      Read Report
                    </Button>
                    <Button variant="outline" size="icon">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Research Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Research <span className="text-gradient">Categories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our comprehensive research across different domains and find insights relevant to your startup journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.title} className="text-center border-2 hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                  <CardHeader>
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${category.color} group-hover:scale-110 transition-transform`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <CardTitle className="text-lg group-hover:text-primary transition-colors">
                      {category.title}
                    </CardTitle>
                    <Badge variant="outline" className="w-fit mx-auto">
                      {category.count} Reports
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* White Papers */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              White <span className="text-gradient">Papers</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              In-depth analysis and strategic frameworks for specific industries and technologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {whitepapers.map((paper, index) => (
              <Card key={index} className="p-6 border-2 hover:border-primary/30 transition-colors group">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {paper.downloadCount.toLocaleString()} downloads
                  </Badge>
                </div>
                
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                  {paper.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {paper.description}
                </p>
                
                <Button variant="outline" className="w-full">
                  <Download className="w-4 h-4 mr-2" />
                  Download White Paper
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Insights */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Latest <span className="text-gradient">Insights</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated with our latest research findings, market updates, and quick insights.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-6">
            {recentInsights.map((insight, index) => (
              <Card key={index} className="p-6 border-2 hover:border-primary/30 transition-colors group cursor-pointer">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {insight.type}
                      </Badge>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {insight.readTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(insight.publishDate).toLocaleDateString('en-IN')}
                        </div>
                      </div>
                    </div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {insight.title}
                    </h3>
                  </div>
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Read
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg">
              <BookOpen className="w-5 h-5 mr-2" />
              View All Insights
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Card className="p-12 border-2 border-primary/20 bg-primary/5">
              <div className="mb-8">
                <h2 className="text-3xl font-bold mb-4">
                  Stay Ahead with <span className="text-gradient">Weekly Insights</span>
                </h2>
                <p className="text-lg text-muted-foreground">
                  Get the latest research findings, market trends, and startup insights delivered to your inbox every week.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input 
                  type="email" 
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <Button size="lg">
                  Subscribe
                </Button>
              </div>

              <p className="text-sm text-muted-foreground mt-4">
                Join 2,500+ entrepreneurs and business leaders. Unsubscribe anytime.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
