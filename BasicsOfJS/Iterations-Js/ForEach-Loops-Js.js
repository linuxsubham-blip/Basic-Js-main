const coding = ["js", "ruby", "java", "python", "cpp"]

coding.forEach(function(items){
    console.log(items)
})

coding.forEach((items) => (console.log(items)))

coding.forEach((items) => {console.log(items)})

function printme(items){
    console.log(items)
}

coding.forEach(printme)

coding.forEach( (item, index, arr)=> {
    console.log(item, index, arr);
} )

const myCode =[
    {
        languageName: "JavaScript",
        languageFileName: "js"
    },
    {
        languageName: "TypeScript",
        languageFileName: "ts"
    },
    {
        languageName: "Java-Backend",
        languageFileName: "java"
    }
]

myCode.forEach((items) => {
    console.log(items.languageName)
    console.log(items.languageFileName)
})

