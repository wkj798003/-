var http = require('http');
var fs = require('fs');
var path = require('path');
var port = 8080;
http.createServer(function(req, res) {
  var filePath = path.join('E:/aigame', req.url === '/' ? 'index.html' : req.url);
  fs.readFile(filePath, function(err, data) {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'});
    res.end(data);
  });
}).listen(port, function() {
  console.log('Server running at http://localhost:' + port);
});
