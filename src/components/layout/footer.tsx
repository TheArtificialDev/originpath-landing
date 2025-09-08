'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Phone, MapPin, Linkedin, Twitter, Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import MagneticComponents from '@/components/animations/magnetic-effects';
import { fadeInUp, staggerContainer } from '@/lib/animations/config';

const { MagneticButton } = MagneticComponents;

const Footer = () => {
  const footerSections = [
    {
      title: 'Services',
      links: [
        { name: 'Foundation Tier', href: '/services/foundation' },
        { name: 'Growth Tier', href: '/services/growth' },
        { name: 'Scale Tier', href: '/services/scale' },
        { name: 'Enterprise Tier', href: '/services/enterprise' },
        { name: 'Service Comparison', href: '/services/compare' }
      ]
    },
    {
      title: 'Research',
      links: [
        { name: 'Industry Reports', href: '/research/industry-reports' },
        { name: 'Technology Trends', href: '/research/technology-trends' },
        { name: 'Startup Insights', href: '/research/startup-insights' },
        { name: 'White Papers', href: '/research/white-papers' },
        { name: 'Research Methodology', href: '/research/methodology' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Startup Tools', href: '/resources/startup-tools' },
        { name: 'Industry Guides', href: '/resources/industry-guides' },
        { name: 'Templates', href: '/resources/templates' },
        { name: 'Case Studies', href: '/resources/case-studies' },
        { name: 'Blog', href: '/resources/blog' }
      ]
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '/about' },
        { name: 'Our Team', href: '/about/team' },
        { name: 'Our Approach', href: '/about/approach' },
        { name: 'Careers', href: '/about/careers' },
        { name: 'Press & Media', href: '/about/press' }
      ]
    }
  ];

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@originpath.in',
      href: 'mailto:hello@originpath.in'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+91 98765 43210',
      href: 'tel:+919876543210'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Remote-First, India',
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      href: 'https://linkedin.com/company/originpath',
      label: 'LinkedIn'
    },
    {
      icon: Twitter,
      href: 'https://twitter.com/originpath',
      label: 'Twitter'
    },
    {
      icon: Github,
      href: 'https://github.com/originpath',
      label: 'GitHub'
    }
  ];

  const partnerLogos = [
    { name: 'Strategen', href: '/partnerships/strategic/strategen' },
    { name: 'JACBS', href: '/partnerships/strategic/jacbs' },
    { name: 'TechHub', href: '/partnerships/technology' },
    { name: 'InvestorConnect', href: '/partnerships/funding' }
  ];

  return (
    <footer className="bg-gradient-to-br from-background via-muted/20 to-background border-t">
      {/* Newsletter Section */}
      <motion.div
        className="border-b bg-primary/5"
        initial="initial"
        whileInView="animate"
        variants={staggerContainer}
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h3
              variants={fadeInUp}
              className="text-3xl font-bold mb-4"
            >
              Stay Ahead with <span className="text-gradient">Industry Insights</span>
            </motion.h3>
            
            <motion.p
              variants={fadeInUp}
              className="text-lg text-muted-foreground mb-8"
            >
              Get exclusive research reports, startup tips, and market insights delivered to your inbox monthly.
            </motion.p>
            
            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <MagneticButton strength={0.2}>
                <Button className="px-8 py-3 bg-gradient-primary text-white font-semibold">
                  Subscribe
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </MagneticButton>
            </motion.div>
            
            <motion.p
              variants={fadeInUp}
              className="text-sm text-muted-foreground mt-4"
            >
              Join 5,000+ entrepreneurs and get insights that drive results. Unsubscribe anytime.
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-6 gap-12"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {/* Company Info */}
          <motion.div variants={fadeInUp} className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 relative">
                <Image
                  src="/logo.png"
                  alt="OriginPath Logo"
                  width={40}
                  height={40}
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-bold text-gradient">OriginPath</span>
            </Link>
            
            <p className="text-muted-foreground leading-relaxed mb-6">
              India&apos;s premier remote-first platform for startup acceleration and digital transformation. 
              We empower entrepreneurs with research-driven solutions that deliver measurable impact.
            </p>
            
            {/* Contact Information */}
            <div className="space-y-3">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                const content = (
                  <div className="flex items-center gap-3 text-sm hover:text-primary transition-colors">
                    <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{info.value}</span>
                  </div>
                );
                
                return (
                  <div key={info.label}>
                    {info.href ? (
                      <a href={info.href}>{content}</a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}
            </div>
            
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <MagneticButton key={social.label} strength={0.3}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-muted hover:bg-primary rounded-lg flex items-center justify-center transition-colors group"
                    >
                      <Icon className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors" />
                    </a>
                  </MagneticButton>
                );
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <motion.div key={section.title} variants={fadeInUp}>
              <h4 className="font-semibold text-foreground mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Partner Logos */}
        <motion.div
          className="mt-16 pt-8 border-t"
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h4
            variants={fadeInUp}
            className="text-center font-semibold text-muted-foreground mb-8"
          >
            Trusted Partners
          </motion.h4>
          
          <div className="flex flex-wrap items-center justify-center gap-8">
            {partnerLogos.map((partner) => (
              <motion.div key={partner.name} variants={fadeInUp}>
                <Link
                  href={partner.href}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-muted hover:border-primary/30 transition-colors group"
                >
                  <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-sm">
                    {partner.name.charAt(0)}
                  </div>
                  <span className="font-medium text-muted-foreground group-hover:text-primary transition-colors">
                    {partner.name}
                  </span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024 OriginPath. All rights reserved. Made with ❤️ in India.
            </div>
            
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link href="/cookies" className="text-muted-foreground hover:text-primary transition-colors">
                Cookie Policy
              </Link>
              <Link href="/sitemap" className="text-muted-foreground hover:text-primary transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
