// ===== MATRIX CODE RAIN BACKGROUND =====
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const chars = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFGHIJKLMNOPQRSTUVWXYZ<>?/\\|[]{}();:+-*=&^%$#@!~`";
const charArray = chars.split('');
const fontSize = 14;
const columns = Math.floor(canvas.width / fontSize);
const drops = [];

for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
}

function drawMatrix() {
    ctx.fillStyle = 'rgba(5, 7, 12, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = `${fontSize}px 'Fira Code', monospace`;
    
    for (let i = 0; i < drops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        const opacity = Math.random() * 0.5 + 0.2;
        ctx.fillStyle = `rgba(0, 255, ${Math.random() * 100 + 100}, ${opacity})`;
        ctx.fillText(text, x, y);
        
        if (y > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
    requestAnimationFrame(drawMatrix);
}

drawMatrix();

// ===== EMAILJS CONFIGURATION =====
// ⚠️ IMPORTANT: Replace these with your actual EmailJS credentials ⚠️
// Go to https://dashboard.emailjs.com/ to get your keys
const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'dxs2JD0dirrjjMchO',      // Get from Account → API Keys
    SERVICE_ID: 'service_c2znhdo',      // Get from Email Services
    TEMPLATE_ID: 'template_48j74ud'     // Get from Email Templates
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

// ===== INITIALIZE ALL FEATURES =====
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: false,
            mirror: true,
            offset: 50,
            easing: 'ease-out-cubic'
        });
    }

    // ===== TYPING ANIMATION =====
    const typedSpan = document.getElementById('typed-text');
    if (typedSpan) {
        const roles = ["Full-Stack Developer", "Data Analytics Engineer", "AI Explorer", "System Architect"];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                typedSpan.innerText = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedSpan.innerText = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            if (!isDeleting && charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(typeEffect, 1600);
                return;
            }
            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeEffect, 250);
                return;
            }
            const speed = isDeleting ? 50 : 90;
            setTimeout(typeEffect, speed);
        }
        typeEffect();
    }

    // ===== SMOOTH SCROLL FUNCTION =====
    function smoothScrollTo(targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // ===== NAVIGATION LINKS =====
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = link.getAttribute('href');
            if (hash && hash !== '#') {
                smoothScrollTo(hash);
                const mobileMenu = document.querySelector('.nav-links');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                }
            }
        });
    });

    // ===== CONTACT ME BUTTON =====
    const contactBtn = document.getElementById('contactMeBtn');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            smoothScrollTo('#contact');
        });
    }
// ===== DOWNLOAD RESUME BUTTON =====
const downloadBtn = document.getElementById('downloadResumeBtn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
        // Change 'Nishanth_Resume.pdf' to your actual filename
        const resumeFileName = 'Nishanth_Resume.pdf';
        
        // Create download link
        const link = document.createElement('a');
        link.href = resumeFileName;
        link.download = 'nishanth_resume.pdf'; // What the downloaded file will be named
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
}

    // ===== MOBILE MENU TOGGLE =====
    const toggleBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-links');
    if (toggleBtn && navMenu) {
        toggleBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // ===== EMAILJS CONTACT FORM HANDLER =====
    const form = document.getElementById('contactForm');
    if (form) {
        // Create status div for messages
        let statusDiv = document.querySelector('.form-status');
        if (!statusDiv) {
            statusDiv = document.createElement('div');
            statusDiv.className = 'form-status';
            statusDiv.style.marginTop = '1rem';
            statusDiv.style.padding = '0.8rem';
            statusDiv.style.borderRadius = '8px';
            statusDiv.style.textAlign = 'center';
            statusDiv.style.fontSize = '0.9rem';
            statusDiv.style.display = 'none';
            form.appendChild(statusDiv);
        }

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            statusDiv.style.display = 'block';
            statusDiv.style.backgroundColor = 'rgba(0, 255, 255, 0.1)';
            statusDiv.style.border = '1px solid #0ff';
            statusDiv.innerHTML = '<i class="fas fa-paper-plane"></i> Transmitting message...';
            
            // Send form using EmailJS sendForm method
            // This automatically grabs all form data from 'name' attributes
            emailjs.sendForm(
                EMAILJS_CONFIG.SERVICE_ID,
                EMAILJS_CONFIG.TEMPLATE_ID,
                form
            )
            .then(function(response) {
                console.log('Email sent!', response.status, response.text);
                
                statusDiv.style.backgroundColor = 'rgba(0, 255, 0, 0.2)';
                statusDiv.style.border = '1px solid #0f0';
                statusDiv.style.color = '#0f0';
                statusDiv.innerHTML = '<i class="fas fa-check-circle"></i> ✨ Message sent successfully! Nishanth will reach out soon. ✨';
                
                form.reset();
                
                setTimeout(() => {
                    statusDiv.style.display = 'none';
                }, 5000);
            })
            .catch(function(error) {
                console.error('EmailJS Error:', error);
                
                statusDiv.style.backgroundColor = 'rgba(255, 0, 0, 0.2)';
                statusDiv.style.border = '1px solid #f00';
                statusDiv.style.color = '#ff8888';
                statusDiv.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed to send. Please email directly: nishanth8875@gmail.com';
                
                setTimeout(() => {
                    statusDiv.style.display = 'none';
                }, 5000);
            })
            .finally(function() {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            });
        });
    }

    // ===== INTERSECTION OBSERVER FOR SCROLL ANIMATIONS =====
    const animatedElements = document.querySelectorAll('.skill-card, .project-card, .edu-item, .internship-card, .about-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    animatedElements.forEach(el => {
        if (!el.hasAttribute('data-aos')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        }
    });

    // ===== FLOATING CODE REPOSITIONING =====
    const floatElements = document.querySelectorAll('.code-float');
    setInterval(() => {
        floatElements.forEach((el) => {
            if (Math.random() > 0.95) {
                const randomY = Math.random() * 80 + 10;
                el.style.top = `${randomY}%`;
            }
        });
    }, 8000);

    console.log('🚀 Portfolio Loaded — Matrix Rain Active | EmailJS Ready');
    console.log('⚠️ Make sure to replace YOUR_PUBLIC_KEY_HERE, YOUR_SERVICE_ID_HERE, YOUR_TEMPLATE_ID_HERE with actual EmailJS credentials');
});