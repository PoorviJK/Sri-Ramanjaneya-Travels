// --- TYPEWRITER EFFECT ---
const textToType = "SRI RAMANJANEYA TRAVELS";
const typeWriterElement = document.getElementById("typewriter");
let i = 0;

function typeWriter() {
    if (typeWriterElement && i < textToType.length) {
        typeWriterElement.innerHTML += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

// --- ANIMATED COUNTER ---
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseFloat(counter.getAttribute('data-target'));
        const prefix = counter.getAttribute('data-prefix') || '';
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2500; // 2.5 seconds
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsedTime = currentTime - startTime;
            if (elapsedTime < duration) {
                const progress = 1 - Math.pow(1 - (elapsedTime / duration), 4);
                const currentValue = Math.floor(progress * target);
                counter.innerText = prefix + currentValue + suffix;
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = prefix + target + suffix;
            }
        }
        requestAnimationFrame(updateCounter);
    });
}

// --- INITIALIZE ON LOAD ---
document.addEventListener("DOMContentLoaded", () => {
    if(typeWriterElement) {
        typeWriter();
    }
    animateCounters();
});

// --- BACK TO TOP BUTTON ---
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}