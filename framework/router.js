class Router {
    constructor() {
        this.routes = [];
    }

    register(method, path, handler) {
        const tokens = path.split('/').filter(Boolean);
        this.routes.push({ method, tokens, handler });
    }

    handle(req, res) {
        const urlTokens = req.url.split('?')[0].split('/').filter(Boolean);

        for (const route of this.routes) {
            if (route.method !== req.method) continue;

            if (route.tokens.length !== urlTokens.length) continue;

            let match = true;
            const params = {};

            route.tokens.forEach((token, i) => {
                if (token.startsWith(':')) {
                    params[token.slice(1)] = urlTokens[i];
                } else if (token !== urlTokens[i]) {
                    match = false;
                }
            });

            if (match) {
                req.params = params;
                return route.handler(req, res);
            }
        }

        res.status(404).json({ error: 'Not found' });
    }
}

module.exports = Router;