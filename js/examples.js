/**
 * Exemplo de uso das funcionalidades extras da SPA
 * Este arquivo demonstra como usar as APIs disponíveis
 */

// Exemplo de uso das funções utilitárias
document.addEventListener('DOMContentLoaded', () => {
    // Exemplo de notificação
    setTimeout(() => {
        SPAUtils.showNotification('Bem-vindo à nossa SPA!', 'success');
    }, 1000);

    // Exemplo de adicionar nova página dinamicamente
    const addCustomPage = () => {
        spaApp.addTemplate('custom', () => `
            <div class="page-content">
                <h1 class="page-title">Página Personalizada</h1>
                <p class="page-subtitle">Esta página foi adicionada dinamicamente!</p>
                <div style="text-align: center; padding: 40px;">
                    <p>Esta é uma demonstração de como adicionar novas páginas à SPA.</p>
                    <button onclick="router.navigate('home')" class="cta-button">
                        Voltar ao Início
                    </button>
                </div>
            </div>
        `);
        
        // Adicionar link no menu (exemplo)
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            const newLink = document.createElement('li');
            newLink.className = 'nav-item';
            newLink.innerHTML = '<a href="#custom" class="nav-link" data-page="custom">Custom</a>';
            navMenu.appendChild(newLink);
        }
    };

    // Adicionar página customizada após 3 segundos
    setTimeout(addCustomPage, 3000);
});

// Exemplo de interação com localStorage
const localStorageExample = {
    // Salvar dados personalizados
    saveCustomData: (key, data) => {
        try {
            localStorage.setItem(`spa_custom_${key}`, JSON.stringify(data));
            SPAUtils.showNotification('Dados salvos com sucesso!', 'success');
        } catch (error) {
            SPAUtils.showNotification('Erro ao salvar dados', 'error');
        }
    },

    // Carregar dados personalizados
    loadCustomData: (key) => {
        try {
            const data = localStorage.getItem(`spa_custom_${key}`);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            SPAUtils.showNotification('Erro ao carregar dados', 'error');
            return null;
        }
    },

    // Limpar dados personalizados
    clearCustomData: (key) => {
        try {
            localStorage.removeItem(`spa_custom_${key}`);
            SPAUtils.showNotification('Dados removidos!', 'info');
        } catch (error) {
            SPAUtils.showNotification('Erro ao remover dados', 'error');
        }
    }
};

// Exemplo de validação customizada
const customValidation = {
    // Adicionar regra de validação personalizada
    addCustomRule: (fieldName, rule) => {
        if (window.formValidator && window.formValidator.validationRules) {
            window.formValidator.validationRules[fieldName] = rule;
        }
    },

    // Validar campo personalizado
    validateCustomField: (field) => {
        if (window.formValidator) {
            return window.formValidator.validateField(field);
        }
        return true;
    }
};

// Exemplo de animações customizadas
const customAnimations = {
    // Aplicar animação bounce em elemento
    bounceElement: (element) => {
        if (element) {
            element.classList.add('bounce');
            setTimeout(() => {
                element.classList.remove('bounce');
            }, 1000);
        }
    },

    // Aplicar fade-in em elemento
    fadeInElement: (element) => {
        if (element) {
            element.classList.add('fade-in');
        }
    },

    // Aplicar slide-in-up em elemento
    slideInUpElement: (element) => {
        if (element) {
            element.classList.add('slide-in-up');
        }
    }
};

// Exemplo de manipulação do DOM
const domManipulation = {
    // Criar elemento com animação
    createAnimatedElement: (tag, content, className = '') => {
        const element = document.createElement(tag);
        element.innerHTML = content;
        element.className = className;
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        document.body.appendChild(element);
        
        // Aplicar animação
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100);
        
        return element;
    },

    // Remover elemento com animação
    removeAnimatedElement: (element) => {
        if (element) {
            element.style.transition = 'all 0.3s ease-in';
            element.style.opacity = '0';
            element.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                if (element.parentNode) {
                    element.parentNode.removeChild(element);
                }
            }, 300);
        }
    }
};

// Exemplo de eventos customizados
const customEvents = {
    // Disparar evento customizado
    dispatchCustomEvent: (eventName, detail = {}) => {
        const event = new CustomEvent(eventName, { detail });
        document.dispatchEvent(event);
    },

    // Escutar evento customizado
    listenCustomEvent: (eventName, callback) => {
        document.addEventListener(eventName, callback);
    }
};

// Exemplo de uso das APIs
console.log('APIs disponíveis:');
console.log('- window.router: Sistema de roteamento');
console.log('- window.formValidator: Validação de formulários');
console.log('- window.spaApp: Aplicação principal');
console.log('- window.SPAUtils: Utilitários');
console.log('- localStorageExample: Exemplos de localStorage');
console.log('- customValidation: Validação customizada');
console.log('- customAnimations: Animações customizadas');
console.log('- domManipulation: Manipulação do DOM');
console.log('- customEvents: Eventos customizados');
