export const getUsersData = (req, res, next) => {
    try {
        res.json(users);
    } catch (error) {
        next(error);
    }
}

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "something went wrong" });
});