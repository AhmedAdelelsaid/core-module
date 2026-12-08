const EventEmitter = require("events");

const mystart = new EventEmitter();

mystart.on("login", (x) => {
    console.log("User logged in : "+(x));
});

mystart.emit("login","ahmed");