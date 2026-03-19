const jsonServer = require('json-server')
// 
// create sever for runnig json file
const server = jsonServer.create()

// set up route/path for for json file
const router = jsonServer.router('db.json')
// middleware
const middleware = jsonServer.defaults()

// create  server port number
const PORT = 3000

// use middleware , router & port to sever
server.use(middleware)
server.use(router)
// run srever at given port
server.listen(PORT,()=>{
    console.log('server started');
    
})