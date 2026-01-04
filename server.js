const express = require('express');
let app = express()

app.use(express.json())

app.post("/path", (req, res) => {
    res.send("User created")
})

app.listen(3000, () => {
    console.log('Server running on 3000')
})