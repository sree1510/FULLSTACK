const express = require('express');
const { readBooks,readBook, creatBook , updBook , delBook } = require('./controller');
const rout=express.Router();
rout.get('/read',readBooks);
rout.get('/readone/:id',readBook);
rout.post('/create',creatBook);
rout.put('/update/:id',updBook);
rout.delete('/delete/:id',delBook);
module.exports=rout;