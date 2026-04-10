const generator = require('generate-password')

const pasGen = () => {
    console.log(generator.generate())
}

pasGen()