const express = require('express');
const mySQL = require('mysql2');

const app = express() 
const port = 3000;

app.use(express.json())

const connection = mySQL.createConnection({
    host:"localhost",
    user:"root",
    password:"krit",
    database: "mysql_node",
    port: 3307
});

connection.connect((err) => {
    if(err) {
        console.err("Error connect to MySQL Database",err)
        return;
    }
    console.log("Connect to MySQL Database Successfully ! ")
})


app.post('/api/insert', (req, res) => {
    const { fristname_user, lastname_user } = req.body;

    const query = "INSERT INTO user(fristname_user, lastname_user) VALUES(?, ?)";
    connection.query(query, [ fristname_user,lastname_user ], (err, result) => {
        if(err){
            console.error("Error to insert data:", err);
            res.status(500).json({ error: "Internal Server Error" })
        }
        res.json({
            msg: "Data insert Successfully",
            insertedId: result.insertId
        })
    })
})

app.listen(port, () => {
    console.log(`Server is running on port : ${port}`);
})