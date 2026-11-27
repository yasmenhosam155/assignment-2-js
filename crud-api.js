//-----------------------------------------------------------------------------------------------
// PART 2

const fs = require("fs");
const http = require("http");
const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.method == "POST" && req.url == "/user") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const newUser = JSON.parse(body);
      const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

      const isEmailExist = Object.values(users).some((user) => {
        return user.email === newUser.email;
      });
      if (isEmailExist) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(JSON.stringify({ message: "Email already exists" }));
      }

      const id = Date.now().toString();
      users[id] = {
        id,
        name: newUser.name,
        email: newUser.email,
        age: newUser.age,
      };

      fs.writeFileSync("users.json", JSON.stringify(users));

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "User added successfully",
          user: users[id],
        }),
      );
    });
  } else if (req.method == "PATCH" && req.url.startsWith("/user/")) {
    const id = req.url.split("/")[2];
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

      const updatedData = JSON.parse(body);
      const userFound = users[id];

      if (!userFound) {
        res.writeHead(404, { "Content-Type": "application/json" });
        return res.end(
          JSON.stringify({
            message: "User not found",
          }),
        );
      }

      if (updatedData.name !== undefined) {
        userFound.name = updatedData.name;
      }

      if (updatedData.age !== undefined) {
        userFound.age = updatedData.age;
      }

      if (updatedData.email !== undefined) {
        const emailExists = Object.values(users).some(
          (user) => user.email === updatedData.email && user.id !== id,
        );

        if (emailExists) {
          res.writeHead(400, { "Content-Type": "application/json" });
          return res.end(
            JSON.stringify({
              message: "Email already exists",
            }),
          );
        }

        userFound.email = updatedData.email;
      }

      fs.writeFileSync("users.json", JSON.stringify(users));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "User updated successfully",
          user: users[id],
        }),
      );
    });
  } else if (req.method == "DELETE" && req.url.startsWith("/user/")) {
    const id = req.url.split("/")[2];

    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

      const isUserExit = users[id];

      if (!isUserExit) {
        res.writeHead(400, { "content-type": "application/json" });
        return res.end(
          JSON.stringify({
            message: "User not found",
          }),
        );
      }

      delete users[id];
      fs.writeFileSync("users.json", JSON.stringify(users));
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "User delete successfully",
        }),
      );
    });
  } else if (req.method == "GET" && req.url == "/users") {
    const users = JSON.parse(fs.readFileSync("users.json", "utf8"));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "Users fetched successfully",
        users: users,
      }),
    );
  } else if (req.method == "GET" && req.url.startsWith("/users/")) {
    const id = req.url.split("/")[2];
    const users = JSON.parse(fs.readFileSync("users.json", "utf8"));

    const userFound = users[id];

    if (!userFound) {
      res.writeHead(400, { "content-type": "application/json" });
      return res.end(
        JSON.stringify({
          message: "User not found",
        }),
      );
    }

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        message: "User fetched successfully",
        user: users[id],
      }),
    );
  }
});

server.listen(PORT, () => {
  console.log("running on port", PORT);
});
