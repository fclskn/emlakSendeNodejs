const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
var http = require('http');
var fs = require('fs');
const { Server } = require("http");
const app = express();

var httpServer = http.createServer(app);

app.use(express.static(path.join(__dirname, 'public')));

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname, 'public')))

app.get('/', (req,res) => {
    res.render('index.ejs')
})

app.get('/ilanlar', (req,res) =>{
    res.render('ilanlar.ejs')
})

app.get('/detay', (req,res) =>{
    res.render('detay.ejs')
})

app.get('/kurumsal', (req,res) =>{
    res.render('kurumsal.ejs')
})

app.get('/emlaksendeYonetim', (req,res) =>{
    res.render('admin.ejs')
})

app.get('/destek', (req,res) =>{
    res.render('desteknew.ejs')
})


app.listen(5000, () => {
    console.log('Sunucu calisiyor...')
})