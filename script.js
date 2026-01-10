// Inicializar Animações de Scroll
AOS.init({
    duration: 800,
    once: true
});

// Efeito Navbar ao Rolar
window.addEventListener('scroll', () => {
    const nav = document.querySelector('#navbar');
    const statusBarHeight = 35;
    
    if (window.scrollY > 80) {
        nav.style.padding = '15px 0';
        nav.style.background = '#000814';
        nav.style.borderBottom = '1px solid rgba(255, 215, 0, 0.2)';
    } else {
        nav.style.padding = '25px 0';
        nav.style.background = 'rgba(0, 8, 20, 0.9)';
        nav.style.borderBottom = 'none';
    }

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        if (window.scrollY > 300) backToTopBtn.style.display = 'flex';
        else backToTopBtn.style.display = 'none';
    }
});

// Scroll Suave Inteligente
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Ação do Botão Voltar ao Topo
const backToTopBtn = document.getElementById('back-to-top');
if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// MENU MOBILE
const menuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// COUNTDOWN TIMER (Oferta Vitrine)
const countdowns = document.querySelectorAll('.offer-countdown');
if (countdowns.length > 0) {
    countdowns.forEach(el => {
        // Define o prazo para 5 horas a partir de agora (Simulação)
        const deadline = new Date();
        deadline.setHours(deadline.getHours() + 5);

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = deadline - now;

            if (distance < 0) {
                el.innerHTML = "<i class='fas fa-times-circle'></i> Oferta Encerrada";
                return;
            }

            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            const span = el.querySelector('span');
            if (span) span.innerText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        };

        setInterval(updateTimer, 1000);
        updateTimer();
    });
}

// Fechar menu ao clicar em link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        if (menuBtn) {
            const icon = menuBtn.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
});

// SWIPER CAROUSEL (Galeria)
const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },
});

// PROMO BANNER SWIPER
const promoSwiper = new Swiper(".promoSwiper", {
    slidesPerView: 1,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
    },
    effect: "fade",
    fadeEffect: { crossFade: true },
});

// FAQ INTERATIVO (Fecha um ao abrir outro)
const details = document.querySelectorAll("details");
details.forEach((targetDetail) => {
    targetDetail.addEventListener("click", () => {
        details.forEach((detail) => {
            if (detail !== targetDetail) {
                detail.removeAttribute("open");
            }
        });
    });
});

// FORMULÁRIO DE CONTATO
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'Enviando...';
        btn.style.opacity = '0.7';
        
        // Simulação de envio
        setTimeout(() => {
            btn.innerText = 'Mensagem Enviada com Sucesso!';
            btn.style.background = '#25D366'; // Verde WhatsApp
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = ''; // Volta ao gradiente original
                btn.style.opacity = '1';
            }, 4000);
        }, 1500);
    });
}

// FILTRO DE PORTFÓLIO (portfolio.html)
const filterBtns = document.querySelectorAll('.tab-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.innerText.toLowerCase();

            projectCards.forEach(card => {
                const category = card.querySelector('span').innerText.toLowerCase();
                
                if (filterValue === 'todos' || category.includes(filterValue)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// 3D TILT EFFECT (Efeito de Inclinação)
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5; // Max rotation deg
        const rotateY = ((x - centerX) / centerX) * 5;

        // Glare Position
        const mouseX = (x / rect.width) * 100;
        const mouseY = (y / rect.height) * 100;
        card.style.setProperty('--mouse-x', `${mouseX}%`);
        card.style.setProperty('--mouse-y', `${mouseY}%`);

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// DRAG & DROP FILE UPLOAD
const dropArea = document.querySelector('.file-drop-area');
const fileInput = document.querySelector('#file-upload');

if (dropArea && fileInput) {
    dropArea.addEventListener('click', () => fileInput.click());

    dropArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropArea.classList.add('dragover');
    });

    dropArea.addEventListener('dragleave', () => {
        dropArea.classList.remove('dragover');
    });

    dropArea.addEventListener('drop', (e) => {
        e.preventDefault();
        dropArea.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            fileInput.files = files;
            dropArea.querySelector('p').innerHTML = `Arquivo selecionado: <span>${files[0].name}</span>`;
        }
    });

    fileInput.addEventListener('change', () => {
        if (fileInput.files.length > 0) {
            dropArea.querySelector('p').innerHTML = `Arquivo selecionado: <span>${fileInput.files[0].name}</span>`;
        }
    });
}

// UI SOUND FX (Efeito Sonoro Sutil)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playClickSound() {
    // Retoma o contexto de áudio se estiver suspenso (política de navegadores)
    if (audioCtx.state === 'suspended') audioCtx.resume();
    
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    // Configuração do som (Click digital suave)
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(800, audioCtx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.02, audioCtx.currentTime); // Volume baixo (2%)
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
    
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.1);
}

