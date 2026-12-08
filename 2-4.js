const http = require("http");
const fs = require("fs");
const path = require("path");

const fileusers = path.resolve(__dirname, "users.json");
const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/user") {
    fs.readFile(fileusers, "utf-8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Error reading file" }));
      }

      try {
        const users = JSON.parse(data);
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(users));
      } catch (parseErr) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid JSON format" }));
      }
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ message: "Not Found" }));
  }
});

server.on("error", (err) => {
  console.error("Server error:", err.message);
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});