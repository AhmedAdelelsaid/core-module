const path = require("path");

const obj = {
dir: "/folder",
name: "app",
ext: ".js"
};

console.log(path.format(obj));