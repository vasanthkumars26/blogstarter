const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")


const app = express()
app.use(cors())

app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/myblog").then(()=>{
    console.log("Successfully connected to the DB..")
}).catch(()=>{
    console.log("Failed to connect DB")
})

const blogschema =new mongoose.Schema({
    newTitle: String,
    newContent: String,
    date:String,
    likes:{type:Number,default:0}
})

const Blogg = mongoose.model("Blog",blogschema,"blogcollect")

app.get("/api/blogs", async (req, res) => {
  try {
    const blogs = await Blogg.find({});
    res.json(blogs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});



app.post("/api/blogs", async (req, res) => {
  try {
    const { newTitle, newContent, date } = req.body.newblog;
    const newBlog = new Blogg({ newTitle, newContent, date, likes: 0 });
    await newBlog.save();
    res.json(newBlog);
    console.log("saved to db...")
  } catch (err){
    res.status(500).json({ message: err.message });
  }
});

// for likes
app.patch("/api/blogs/like/:id",async(req,res)=>{
    //   console.log("Incoming like request, id =", req.params.id); 
    try{
       const blog = await Blogg.findById(req.params.id);
       if(!blog){
        return res.status(404).json({message:"Blog Not Found"})
       }
       //increment likes
        const updatedblog = await Blogg.findByIdAndUpdate(
            req.params.id,
            {$inc:{likes:1}},
            {new : true}
        )
        res.json(updatedblog)
    }catch(err){
        //console.error("Error while liking blog:", err);
        res.status(500).json({message:"Error Liking the blog!"})
    }
})



app.listen(4000,()=>{
    console.log("Server Started! Running on port 4000..")
})