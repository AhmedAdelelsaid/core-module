const fs = require("fs");
const path = require("path");

const folderPath = path.resolve("xFolder");

fs.mkdir(folderPath,(err)=>{

if(err){console.log(err);}
else
{

    console.log("Success");
}
});

