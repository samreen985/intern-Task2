function showMessage() {
    alert('Button clicked! Welcome to your website.');
}

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navCloseBtn = document.getElementById('navCloseBtn');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

if (navCloseBtn && navLinks) {
    navCloseBtn.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
}

const dropdowns = document.querySelectorAll('.dropdown');
const submenus = document.querySelectorAll('.dropdown-submenu');

dropdowns.forEach(dropdown => {
    const dropdownLink = dropdown.querySelector('a');
    
    dropdownLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
      
        dropdown.classList.toggle('active');
  
        dropdowns.forEach(otherDropdown => {
            if (otherDropdown !== dropdown) {
                otherDropdown.classList.remove('active');
            }
        });
        
        console.log('Dropdown clicked:', dropdown.querySelector('a').textContent);
    });
 
    const arrow = dropdown.querySelector('.dropdown-arrow');
    if (arrow) {
        arrow.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            dropdown.classList.toggle('active');
         
            dropdowns.forEach(otherDropdown => {
                if (otherDropdown !== dropdown) {
                    otherDropdown.classList.remove('active');
                }
            });
            
            console.log('Arrow clicked for:', dropdown.querySelector('a').textContent);
        });
    }
});

submenus.forEach(submenu => {
    const submenuLink = submenu.querySelector('a');
    
    submenuLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        submenu.classList.toggle('active');
    
        submenus.forEach(otherSubmenu => {
            if (otherSubmenu !== submenu) {
                otherSubmenu.classList.remove('active');
            }
        });
        
        console.log('Submenu clicked:', submenu.querySelector('a').textContent);
    });
    
    const submenuArrow = submenu.querySelector('.submenu-arrow');
    if (submenuArrow) {
        submenuArrow.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            submenu.classList.toggle('active');
        
            submenus.forEach(otherSubmenu => {
                if (otherSubmenu !== submenu) {
                    otherSubmenu.classList.remove('active');
                }
            });
            
            console.log('Submenu arrow clicked for:', submenu.querySelector('a').textContent);
        });
    }
});

const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slider-dots .dot');
let currentSlide = 0;
let sliderInterval = null;

function showSlide(idx, direction = 'right') {
    slides.forEach((slide, i) => {
        slide.classList.remove('slide-in-left', 'slide-in-right', 'active');
        if (i === idx) {
            slide.classList.add('active');
            slide.classList.add(direction === 'right' ? 'slide-in-right' : 'slide-in-left');
        }
    });
    dots.forEach((d, i) => {
        d.classList.toggle('active', i === idx);
    });
    currentSlide = idx;
}

function nextSlide() {
    let next = (currentSlide + 1) % slides.length;
    showSlide(next, 'right');
}

function prevSlide() {
    let prev = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(prev, 'left');
}

function startSlider() {
    if (sliderInterval) clearInterval(sliderInterval);
    sliderInterval = setInterval(nextSlide, 4000);
}

dots.forEach(dot => {
    dot.addEventListener('click', function() {
        const idx = parseInt(this.getAttribute('data-slide'));
        const direction = idx > currentSlide ? 'right' : 'left';
        showSlide(idx, direction);
        startSlider(); 
    });
});

showSlide(0);
startSlider();

(function() {
  const slides = document.querySelectorAll('.howitworks-slide');
  const leftBtns = document.querySelectorAll('.howitworks-arrow-left');
  const rightBtns = document.querySelectorAll('.howitworks-arrow-right');
  let current = 0;
  let timer;
  let isAnimating = false;

  function showSlide(idx) {
    if (isAnimating || idx === current) return;
    isAnimating = true;
    slides[current].classList.remove('active');
    slides[idx].classList.add('active');
    current = idx;
    isAnimating = false;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  function prevSlide() {
    showSlide((current - 1 + slides.length) % slides.length);
  }

  function startAutoSlide() {
    timer = setInterval(nextSlide, 4000);
  }

  function stopAutoSlide() {
    clearInterval(timer);
  }

  rightBtns.forEach(btn => btn.addEventListener('click', () => {
    stopAutoSlide();
    nextSlide();
    startAutoSlide();
  }));
  leftBtns.forEach(btn => btn.addEventListener('click', () => {
    stopAutoSlide();
    prevSlide();
    startAutoSlide();
  }));

  slides.forEach((slide, i) => {
    if (i !== 0) {
      slide.classList.remove('active');
    } else {
      slide.classList.add('active');
    }
  });
  startAutoSlide();
})();

(function() {
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.testimonial-dot');
  let current = 0;
  let timer;
  let isAnimating = false;

  function showSlide(idx) {
    if (isAnimating || idx === current) return;
    isAnimating = true;
    slides[current].classList.remove('active');
    slides[idx].classList.add('active');
    current = idx;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
    isAnimating = false;
  }

  function nextSlide() {
    showSlide((current + 1) % slides.length);
  }

  function goToSlide(idx) {
    showSlide(idx);
  }

  function startAutoSlide() {
    timer = setInterval(nextSlide, 4000);
  }

  function stopAutoSlide() {
    clearInterval(timer);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stopAutoSlide();
      goToSlide(i);
      startAutoSlide();
    });
  });
  slides.forEach((slide, i) => {
    if (i !== 0) {
      slide.classList.remove('active');
    } else {
      slide.classList.add('active');
    }
  });
  dots[0].classList.add('active');
  startAutoSlide();
})();

