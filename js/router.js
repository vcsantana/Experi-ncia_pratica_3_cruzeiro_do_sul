/**
 * Router Module - Handles SPA navigation
 * Manages URL changes and page rendering without page reload
 */
class Router {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.init();
    }

    /**
     * Initialize the router
     */
    init() {
        // Listen for navigation events
        window.addEventListener('popstate', (event) => {
            this.handleRoute(event.state?.route || window.location.hash.slice(1));
        });

        // Listen for navigation link clicks
        document.addEventListener('click', (event) => {
            const link = event.target.closest('[data-page]');
            if (link) {
                event.preventDefault();
                const route = link.getAttribute('data-page');
                this.navigate(route);
            }
        });

        // Handle initial route only if no route is set
        if (!this.currentRoute) {
            const initialRoute = window.location.hash.slice(1) || 'home';
            this.handleRoute(initialRoute);
        }
    }

    /**
     * Register a route with its handler
     * @param {string} route - Route path
     * @param {Function} handler - Function to handle the route
     */
    addRoute(route, handler) {
        this.routes.set(route, handler);
    }

    /**
     * Navigate to a specific route
     * @param {string} route - Route to navigate to
     */
    navigate(route) {
        if (route === this.currentRoute) return;

        // Update URL without page reload
        window.history.pushState({ route }, '', `#${route}`);
        
        // Handle the route
        this.handleRoute(route);
        
        // Save last visited page to localStorage
        this.saveLastPage(route);
    }

    /**
     * Handle route changes
     * @param {string} route - Route to handle
     */
    handleRoute(route) {
        // Prevent infinite loops
        if (this.currentRoute === route) return;
        
        this.currentRoute = route;
        
        // Update active navigation link
        this.updateActiveNavLink(route);
        
        // Execute route handler
        const handler = this.routes.get(route);
        if (handler) {
            handler();
        } else {
            // Default to home if route not found, but avoid infinite loop
            if (route !== 'home') {
                this.currentRoute = 'home';
                this.updateActiveNavLink('home');
                const homeHandler = this.routes.get('home');
                if (homeHandler) {
                    homeHandler();
                }
            }
        }
    }

    /**
     * Update active navigation link
     * @param {string} route - Current route
     */
    updateActiveNavLink(route) {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to current route link
        const activeLink = document.querySelector(`[data-page="${route}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    /**
     * Save last visited page to localStorage
     * @param {string} route - Route to save
     */
    saveLastPage(route) {
        try {
            localStorage.setItem('spa_last_page', route);
        } catch (error) {
            console.warn('Could not save last page to localStorage:', error);
        }
    }

    /**
     * Get last visited page from localStorage
     * @returns {string} Last visited page
     */
    getLastPage() {
        try {
            return localStorage.getItem('spa_last_page') || 'home';
        } catch (error) {
            console.warn('Could not get last page from localStorage:', error);
            return 'home';
        }
    }

    /**
     * Get current route
     * @returns {string} Current route
     */
    getCurrentRoute() {
        return this.currentRoute;
    }

    /**
     * Check if a route exists
     * @param {string} route - Route to check
     * @returns {boolean} True if route exists
     */
    hasRoute(route) {
        return this.routes.has(route);
    }

    /**
     * Get all registered routes
     * @returns {Array} Array of route names
     */
    getRoutes() {
        return Array.from(this.routes.keys());
    }
}

// Create global router instance
window.router = new Router();
