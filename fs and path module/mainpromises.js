import fs from "fs/promises"

let a = await fs.readFile("izhan.txt")
let b = await fs.appendFile("izhan.txt" ,"\n\n\n\n\n this is amazing promise")
console.log(a.toString() , b);



