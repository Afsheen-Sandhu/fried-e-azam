/*=============== HERO SECTION CONTINUOUS ANIMATIONS ===============*/
const initHeroAnimations = () => {
  const heroImages = document.querySelectorAll('.home__img-img');
  const chickenDamImages = document.querySelectorAll('.chicken-dam');
  // =============== MOBILE NAVIGATION ===============
document.addEventListener('DOMContentLoaded', function() {
  const nav = document.querySelector('.nav');
  const navToggle = document.getElementById('nav-toggle');
  const navClose = document.getElementById('nav-close');
  const navLinks = document.querySelectorAll('.nav-link');
  const body = document.body;

  // Show menu
  if (navToggle) {
      navToggle.addEventListener('click', () => {
          nav.classList.add('show-menu');
          body.classList.add('menu-open');
      });
  }

  // Hide menu
  if (navClose) {
      navClose.addEventListener('click', () => {
          nav.classList.remove('show-menu');
          body.classList.remove('menu-open');
      });
  }

  // Close menu when clicking on nav links
  navLinks.forEach(link => {
      link.addEventListener('click', () => {
          nav.classList.remove('show-menu');
          body.classList.remove('menu-open');
      });
  });

  // Close menu when clicking outside (for mobile)
  document.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
          if (!nav.contains(e.target) && 
              !navToggle.contains(e.target) && 
              nav.classList.contains('show-menu')) {
              nav.classList.remove('show-menu');
              body.classList.remove('menu-open');
          }
      }
  });

  // Handle window resize
  window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
          nav.classList.remove('show-menu');
          body.classList.remove('menu-open');
      }
  });

  // Smooth scrolling for anchor links
  navLinks.forEach(link => {
      link.addEventListener('click', function(e) {
          const href = this.getAttribute('href');
          
          // Check if it's an anchor link (starts with #)
          if (href && href.startsWith('#')) {
              e.preventDefault();
              const targetId = href.substring(1);
              const targetElement = document.getElementById(targetId);
              
              if (targetElement) {
                  const headerHeight = document.querySelector('.header').offsetHeight;
                  const targetPosition = targetElement.offsetTop - headerHeight;
                  
                  window.scrollTo({
                      top: targetPosition,
                      behavior: 'smooth'
                  });
              }
          }
      });
  });

  // Active link highlighting based on scroll position
  const sections = document.querySelectorAll('section[id]');
  
  function highlightActiveLink() {
      const scrollY = window.pageYOffset;
      const headerHeight = document.querySelector('.header').offsetHeight;
      
      sections.forEach(section => {
          const sectionHeight = section.offsetHeight;
          const sectionTop = section.offsetTop - headerHeight - 50;
          const sectionId = section.getAttribute('id');
          const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
          
          if (correspondingLink) {
              if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                  correspondingLink.classList.add('active');
              } else {
                  correspondingLink.classList.remove('active');
              }
          }
      });
  }

  // Throttled scroll event listener for better performance
  let ticking = false;
  
  function onScroll() {
      if (!ticking) {
          requestAnimationFrame(() => {
              highlightActiveLink();
              ticking = false;
          });
          ticking = true;
      }
  }
  
  window.addEventListener('scroll', onScroll);
  
  // Initial call to set active link on page load
  highlightActiveLink();
});
  // Add continuous floating animation to hero chicken images
  heroImages.forEach((img, index) => {
    img.style.animation = `heroFloat ${3 + index * 0.5}s ease-in-out infinite`;
  });
  
  // Randomize chicken-dam image positions and add continuous floating animation
  chickenDamImages.forEach((img, index) => {
    // Generate random positions
    const randomTop = Math.random() * 70 + 10; // 10% to 80%
    const randomLeft = Math.random() * 80 + 5; // 5% to 85%
    const randomRight = Math.random() * 80 + 5; // 5% to 85%
    const useLeft = Math.random() > 0.5; // Randomly choose left or right positioning
    
    // Apply random positioning
    if (useLeft) {
      img.style.top = `${randomTop}%`;
      img.style.left = `${randomLeft}%`;
      img.style.right = 'auto';
    } else {
      img.style.top = `${randomTop}%`;
      img.style.right = `${randomRight}%`;
      img.style.left = 'auto';
    }
    
    // Add floating animation with random timing
    img.style.animation = `heroFloatSlow ${4 + index * 0.2 + Math.random() * 0.5}s ease-in-out infinite`;
  });
};

