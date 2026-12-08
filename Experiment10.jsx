
const EventEmitter = require("events");

const event = new EventEmitter();

function message() {
    console.log("Event Triggered!");
}

event.on("greet", message);

event.emit("greet");

event.removeListener("greet", message);

event.emit("greet");