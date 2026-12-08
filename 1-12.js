const EventEmitter = require("events");

const mystart = new EventEmitter();

mystart.on("start", () => {
    console.log("Welcome event triggered!");
});

mystart.emit("start");