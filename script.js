/* ============================================
   CAMPANHA DO BEM - SENAC SERRA TALHADA
   JavaScript Principal
   ============================================ */

// Dados da Campanha
const campanhaData = {
    metaCestas: 100,
    cestasArrecadadas: 35,
    dataInicio: new Date('2024-01-15'),
    dataFim: new Date('2024-02-14'),
    pontosColeta: [
        {
            id: 'serra-bela',
            nome: 'Serra Bela',
            tipo: 'Supermercado',
            endereco: 'Av. Principal, Centro - Serra Talhada',
            horario: 'Segunda a Sábado: 7h às 21h',
            telefone: '(87) 3831-0000',
            coordenadas: { lat: -7.9895, lng: -38.2967 },
            descricao: 'Supermercado parceiro com caixa de coleta na entrada principal.'
        },
        {
            id: 'mercantil-santana',
            nome: 'Mercantil Santana',
            tipo: 'Mercadinho',
            endereco: 'Rua das Flores, 123 - São Cristóvão',
            horario: 'Segunda a Sábado: 6h às 20h',
            telefone: '(87) 3831-1111',
            coordenadas: { lat: -7.9845, lng: -38.2917 },
            descricao: 'Ponto principal de coleta com equipe de voluntários presente.'
        },
        {
            id: 'mercado-jk',
            nome: 'Mercado JK',
            tipo: 'Mercado',
            endereco: 'Av. Central, 456 - Bom Jesus',
            horario: 'Segunda a Domingo: 7h às 19h',
            telefone: '(87) 3831-2222',
            coordenadas: { lat: -7.9945, lng: -38.3017 },
            descricao: 'Mercado parceiro com amplo horário de funcionamento.'
        }
    ],
    itensNecessarios: [
        'Arroz (5kg)', 'Feijão (1kg)', 'Macarrão (500g)', 'Óleo de Soja',
        'Açúcar (1kg)', 'Sal (1kg)', 'Café (500g)', 'Leite em Pó',
        'Biscoitos', 'Farinha', 'Fubá', 'Molho de Tomate',
        'Enlatados', 'Produtos de Higiene', 'Produtos de Limpeza'
    ],
    perguntasFrequentes: [
        {
            pergunta: 'Quais alimentos posso doar?',
            resposta: 'Aceitamos alimentos não perecíveis como arroz, feijão, macarrão, óleo, açúcar, café, leite em pó, enlatados, biscoitos, farinha, entre outros. Também aceitamos produtos de higiene pessoal e limpeza.'
        },
        {
            pergunta: 'Como são selecionadas as famílias beneficiadas?',
            resposta: 'As famílias são selecionadas com base em critérios socioeconômicos, em parceria com assistentes sociais e organizações comunitárias locais.'
        },
        {
            pergunta: 'Até quando vai a campanha?',
            resposta: 'A campanha está ativa por 30 dias, mas pode ser estendida dependendo do engajamento da comunidade.'
        },
        {
            pergunta: 'Posso fazer doação em dinheiro?',
            resposta: 'No momento, estamos focados na arrecadação de alimentos e produtos. Contate-nos para outras formas de contribuir.'
        },
        {
            pergunta: 'Como posso acompanhar o resultado?',
            resposta: 'Você pode acompanhar nosso progresso nesta página, nas redes sociais do SENAC Serra Talhada e nos murais informativos.'
        }
    ]
};

// Classe Principal da Aplicação
class CampanhaApp {
    constructor() {
        this.initializeApp();
    }

    initializeApp() {
        // Inicializa todas as funcionalidades
        this.handlePreloader();
        this.initializeNavigation();
        this.initializeAnimations();
        this.initializeProgressBar();
        this.initializeCounters();
        this.initializeFAQ();
        this.initializeModal();
        this.initializeContactForm();
        this.initializeBackToTop();
        this.initializeAccessibility();
        this.initializeCountdown();
        this.initializeSmoothScroll();
    }

    // Preloader
    handlePreloader() {
        window.addEventListener('load', () => {
            const preloader = document.getElementById('preloader');
            setTimeout(() => {
                preloader.classList.add('hidden');
            }, 1000);
        });
    }

