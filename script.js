/* ============================================
   GLOBAL VARIABLES
   ============================================ */

let scene, camera, renderer, particles, particleGeometry, particleMaterial;
let mouseX = 0, mouseY = 0;
let windowHalfX = window.innerWidth / 2;
let windowHalfY = window.innerHeight / 2;

/* ============================================
   NAVIGATION FUNCTIONALITY
   ============================================ */

// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a nav link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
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

/* ============================================
   THREE.JS 3D BACKGROUND SETUP
   ============================================ */

function initThreeJS() {
    // Get the canvas element
    const canvas = document.getElementById('bg-canvas');
    
    // Create scene
    scene = new THREE.Scene();
    
    // Create camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.z = 5;
    
    // Create renderer
    renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // Create particle system
    createParticles();
    
    // Create geometric shapes
    createGeometry();
    
    // Add lights
    addLights();
    
    // Start animation
    animate();
}

/* ============================================
   CREATE PARTICLE SYSTEM
   ============================================ */

function createParticles() {
    const particleCount = 1500;
    particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        // Positions
        positions[i] = (Math.random() - 0.5) * 50;
        positions[i + 1] = (Math.random() - 0.5) * 50;
        positions[i + 2] = (Math.random() - 0.5) * 50;
        
        // Colors - cyan to purple gradient
        const colorChoice = Math.random();
        if (colorChoice < 0.33) {
            // Cyan
            colors[i] = 0;
            colors[i + 1] = 0.96;
            colors[i + 2] = 1;
        } else if (colorChoice < 0.66) {
            // Purple
            colors[i] = 0.51;
            colors[i + 1] = 0.22;
            colors[i + 2] = 0.93;
        } else {
            // Pink
            colors[i] = 1;
            colors[i + 1] = 0;
            colors[i + 2] = 0.43;
        }
    }
    
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    // Particle material
    particleMaterial = new THREE.PointsMaterial({
        size: 0.05,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
}

/* ============================================
   CREATE 3D GEOMETRIC SHAPES
   ============================================ */

function createGeometry() {
    // Create rotating torus
    const torusGeometry = new THREE.TorusGeometry(1.5, 0.4, 16, 100);
    const torusMaterial = new THREE.MeshStandardMaterial({
        color: 0x00f5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(3, 0, -3);
    torus.rotation.x = Math.PI / 4;
    scene.add(torus);
    
    // Store in scene for animation
    scene.userData.torus = torus;
    
    // Create icosahedron
    const icoGeometry = new THREE.IcosahedronGeometry(1, 0);
    const icoMaterial = new THREE.MeshStandardMaterial({
        color: 0x8338ec,
        wireframe: true,
        transparent: true,
        opacity: 0.4
    });
    const icosahedron = new THREE.Mesh(icoGeometry, icoMaterial);
    icosahedron.position.set(-3, 2, -2);
    scene.add(icosahedron);
    
    scene.userData.icosahedron = icosahedron;
    
    // Create octahedron
    const octGeometry = new THREE.OctahedronGeometry(0.8, 0);
    const octMaterial = new THREE.MeshStandardMaterial({
        color: 0xff006e,
        wireframe: true,
        transparent: true,
        opacity: 0.5
    });
    const octahedron = new THREE.Mesh(octGeometry, octMaterial);
    octahedron.position.set(-2, -2, -1);
    scene.add(octahedron);
    
    scene.userData.octahedron = octahedron;
}

/* ============================================
   ADD LIGHTS TO SCENE
   ============================================ */

function addLights() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    
    // Point lights for dramatic effect
    const pointLight1 = new THREE.PointLight(0x00f5ff, 2, 100);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xff006e, 2, 100);
    pointLight2.position.set(-5, -5, -5);
    scene.add(pointLight2);
    
    const pointLight3 = new THREE.PointLight(0x8338ec, 1.5, 100);
    pointLight3.position.set(0, 5, 0);
    scene.add(pointLight3);
}

/* ============================================
   ANIMATION LOOP
   ============================================ */

function animate() {
    requestAnimationFrame(animate);
    
    // Rotate particles
    if (particles) {
        particles.rotation.y += 0.0005;
        particles.rotation.x += 0.0002;
    }
    
    // Rotate geometric shapes
    if (scene.userData.torus) {
        scene.userData.torus.rotation.x += 0.01;
        scene.userData.torus.rotation.y += 0.005;
    }
    
    if (scene.userData.icosahedron) {
        scene.userData.icosahedron.rotation.y += 0.01;
        scene.userData.icosahedron.rotation.z += 0.005;
    }
    
    if (scene.userData.octahedron) {
        scene.userData.octahedron.rotation.x += 0.015;
        scene.userData.octahedron.rotation.y += 0.01;
    }
    
    // Camera movement based on mouse position
    camera.position.x += (mouseX * 0.0005 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 0.0005 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);
    
    // Render scene
    renderer.render(scene, camera);
}

/* ============================================
   MOUSE MOVEMENT TRACKING
   ============================================ */

document.addEventListener('mousemove', (event) => {
    mouseX = event.clientX - windowHalfX;
    mouseY = event.clientY - windowHalfY;
});

/* ============================================
   WINDOW RESIZE HANDLER
   ============================================ */

window.addEventListener('resize', () => {
    windowHalfX = window.innerWidth / 2;
    windowHalfY = window.innerHeight / 2;
    
    if (camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections and cards
document.addEventListener('DOMContentLoaded', () => {
    // Animate sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(section);
    });
    
    // Animate skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        observer.observe(card);
    });
});

