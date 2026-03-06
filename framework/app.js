const http = require('http');
const Router = require('./router');
const { parseBody } = require('./bodyParser');

class App {
    constructor() {
        this.router = new Router();
        this.middlewares = [];
    }

    use(mw) {
        this.middlewares.push(mw);
    }

    get(path, handler) { this.router.register('GET', path, handler); }
    post(path, handler) { this.router.register('POST', path, handler); }
    put(path, handler) { this.router.register('PUT', path, handler); }
    patch(path, handler) { this.router.register('PATCH', path, handler); }
    delete(path, handler) { this.router.register('DELETE', path, handler); }

    listen(port, callback) {
        const server = http.createServer(async (req, res) => {

            res.status = function(code) {
                res.statusCode = code;
                return res;
            };

            res.send = function(data) {
                res.end(data);
            };

            res.json = function(data) {
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify(data));
            };

            req.query = Object.fromEntries(new URL(req.url, `http://${req.headers.host}`).searchParams);
            req.params = {};

            try {
                await parseBody(req);
                let idx = 0;

                const next = () => {
                    if (idx < this.middlewares.length) {
                        this.middlewares[idx++](req, res, next);
                    } else {
                        this.router.handle(req, res);
                    }
                };

                next();
            } catch (err) {
                res.status(500).json({ error: 'Server error' });
            }
        });

        server.listen(port, callback);
    }
}

module.exports = App;