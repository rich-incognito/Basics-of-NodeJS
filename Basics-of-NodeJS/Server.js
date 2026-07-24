/* 
INCOGNITO, Rich Cristoff C.
WD - 303
JULY 24, 2026 
2190-6WCSERVER
*/

var http = require('http');

var server = http.createServer(function (req, res) {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to the Node.js Core Web Server Engine!');
});

server.listen(5000);
console.log('Server listening on port 5000...');