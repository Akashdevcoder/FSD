
const fs = require("fs");
const readline = require("readline");

const r = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

r.question("Enter text: ", function(data) {

    fs.writeFile("output.txt", data, function(err) {

        if (err) throw err;

        console.log("File created successfully!");
        r.close();
    });

});