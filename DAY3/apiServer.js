// 3rd prog
const http = require('http');


const server = http.createServer((req, res) => {
  
  if (req.url === '/user' && req.method === 'GET') {
    
    res.writeHead(200, { 'Content-Type': 'application/json' });

    
    const user = { name: 'Amit', age: 25 };

    
    res.end(JSON.stringify(user));
  } else {
    
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});


server.listen(5000, () => {
  console.log('Server running at http://localhost:5000/user');
});