const scrollIndicatorBtn = document.getElementById('scrollIndicatorBtn');
if (scrollIndicatorBtn) {
    scrollIndicatorBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

const navbar = document.querySelector('.navbar');
const navLinksEls = document.querySelectorAll('.nav-links li a');
const sections = [
    { id: 'home', linkText: 'Home' },
    { id: 'about', linkText: 'About Us' },
];

function onScroll() {
    if (window.scrollY > 10) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    let found = false;
    sections.forEach(section => {
        const sec = document.getElementById(section.id);
        if (sec) {
            const rect = sec.getBoundingClientRect();
            if (rect.top <= 80 && rect.bottom > 80 && !found) {
                navLinksEls.forEach(link => {
                    if (link.textContent.trim() === section.linkText) {
                        link.classList.add('active-link');
                    } else {
                        link.classList.remove('active-link');
                    }
                });
                found = true;
            }
        }
    });
    if (!found) {
        navLinksEls.forEach(link => link.classList.remove('active-link'));
    }
}
window.addEventListener('scroll', onScroll);
onScroll(); 
const galleryFilters = document.querySelectorAll('.gallery-filter');
const galleryItems = document.querySelectorAll('.gallery-item');

const filterMap = {
  'ALL': () => true,
  'EVENTS': (item, i) => [0,1,2,3].includes(i),
  'PARTY': (item, i) => [1,3,4].includes(i),
  'HOLIDAYS': (item, i) => [2,4].includes(i)
};

galleryFilters.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
        galleryFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.textContent.trim().toUpperCase();
    galleryItems.forEach((item, i) => {
      if (filterMap[filter](item, i)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    });
}); 

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {

        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
      
        const socialLinks = document.querySelectorAll('.social-link');
        if(this.getAttribute('href') === '#contact') {
            socialLinks.forEach(l => l.classList.add('highlight-social'));
        } else {
            socialLinks.forEach(l => l.classList.remove('highlight-social'));
        }

        const section = document.querySelector(this.getAttribute('href'));
        if(section) {
            e.preventDefault();
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    let scrollPos = window.scrollY || window.pageYOffset;
    let contactActive = false;
    let found = false;
    sections.forEach(section => {
        const id = section.getAttribute('id');
        const navLinks = document.querySelectorAll('.nav-link[href="#' + id + '"]');
        navLinks.forEach(navLink => {
            if(
                section.offsetTop <= scrollPos + 80 &&
                section.offsetTop + section.offsetHeight > scrollPos + 80
            ) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
                navLink.classList.add('active-link');
                found = true;
                if(id === 'contact') contactActive = true;
            }
        });
    });
    const socialLinks = document.querySelectorAll('.social-link');
    if(contactActive) {
        socialLinks.forEach(l => l.classList.add('highlight-social'));
    } else {
        socialLinks.forEach(l => l.classList.remove('highlight-social'));
    }
    if(!found) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active-link'));
    }
}); 

function handleScrollAnimations() {
    const sections = document.querySelectorAll('.features-section, .amortization-section, .aboutus-section, .team-section, .gallery-section, .howitworks-section, .services-section, .testimonials-section, .pricing-section, .faq-section, .contact-services-section, .blog-section, .contact-section');
    const containers = document.querySelectorAll('.amortization-container, .aboutus-container, .howitworks-slider, .testimonials-slider, .contact-services-container');
    const childElements = document.querySelectorAll('.feature-item, .team-member, .gallery-item, .service-card, .pricing-card, .blog-card');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('features-section') ||
                    entry.target.classList.contains('amortization-section') ||
                    entry.target.classList.contains('aboutus-section') ||
                    entry.target.classList.contains('team-section') ||
                    entry.target.classList.contains('gallery-section') ||
                    entry.target.classList.contains('howitworks-section') ||
                    entry.target.classList.contains('services-section') ||
                    entry.target.classList.contains('testimonials-section') ||
                    entry.target.classList.contains('pricing-section') ||
                    entry.target.classList.contains('faq-section') ||
                    entry.target.classList.contains('contact-services-section') ||
                    entry.target.classList.contains('blog-section') ||
                    entry.target.classList.contains('contact-section')) {
                    entry.target.classList.add('section-animate');
                }
              
                if (entry.target.classList.contains('amortization-container') ||
                    entry.target.classList.contains('aboutus-container') ||
                    entry.target.classList.contains('howitworks-slider') ||
                    entry.target.classList.contains('testimonials-slider') ||
                    entry.target.classList.contains('contact-services-container')) {
                    entry.target.classList.add('container-animate');
                }
              
                if (entry.target.classList.contains('feature-item') ||
                    entry.target.classList.contains('team-member') ||
                    entry.target.classList.contains('gallery-item') ||
                    entry.target.classList.contains('service-card') ||
                    entry.target.classList.contains('pricing-card') ||
                    entry.target.classList.contains('blog-card')) {
                    entry.target.classList.add('animate');
                }
            }
        });
    }, observerOptions);
 
    sections.forEach(section => observer.observe(section));
    containers.forEach(container => observer.observe(container));
    childElements.forEach(element => observer.observe(element));
}

document.addEventListener('DOMContentLoaded', function() {
    handleScrollAnimations();
});

window.addEventListener('load', function() {
    handleScrollAnimations();
}); 