/*=============== GLOBAL SCROLL REVEAL ANIMATION ===============*/
const globalScrollReveal = () => {
  // About section elements (available on all pages if about section exists)
  const aboutSection = document.querySelector('#about');
  const aboutImages = document.querySelector('.about__images');
  const aboutBucketItems = document.querySelectorAll('.about__bucket-item');
  const aboutBucketImgs = document.querySelectorAll('.about__bucket-img');
  const aboutMessageBoxes = document.querySelectorAll('.about__message-box');
  const aboutMessageTexts = document.querySelectorAll('.about__message-text');
  const aboutContent = document.querySelector('.about__content');
  const sectionSubtitle = document.querySelector('#about .section__subtitle');
  const sectionTitle = document.querySelector('#about .section__title');
  const aboutDescription = document.querySelector('.about__description');
  const aboutButton = document.querySelector('.about__button');
  const aboutImage = document.querySelector('.about__img');

  // Order section elements
  const orderSection = document.querySelector('#order');
  const orderHeader = document.querySelector('.order__header');
  const orderImage = document.querySelector('.order__img');
  const orderItems = document.querySelectorAll('.order__item');

  // Combo section elements
  const comboSection = document.querySelector('#combo');
  const comboHeader = document.querySelector('.combo__header');
  const comboImage = document.querySelector('.combo__img');
  const comboItems = document.querySelectorAll('.combo__item');

  // Set initial hidden states for about section animation
  const setAboutInitialStates = () => {
    if (!aboutSection) return;
    
    if (aboutImages) {
      aboutImages.style.opacity = '0';
      aboutImages.style.transform = 'translateX(-100px)';
    }
    
    aboutBucketItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'scale(0.3) translateY(50px)';
    });
    
    aboutBucketImgs.forEach(img => {
      img.style.opacity = '0';
      img.style.transform = 'scale(0.8) rotate(-10deg)';
    });
    
    aboutMessageBoxes.forEach(box => {
      box.style.opacity = '0';
      box.style.transform = 'scale(0) rotate(0deg)';
    });
    
    aboutMessageTexts.forEach(text => {
      text.style.opacity = '0';
      text.style.transform = 'translateY(10px)';
    });
    
    if (aboutContent) {
      aboutContent.style.opacity = '0';
      aboutContent.style.transform = 'translateY(30px)';
    }
    
    if (sectionSubtitle) {
      sectionSubtitle.style.opacity = '0';
      sectionSubtitle.style.transform = 'translateX(-30px)';
    }
    
    if (sectionTitle) {
      sectionTitle.style.opacity = '0';
      sectionTitle.style.transform = 'translateY(20px)';
    }
    
    if (aboutDescription) {
      aboutDescription.style.opacity = '0';
      aboutDescription.style.transform = 'translateY(20px)';
    }
    
    if (aboutButton) {
      aboutButton.style.opacity = '0';
      aboutButton.style.transform = 'translateY(20px) scale(0.9)';
    }
    
    if (aboutImage) {
      aboutImage.style.opacity = '0';
      aboutImage.style.transform = 'scale(0.8) translateY(50px)';
    }
  };

  // Set initial hidden states for order section animation
  const setOrderInitialStates = () => {
    if (!orderSection) return;
    
    if (orderHeader) {
      orderHeader.style.opacity = '0';
      orderHeader.style.transform = 'translateY(-30px)';
    }
    
    if (orderImage) {
      orderImage.style.opacity = '0';
      orderImage.style.transform = 'scale(0.8) translateY(30px)';
    }
    
    orderItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(50px)';
    });
  };

  // Set initial hidden states for combo section animation
  const setComboInitialStates = () => {
    if (!comboSection) return;
    
    if (comboHeader) {
      comboHeader.style.opacity = '0';
      comboHeader.style.transform = 'translateY(-30px)';
    }
    
    if (comboImage) {
      comboImage.style.opacity = '0';
      comboImage.style.transform = 'scale(0.8) translateY(30px)';
    }
    
    comboItems.forEach(item => {
      item.style.opacity = '0';
      item.style.transform = 'translateX(50px)';
    });
  };

  // Function to trigger about section animations
  const triggerAboutAnimations = () => {
    if (!aboutSection) return;
    
    // Images container
    setTimeout(() => {
      if (aboutImages) {
        aboutImages.style.opacity = '1';
        aboutImages.style.transform = 'translateX(0)';
      }
    }, 100);

    // Bucket items
    setTimeout(() => {
      aboutBucketItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'scale(1) translateY(0)';
      });
    }, 200);

    // Individual bucket images
    setTimeout(() => {
      aboutBucketImgs.forEach(img => {
        img.style.opacity = '1';
        img.style.transform = 'scale(1) rotate(0deg)';
      });
    }, 400);

    // Message boxes
    setTimeout(() => {
      aboutMessageBoxes.forEach(box => {
        box.style.opacity = '1';
        box.style.transform = 'scale(1) rotate(-5deg)';
      });
    }, 600);

    // Message text inside boxes
    setTimeout(() => {
      aboutMessageTexts.forEach(text => {
        text.style.opacity = '1';
        text.style.transform = 'translateY(0)';
      });
    }, 800);

    // Content container
    setTimeout(() => {
      if (aboutContent) {
        aboutContent.style.opacity = '1';
        aboutContent.style.transform = 'translateY(0)';
      }
    }, 500);

    // Section subtitle
    setTimeout(() => {
      if (sectionSubtitle) {
        sectionSubtitle.style.opacity = '1';
        sectionSubtitle.style.transform = 'translateX(0)';
      }
    }, 700);

    // Section title
    setTimeout(() => {
      if (sectionTitle) {
        sectionTitle.style.opacity = '1';
        sectionTitle.style.transform = 'translateY(0)';
      }
    }, 900);

    // About description
    setTimeout(() => {
      if (aboutDescription) {
        aboutDescription.style.opacity = '1';
        aboutDescription.style.transform = 'translateY(0)';
      }
    }, 1100);

    // About button
    setTimeout(() => {
      if (aboutButton) {
        aboutButton.style.opacity = '1';
        aboutButton.style.transform = 'translateY(0) scale(1)';
      }
    }, 1300);

    // About image
    setTimeout(() => {
      if (aboutImage) {
        aboutImage.style.opacity = '1';
        aboutImage.style.transform = 'scale(1) translateY(0)';
      }
    }, 1500);
  };

  // Function to trigger order section animations
  const triggerOrderAnimations = () => {
    if (!orderSection) return;
    
    // Header
    setTimeout(() => {
      if (orderHeader) {
        orderHeader.style.opacity = '1';
        orderHeader.style.transform = 'translateY(0)';
      }
    }, 100);

    // Image
    setTimeout(() => {
      if (orderImage) {
        orderImage.style.opacity = '1';
        orderImage.style.transform = 'scale(1) translateY(0)';
      }
    }, 300);

    // Order items
    setTimeout(() => {
      orderItems.forEach((item, index) => {
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, index * 200);
      });
    }, 500);
  };

  // Function to trigger combo section animations
  const triggerComboAnimations = () => {
    if (!comboSection) return;
    
    // Header
    setTimeout(() => {
      if (comboHeader) {
        comboHeader.style.opacity = '1';
        comboHeader.style.transform = 'translateY(0)';
      }
    }, 100);

    // Image
    setTimeout(() => {
      if (comboImage) {
        comboImage.style.opacity = '1';
        comboImage.style.transform = 'scale(1) translateY(0)';
      }
    }, 300);

    // Combo items
    setTimeout(() => {
      comboItems.forEach((item, index) => {
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, index * 200);
      });
    }, 500);
  };

  // Intersection Observer for scroll-triggered animations
  const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.id === 'about') {
          triggerAboutAnimations();
        } else if (entry.target.id === 'order') {
          triggerOrderAnimations();
        } else if (entry.target.id === 'combo') {
          triggerComboAnimations();
        }
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Initialize animations
  setAboutInitialStates();
  setOrderInitialStates();
  setComboInitialStates();
  
  // Observe sections if they exist
  if (aboutSection) {
    observer.observe(aboutSection);
    
    // Check if about section is already visible on page load
    window.addEventListener('load', () => {
      const aboutRect = aboutSection.getBoundingClientRect();
      const isVisible = aboutRect.top < window.innerHeight && aboutRect.bottom > 0;
      if (isVisible) {
        setTimeout(triggerAboutAnimations, 500);
      }
    });
  }
  
  if (orderSection) {
    observer.observe(orderSection);
    
    // Check if order section is already visible on page load
    window.addEventListener('load', () => {
      const orderRect = orderSection.getBoundingClientRect();
      const isVisible = orderRect.top < window.innerHeight && orderRect.bottom > 0;
      if (isVisible) {
        setTimeout(triggerOrderAnimations, 500);
      }
    });
  }

  if (comboSection) {
    observer.observe(comboSection);
    
    // Check if combo section is already visible on page load
    window.addEventListener('load', () => {
      const comboRect = comboSection.getBoundingClientRect();
      const isVisible = comboRect.top < window.innerHeight && comboRect.bottom > 0;
      if (isVisible) {
        setTimeout(triggerComboAnimations, 500);
      }
    });
  }

  // Additional scroll listener for backup
  window.addEventListener('scroll', () => {
    if (aboutSection) {
      const aboutRect = aboutSection.getBoundingClientRect();
      const isVisible = aboutRect.top < window.innerHeight * 0.8;
      if (isVisible && aboutImages && aboutImages.style.opacity === '0') {
        triggerAboutAnimations();
      }
    }
    
    if (orderSection) {
      const orderRect = orderSection.getBoundingClientRect();
      const isVisible = orderRect.top < window.innerHeight * 0.8;
      if (isVisible && orderHeader && orderHeader.style.opacity === '0') {
        triggerOrderAnimations();
      }
    }

    if (comboSection) {
      const comboRect = comboSection.getBoundingClientRect();
      const isVisible = comboRect.top < window.innerHeight * 0.8;
      if (isVisible && comboHeader && comboHeader.style.opacity === '0') {
        triggerComboAnimations();
      }
    }
  });
};

// Initialize all animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimations();
  globalScrollReveal();
});