'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  NavigationMenu, 
  NavigationMenuContent, 
  NavigationMenuItem, 
  NavigationMenuLink, 
  NavigationMenuList, 
  NavigationMenuTrigger 
} from '@/components/ui/navigation-menu';
import MagneticComponents from '@/components/animations/magnetic-effects';

const { MagneticButton } = MagneticComponents;

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    {
      title: 'Services',
      href: '/services',
      items: [
        { title: 'Foundation Tier', href: '/services/foundation', description: 'Essential startup services from ₹25K-₹1.5L' },
        { title: 'Growth Tier', href: '/services/growth', description: 'Advanced solutions from ₹1.5L-₹5L' },
        { title: 'Scale Tier', href: '/services/scale', description: 'Enterprise solutions from ₹5L-₹15L' },
        { title: 'Enterprise Tier', href: '/services/enterprise', description: 'Custom transformation programs ₹15L+' }
      ]
    },
    {
      title: 'Research',
      href: '/research',
      items: [
        { title: 'Industry Reports', href: '/research/industry-reports', description: 'Comprehensive market analysis' },
        { title: 'Technology Trends', href: '/research/technology-trends', description: 'Latest tech insights' },
        { title: 'Startup Insights', href: '/research/startup-insights', description: 'Entrepreneurship guidance' },
        { title: 'White Papers', href: '/research/white-papers', description: 'In-depth research documents' }
      ]
    },
    {
      title: 'Partnerships',
      href: '/partnerships',
      items: [
        { title: 'Strategen', href: '/partnerships/strategic/strategen', description: 'Digital strategy expertise' },
        { title: 'JACBS', href: '/partnerships/strategic/jacbs', description: 'Research collaboration' },
        { title: 'Technology Partners', href: '/partnerships/technology', description: 'Tech ecosystem alliances' },
        { title: 'Become a Partner', href: '/partnerships/apply', description: 'Join our network' }
      ]
    },
    {
      title: 'Resources',
      href: '/resources',
      items: [
        { title: 'Startup Tools', href: '/resources/startup-tools', description: 'Interactive calculators & templates' },
        { title: 'Industry Guides', href: '/resources/industry-guides', description: 'Comprehensive how-to guides' },
        { title: 'Case Studies', href: '/resources/case-studies', description: 'Real client success stories' },
        { title: 'Blog', href: '/resources/blog', description: 'Latest insights and tips' }
      ]
    }
  ];

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'glass-effect shadow-lg backdrop-blur-lg' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 relative">
                  <Image
                    src="/logo.png"
                    alt="OriginPath Logo"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
                <span className="text-xl font-bold text-gradient">OriginPath</span>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:block">
              <NavigationMenu>
                <NavigationMenuList className="flex space-x-1">
                  {navigationItems.map((item) => (
                    <NavigationMenuItem key={item.title}>
                      <NavigationMenuTrigger className="bg-transparent hover:bg-muted/50 text-foreground font-medium">
                        {item.title}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="w-96 p-6">
                          <div className="grid gap-3">
                            {item.items.map((subItem) => (
                              <NavigationMenuLink
                                key={subItem.title}
                                href={subItem.href}
                                className="group block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                              >
                                <div className="text-sm font-medium leading-none group-hover:text-primary">
                                  {subItem.title}
                                </div>
                                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                  {subItem.description}
                                </p>
                              </NavigationMenuLink>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ))}
                  
                  <NavigationMenuItem>
                    <Link href="/about" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                      About
                    </Link>
                  </NavigationMenuItem>
                  
                  <NavigationMenuItem>
                    <Link href="/contact" className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                      Contact
                    </Link>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </NavigationMenu>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <MagneticButton className="px-6 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
                <Link href="/contact/get-started">Get Started</Link>
              </MagneticButton>
              
              <Button 
                className="bg-gradient-primary text-white border-0 hover:shadow-lg transition-all duration-300"
                size="sm"
              >
                <Link href="/free-consultation">Free Consultation</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2 text-foreground"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-6 h-6" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              className="fixed right-0 top-0 bottom-0 w-80 bg-card shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-6 pt-20">
                <nav className="space-y-6">
                  {navigationItems.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link 
                        href={item.href} 
                        className="block text-lg font-medium text-foreground hover:text-primary transition-colors"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.title}
                      </Link>
                      <div className="mt-2 space-y-2 pl-4">
                        {item.items.map((subItem) => (
                          <Link
                            key={subItem.title}
                            href={subItem.href}
                            className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                  
                  <motion.div
                    className="space-y-2"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Link 
                      href="/about" 
                      className="block text-lg font-medium text-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      About
                    </Link>
                    <Link 
                      href="/contact" 
                      className="block text-lg font-medium text-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Contact
                    </Link>
                  </motion.div>
                  
                  <motion.div
                    className="pt-6 space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <Button 
                      className="w-full"
                      variant="outline"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Link href="/contact/get-started">Get Started</Link>
                    </Button>
                    <Button 
                      className="w-full bg-gradient-primary text-white border-0"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <Link href="/free-consultation">Free Consultation</Link>
                    </Button>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
