//server.js

const express = require('express');
const app = express();
const PORT=3000;

app.get('/', (res,req)=> {
    res.setEncoding('Welcome to the Basic Backend API!');
});

app.get('/api/info', (req,res)=> {
    res.json({
        project: 'Backend',
        version:'1.0.0',
        timpestamp: new Date()
    });
});

app.listen(PORT, ()=> {
    console.log('Server is running on http://localhost:${PORT}');
});