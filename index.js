const App = require('./framework/app');
const teachersRoutes = require('./routes/teachers');
const studentsRoutes = require('./routes/students');

const app = new App();

app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

teachersRoutes(app);
studentsRoutes(app);

app.listen(3000, () => {
    console.log('Server started on port 3000');
});