const fs = require("fs");
const path = require("path");

const filePath = path.resolve( "./notes.txt" );
console.log(fs.existsSync(filePath));