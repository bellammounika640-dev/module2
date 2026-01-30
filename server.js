const os = require('node:os');
const path = require('node:path');
const express = require("express")
const moment = require("moment")

console.log(os.version())
console.log(os.totalmem()/1024/1024/1024)
console.log(os.freemem()/1024/1024/1024)
console.log(os.release())
console.log(os.platform())


console.log(path.parse("C:\Users\HP\OneDrive\Desktop\Level -2\functions,with parameters\functions,with parameters.zip"))
console.log(moment().format('MMMM Do YYYY, h:mm:ss a'))

