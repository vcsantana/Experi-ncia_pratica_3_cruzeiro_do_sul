/**
 * Main Application Module - SPA Application
 * Handles page templates, navigation, and application logic
 */
class SPAApp {
    constructor() {
        this.appContainer = document.getElementById('app');
        this.templates = new Map();
        this.init();
    }

    /**
     * Initialize the application
     */
    init() {
        this.setupTemplates();
        this.setupRoutes();
        this.setupEventListeners();
        
        // Initialize router after routes are set up
        this.initializeRouter();
    }

    /**
     * Initialize router with proper timing
     */
    initializeRouter() {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
            const initialRoute = window.location.hash.slice(1) || 'home';
            if (!router.getCurrentRoute()) {
                router.handleRoute(initialRoute);
            }
        }, 100);
    }

    /**
     * Setup page templates
     */
    setupTemplates() {
        // Home template
        this.templates.set('home', () => this.renderHome());
        
        // About template
        this.templates.set('about', () => this.renderAbout());
        
        // Contact template
        this.templates.set('contact', () => this.renderContact());
        
        // Services template
        this.templates.set('services', () => this.renderServices());
    }

    /**
     * Setup router routes
     */
    setupRoutes() {
        this.templates.forEach((template, route) => {
            router.addRoute(route, () => {
                this.renderPage(template);
            });
        });
    }

    /**
     * Setup global event listeners
     */
    setupEventListeners() {
        // Mobile menu toggle
        const navToggle = document.querySelector('.nav-toggle');
        const navMenu = document.querySelector('.nav-menu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
                navToggle.classList.toggle('active');
            });

            // Close mobile menu when clicking on a link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                });
            });
        }

        // Handle form submissions
        document.addEventListener('submit', (event) => {
            if (event.target.matches('.contact-form')) {
                event.preventDefault();
                this.handleContactForm(event.target);
            }
        });
    }


    /**
     * Render a page template
     * @param {Function} template - Template function to render
     */
    renderPage(template) {
        // Ensure app container exists
        if (!this.appContainer) {
            console.error('App container not found');
            return;
        }

        // Add loading animation
        this.appContainer.classList.add('loading');
        
        // Simulate loading delay for better UX
        setTimeout(() => {
            try {
                const content = template();
                if (content) {
                    this.appContainer.innerHTML = content;
                    this.appContainer.classList.remove('loading');
                    
                    // Trigger fade-in animation
                    this.appContainer.style.animation = 'fadeInUp 0.6s ease-out';
                    
                    // Reset animation after completion
                    setTimeout(() => {
                        this.appContainer.style.animation = '';
                    }, 600);
                } else {
                    console.error('Template returned empty content');
                    this.appContainer.classList.remove('loading');
                }
            } catch (error) {
                console.error('Error rendering template:', error);
                this.appContainer.classList.remove('loading');
            }
        }, 200);
    }

    /**
     * Render Home page template
     * @returns {string} HTML content
     */
    renderHome() {
        return `
            <div class="page-content">
                <div class="hero-section">
                    <h1 class="hero-title">Bem-vindo à nossa SPA</h1>
                    <p class="hero-subtitle">Uma aplicação moderna e interativa construída com JavaScript puro</p>
                    <a href="#contact" class="cta-button" data-page="contact">Entre em Contato</a>
                </div>
                
                <div style="padding: 40px;">
                    <h2 style="text-align: center; margin-bottom: 30px; color: #667eea;">Recursos Principais</h2>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 30px;">
                        <div style="text-align: center; padding: 20px;">
                            <div style="font-size: 3rem; margin-bottom: 15px;">🚀</div>
                            <h3 style="color: #667eea; margin-bottom: 10px;">Navegação SPA</h3>
                            <p style="color: #666;">Navegação fluida sem recarregamento de página</p>
                        </div>
                        <div style="text-align: center; padding: 20px;">
                            <div style="font-size: 3rem; margin-bottom: 15px;">✅</div>
                            <h3 style="color: #667eea; margin-bottom: 10px;">Validação em Tempo Real</h3>
                            <p style="color: #666;">Validação instantânea de formulários</p>
                        </div>
                        <div style="text-align: center; padding: 20px;">
                            <div style="font-size: 3rem; margin-bottom: 15px;">💾</div>
                            <h3 style="color: #667eea; margin-bottom: 10px;">Persistência Local</h3>
                            <p style="color: #666;">Dados salvos automaticamente no navegador</p>
                        </div>
                        <div style="text-align: center; padding: 20px;">
                            <div style="font-size: 3rem; margin-bottom: 15px;">📱</div>
                            <h3 style="color: #667eea; margin-bottom: 10px;">Design Responsivo</h3>
                            <p style="color: #666;">Funciona perfeitamente em todos os dispositivos</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render About page template
     * @returns {string} HTML content
     */
    renderAbout() {
        return `
            <div class="page-content">
                <h1 class="page-title">Sobre Nós</h1>
                <p class="page-subtitle">Conheça mais sobre nossa empresa e missão</p>
                
                <div class="about-content">
                    <div class="about-text">
                        <h3 style="color: #667eea; margin-bottom: 20px;">Nossa História</h3>
                        <p style="margin-bottom: 20px;">
                            Somos uma empresa inovadora focada em criar soluções web modernas e eficientes. 
                            Nossa missão é transformar ideias em realidade através de tecnologia de ponta.
                        </p>
                        <p style="margin-bottom: 20px;">
                            Com anos de experiência no mercado, desenvolvemos aplicações que combinam 
                            funcionalidade, performance e design excepcionais.
                        </p>
                        <h3 style="color: #667eea; margin-bottom: 20px;">Nossos Valores</h3>
                        <ul style="list-style: none; padding: 0;">
                            <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                                <span style="position: absolute; left: 0; color: #667eea;">✓</span>
                                Inovação constante
                            </li>
                            <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                                <span style="position: absolute; left: 0; color: #667eea;">✓</span>
                                Qualidade excepcional
                            </li>
                            <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                                <span style="position: absolute; left: 0; color: #667eea;">✓</span>
                                Foco no cliente
                            </li>
                            <li style="margin-bottom: 10px; padding-left: 20px; position: relative;">
                                <span style="position: absolute; left: 0; color: #667eea;">✓</span>
                                Transparência total
                            </li>
                        </ul>
                    </div>
                    <div class="about-image">
                        <div style="text-align: center;">
                            <div style="font-size: 4rem; margin-bottom: 20px;">🏢</div>
                            <p>Sede da Empresa</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render Contact page template
     * @returns {string} HTML content
     */
    renderContact() {
        return `
            <div class="page-content">
                <h1 class="page-title">Entre em Contato</h1>
                <p class="page-subtitle">Envie sua mensagem e entraremos em contato em breve</p>
                
                <form class="contact-form" novalidate>
                    <div class="form-group">
                        <label for="name" class="form-label">Nome Completo *</label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            class="form-input" 
                            placeholder="Digite seu nome completo"
                            required
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="email" class="form-label">Email *</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            class="form-input" 
                            placeholder="Digite seu email"
                            required
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="phone" class="form-label">Telefone</label>
                        <input 
                            type="tel" 
                            id="phone" 
                            name="phone" 
                            class="form-input" 
                            placeholder="Digite seu telefone"
                        >
                    </div>
                    
                    <div class="form-group">
                        <label for="message" class="form-label">Mensagem *</label>
                        <textarea 
                            id="message" 
                            name="message" 
                            class="form-textarea" 
                            placeholder="Digite sua mensagem aqui..."
                            required
                        ></textarea>
                    </div>
                    
                    <button type="submit" class="submit-button">
                        Enviar Mensagem
                    </button>
                </form>
                
                <div style="margin-top: 40px; text-align: center;">
                    <h3 style="color: #667eea; margin-bottom: 20px;">Outras Formas de Contato</h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px;">
                        <div style="padding: 20px; background: #f8f9fa; border-radius: 10px;">
                            <div style="font-size: 2rem; margin-bottom: 10px;">📧</div>
                            <strong>Email</strong><br>
                            contato@empresa.com
                        </div>
                        <div style="padding: 20px; background: #f8f9fa; border-radius: 10px;">
                            <div style="font-size: 2rem; margin-bottom: 10px;">📞</div>
                            <strong>Telefone</strong><br>
                            (11) 99999-9999
                        </div>
                        <div style="padding: 20px; background: #f8f9fa; border-radius: 10px;">
                            <div style="font-size: 2rem; margin-bottom: 10px;">📍</div>
                            <strong>Endereço</strong><br>
                            São Paulo, SP
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    /**
     * Render Services page template
     * @returns {string} HTML content
     */
    renderServices() {
        return `
            <div class="page-content">
                <h1 class="page-title">Nossos Serviços</h1>
                <p class="page-subtitle">Soluções completas para seu negócio digital</p>
                
                <div class="services-grid">
                    <div class="service-card">
                        <div class="service-icon">💻</div>
                        <h3 class="service-title">Desenvolvimento Web</h3>
                        <p class="service-description">
                            Criação de sites e aplicações web modernas, responsivas e otimizadas para todos os dispositivos.
                        </p>
                    </div>
                    
                    <div class="service-card">
                        <div class="service-icon">📱</div>
                        <h3 class="service-title">Aplicações Mobile</h3>
                        <p class="service-description">
                            Desenvolvimento de aplicativos móveis nativos e híbridos para iOS e Android.
                        </p>
                    </div>
                    
                    <div class="service-card">
                        <div class="service-icon">🎨</div>
                        <h3 class="service-title">Design UI/UX</h3>
                        <p class="service-description">
                            Criação de interfaces intuitivas e experiências de usuário excepcionais.
                        </p>
                    </div>
                    
                    <div class="service-card">
                        <div class="service-icon">⚡</div>
                        <h3 class="service-title">Otimização SEO</h3>
                        <p class="service-description">
                            Melhoria da visibilidade online e posicionamento nos mecanismos de busca.
                        </p>
                    </div>
                    
                    <div class="service-card">
                        <div class="service-icon">🔒</div>
                        <h3 class="service-title">Segurança Digital</h3>
                        <p class="service-description">
                            Implementação de medidas de segurança para proteger seus dados e usuários.
                        </p>
                    </div>
                    
                    <div class="service-card">
                        <div class="service-icon">📊</div>
                        <h3 class="service-title">Analytics & BI</h3>
                        <p class="service-description">
                            Análise de dados e criação de dashboards para tomada de decisões estratégicas.
                        </p>
                    </div>
                </div>
                
                <div style="text-align: center; margin-top: 50px;">
                    <h3 style="color: #667eea; margin-bottom: 20px;">Interessado em nossos serviços?</h3>
                    <a href="#contact" class="cta-button" data-page="contact">Solicitar Orçamento</a>
                </div>
            </div>
        `;
    }

    /**
     * Handle contact form submission
     * @param {HTMLFormElement} form - Form element
     */
    handleContactForm(form) {
        // Validate form
        if (!formValidator.validateForm(form)) {
            formValidator.showFormError(form, 'Por favor, corrija os erros no formulário');
            return;
        }

        // Get form data
        const formData = formValidator.getFormData(form);
        
        // Save form data to localStorage
        formValidator.saveFormData(formData);
        
        // Simulate form submission
        const submitButton = form.querySelector('.submit-button');
        const originalText = submitButton.textContent;
        
        submitButton.disabled = true;
        submitButton.textContent = 'Enviando...';
        
        // Simulate API call delay
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = originalText;
            
            // Show success message
            formValidator.showFormSuccess(form, 'Mensagem enviada com sucesso! Entraremos em contato em breve.');
            
            // Clear form
            form.reset();
            formValidator.clearFormData();
            
            // Clear validation states
            form.querySelectorAll('.form-input, .form-textarea').forEach(field => {
                formValidator.clearFieldValidation(field);
            });
            
        }, 2000);
    }

    /**
     * Get current page template
     * @returns {Function|null} Current template function
     */
    getCurrentTemplate() {
        const currentRoute = router.getCurrentRoute();
        return this.templates.get(currentRoute) || null;
    }

    /**
     * Add new template
     * @param {string} route - Route name
     * @param {Function} template - Template function
     */
    addTemplate(route, template) {
        this.templates.set(route, template);
        router.addRoute(route, () => {
            this.renderPage(template);
        });
    }

    /**
     * Remove template
     * @param {string} route - Route name
     */
    removeTemplate(route) {
        this.templates.delete(route);
    }
}

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.spaApp = new SPAApp();
});

// Add some utility functions for external use
window.SPAUtils = {
    /**
     * Show loading overlay
     */
    showLoading: () => {
        const overlay = document.createElement('div');
        overlay.id = 'loading-overlay';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.9);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
        `;
        overlay.innerHTML = '<div style="font-size: 2rem;">⏳</div>';
        document.body.appendChild(overlay);
    },

    /**
     * Hide loading overlay
     */
    hideLoading: () => {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.remove();
        }
    },

    /**
     * Show notification
     * @param {string} message - Notification message
     * @param {string} type - Notification type (success, error, info)
     */
    showNotification: (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        `;
        
        const colors = {
            success: '#27ae60',
            error: '#e74c3c',
            info: '#3498db'
        };
        
        notification.style.backgroundColor = colors[type] || colors.info;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }
};
