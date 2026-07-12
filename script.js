/* ==========================================================================
   Blinky Premium Landing Page Script
   Interactive Canvas Fire Embers Animation & GSAP ScrollTrigger Configurations
   ========================================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // --- Background Embers Canvas Animation ---
  const canvas = document.getElementById('fire-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    
    resize();
    window.addEventListener('resize', resize);

    class Ember {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + Math.random() * 80;
        this.size = Math.random() * 2.0 + 0.4;
        this.speedY = Math.random() * 1.2 + 0.3;
        this.speedX = (Math.random() - 0.5) * 0.4;
        this.opacity = Math.random() * 0.7 + 0.2;
        this.fade = Math.random() * 0.005 + 0.001;
        this.color = this.getRandomColor();
        this.glow = Math.random() > 0.7;
      }

      getRandomColor() {
        const colors = [
          '#ff4d00', // Fire orange-red
          '#ff7700', // Bright orange
          '#ffb700', // Golden yellow
          '#ffffff'  // Center heat sparkle
        ];
        const weights = [0.5, 0.3, 0.15, 0.05];
        const randomVal = Math.random();
        
        let cumulativeWeight = 0;
        for (let i = 0; i < colors.length; i++) {
          cumulativeWeight += weights[i];
          if (randomVal <= cumulativeWeight) {
            return colors[i];
          }
        }
        return colors[0];
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX;
        
        this.speedX += (Math.random() - 0.5) * 0.05;
        this.opacity -= this.fade;

        if (this.opacity <= 0 || this.y < -10) {
          this.reset();
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        if (this.glow) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#ff4d00';
        }

        ctx.fill();
        ctx.restore();
      }
    }

    const particleCount = 80; // Optimized for performance
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Ember());
    }

    function loop() {
      ctx.fillStyle = '#07070a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(loop);
    }

    loop();
  }

  // --- GSAP Scroll-Triggered Animations ---
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Load Entry Animation
    gsap.from('.hero-fade-in', {
      opacity: 0,
      y: 40,
      stagger: 0.15,
      duration: 1.2,
      ease: 'power3.out'
    });

    // 2. Section Headers
    gsap.utils.toArray('.scroll-anim-header').forEach(header => {
      gsap.from(header, {
        scrollTrigger: {
          trigger: header,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        opacity: 0,
        y: 35,
        duration: 0.8,
        ease: 'power2.out'
      });
    });

    // 3. Interactive Gallery elements
    gsap.from('.scroll-anim-left', {
      scrollTrigger: {
        trigger: '#showcase',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: -40,
      duration: 1.0,
      ease: 'power2.out'
    });

    gsap.from('.scroll-anim-right', {
      scrollTrigger: {
        trigger: '#showcase',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: 40,
      duration: 1.0,
      ease: 'power2.out'
    });

    // 4. How It Works steps stagger
    gsap.from('.scroll-anim-item', {
      scrollTrigger: {
        trigger: '#how-it-works',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 45,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power2.out'
    });

    // 5. Bento capabilities grid stagger
    gsap.from('.scroll-anim-bento', {
      scrollTrigger: {
        trigger: '#capabilities',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 45,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power2.out'
    });

    // 6. Downloads cards stagger
    gsap.from('.scroll-anim-download', {
      scrollTrigger: {
        trigger: '#downloads',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 45,
      stagger: 0.15,
      duration: 0.8,
      ease: 'power2.out'
    });

    // 7. Developer CLI Terminal trigger
    gsap.from('.scroll-anim-terminal', {
      scrollTrigger: {
        trigger: '#quickstart',
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 50,
      duration: 1.0,
      ease: 'power2.out'
    });
  }
});

/* ==========================================================================
   INTERACTIVE APP SHOWCASE TAB SWITCHER
   ========================================================================== */

const showcaseData = [
  {
    title: "Blinky Chat Summarizer - WhatsApp Integration",
    img: "img/Screenshot 2026-07-11 190339.png",
    desc: "Scans active workspace chats (like WhatsApp or Slack) to generate real-time meeting updates, decisions, and action item task lists directly over your screen."
  },
  {
    title: "Blinky Action Guide - Windows Personalization Settings",
    img: "img/Screenshot 2026-07-11 190401.png",
    desc: "Provides interactive step-by-step guidance over native Windows settings menus, visually highlighting the target elements (like 'Apps') with a glowing green border overlay."
  },
  {
    title: "Blinky Web Extractor - Google Chrome Product Page Analysis",
    img: "img/Screenshot 2026-07-12 111513.png",
    desc: "Reads active browser content in real-time to extract and present structured metadata such as merchants, prices, and source video references."
  },
  {
    title: "Blinky Media Controller - Spotify Playback Automation",
    img: "img/Screenshot 2026-07-12 111536.png",
    desc: "Integrates with desktop clients like Spotify to execute control commands (such as seeking forward 30 seconds) directly on typed or spoken requests."
  },
  {
    title: "Blinky Visual Screen Reader - Layout & OCR Mapping",
    img: "img/blinky-screen-read.jpg",
    desc: "Translates active application layouts into structured semantic coordinate maps, executing local OCR and element extraction completely offline."
  }
];

window.switchTab = function(index) {
  const tabs = document.querySelectorAll('.showcase-tab-btn');
  tabs.forEach((tab, i) => {
    if (i === index) {
      tab.classList.add('active');
    } else {
      tab.classList.remove('active');
    }
  });
  
  const img = document.getElementById('showcase-img');
  const desc = document.getElementById('showcase-desc');
  const winTitle = document.getElementById('showcase-window-title');
  
  if (img && desc && winTitle) {
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = showcaseData[index].img;
      img.alt = showcaseData[index].title;
      desc.textContent = showcaseData[index].desc;
      winTitle.textContent = showcaseData[index].title;
      img.style.opacity = 1;
    }, 200);
  }
};
