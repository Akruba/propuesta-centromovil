// ============================================
// 1. MOBILE NAVIGATION TOGGLE
// ============================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Cerrar menú al hacer click en un link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Cerrar menú al hacer click fuera
    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });
}

// ============================================
// 2. NAVBAR SCROLL EFFECT
// ============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ============================================
// 3. REVEAL ON SCROLL ANIMATIONS
// ============================================
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    revealElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('active');
        }
    });
};

// Intersection Observer para mejor performance
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

revealElements.forEach(element => {
    observer.observe(element);
});

// Backup con scroll listener
window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Ejecutar al cargar

// ============================================
// 4. SMOOTH SCROLL PARA LINKS INTERNOS
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // Offset por navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 5. GRÁFICO INTERACTIVO CON CHART.JS
// ============================================
const ctx = document.getElementById('roiChart');

if (ctx) {
    const gradient1 = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradient1.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
    gradient1.addColorStop(1, 'rgba(16, 185, 129, 0.01)');

    const gradient2 = ctx.getContext('2d').createLinearGradient(0, 0, 0, 400);
    gradient2.addColorStop(0, 'rgba(59, 130, 246, 0.2)');
    gradient2.addColorStop(1, 'rgba(59, 130, 246, 0.01)');

    const roiChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4', 'Mes 5', 'Mes 6'],
            datasets: [
                {
                    label: 'Ventas Generadas (Bs)',
                    data: [12000, 19000, 35000, 48000, 62000, 85000],
                    borderColor: '#10b981',
                    backgroundColor: gradient1,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: '#10b981',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverBackgroundColor: '#059669',
                    pointHoverBorderColor: '#fff',
                    yAxisID: 'y'
                },
                {
                    label: 'Inversión Marketing (Bs)',
                    data: [5000, 5500, 6000, 6000, 6500, 6500],
                    borderColor: '#3b82f6',
                    backgroundColor: gradient2,
                    borderWidth: 3,
                    borderDash: [8, 4],
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointHoverRadius: 8,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverBackgroundColor: '#2563eb',
                    pointHoverBorderColor: '#fff',
                    yAxisID: 'y1'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Proyección: Escalabilidad de Ventas vs Control de Inversión',
                    font: {
                        size: 16,
                        weight: '600',
                        family: "'Inter', sans-serif"
                    },
                    color: '#0f172a',
                    padding: {
                        top: 10,
                        bottom: 20
                    }
                },
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: {
                            size: 13,
                            family: "'Inter', sans-serif"
                        },
                        color: '#64748b'
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: '600'
                    },
                    bodyFont: {
                        size: 13
                    },
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    displayColors: true,
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            label += 'Bs ' + context.parsed.y.toLocaleString('es-BO');
                            return label;
                        }
                    }
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Ventas (Bs)',
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        color: '#10b981'
                    },
                    ticks: {
                        callback: function(value) {
                            return 'Bs ' + (value / 1000) + 'k';
                        },
                        color: '#64748b',
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)',
                        drawBorder: false
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Inversión (Bs)',
                        font: {
                            size: 12,
                            weight: '600'
                        },
                        color: '#3b82f6'
                    },
                    ticks: {
                        callback: function(value) {
                            return 'Bs ' + (value / 1000) + 'k';
                        },
                        color: '#64748b',
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        drawOnChartArea: false,
                        drawBorder: false
                    }
                },
                x: {
                    ticks: {
                        color: '#64748b',
                        font: {
                            size: 11
                        }
                    },
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Animación inicial del gráfico
    const chartContainer = document.querySelector('.chart-container');
    const chartObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                roiChart.update('show');
                chartObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    if (chartContainer) {
        chartObserver.observe(chartContainer);
    }
}

// ============================================
// 6. CONTADOR ANIMADO PARA NÚMEROS
// ============================================
const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = counter.textContent.trim();
        
        // Solo animar si es un número
        if (!isNaN(parseFloat(target))) {
            const updateCount = () => {
                const current = parseFloat(counter.textContent);
                const increment = parseFloat(target) / 50;
                
                if (current < parseFloat(target)) {
                    counter.textContent = Math.ceil(current + increment);
                    setTimeout(updateCount, 30);
                } else {
                    counter.textContent = target;
                }
            };
            
            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        counter.textContent = '0';
                        updateCount();
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });
            
            counterObserver.observe(counter);
        }
    });
};

animateCounters();

// ============================================
// 7. PARALLAX SUAVE EN HERO
// ============================================
const hero = document.querySelector('.hero');
if (hero) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = hero.querySelector('.hero-content');
        if (heroContent && scrolled < hero.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / hero.offsetHeight);
        }
    });
}

// ============================================
// 8. OPTIMIZACIÓN DE PERFORMANCE
// ============================================

// Lazy loading para imágenes
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback para navegadores antiguos
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}

// Throttle para scroll events
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Aplicar throttle a eventos de scroll
const throttledScroll = throttle(() => {
    revealOnScroll();
}, 100);

window.addEventListener('scroll', throttledScroll);

// ============================================
// 9. PRELOADER (OPCIONAL)
// ============================================
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger inicial de animaciones
    setTimeout(() => {
        revealOnScroll();
    }, 100);
});

// ============================================
// 10. ACCESIBILIDAD: FOCUS VISIBLE
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ============================================
// 11. EASTER EGG: CONSOLE MESSAGE
// ============================================
console.log('%c🚀 Propuesta Estratégica para Centro Móvil', 'color: #3b82f6; font-size: 16px; font-weight: bold;');
console.log('%cDesarrollado por Juan Daniel Ángelo Guzmán', 'color: #10b981; font-size: 12px;');
console.log('%cTransformación Digital & Aceleración B2B', 'color: #64748b; font-size: 11px;');
console.log('%c✨ Si estás viendo esto, eres parte del equipo correcto.', 'color: #8b5cf6; font-style: italic;');