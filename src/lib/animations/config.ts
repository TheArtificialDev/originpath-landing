// Animation configurations for OriginPath website
// Liquid motion, morphing, parallax, and magnetic effects

export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

// Staggered container animations
export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

// Liquid morphing animation
export const liquidMorph = {
  initial: { 
    pathLength: 0,
    opacity: 0 
  },
  animate: { 
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: { duration: 2, ease: "easeInOut" },
      opacity: { duration: 0.5 }
    }
  }
};

// Magnetic hover effect
export const magneticHover = {
  initial: { scale: 1 },
  hover: { 
    scale: 1.05,
    transition: { type: "spring", stiffness: 300, damping: 20 }
  },
  tap: { scale: 0.95 }
};

// Floating animation for hero elements
export const floatingAnimation = {
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Parallax scroll effect
export const parallaxScroll = (offset: number) => ({
  initial: { y: 0 },
  animate: { y: offset },
  transition: { type: "spring", stiffness: 100, damping: 30 }
});

// 3D tilt effect
export const tiltEffect = {
  initial: { rotateX: 0, rotateY: 0 },
  hover: { 
    rotateX: 5, 
    rotateY: 10,
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

// Organic shape morphing
export const organicMorph = {
  initial: { 
    d: "M100,200 Q150,100 200,200 Q250,300 300,200 Q350,100 400,200 L400,400 L100,400 Z"
  },
  animate: { 
    d: [
      "M100,200 Q150,100 200,200 Q250,300 300,200 Q350,100 400,200 L400,400 L100,400 Z",
      "M100,250 Q150,150 200,250 Q250,350 300,250 Q350,150 400,250 L400,400 L100,400 Z",
      "M100,180 Q150,80 200,180 Q250,280 300,180 Q350,80 400,180 L400,400 L100,400 Z",
      "M100,200 Q150,100 200,200 Q250,300 300,200 Q350,100 400,200 L400,400 L100,400 Z"
    ],
    transition: {
      duration: 8,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

// Particle system configuration
export const particleConfig = {
  particles: {
    number: {
      value: 50,
      density: { enable: true, value_area: 800 }
    },
    color: { value: "#6366f1" },
    shape: { type: "circle" },
    opacity: {
      value: 0.5,
      random: false,
      anim: { enable: false }
    },
    size: {
      value: 3,
      random: true,
      anim: { enable: false }
    },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#6366f1",
      opacity: 0.4,
      width: 1
    },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false
    }
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "grab" },
      onclick: { enable: true, mode: "push" },
      resize: true
    },
    modes: {
      grab: { distance: 140, line_linked: { opacity: 1 } },
      bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
      repulse: { distance: 200, duration: 0.4 },
      push: { particles_nb: 4 },
      remove: { particles_nb: 2 }
    }
  },
  retina_detect: true
};

// Scroll-triggered reveal animation
export const scrollReveal = {
  initial: { opacity: 0, y: 50, scale: 0.95 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  viewport: { once: true, amount: 0.3 }
};

// Text stagger animation
export const textStagger = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

export const letterAnimation = {
  initial: { opacity: 0, y: 50 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
};

// Custom easing curves
export const easings = {
  easeInOutCubic: [0.22, 1, 0.36, 1],
  easeOutExpo: [0.19, 1, 0.22, 1],
  easeInOutQuart: [0.76, 0, 0.24, 1],
  easeOutBack: [0.34, 1.56, 0.64, 1]
};
