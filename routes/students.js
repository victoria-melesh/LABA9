const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const filePath = path.join(__dirname, '../data/students.json');

function readData() {
  const data = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(data);
}

function writeData(data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = function studentsRoutes(app) {

  // GET ALL
  app.get('/students', (req, res) => {
    const data = readData();
    res.status(200).json(data.students);
  });

  // GET BY ID
  app.get('/students/:id', (req, res) => {
    const data = readData();
    const student = data.students.find(s => s.id === req.params.id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    res.status(200).json(student);
  });

  // POST
  app.post('/students', (req, res) => {
    const data = readData();

    const newStudent = {
      id: crypto.randomUUID(),
      ...req.body
    };

    data.students.push(newStudent);
    writeData(data);

    res.status(201).json(newStudent);
  });

  // PUT (полная замена)
  app.put('/students/:id', (req, res) => {
    const data = readData();
    const index = data.students.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }

    data.students[index] = {
      id: req.params.id,
      ...req.body
    };

    writeData(data);

    res.status(200).json(data.students[index]);
  });

  // PATCH (частичное изменение, неидемпотентное)
  app.patch('/students/:id', (req, res) => {
    const data = readData();
    const student = data.students.find(s => s.id === req.params.id);

    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    Object.assign(student, req.body);

    writeData(data);

    res.status(200).json(student);
  });

  // DELETE
  app.delete('/students/:id', (req, res) => {
    const data = readData();
    const index = data.students.findIndex(s => s.id === req.params.id);

    if (index === -1) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const deleted = data.students.splice(index, 1);
    writeData(data);

    res.status(200).json({ message: 'Deleted', deleted });
  });

};