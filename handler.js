const requestHandler = (req, res) => {
  console.log(req.url, req.method);

  // Home Page
  if (req.url === '/' && req.method === 'GET') {
    res.setHeader('Content-Type', 'text/html');
    res.write(`
      <html>
        <head><title>Practice Set</title></head>
        <body>
          <h1>Welcome to Calculator</h1>
          <a href="/calculator">Go To Calculator</a>
        </body>  
      </html>
    `);
    return res.end();
  }

  // Calculator Form
  else if (req.url.toLowerCase() === "/calculator" && req.method === 'GET') {
    res.setHeader('Content-Type', 'text/html');
    res.write(`
      <html>
        <head><title>Practice Set</title></head>
        <body>
          <h1>Here is the Calculator</h1>
          <form action="/calculate-result" method="POST">
            <input type="text" placeholder="First Num" name="first" />
            <input type="text" placeholder="Second Num" name="second" />
            <input type="submit" value="Sum" />
          </form>
        </body>  
      </html>
    `);
    return res.end();
  }

  // Handle Form Submission
  else if (req.url.toLowerCase() === "/calculate-result" && req.method === "POST") {
    const body = [];
    req.on('data', chunk => {
      body.push(chunk);
    });
    req.on('end', () => {
      const parsedBody = Buffer.concat(body).toString();
      // parsedBody looks like: "first=5&second=7"
      const params = new URLSearchParams(parsedBody);
      const first = parseInt(params.get('first'));
      const second = parseInt(params.get('second'));
      const sum = first + second;

      res.setHeader('Content-Type', 'text/html');
      res.write(`
        <html>
          <head><title>Result</title></head>
          <body>
            <h1>Result: ${first} + ${second} = ${sum}</h1>
            <a href="/calculator">Go Back</a>
          </body>  
        </html>
      `);
      return res.end();
    });
  }

  // 404 Page
  else {
    res.setHeader('Content-Type', 'text/html');
    res.write(`
      <html>
        <head><title>Not Found</title></head>
        <body>
          <h1>404 - Page Does Not Exist</h1>
          <a href="/">Go To Home</a>
        </body>  
      </html>
    `);
    return res.end();
  }
};

exports.requestHandler = requestHandler;