// Adicionar som aos elementos interativos
document.querySelectorAll('a, button, .project-card, .service-item, summary, .expert-card, .tab-btn').forEach(el => {
    el.addEventListener('mousedown', () => playClickSound());
});

// RIPPLE EFFECT (Efeito de Onda ao Clicar)
function createRipple(e) {
    const button = e.currentTarget;
    
    // Garante que o botão tenha posição relativa para o container absoluto funcionar
    const computedStyle = window.getComputedStyle(button);
    if (computedStyle.position === 'static') {
        button.style.position = 'relative';
    }

    // Cria o container interno se não existir (para não cortar sombras externas do botão)
    let container = button.querySelector('.ripple-container');
    if (!container) {
        container = document.createElement('span');
        container.classList.add('ripple-container');
        button.appendChild(container);
    }

    // Cria o elemento da onda
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    const rect = button.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple');

    container.appendChild(circle);
    
    // Remove o elemento após a animação terminar
    setTimeout(() => circle.remove(), 600);
}

// Aplica o efeito aos botões principais
document.querySelectorAll('.btn-gold, .btn-glass, .btn-small-filled, .btn-small-outline, .tab-btn, .btn-nav-zap, button[type="submit"]').forEach(btn => {
    btn.addEventListener('mousedown', createRipple);
});

// FAKE SALES NOTIFICATION SYSTEM
const salesToast = document.getElementById('sales-toast');
if (salesToast) {
    const names = ['Ricardo M.', 'Ana P.', 'Carlos E.', 'Fernanda S.', 'João V.', 'Beatriz L.', 'Empresa TechSol', 'Studio Design'];
    const products = [
        { name: '500 Cartões de Visita', img: 'img/basica.jpg' },
        { name: 'Kit Wind Banner', img: 'img/wind-banner.jpg' },
        { name: '100 Sacolas TNT', img: 'img/sacola-tnt.jpg' },
        { name: '50 Camisas DryFit', img: 'img/dryfit.jpg' },
        { name: 'Brindes Corporativos', img: 'img/botton.jpg' }
    ];
    const locations = ['São Paulo, SP', 'Rio de Janeiro, RJ', 'Curitiba, PR', 'Belo Horizonte, MG', 'Campinas, SP'];

    function showSaleToast() {
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomProduct = products[Math.floor(Math.random() * products.length)];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        const timeAgo = Math.floor(Math.random() * 10) + 1;

        document.getElementById('toast-name').innerText = randomName;
        document.getElementById('toast-product').innerText = randomProduct.name;
        document.getElementById('toast-img-src').src = randomProduct.img;
        salesToast.querySelector('small').innerText = `Há ${timeAgo} minutos • ${randomLocation}`;

        salesToast.classList.add('show');
        setTimeout(() => salesToast.classList.remove('show'), 5000); // Esconde após 5s
    }

    setInterval(showSaleToast, 15000); // Mostra a cada 15s (ajuste conforme necessário)
}

// BEFORE & AFTER SLIDER LOGIC
const baContainer = document.querySelector('.ba-image-container');
const baResize = document.querySelector('.resize-img');
const baHandle = document.querySelector('.ba-handle');

if (baContainer && baResize && baHandle) {
    let isDragging = false;

    const moveSlider = (x) => {
        const containerRect = baContainer.getBoundingClientRect();
        let posX = x - containerRect.left;

        if (posX < 0) posX = 0;
        if (posX > containerRect.width) posX = containerRect.width;

        const percentage = (posX / containerRect.width) * 100;
        
        baResize.style.width = `${percentage}%`;
        baHandle.style.left = `${percentage}%`;
    };

    // Mouse Events
    baContainer.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);
    baContainer.addEventListener('mousemove', (e) => {
        if (isDragging) moveSlider(e.clientX);
    });

    // Touch Events (Mobile)
    baContainer.addEventListener('touchmove', (e) => {
        moveSlider(e.touches[0].clientX);
    });
}

// RASTREAMENTO DE PEDIDO
const trackingForm = document.getElementById('tracking-form');
const trackingResult = document.getElementById('tracking-result');

if (trackingForm) {
    trackingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = document.getElementById('tracking-code').value;
        const btn = trackingForm.querySelector('button');
        const originalText = btn.innerText;

        if (!code) return;

        btn.innerText = 'Buscando...';
        btn.style.opacity = '0.7';

        // Simulação de busca
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.opacity = '1';
            
            // Atualizar ID no resultado
            document.getElementById('order-id').innerText = code;
            
            // Mostrar resultado
            trackingResult.style.display = 'block';
            
            // Scroll suave até o resultado
            trackingResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1500);
    });
}

// LIGHTBOX (Modal de Imagem)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeLightbox = document.querySelector('.close-lightbox');
const lightboxPrev = document.querySelector('.lightbox-prev');
const lightboxNext = document.querySelector('.lightbox-next');

