
const fs = require("fs");

function write() {
    fs.writeFileSync("data.txt", "Hello Node.js");
}

function read() {
    console.log(fs.readFileSync("data.txt", "utf8"));
}

function append() {
    fs.appendFileSync("data.txt", "\nWelcome");
}

module.exports = { write, read, append };