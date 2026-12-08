const fs = require("fs");

fs.writeFile("./async.txt", "Async save", (err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("File saved successfully");
    }
});