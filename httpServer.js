const http = require('http');
const fs = require('fs');

const patients = [
  { id: 1, name: 'Rahul', age: 30, disease: 'Fever', doctorName: 'Dr. Sharma' }
];

const server = http.createServer((req, res) => {
  if (req.url === '/' && req.method === 'GET') {
    fs.readFile(__dirname + '/public/index.html', 'utf8', (error, data) => {
      res.writeHead(error ? 500 : 200, { 'Content-Type': 'text/html' });
      res.end(error ? 'Could not read page' : data);
    });
  } else if (req.url === '/style.css' && req.method === 'GET') {
    fs.readFile(__dirname + '/public/style.css', 'utf8', (error, data) => {
      res.writeHead(error ? 500 : 200, { 'Content-Type': 'text/css' });
      res.end(error ? 'Could not read stylesheet' : data);
    });
  } else if (req.url === '/patients' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(patients));
  } else if (req.url === '/patients' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const patient = { id: Date.now(), ...JSON.parse(body) };
      patients.push(patient);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(patient));
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Route not found' }));
  }
});

server.listen(3000, () => {
  console.log('HTTP server running on http://localhost:3000');
});
