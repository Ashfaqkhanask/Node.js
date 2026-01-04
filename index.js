// import express from "express";
const express=require("express")

const app=express();

app.use(express.json());

let users=[
  {
    id:1,
    name:"Arbaaz",
    course:"DSA"
  },
    {
      id:2,
    name:"Ashfaq",
    course:"WD"
  },
    {
      id:3,
    name:"Aamir",
    course:"CS"
  },
    {
      id:4,
    name:"Vivek",
    course:"Ch"
  },
]

app.get("/",(req,res)=>{
  res.send({message:"Hello There",course_Users:users})
})

app.post("/add-user",(req,res)=>{

  let {name,course} =req?.body;
  // let name=req.body?.name;
  // let course=req.body.course;
  if(!name || !course){
    return res.send({message:"Name and Course is required"})
  }
  
  let id=users.length;
  let newUser={
    id:id+1,
    name:name,
    course:course
  }

  console.log(newUser,"Nerw User")

  users.push(newUser);

  res.send({message:"New User Added",users})
})


app.delete("/remove-user",(req,res)=>{
  let {id}=req.body;
  console.log(id,"iddd")
  users=users.filter((user)=>user.id !==id)
  console.log(users,"user after delete")
  res.send({message:"user deleted sucessfully",users})
})



app.put("/update-user",(req,res)=>{
  let {id,name,course}=req.body;
  // [{ id: 4, name: 'Vivek', course: 'Ch' }]
  let users1=users.filter(user=>user.id==id)
  users1[0].name=name;
  users1[0].course=course;
  
  console.log(users1,"user-updated")
  res.send({message:"updated sucssfully",users})
})


let PORT=4000;
app.listen(PORT,()=>{
    console.log(`Server is Running on PORT ${PORT}`)
})




