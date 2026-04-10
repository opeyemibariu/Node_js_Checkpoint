const { readFileSync, writeFileSync } = require('fs')

writeFileSync('welcome.txt', 'Hello Node')

const data = readFileSync('hello.txt', 'utf-8')
console.log(data)