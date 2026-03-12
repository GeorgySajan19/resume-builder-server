//1 import json server

const jsonServer = require('json-server')

//2 create an app using json server

const rbuilderServer = jsonServer.create()

//3  creating a router for your JSON Server

const router = jsonServer.router('db.json')

//4 creating a middleware used for parsing json - js

const middleware = jsonServer.defaults()

//5 define port

const PORT = 3000

//6 

rbuilderServer.use(middleware)
rbuilderServer.use(router)

//


rbuilderServer.listen(PORT, ()=>{
    console.log("Resume Builder server running on the port",PORT);
    
})