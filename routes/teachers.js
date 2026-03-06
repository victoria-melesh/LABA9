const fs = require('fs');
const path = './data/teachers.json';

function read() {
    return JSON.parse(fs.readFileSync(path));
}

function write(data) {
    fs.writeFileSync(path, JSON.stringify({ teachers: data }, null, 2));
}

module.exports = (app) => {

    app.get('/teachers', (req, res) => {
        res.json(read().teachers);
    });

    app.get('/teachers/:id', (req, res) => {
        const file = read();
        const teacher = file.teachers.find(t => t.id == req.params.id);

        teacher
            ? res.json(teacher)
            : res.status(404).json({ error: 'Not found' });
    });

    app.post('/teachers', (req, res) => {
        const file = read();
        const data = file.teachers;

        const newTeacher = { id: Date.now(), ...req.body };

        data.push(newTeacher);
        write(data);

        res.status(201).json(newTeacher);
    });

    app.put('/teachers/:id', (req, res) => {
        const file = read();
        let data = file.teachers;

        data = data.map(t =>
            t.id == req.params.id
                ? { id: req.params.id, ...req.body }
                : t
        );

        write(data);
        res.json({ message: 'Updated' });
    });

    app.patch('/teachers/:id', (req, res) => {
        const file = read();
        let data = file.teachers;

        data = data.map(t =>
            t.id == req.params.id
                ? { ...t, ...req.body, patchedAt: new Date() }
                : t
        );

        write(data);
        res.json({ message: 'Patched' });
    });

    app.delete('/teachers/:id', (req, res) => {
        const file = read();
        const data = file.teachers.filter(t => t.id != req.params.id);

        write(data);
        res.json({ message: 'Deleted' });
    });
};