//5th
const http = require('http');


const server = http.createServer((req, res) => {
  
  res.writeHead(200, { 'Content-Type': 'text/plain' });

  
  if (req.url === '/') {
    res.end('Home Page');
  } else if (req.url === '/about') {
    res.end('About Page');
  } else {
    
    res.statusCode = 404;
    res.end('404 Page Not Found');
  }
});


server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});
