/**
 * Debug Module - Helps debug SPA issues
 * Add this script to help identify problems
 */
class SPADebugger {
    constructor() {
        this.logs = [];
        this.init();
    }

    init() {
        // Log router events
        this.logRouterEvents();
        
        // Log app events
        this.logAppEvents();
        
        // Log errors
        this.logErrors();
        
        // Add debug panel
        this.createDebugPanel();
    }

    logRouterEvents() {
        const originalNavigate = router.navigate;
        const originalHandleRoute = router.handleRoute;
        
        router.navigate = (route) => {
            this.log(`Router: Navigating to ${route}`);
            return originalNavigate.call(router, route);
        };
        
        router.handleRoute = (route) => {
            this.log(`Router: Handling route ${route}`);
            return originalHandleRoute.call(router, route);
        };
    }

    logAppEvents() {
        const originalRenderPage = spaApp.renderPage;
        
        spaApp.renderPage = (template) => {
            this.log('App: Rendering page');
            return originalRenderPage.call(spaApp, template);
        };
    }

    logErrors() {
        window.addEventListener('error', (event) => {
            this.log(`Error: ${event.message} at ${event.filename}:${event.lineno}`);
        });
        
        window.addEventListener('unhandledrejection', (event) => {
            this.log(`Unhandled Promise Rejection: ${event.reason}`);
        });
    }

    log(message) {
        const timestamp = new Date().toLocaleTimeString();
        const logEntry = `[${timestamp}] ${message}`;
        this.logs.push(logEntry);
        console.log(logEntry);
        
        // Keep only last 50 logs
        if (this.logs.length > 50) {
            this.logs.shift();
        }
        
        // Update debug panel
        this.updateDebugPanel();
    }

    createDebugPanel() {
        const panel = document.createElement('div');
        panel.id = 'spa-debug-panel';
        panel.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            width: 300px;
            max-height: 400px;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 10px;
            border-radius: 5px;
            font-family: monospace;
            font-size: 12px;
            z-index: 10000;
            overflow-y: auto;
            display: none;
        `;
        
        const toggle = document.createElement('button');
        toggle.textContent = 'Debug';
        toggle.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            z-index: 10001;
            padding: 5px 10px;
            background: #667eea;
            color: white;
            border: none;
            border-radius: 3px;
            cursor: pointer;
        `;
        
        toggle.addEventListener('click', () => {
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        });
        
        document.body.appendChild(toggle);
        document.body.appendChild(panel);
        
        this.panel = panel;
    }

    updateDebugPanel() {
        if (this.panel) {
            this.panel.innerHTML = `
                <div style="font-weight: bold; margin-bottom: 10px;">SPA Debug Log</div>
                <div style="margin-bottom: 10px;">
                    <strong>Current Route:</strong> ${router.getCurrentRoute()}<br>
                    <strong>Available Routes:</strong> ${router.getRoutes().join(', ')}<br>
                    <strong>App Container:</strong> ${document.getElementById('app') ? 'Found' : 'Not Found'}
                </div>
                <div style="max-height: 300px; overflow-y: auto;">
                    ${this.logs.slice(-20).join('<br>')}
                </div>
            `;
        }
    }

    clearLogs() {
        this.logs = [];
        this.updateDebugPanel();
    }

    exportLogs() {
        const logsText = this.logs.join('\n');
        const blob = new Blob([logsText], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `spa-debug-${new Date().toISOString().slice(0, 19)}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }
}

// Initialize debugger when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize debugger in development
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        window.spaDebugger = new SPADebugger();
        console.log('SPA Debugger initialized. Click the Debug button to view logs.');
    }
});
