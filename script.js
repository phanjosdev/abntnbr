document.addEventListener('DOMContentLoaded', () => {

    // menu normal
    const toggleBtn = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    toggleBtn.addEventListener('click', () => {
        const expanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        toggleBtn.setAttribute('aria-expanded', !expanded);
        navMenu.classList.toggle('active');
    });

    const secoes = [
        document.getElementById('main-content'),
        document.getElementById('inicio'),
        document.getElementById('secao1'),
        document.getElementById('secao2')
    ];

    let secaoAtual = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            secaoAtual = Math.min(secaoAtual + 1, secoes.length - 1);
            secoes[secaoAtual].scrollIntoView({ behavior: 'smooth' });
            secoes[secaoAtual].focus();
        }

        if (e.key === 'ArrowUp') {
            secaoAtual = Math.max(secaoAtual - 1, 0);
            secoes[secaoAtual].scrollIntoView({ behavior: 'smooth' });
            secoes[secaoAtual].focus();
        }

        if (e.key.toLowerCase() === 'm') {
            document.querySelector('.nav-menu').classList.toggle('active');
        }

        if (e.key.toLowerCase() === 'a') {
            document.getElementById('painel-acessibilidade').classList.toggle('ativo');
        }

        if (e.key === 'Escape') {
            document.querySelector('.nav-menu')?.classList.remove('active');
            document.querySelector('.menu-toggle')?.setAttribute('aria-expanded', 'false');
        }
    });

    //Julio terminar
    document.querySelectorAll('.checklist input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            const label = this.nextElementSibling;
            if (this.checked) {
                label.style.textDecoration = 'line-through';
                label.style.opacity = '0.7';
            } else {
                label.style.textDecoration = 'none';
                label.style.opacity = '1';
            }
        });
    });

    // Scroll suave para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }

            document.querySelector('.nav-menu').classList.remove('active');
            document.querySelector('.menu-toggle').setAttribute('aria-expanded', 'false');
        });
    });


    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${index * 0.1}s`;
                entry.target.classList.add('animate');
            }
        });
    });

    document.querySelectorAll('.card-mini').forEach(card => {
        observer.observe(card);
    });
});

// Alternar tema com botão e tecla
const themeBtn = document.getElementById('theme-toggle');

// Função que alterna tema
function alternarTema() {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = '☀️';
        localStorage.setItem('tema', 'dark');
    } else {
        themeBtn.textContent = '🌙';
        localStorage.setItem('tema', 'light');
    }
}

// Clique no botão
themeBtn.addEventListener('click', alternarTema);

// Tecla "T" para alternar tema
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 't') {
        alternarTema();
    }
});

// Carregar tema salvo ao abrir a página
if (localStorage.getItem('tema') === 'dark') {
    document.body.classList.add('dark-mode');
    themeBtn.textContent = '☀️';
} else {
    themeBtn.textContent = '🌙';
}
// salvar
localStorage.setItem('tema', document.body.classList.contains('dark-mode') ? 'dark' : 'light');

// carregar
if (localStorage.getItem('tema') === 'dark') {
    document.body.classList.add('dark-mode');
}

const inputNome = document.getElementById('nome');
const salvarBtn = document.getElementById('salvar-dados');
const preencherBtn = document.getElementById('preencher-dados');

// salvar dados
salvarBtn?.addEventListener('click', () => {
    localStorage.setItem('nomeSalvo', inputNome.value);
    alert('Dados salvos!');
});

// preencher automaticamente
preencherBtn?.addEventListener('click', () => {
    const nomeSalvo = localStorage.getItem('nomeSalvo');

    if (nomeSalvo) {
        inputNome.value = nomeSalvo;
    } else {
        alert('Nenhum dado salvo.');
    }
});

const btnAcess = document.getElementById('acessibilidade-btn');
const painel = document.getElementById('painel-acessibilidade');

btnAcess.addEventListener('click', () => {
    painel.classList.toggle('ativo');
});

// fonte normal
let tamanhoFonte = 100;

document.getElementById('aumentar-fonte').onclick = () => {
    tamanhoFonte += 10;
    document.body.style.fontSize = tamanhoFonte + '%';
};

document.getElementById('diminuir-fonte').onclick = () => {
    tamanhoFonte -= 10;
    document.body.style.fontSize = tamanhoFonte + '%';
};

// constrante
document.getElementById('alto-contraste').onclick = () => {
    document.body.classList.toggle('contraste');
};

// sem emoji
function removerEmojis(texto) {
    return texto.replace(/([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|\uFE0F)/g, '');
}

// leitor da legenda(terminar fazer)
document.getElementById('ler-pagina').onclick = () => {
    let texto = document.body.innerText;

    // tirar emojis
    texto = removerEmojis(texto);

    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = 'pt-BR';

    const legenda = document.getElementById('legenda-voz');
    legenda.textContent = '';

    const palavras = texto.split(/\s+/);
    let posicao = 0;

    fala.onboundary = (event) => {
        let charCount = 0;
        for (let i = 0; i < palavras.length; i++) {
            charCount += palavras[i].length + 1;
            if (charCount > event.charIndex) {
                posicao = i;
                break;
            }
        }
        legenda.textContent = palavras[posicao];
    };

    fala.onend = () => {
        legenda.textContent = ' Leitura finalizada';
    };

    speechSynthesis.speak(fala);
};

// parar leitura
document.getElementById('parar-leitura').onclick = () => {
    speechSynthesis.cancel();
    document.getElementById('legenda-voz').textContent = ' Leitura interrompida';
};
