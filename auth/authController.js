let users = [
    {
        id: 1,
        name: "farrukh"
    },
    {
        id: 2,
        name: "hussain"
    }
]

export const getUsersData = (req, res) => {
    res.json(users);
}

export const getDataById = (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((u) => { return u.id === id });
    // const user = users.find(u=> u.id===id); we can also write like this
    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }

    res.json(user);
}

export const createNewUser = (req, res) => {
    const { name } = req.body;
    const userId = { id: (users.length-0) + 1, name };
    // const userId = { id: users.length + 1, name };
    users.push(userId);
    res.status(201).json(userId);
}

export const updateUserData = (req, res) => {
    const userId = Number(req.params.id);
    const { name } = req.body;
    const userIndex = users.findIndex((u) => { return u.id === userId });
    if (userIndex === -1) {
        return res.status(404).json({ message: "user not found" });
    }
    users[userIndex].name = name;
    res.json(users[userIndex]);
}

export const deleteUserData = (req, res) => {
    const id = Number(req.params.id);
    const userIndex = users.findIndex((u) => { return u.id === id });
    if (userIndex === -1) {
        return res.status(404).json({ message: "user not found" });
    }

    users.splice(userIndex, 1);
    res.status(200).json({ message: "user deleted successfully" })
}