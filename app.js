const express = require("express");
const app = express();
const path = require("path");

app.use(express.static(path.join(__dirname,"/public")))
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));


app.get("/",(req,res)=>{
    res.render("index.ejs");
});

app.get("/about",(req, res)=>{
    res.render("about.ejs");
});

app.get("/about/all_content",(req, res)=>{
    res.send("this is main content page");
});

app.listen(8080,()=>{
    console.log("listening to port:8080");
})