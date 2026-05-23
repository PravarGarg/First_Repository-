const http = require('http');
const fs = require('fs');
const url = require('url');

// import calculator function
const calculator_function = require('./calculator');

const server = http.createServer((req, res) => 
{
    // parse the url...
    const parsedURL = url.parse(req.url, true);
    const pathname = parsedURL.pathname;
    

    if(pathname == '/')
    {
        fs.readFile('./index.html', (error, data) => 
        {
            if(error)
            {
                res.writeHead(500);
                res.end("Error Loading the page");
            }

            else
            {
                res.writeHead(200, {"content-type": 'text/html'});
                res.end(data);
            }
        });
    }

    else if(pathname == '/calculate')
    {
        let a = parsedURL.query.a;
        let b = parsedURL.query.b;

        if(!a || !b)
        {
            res.writeHead(500, {'content-type':'text/plain'});
            res.end(`The numbers were not detected... Error`);
        }

        else 
        {
            const num1 = Number(a);
            const num2 = Number(b);
            const result = calculator_function(num1, num2);

            res.writeHead(200, {'content-type': 'text/plain'});
            res.end('The addition of ' + num1 + ' and ' + num2 + 'is : ' + result);
        }
    }

    else
    {
        res.writeHead(404, {'content-type': 'text/plain'})
        res.end('Page not found error');
    }
})

server.listen(3000, () => 
{
    console.log('The server is running at 3000');   
})