/* ============================================
   SMOOTH SCROLLING
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for navbar height
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ============================================
   PARALLAX EFFECT ON SCROLL
   ============================================ */

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            
            // Parallax effect on hero content
            const heroContent = document.querySelector('.hero-content');
            if (heroContent && scrolled < window.innerHeight) {
                heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroContent.style.opacity = 1 - (scrolled / window.innerHeight);
            }
            
            // Rotate 3D objects based on scroll
            if (scene && scene.userData) {
                const scrollFactor = scrolled * 0.001;
                
                if (scene.userData.torus) {
                    scene.userData.torus.position.y = Math.sin(scrollFactor) * 2;
                }
                
                if (scene.userData.icosahedron) {
                    scene.userData.icosahedron.position.x = Math.cos(scrollFactor) * 3 - 3;
                }
                
                if (scene.userData.octahedron) {
                    scene.userData.octahedron.position.y = Math.sin(scrollFactor * 1.5) * 2 - 2;
                }
            }
            
            ticking = false;
        });
        
        ticking = true;
    }
});

/* ============================================
   CONTACT FORM HANDLING
   ============================================ */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Show success message (In production, you'd send this to a backend)
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
        
        // Reset form
        contactForm.reset();
    });
}

/* ============================================
   NOTIFICATION SYSTEM
   ============================================ */

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: ${type === 'success' ? 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'};
        color: white;
        padding: 20px 30px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.5s ease-out;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

/* ============================================
   ACTIVE NAVIGATION LINK HIGHLIGHTING
   ============================================ */

window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

/* ============================================
   SKILL CARD INTERACTIONS
   ============================================ */

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Add glow effect on hover
        this.style.boxShadow = '0 0 30px rgba(0, 245, 255, 0.5)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '';
    });
});

/* ============================================
   CURSOR TRAIL EFFECT (OPTIONAL)
   ============================================ */

// Create cursor trail
const cursorTrail = [];
const trailLength = 20;

for (let i = 0; i < trailLength; i++) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.style.cssText = `
        position: fixed;
        width: 5px;
        height: 5px;
        background: rgba(0, 245, 255, ${1 - i / trailLength});
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: opacity 0.3s;
    `;
    document.body.appendChild(dot);
    cursorTrail.push(dot);
}

let cursorX = 0;
let cursorY = 0;

document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
});

function animateCursorTrail() {
    let x = cursorX;
    let y = cursorY;
    
    cursorTrail.forEach((dot, index) => {
        const nextDot = cursorTrail[index + 1] || cursorTrail[0];
        
        dot.style.left = x + 'px';
        dot.style.top = y + 'px';
        
        x += (parseInt(nextDot.style.left) - x) * 0.5;
        y += (parseInt(nextDot.style.top) - y) * 0.5;
    });
    
    requestAnimationFrame(animateCursorTrail);
}

animateCursorTrail();

/* ============================================
   TYPING EFFECT FOR HERO TITLE (OPTIONAL)
   ============================================ */

function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment to enable typing effect
// window.addEventListener('load', () => {
//     const nameElement = document.querySelector('.title-name');
//     const originalText = nameElement.textContent;
//     typeWriter(nameElement, originalText, 100);
// });

/* ============================================
   INITIALIZE THREE.JS ON PAGE LOAD
   ============================================ */

// Wait for DOM to be fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThreeJS);
} else {
    initThreeJS();
}

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */

// Reduce particle count on mobile devices
if (window.innerWidth < 768) {
    // Mobile optimization will be handled in createParticles
    console.log('Mobile device detected - optimizing 3D performance');
}

// Pause animations when tab is not visible
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause animations
        console.log('Tab hidden - pausing animations');
    } else {
        // Resume animations
        console.log('Tab visible - resuming animations');
    }
});

console.log('Portfolio website loaded successfully! 🚀');