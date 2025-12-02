import path from 'path'
import { readFileAsText } from '../helpers.js'

const getCappedRotationValue = (value) => ((value % 100) + 100) % 100;


const retrivePasswordFromInstructions = (instructions) => {
    let currentRotation = 50
    let zeroCounter = 0

    instructions.forEach((instruction) => {
        let tempRotation = currentRotation
        const directionInstruction = instruction.charAt(0)
        const rotationInstruction = Number(instruction.split(directionInstruction)[1])

        if (directionInstruction === "L") tempRotation = tempRotation - rotationInstruction
        else tempRotation = tempRotation + rotationInstruction

        const cappedRotationValue = getCappedRotationValue(tempRotation)

        if (cappedRotationValue === 0) zeroCounter += 1
        currentRotation = cappedRotationValue
    })

    return zeroCounter
}

const readPasswordInstructionsFromFile = () => {
    const inputFilePath = path.join(process.cwd(), './src/day1/input.txt')
    const instructions = readFileAsText(inputFilePath)
    return instructions
}

const getDoorPassword = () => {
    const instructions = readPasswordInstructionsFromFile()
    const instructionsArray = instructions.split('\n')

    const password = retrivePasswordFromInstructions(instructionsArray)
    return password
}

const password = getDoorPassword()
console.log(password)