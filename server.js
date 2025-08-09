const axios = require('axios');
const fs = require('node:fs');
const { createServer } = require('node:http');
const path = require('path');

const hostname = 'localhost';

    const port = 8080;

    const server = createServer((req, res) => {
        // Here, we handle incoming requests for random things like an icon or the stylesheet, as well as html paths
        // Probably, I could do this is a more majestic way. For example, I could store the paths in a json file, and
        // associate them with content types, file-names, and status codes.
        if (req.url === "/favicon.ico"){
            data = fs.readFile('./icon.jpg', (err, data) => {
            res.writeHead(200, { 'Content-Type': 'image/x-icon' });
            res.statusCode = 200;
            res.end(data)
            })}
        else if (req.url === '/styles.css') {
            fs.readFile('./styles.css', (err, data) => {
                if (err) {
                res.writeHead(404);
                res.end();
                } else {
                res.writeHead(200, { 'Content-Type': 'text/css' });
                res.end(data);
                }
            });
            }
        else {
            // Check actual html request paths
            switch (req.url) {
                        case '/':
                            filePath = './index.html';
                            res.statusCode = 200
                            break;
                        case '/about':
                            filePath = './about.html';
                            res.statusCode = 200
                            break;
                        case '/contact':
                            filePath = './contact-me.html';
                            res.statusCode = 200
                            break;
                        default:
                            filePath = './404.html';
                            res.statusCode = 404
                        }
            // Send our info
            data = fs.readFile(filePath, (err, data) => {
            res.setHeader('Content-Type', 'text/html');
            res.statusCode = 200;
            res.end(data)
        })


        }
    });

    server.listen(port, hostname, () => {
      console.log(`Server running at http://${hostname}:${port}/`);
    });