const projetos = [
    {
        id: 1,
        titulo: "Calculadora Interativa",
        descricao: "Calculadora funcional com operações matemáticas básicas, histórico de cálculos e design responsivo.",
        imagem: "🧮",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        linkDemo: "#",
        linkCodigo: "#"
    },
    {
        id: 2,
        titulo: "Lista de Tarefas",
        descricao: "Aplicativo de todo-list com adição, edição, exclusão e marcação de tarefas concluídas usando localStorage.",
        imagem: "✅",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        linkDemo: "#",
        linkCodigo: "#"
    },
    {
        id: 3,
        titulo: "Relógio Digital e Analógico",
        descricao: "Relógio que exibe hora atual em formato digital e analógico, com alternância de tema claro/escuro.",
        imagem: "🕐",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        linkDemo: "#",
        linkCodigo: "#"
    },
    {
        id: 4,
        titulo: "Galeria de Imagens",
        descricao: "Galeria com visualização em grid, modal para ampliar imagens e navegação com teclado.",
        imagem: "🖼️",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        linkDemo: "#",
        linkCodigo: "#"
    },
    {
        id: 5,
        titulo: "Conversor de Moedas",
        descricao: "Conversor com taxas de câmbio simuladas, interface intuitiva e suporte a múltiplas moedas.",
        imagem: "💱",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        linkDemo: "#",
        linkCodigo: "#"
    },
    {
        id: 6,
        titulo: "Jogo da Velha",
        descricao: "Jogo da velha para dois jogadores com contador de pontos, detecção de vencedor e empate.",
        imagem: "⭕",
        tecnologias: ["HTML5", "CSS3", "JavaScript"],
        linkDemo: "#",
        linkCodigo: "#"
    }
];

function renderizarProjetos() {
    const container = document.getElementById('projetos-container');
    
    const projetosHTML = projetos.map(projeto => {
        const tecnologiasHTML = projeto.tecnologias.map(tech => 
            `<span class="projeto-tag">${tech}</span>`
        ).join('');
        
        return `
            <article class="projeto-card" data-id="${projeto.id}">
                <div class="projeto-imagem">
                    ${projeto.imagem}
                </div>
                <div class="projeto-conteudo">
                    <h3>${projeto.titulo}</h3>
                    <p>${projeto.descricao}</p>
                    <div class="projeto-tags">
                        ${tecnologiasHTML}
                    </div>
                    <div class="projeto-links">
                        <a href="${projeto.linkDemo}" class="projeto-link demo" target="_blank">Ver Demo</a>
                        <a href="${projeto.linkCodigo}" class="projeto-link codigo" target="_blank">Código</a>
                    </div>
                </div>
            </article>
        `;
    }).join('');
    
    container.innerHTML = projetosHTML;
}

function inicializarMenuMobile() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('ativo');
        menu.classList.toggle('ativo');
    });
    
    const menuLinks = document.querySelectorAll('.menu a');
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('ativo');
            menu.classList.remove('ativo');
        });
    });
}

function inicializarScrollSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const destino = document.querySelector(href);
            if (destino) {
                const headerOffset = 70;
                const elementPosition = destino.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function inicializarAnimacoes() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const cards = document.querySelectorAll('.projeto-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarProjetos();
    inicializarMenuMobile();
    inicializarScrollSuave();
    inicializarAnimacoes();
});
