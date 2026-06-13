const express=require("express");

const app=express();

const port=5000;

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Server running successsfully");
})

app.get("/welcome",(req,res)=>{
    res.send("Welcome to express learning");
})

app.get("/student",(req,res)=>{
    res.status(200).json({
        name:"Antu",
        course:"mern-stack",
        batch:13
    });
});

app.get("/search",(req,res)=>{
    const{name,course}=req.query;
    res.send(`Searching for: ${name} || ${course}`);
});

app.post("/register",(req,res)=>{
    const bodyData=req.body;
    res.json(bodyData);
});

app.post("/product",(req,res)=>{
    const queryData=req.query;
    res.json(queryData);
});

app.post("/login",(req,res)=>{

    const username=req.headers[`username`];
    const password=req.headers[`password`];

    res.json({
        username:username,
        password:password
    });
});

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);
});