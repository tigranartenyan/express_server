const express = require("express");
const bcrypt = require("bcrypt");

const app = express();
const PORT = 3000;

app.use(express.json());

const users = [];
let currentId = 1;

app.post("/addUser", async (req, res) => {
    try {
        const { name, age, email, password } = req.body;

        if (!name || !age || !email || !password) {
            return res.status(400).json({
                message: "All fields are required."
            });
        }

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            return res.status(400).json({
                message: "User with this email already exists."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = {
            id: currentId++,
            name,
            age,
            email,
            password: hashedPassword
        };

        users.push(newUser);
        console.log(users);

        res.status(201).json({
            message: "User created successfully.",
            user: {
                id: newUser.id,
                name: newUser.name,
                age: newUser.age,
                email: newUser.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error."
        });
    }
});

app.get("/getUserById/:id", (req, res) => {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found."
        });
    }

    res.json({
        id: user.id,
        name: user.name,
        age: user.age,
        email: user.email
    });
});

app.delete("/delete/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "User not found."
        });
    }

    users.splice(index, 1);

    res.json({
        message: "User deleted successfully."
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});