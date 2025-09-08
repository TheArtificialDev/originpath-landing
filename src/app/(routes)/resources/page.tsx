import React from 'react';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';
import { Download, FileText, Calculator, Zap, Target, Users, TrendingUp, BookOpen, Settings, Gift, Star, Lock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function ResourcesPage() {
  const featuredResources = [
    {
      id: 1,
      title: 'Startup Validation Toolkit',
      description: 'Complete framework for validating your startup idea with market research templates, customer interview guides, and MVP planning tools.',
      type: 'Toolkit',
      category: 'Validation',
      format: 'PDF + Templates',
      downloads: 3250,
      rating: 4.9,
      free: true,
      featured: true,
      includes: ['Market Research Template', 'Customer Interview Guide', 'MVP Canvas', 'Validation Checklist']
    },
    {
      id: 2,
      title: 'Fundraising Strategy Framework',
      description: 'Comprehensive guide with pitch deck templates, financial models, and investor outreach strategies for Series A to Series C.',
      type: 'Framework',
      category: 'Fundraising',
      format: 'PDF + Excel',
      downloads: 2840,
      rating: 4.8,
      free: false,
      featured: true,
      includes: ['Pitch Deck Template', 'Financial Model', 'Investor CRM', 'Due Diligence Checklist']
    },
    {
      id: 3,
      title: 'Remote Team Management Playbook',
      description: 'Practical playbook for building and managing high-performing remote teams with process templates and tools.',
      type: 'Playbook',
      category: 'Operations',
      format: 'PDF + Tools',
      downloads: 2150,
      rating: 4.7,
      free: true,
      featured: true,
      includes: ['Hiring Framework', 'Performance Templates', 'Communication Guidelines', 'Culture Building Kit']
    }
  ];

  const resourceCategories = [
    {
      title: 'Business Planning',
      description: 'Strategic planning tools, business model canvases, and market analysis templates.',
      icon: Target,
      count: 15,
      resources: ['Business Model Canvas', 'Market Analysis Template', 'Competitive Research Kit', 'Strategic Planning Framework']
    },
    {
      title: 'Financial Management',
      description: 'Financial models, budgeting templates, and fundraising preparation tools.',
      icon: TrendingUp,
      count: 12,
      resources: ['Financial Model Templates', 'Budget Planning Tools', 'Cash Flow Calculators', 'Fundraising Deck Templates']
    },
    {
      title: 'Product Development',
      description: 'MVP planning, product roadmaps, user research, and development frameworks.',
      icon: Zap,
      count: 18,
      resources: ['MVP Planning Kit', 'Product Roadmap Templates', 'User Research Tools', 'Development Checklists']
    },
    {
      title: 'Marketing & Growth',
      description: 'Marketing strategies, growth hacking tools, and customer acquisition frameworks.',
      icon: TrendingUp,
      count: 14,
      resources: ['Marketing Strategy Templates', 'Growth Metrics Dashboard', 'Customer Acquisition Tools', 'Brand Building Kit']
    },
    {
      title: 'Operations & HR',
      description: 'Operational processes, team management, and HR policy templates.',
      icon: Users,
      count: 10,
      resources: ['Process Documentation', 'Team Management Tools', 'HR Policy Templates', 'Performance Review Systems']
    },
    {
      title: 'Legal & Compliance',
      description: 'Legal frameworks, compliance checklists, and startup incorporation guides.',
      icon: FileText,
      count: 8,
      resources: ['Incorporation Guides', 'Legal Compliance Checklists', 'Contract Templates', 'IP Protection Frameworks']
    }
  ];

  const calculators = [
    {
      title: 'Startup Valuation Calculator',
      description: 'Estimate your startup valuation using multiple methodologies including DCF, market multiples, and risk-adjusted models.',
      complexity: 'Advanced',
      inputs: ['Revenue', 'Growth Rate', 'Market Size', 'Risk Factors'],
      popular: true
    },
    {
      title: 'Runway Calculator',
      description: 'Calculate how long your current funding will last and plan future fundraising milestones.',
      complexity: 'Simple',
      inputs: ['Current Cash', 'Monthly Burn', 'Revenue Growth', 'Future Milestones'],
      popular: true
    },
    {
      title: 'Equity Distribution Calculator',
      description: 'Fair equity distribution calculator for co-founders, employees, and advisors based on contribution and risk.',
      complexity: 'Intermediate',
      inputs: ['Co-founder Roles', 'Experience', 'Contribution', 'Risk Level'],
      popular: false
    },
    {
      title: 'Product Pricing Calculator',
      description: 'Optimize your product pricing using cost-plus, value-based, and competitive pricing models.',
      complexity: 'Intermediate',
      inputs: ['Cost Structure', 'Value Metrics', 'Competition', 'Market Position'],
      popular: true
    }
  ];

  const guides = [
    {
      title: 'Complete Guide to MVP Development',
      description: 'Step-by-step guide from idea validation to MVP launch with real examples and templates.',
      readTime: '45 min',
      level: 'Beginner',
      chapters: 8,
      downloadCount: 1890
    },
    {
      title: 'Scaling Startups: From 0 to 100 Employees',
      description: 'Comprehensive guide to scaling team, operations, and culture as your startup grows.',
      readTime: '60 min',
      level: 'Intermediate',
      chapters: 12,
      downloadCount: 1250
    },
    {
      title: 'Digital Marketing for B2B Startups',
      description: 'Complete digital marketing strategy for B2B startups including channels, metrics, and optimization.',
      readTime: '35 min',
      level: 'Intermediate',
      chapters: 6,
      downloadCount: 2100
    },
    {
      title: 'Legal Framework for Indian Startups',
      description: 'Essential legal considerations for startup incorporation, compliance, and growth in India.',
      readTime: '40 min',
      level: 'Advanced',
      chapters: 9,
      downloadCount: 980
    }
  ];

  const templates = [
    { name: 'Pitch Deck Template', downloads: 4200, category: 'Fundraising' },
    { name: 'Business Plan Template', downloads: 3800, category: 'Planning' },
    { name: 'Financial Model Template', downloads: 3200, category: 'Finance' },
    { name: 'User Research Template', downloads: 2900, category: 'Product' },
    { name: 'Marketing Strategy Template', downloads: 2600, category: 'Marketing' },
    { name: 'Employee Handbook Template', downloads: 2100, category: 'HR' }
  ];

  const stats = [
    { number: '50+', label: 'Free Resources', icon: Gift },
    { number: '25K+', label: 'Total Downloads', icon: Download },
    { number: '4.8/5', label: 'Average Rating', icon: Star },
    { number: '8+', label: 'Resource Categories', icon: BookOpen }
  ];

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-background via-muted/10 to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Settings className="w-4 h-4" />
              Free Tools • Templates • Guides • Calculators
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Startup <span className="text-gradient">Resource Hub</span>
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-4xl mx-auto mb-12">
              Access our comprehensive library of startup tools, templates, guides, and calculators. 
              Everything you need to build, scale, and fund your startup - completely free and based 
              on real-world experience from 100+ successful projects.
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

      {/* Featured Resources */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Featured <span className="text-gradient">Resources</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our most popular and comprehensive resources, trusted by thousands of entrepreneurs across India.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredResources.map((resource) => (
              <Card key={resource.id} className="border-2 hover:border-primary/30 transition-all duration-300 group">
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Badge className={resource.free ? 'bg-success/10 text-success border-success/20' : 'bg-primary/10 text-primary border-primary/20'}>
                        {resource.free ? 'Free' : 'Premium'}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {resource.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{resource.rating}</span>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {resource.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {resource.description}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Format:</span>
                      <span className="font-medium">{resource.format}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Downloads:</span>
                      <span className="font-medium">{resource.downloads.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Includes:</h4>
                    <ul className="space-y-1">
                      {resource.includes.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    {resource.free ? 'Download Free' : 'Get Premium Access'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Resource Categories */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Resource <span className="text-gradient">Categories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our organized collection of startup resources across all business functions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {resourceCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card key={category.title} className="border-2 hover:border-primary/30 transition-all duration-300 group cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {category.title}
                        </CardTitle>
                        <Badge variant="outline" className="text-xs mt-1">
                          {category.count} Resources
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {category.description}
                    </p>
                    
                    <div className="space-y-2">
                      {category.resources.map((resource) => (
                        <div key={resource} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <div className="w-1 h-1 bg-primary rounded-full"></div>
                          {resource}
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

      {/* Interactive Calculators */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Interactive <span className="text-gradient">Calculators</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Powerful calculators to help you make data-driven decisions for your startup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {calculators.map((calculator, index) => (
              <Card key={index} className="p-6 border-2 hover:border-primary/30 transition-colors group">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <Calculator className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex items-center gap-2">
                    {calculator.popular && (
                      <Badge className="bg-accent/10 text-accent border-accent/20 text-xs">
                        Popular
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {calculator.complexity}
                    </Badge>
                  </div>
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {calculator.title}
                </h3>

                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {calculator.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-medium mb-3">Required Inputs:</h4>
                  <div className="flex flex-wrap gap-2">
                    {calculator.inputs.map((input) => (
                      <Badge key={input} variant="secondary" className="text-xs">
                        {input}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full" variant="outline">
                  <Calculator className="w-4 h-4 mr-2" />
                  Launch Calculator
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guides Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Comprehensive <span className="text-gradient">Guides</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              In-depth guides covering every aspect of startup building and scaling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {guides.map((guide, index) => (
              <Card key={index} className="p-6 border-2 hover:border-primary/30 transition-colors group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs">
                        {guide.level}
                      </Badge>
                      <Badge variant="secondary" className="text-xs">
                        {guide.chapters} chapters
                      </Badge>
                    </div>

                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {guide.title}
                    </h3>

                    <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                      {guide.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div>Read time: {guide.readTime}</div>
                      <div>{guide.downloadCount.toLocaleString()} downloads</div>
                    </div>

                    <Button variant="outline" size="sm" className="w-full">
                      <FileText className="w-4 h-4 mr-2" />
                      Read Guide
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Templates */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Popular <span className="text-gradient">Templates</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready-to-use templates that save you time and ensure professional quality.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template, index) => (
                <Card key={index} className="p-6 border-2 hover:border-primary/30 transition-colors group cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="text-xs">
                      {template.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Download className="w-4 h-4" />
                      {template.downloads.toLocaleString()}
                    </div>
                  </div>

                  <h3 className="font-semibold group-hover:text-primary transition-colors mb-4">
                    {template.name}
                  </h3>

                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button size="lg">
                <ArrowRight className="w-5 h-5 mr-2" />
                View All Templates
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter & Access */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Get <span className="text-gradient">Exclusive Access</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12">
              Join our community to get early access to new resources, exclusive templates, 
              and premium tools designed specifically for Indian startups.
            </p>

            <Card className="p-8 border-2 border-primary/20">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="text-left">
                  <h3 className="text-2xl font-bold mb-4">Premium Resource Access</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-primary" />
                      Exclusive premium templates
                    </li>
                    <li className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-primary" />
                      Advanced calculators & tools
                    </li>
                    <li className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary" />
                      Early access to new guides
                    </li>
                    <li className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary" />
                      Community access & support
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                  <Button size="lg" className="w-full">
                    Get Premium Access
                  </Button>
                  <p className="text-sm text-muted-foreground">
                    30-day free trial. Cancel anytime.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
