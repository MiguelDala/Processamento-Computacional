/**
 * PROJETO FINAL - PROCESSAMENTO COMPUTACIONAL
 * JavaScript para Interatividade e Animações
 * UFCD 0802 - Escola Técnica do Fundão
 */

// ============================================
// INICIALIZAÇÃO
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initLoadingScreen();
    initScrollProgress();
    initNavigation();
    initScrollEffects();
    initScrollToTop();
    initAnimations();
});

// ============================================
// LOADING SCREEN
// ============================================

function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    if (loadingScreen) {
        // Esconder o loading screen quando a página estiver totalmente carregada
        window.addEventListener('load', function() {
            setTimeout(function() {
                loadingScreen.style.opacity = '0';
                loadingScreen.style.transition = 'opacity 0.5s ease';
                setTimeout(function() {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 500);
        });
    }
}

// ============================================
// BARRA DE PROGRESSO DE SCROLL
// ============================================

function initScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    
    if (scrollProgress) {
        window.addEventListener('scroll', function() {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
        });
    }
}

// ============================================
// NAVEGAÇÃO RESPONSIVA
// ============================================

function initNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle do menu móvel
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Fechar menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Fechar menu ao clicar fora
    document.addEventListener('click', function(event) {
        if (window.innerWidth <= 768) {
            if (!menuToggle.contains(event.target) && !navMenu.contains(event.target)) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Atualizar link ativo ao fazer scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

// ============================================
// ATUALIZAR LINK ATIVO NA NAVEGAÇÃO
// ============================================

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = sectionId;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ============================================
// SCROLL SUAVE PARA LINKS
// ============================================

function initScrollEffects() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignorar links vazios
            if (href === '#' || href === '#!') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// BOTÃO VOLTAR AO TOPO
// ============================================

function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        // Mostrar/ocultar botão baseado no scroll
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        // Scroll suave ao clicar
        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ============================================
// ANIMAÇÕES AO FAZER SCROLL
// ============================================

function initAnimations() {
    // Intersection Observer para animar elementos ao entrarem na viewport
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar cards e elementos de timeline
    const animatedElements = document.querySelectorAll('.card, .timeline-item, .info-box');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// EFEITO DE PARALAXE NO HERO
// ============================================

window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        const parallaxSpeed = 0.5;
        hero.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    }
});

// ============================================
// HEADER COM TRANSPARÊNCIA DINÂMICA
// ============================================

window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const scrollY = window.pageYOffset;

    if (header) {
        if (scrollY > 50) {
            header.style.background = 'rgba(15, 23, 42, 0.98)';
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
            header.style.boxShadow = 'none';
        }
    }
});

// ============================================
// PREVENIR IMAGENS QUEBRADAS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        img.addEventListener('error', function() {
            // Se a imagem falhar ao carregar, manter o placeholder SVG
            if (!this.src.includes('data:image/svg+xml')) {
                this.style.display = 'none';
            }
        });
    });
});

// ============================================
// MELHORIAS DE PERFORMANCE
// ============================================

// Debounce function para otimizar eventos de scroll
function debounce(func, wait) {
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

// Aplicar debounce aos eventos de scroll
const optimizedScrollHandler = debounce(function() {
    updateActiveNavLink();
}, 100);

window.addEventListener('scroll', optimizedScrollHandler);

// ============================================
// CONSOLE LOG PARA DESENVOLVIMENTO
// ============================================

console.log('%c💻 Projeto Final - Processamento Computacional', 'color: #2563eb; font-size: 16px; font-weight: bold;');
console.log('%cUFCD 0802 - Escola Técnica do Fundão', 'color: #10b981; font-size: 12px;');
console.log('%cPágina carregada com sucesso!', 'color: #f59e0b; font-size: 12px;');
