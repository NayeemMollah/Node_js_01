//  server Run kora && tar maje methiod url pass kora 
// ======================================================================

//  const http = require('http');
//  const server = http.createServer((req, res)=>{
// //   console.log(req);

//   if (req.method == "GET" && req.url == "/Product") {
//     res.end("Hello Get Product People")

//   }
//   else{

//     res.end(" Hello not Get People")
//   }

// //    res.write("<h1>Hello Node Js Bhai Brother</h1>");
// //    res.end();

//  });

//  server.listen(5000, ()=>{
//     console.log("Server is Running");

//  });
// =========================================================================


//  fust load ney Stream module

const http = require('http');
const fs = require('fs');
const { log } = require('console');

const server = http.createServer((req, res) => {
    // fs.readFile('lfile.txt', 'utf8', (err, data) => {
    //     res.write(data);
    //     res.end();
    // });

    let readableStream = fs.createReadStream("lfile.txt")
    readableStream.on("data", (chunk) => {
        let result = chunk.toString();
        res.write(result);
        res.end();
    })
});

server.listen(5000, () => {
    console.log("Server Is Running");

})