// Array com todas as imagens da galeria para navegação
const galleryImages = document.querySelectorAll('.project-img img, .portfolio-item img');
let currentImageIndex = 0;

function openLightbox(index) {
    if (!lightbox) return;
    
    // Loop infinito (vai para o último se for < 0, vai para o primeiro se passar do total)
    if (index >= galleryImages.length) index = 0;
    if (index < 0) index = galleryImages.length - 1;
    
    currentImageIndex = index;
    const img = galleryImages[currentImageIndex];
    
    lightbox.style.display = "block";
    lightboxImg.src = img.src;
    
    // Lógica para pegar o nome do produto
    if (lightboxCaption) {
        let title = "";
        // Tenta achar h3 no card de projeto (Grid)
        const card = img.closest('.project-card');
        if (card) {
            const h3 = card.querySelector('h3');
            if (h3) title = h3.innerText;
        }
        // Tenta achar h5 no item do portfólio (Carrossel)
        const item = img.closest('.portfolio-item');
        if (item) {
            const h5 = item.querySelector('h5');
            if (h5) title = h5.innerText;
        }
        // Fallback para o alt da imagem
        if (!title) title = img.alt;
        
        lightboxCaption.innerText = title;
    }
}

// Eventos nas imagens
galleryImages.forEach((img, index) => {
    img.addEventListener('click', () => {
        openLightbox(index);
    });
});

// Abrir Lightbox pelo botão "Ver Detalhes"
document.querySelectorAll('.open-lightbox-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const card = btn.closest('.project-card');
        const img = card ? card.querySelector('img') : null;
        
        if (img) {
            // Encontrar o índice desta imagem na coleção galleryImages
            const index = Array.from(galleryImages).indexOf(img);
            if (index !== -1) {
                openLightbox(index);
            }
        }
    });
});

// Navegação pelas setas
if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
        openLightbox(currentImageIndex - 1);
    });
}

if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
        openLightbox(currentImageIndex + 1);
    });
}

// Navegação pelo teclado
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === "block") {
        if (e.key === "ArrowLeft") openLightbox(currentImageIndex - 1);
        if (e.key === "ArrowRight") openLightbox(currentImageIndex + 1);
        if (e.key === "Escape") lightbox.style.display = "none";
    }
});

if (closeLightbox) {
    closeLightbox.addEventListener('click', () => {
        lightbox.style.display = "none";
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });
}

// PROMO POPUP (Desconto Primeira Compra)
const promoModal = document.getElementById('promo-modal');
const closePromo = document.querySelector('.close-promo');
const btnUsePromo = document.getElementById('btn-use-promo');

if (promoModal) {
    // Mostrar após 5 segundos
    setTimeout(() => {
        // Verifica se já foi exibido nesta sessão para não ser intrusivo
        if (!sessionStorage.getItem('promoShown')) {
            promoModal.style.display = 'flex';
            sessionStorage.setItem('promoShown', 'true');
        }
    }, 5000);

    if (closePromo) {
        closePromo.addEventListener('click', () => {
            promoModal.style.display = 'none';
        });
    }

    if (btnUsePromo) {
        btnUsePromo.addEventListener('click', () => {
            promoModal.style.display = 'none';
            
            // Efeito de Confete
            if (typeof confetti === 'function') {
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#FFD700', '#ffffff', '#000000'] // Cores do tema (Dourado, Branco, Preto)
                });
            }
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === promoModal) {
            promoModal.style.display = 'none';
        }
    });

    // Botão de Copiar Cupom
    const copyBtn = document.getElementById('copy-btn');
    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            const code = document.getElementById('coupon-text').innerText;
            navigator.clipboard.writeText(code).then(() => {
                const originalIcon = copyBtn.className;
                copyBtn.className = "fas fa-check";
                setTimeout(() => { copyBtn.className = originalIcon; }, 2000);
            });
        });
    }
}

// TYPEWRITER EFFECT (Título Principal)
const typeWriterElement = document.querySelector('.typewriter-effect');
if (typeWriterElement) {
    const text = typeWriterElement.innerText;
    typeWriterElement.innerText = ''; // Limpa o texto inicial
    
    let i = 0;
    const speed = 25; // Velocidade em ms (quanto menor, mais rápido)

    function typeWriter() {
        if (i < text.length) {
            typeWriterElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }

    // Inicia após um pequeno delay para não conflitar com a animação de entrada (AOS)
    setTimeout(typeWriter, 1000);
}

// SCROLL DOWN INDICATOR ACTION
const scrollDownIndicator = document.querySelector('.scroll-down');
if (scrollDownIndicator) {
    scrollDownIndicator.addEventListener('click', () => {
        // Rola para a próxima seção (Metrics Bar)
        const nextSection = document.querySelector('.metrics-bar');
        if (nextSection) {
            const offset = 80; // Altura do Navbar
            const top = nextSection.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: top, behavior: 'smooth' });
        }
    });
}