const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static(__dirname + '/public'));

let patients = [
  { id: 1, name: 'Rahul', age: 30, disease: 'Fever', doctorName: 'Dr. Sharma' }
];

app.get('/patients', (req, res) => {
  res.json(patients);
});

app.get('/patients/:id', (req, res) => {
  const patient = patients.find(p => p.id === Number(req.params.id));
  if (!patient) return res.status(404).json({ message: 'Patient not found' });
  res.json(patient);
});

app.post('/patients', (req, res) => {
  const patient = { id: Date.now(), ...req.body };
  patients.push(patient);
  res.status(201).json(patient);
});

app.put('/patients/:id', (req, res) => {
  const index = patients.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Patient not found' });
  patients[index] = { ...patients[index], ...req.body, id: patients[index].id };
  res.json(patients[index]);
});

app.delete('/patients/:id', (req, res) => {
  const index = patients.findIndex(p => p.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Patient not found' });
  const deleted = patients.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(4000, () => {
  console.log('Express app running on http://localhost:4000');
});
