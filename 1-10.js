const path = require("path");
const fs = require("fs");

const filepath = path.resolve("/path/to/file.txt");

fs.unlink(filepath, (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File deleted");
    }
});