// const http=require('http')

// http.createServer((request,response)=>{
//     response.write('hello world');
//     response.end()
// }).listen(3001)

// console.log("success")

// const http = require('http')

// http.createServer((request, response) => {
//     if (request.url === "/") {
//         response.write("Welcome")
//     } 
//     else if (request.url === "/contact") {
//         response.write("Contact Page")
//     }
//     else if (request.url === "/about") {
//         response.write("About Page")
//     } 
//     else {
//         response.write("Not Found")
//     }

//     response.end()
// }).listen(3000)


const http = require("http")
http.createServer((req, res) => {
    const path = req.url
    const method = req.method
    console.log(path, method)

    if (path.includes("/abc") && method == 'GET') {
        res.write("home page")
        res.end()
    }
    else {
        res.write("Contact Page")
        res.end()
    }
}).listen(9000)
