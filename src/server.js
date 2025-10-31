const fs = require("fs/promises");
const path = require("path");
const express = require("express");
const myReadFile = require("./utils/readFile");

const app = express();
app.use(express.json());


app.get("/users", async (req, res) => {
    let users = await myReadFile("users.json");
    return res.json(users);
});


app.get("/users/:id", async (req, res) => {
    const { id } = req.params;
    let users = await myReadFile("users.json");

    const findUser = users.find((user) => user.id == id);

    if (!findUser) {
        return res.status(404).json({ message: "User not found", status: 404 });
    }

    return res.json(findUser);
});


app.post("/users", async (req, res) => {
    let users = await myReadFile("users.json");
    let newUser = req.body;

    newUser.id = users.length ? users.at(-1).id + 1 : 1;
    users.push(newUser);

    await fs.writeFile(
        path.join(process.cwd(), "db", "users.json"),
        JSON.stringify(users, null, 4)
    );

    return res.json({ message: "User successfully created", newUser });
});


app.put("/users/:id", async (req, res) => {
    const { id } = req.params;
    let users = await myReadFile("users.json");

    const index = users.findIndex((user) => user.id == id);
    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }

    users[index] = { ...users[index], ...req.body }; 

    await fs.writeFile(
        path.join(process.cwd(), "db", "users.json"),
        JSON.stringify(users, null, 4)
    );

    return res.json({ message: "User successfully updated", updated: users[index] });
});


app.delete("/users/:id", async (req, res) => {
    const { id } = req.params;
    let users = await myReadFile("users.json");

    const filteredUsers = users.filter((user) => user.id != id);

    if (filteredUsers.length === users.length) {
        return res.status(404).json({ message: "User not found" });
    }

    await fs.writeFile(
        path.join(process.cwd(), "db", "users.json"),
        JSON.stringify(filteredUsers, null, 4)
    );

    return res.json({ message: "User successfully deleted" });
});


const PORT = 4000;
app.listen(PORT, () => console.log(` Server is running on  ${PORT}-port`));
