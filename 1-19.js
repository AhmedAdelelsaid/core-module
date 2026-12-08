const fs = require("fs");

const readStream = fs.createReadStream("./big.txt");

const writeStream = fs.createWriteStream("./dest.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File copied using streams");
});