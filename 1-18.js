const fs = require("fs");

const readStream = fs.createReadStream("./big.txt");

readStream.on("data", (chunk) => {
    console.log(chunk.toString());
});