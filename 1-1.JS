const path =require("path");

const filepath = path.resolve("/home/user/project/index.js");
console.log({
File: filepath,
Dir: path.dirname(filepath)
});