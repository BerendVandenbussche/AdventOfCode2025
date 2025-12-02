import fs from 'node:fs'

export const readFileAsText = (filePath) => {
    try {
        const data = fs.readFileSync(filePath, 'utf8')
        return data
    } catch (e){
        console.error(e)
        return undefined
    }
}