    // Navegação Mobile
    initializeNavigation() {
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');

        if (mobileMenuBtn && navMenu) {
            mobileMenuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('open');
                mobileMenuBtn.classList.toggle('active');
            });

            // Fecha o menu ao clicar em um link
            navMenu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('open');
                    mobileMenuBtn.classList.remove('active');
                });
            });
        }
    }

    // Animações de Scroll
    initializeAnimations() {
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

        // Observa elementos para animação
        document.querySelectorAll('.impact-card, .collection-card, .step, .donation-category, .gallery-item, .faq-item').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Barra de Progresso
    initializeProgressBar() {
        this.updateProgressBar();
        
        // Simula atualizações periódicas
        setInterval(() => {
            if (Math.random() > 0.7) {
                campanhaData.cestasArrecadadas += Math.floor(Math.random() * 2) + 1;
                if (campanhaData.cestasArrecadadas > campanhaData.metaCestas) {
                    campanhaData.cestasArrecadadas = campanhaData.metaCestas;
                }
                this.updateProgressBar();
            }
        }, 30000); // Atualiza a cada 30 segundos
    }

    updateProgressBar() {
        const percentual = Math.min((campanhaData.cestasArrecadadas / campanhaData.metaCestas) * 100, 100);
        
        // Atualiza barra linear
        const progressBarFill = document.getElementById('progressBarFill');
        if (progressBarFill) {
            progressBarFill.style.width = `${percentual}%`;
            progressBarFill.textContent = `${Math.round(percentual)}%`;
        }

        // Atualiza círculo de progresso
        const progressCircle = document.getElementById('progressCircle');
        if (progressCircle) {
            progressCircle.style.setProperty('--progress-angle', `${percentual * 3.6}deg`);
        }

        // Atualiza texto do percentual
        const progressPercentage = document.getElementById('progressPercentage');
        if (progressPercentage) {
            progressPercentage.textContent = `${Math.round(percentual)}%`;
        }

        // Atualiza números
        const cestasArrecadadas = document.getElementById('cestasArrecadadas');
        const cestasRestantes = document.getElementById('cestasRestantes');
        if (cestasArrecadadas) {
            cestasArrecadadas.textContent = campanhaData.cestasArrecadadas;
        }
        if (cestasRestantes) {
            cestasRestantes.textContent = campanhaData.metaCestas - campanhaData.cestasArrecadadas;
        }
    }

    // Contadores Animados
    initializeCounters() {
        const counters = document.querySelectorAll('.stat-number[data-target]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.getAttribute('data-target'));
                    this.animateCounter(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        });

        counters.forEach(counter => observer.observe(counter));
    }

    animateCounter(element, target) {
        let current = 0;
        const increment = Math.ceil(target / 50);
        const duration = 2000; // 2 segundos
        const stepTime = duration / (target / increment);

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = current;
            }
        }, stepTime);
    }

    // FAQ Accordion
    initializeFAQ() {
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const isOpen = answer.classList.contains('open');
                
                // Fecha todas as respostas
                document.querySelectorAll('.faq-answer').forEach(item => {
                    item.classList.remove('open');
                });
                document.querySelectorAll('.faq-question').forEach(item => {
                    item.classList.remove('active');
                });
                
                // Abre a resposta clicada
                if (!isOpen) {
                    answer.classList.add('open');
                    question.classList.add('active');
                }
            });
        });
    }

    // Modal de Localização
    initializeModal() {
        const modal = document.getElementById('locationModal');
        const closeBtn = modal.querySelector('.modal-close');
        
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('open');
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('open');
            }
        });
    }

    showLocationDetails(locationName) {
        const ponto = campanhaData.pontosColeta.find(p => p.nome === locationName);
        if (!ponto) return;
        
        const modal = document.getElementById('locationModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        modalTitle.textContent = ponto.nome;
        modalBody.innerHTML = `
            <div class="location-details">
                <p><i class="fas fa-store"></i> <strong>Tipo:</strong> ${ponto.tipo}</p>
                <p><i class="fas fa-map-marker-alt"></i> <strong>Endereço:</strong> ${ponto.endereco}</p>
                <p><i class="fas fa-clock"></i> <strong>Horário:</strong> ${ponto.horario}</p>
                <p><i class="fas fa-phone"></i> <strong>Telefone:</strong> ${ponto.telefone}</p>
                <p><i class="fas fa-info-circle"></i> ${ponto.descricao}</p>
            </div>
            <div class="modal-actions">
                <button class="btn-primary" onclick="window.open('https://www.google.com/maps?q=${ponto.coordenadas.lat},${ponto.coordenadas.lng}', '_blank')">
                    <i class="fas fa-map"></i> Abrir no Google Maps
                </button>
            </div>
        `;
        
        modal.classList.add('open');
    }

    // Formulário de Contato
    initializeContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Simula envio
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                submitBtn.textContent = '✓ Mensagem Enviada!';
                submitBtn.style.background = 'var(--gradient-accent)';
                
                setTimeout(() => {
                    form.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 3000);
            }, 1500);
        });
    }

    // Botão Voltar ao Topo
    initializeBackToTop() {
        const backToTop = document.getElementById('backToTop');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });
        
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Acessibilidade
    initializeAccessibility() {
        const btnContrast = document.getElementById('btnContrast');
        const btnFontIncrease = document.getElementById('btnFontIncrease');
        const btnFontDecrease = document.getElementById('btnFontDecrease');
        const btnReset = document.getElementById('btnReset');
        
        let fontSize = 16;
        
        btnContrast.addEventListener('click', () => {
            document.body.classList.toggle('high-contrast');
        });
        
        btnFontIncrease.addEventListener('click', () => {
            fontSize = Math.min(fontSize + 2, 24);
            document.documentElement.style.fontSize = `${fontSize}px`;
        });
        
        btnFontDecrease.addEventListener('click', () => {
            fontSize = Math.max(fontSize - 2, 12);
            document.documentElement.style.fontSize = `${fontSize}px`;
        });
        
        btnReset.addEventListener('click', () => {
            fontSize = 16;
            document.documentElement.style.fontSize = `${fontSize}px`;
            document.body.classList.remove('high-contrast');
        });
    }

    // Contagem Regressiva
    initializeCountdown() {
        const diasRestantes = document.getElementById('diasRestantes');
        if (!diasRestantes) return;
        
        const updateCountdown = () => {
            const agora = new Date();
            const diferenca = campanhaData.dataFim - agora;
            
            if (diferenca > 0) {
                const dias = Math.ceil(diferenca / (1000 * 60 * 60 * 24));
                diasRestantes.textContent = dias;
            } else {
                diasRestantes.textContent = '0';
            }
        };
        
        updateCountdown();
        setInterval(updateCountdown, 3600000); // Atualiza a cada hora
    }

    // Smooth Scroll
    initializeSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Inicializa a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    const app = new CampanhaApp();
    
    // Expor funções globalmente para uso em onclick
    window.showLocationDetails = (locationName) => {
        app.showLocationDetails(locationName);
    };
    
    // Console informativo
    console.log('%c🍲 Campanha do Bem - SENAC Serra Talhada', 'font-size: 20px; color: #667eea; font-weight: bold;');
    console.log('%cJuntos podemos alimentar esperanças!', 'font-size: 14px; color: #4caf50;');
    console.log('%cDesenvolvido com ❤️ pelo 2º Ano', 'font-size: 12px; color: #764ba2;');
});

// Funções Utilitárias
function formatarData(data) {
    return data.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function exportarDadosCampanha() {
    const dados = {
        meta: campanhaData.metaCestas,
        arrecadadas: campanhaData.cestasArrecadadas,
        percentual: Math.round((campanhaData.cestasArrecadadas / campanhaData.metaCestas) * 100),
        pontosColeta: campanhaData.pontosColeta.map(p => p.nome),
        dataInicio: formatarData(campanhaData.dataInicio),
        dataFim: formatarData(campanhaData.dataFim)
    };
    
    console.table(dados);
    return dados;
}

// Exporta para uso em console
window.campanhaApp = {
    dados: campanhaData,
    exportar: exportarDadosCampanha
};
