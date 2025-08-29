const fs = require("fs")

console.log("Starting");
// fs.writeFileSync("izhan.txt", "izhan is a good boy")
fs.writeFile("izhan2.txt", " Izhan is a good boy", () => {
    console.log("done");
    fs.readFile("izhan2.txt" , (error, data)=>{
        console.log(error , data.toString());  
    })
    
})

fs.appendFile("izhan.txt" ,"izhanuuu" , (e,d) => {
    console.log(d);
} )
console.log("Ending");

