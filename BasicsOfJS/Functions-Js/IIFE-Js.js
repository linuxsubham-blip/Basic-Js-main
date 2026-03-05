// Immediately Invoked Function Expressions (IIFE)

//Named IIFE
(function chai(){
    console.log("DB CONNECTED");
})();


//IIFE
((name) => {
    console.log(`DB CONNECTED, ${name} can access it`);
})("Subham");

