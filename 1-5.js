const path =require("path");

const filepath = path.resolve("/home/app/main.js");
console.log({
File: path.basename(filepath),
 Ext: path.extname(filepath)
});