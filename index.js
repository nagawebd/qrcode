const express = require('express');
const app = express();
const path = require('path');
const qrcode = require('qrcode')

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"))
app.use(express.json());
app.use(express.urlencoded({extended:true}))

app.get("/",(req,res) => {
    res.render("index")
})

app.get("/qrcode",(req,res) => {
    res.render("qrcode")
})

app.get("/qrcodeview",(req,res) => {
    res.render("qrcodeview")
})

app.post('/qrcodeview',(req,res)=> {
//console.log(req.body.qrcodedata);
const browserdata = req.body.qrcodedata;
qrcode.toDataURL(browserdata,(err,data)=>{
    console.log(data);
    res.render('qrcodeview',{"passingdata":data})
})
})
app.listen(10000)
