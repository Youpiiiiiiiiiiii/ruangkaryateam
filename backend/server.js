const express = require('express');
const mysql = require('mysql');
const app = express();
const port = 8000;


const database = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"ruangkarya_db",
});

database.connect(function(err){
    if (err) throw err;
    console.log('Database Connected!');
});

app.get('/', (req, res) => {
    database.query("SELECT * FROM user", (err,rows) => {
        if(err) throw err;
        res.json({
            success: true,
            massage: "getting user data",
            data: rows,
        });
    });
});

app.listen(port, () => {
    console.log('Port berhasil terhubung !');
});