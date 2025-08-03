import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('users.db');

const users = [
    {name: 'Ramakrishna', email:'rama3@gmail.com',password:'rama5010'},
    {name: 'Eswar', email:'eswar3@gmail.com',password:'eswar143'},
    {name: 'Srinivas', email:'srinivas3@gmail.com',password:'srinivas420'},
];

db.serialize(()=>{
    
db.run(
    `CREATE TABLE users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        password TEXT NOT NULL
    )`
);

users.forEach(user => {
    db.run(
        `INSERT INTO users (name,email,password)
         VALUES (?,?,?)
        `,
        [user.name, user.email, user.password]  
)});

});

db.close();
console.log("Database initialized successfully");