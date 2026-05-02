// 1. CONFIGURAÇÃO DO FUNDO DE PARTÍCULAS
// Certifique-se de que o script da biblioteca particles.js esteja carregado no HTML antes deste arquivo
if (typeof particlesJS !== 'undefined') {
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 60 },
            "color": { "value": "#00ffaa" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.3 },
            "size": { "value": 2 },
            "line_linked": {
                "enable": true,
                "distance": 150,
                "color": "#00ffaa",
                "opacity": 0.2,
                "width": 1
            },
            "move": { "enable": true, "speed": 1.5 }
        },
        "interactivity": {
            "events": {
                "onhover": { "enable": true, "mode": "repulse" }
            }
        }
    });
}

// 2. LÓGICA DO SIMULADOR (JS INTERATIVO)
function calcularIA() {
    const horasInput = document.getElementById('horasDev');
    const resultado = document.getElementById('res-ia');
    const horas = parseFloat(horasInput.value);
    
    if(horas > 0 && horas <= 24) {
        // Cálculo baseado em 40% de ganho de eficiência com IA
        const ganho = (horas * 0.4).toFixed(1);
        resultado.innerHTML = `🚀 Com IA, você economizaria <strong>${ganho} horas</strong> hoje!<br>Tempo que você pode usar para focar em Arquitetura e Engenharia de Software.`;
        resultado.style.color = "#00ffaa";
        resultado.style.marginTop = "20px";
    } else {
        resultado.innerHTML = "Por favor, insira um valor de horas válido (1-24).";
        resultado.style.color = "#ff5f56";
        resultado.style.marginTop = "20px";
    }
}

// 3. MENU MOBILE (ABRIR/FECHAR)
const menuIcon = document.querySelector('#menu-icon');
const navList = document.querySelector('#nav-list');

if (menuIcon && navList) {
    // Abre e fecha o menu ao clicar no ícone
    menuIcon.addEventListener('click', (e) => {
        e.stopPropagation(); // Evita que o clique feche o menu imediatamente
        navList.classList.toggle('active');
    });

    // Fecha o menu ao clicar em qualquer link
    document.querySelectorAll('#nav-list a').forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
        });
    });

    // Fecha o menu se o usuário clicar fora dele
    document.addEventListener('click', (e) => {
        if (!navList.contains(e.target) && !menuIcon.contains(e.target)) {
            navList.classList.remove('active');
        }
    });
}

// 4. EFEITO DE REVELAÇÃO AO SCROLL (SCROLL REVEAL)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target); // Para de observar após animar uma vez
        }
    });
}, observerOptions);

// Aplica o estado inicial e observa os elementos
document.querySelectorAll('.module-card, .card-dl, .glass-card').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
    observer.observe(el);
});