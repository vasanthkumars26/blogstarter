import React, { useEffect, useState } from 'react'
import axios from 'axios'
import auth from '../../config/firebase'


const Blogs = () => {
  const [btitle, setBtitle] = useState('')
  const [bcontent, setBcontent] = useState('')
  const [blogs, setBlogs] = useState([])

  const [admin,setAdmin] = useState(false)

    // fetching blogs from backend
    const fetchblogs = ()=>{
      axios.get("http://localhost:4000/api/blogs")
        .then((res)=>setBlogs(res.data))
        .catch(()=>console.log("Error Fetching Data.."))
}
    
    useEffect(()=>{

      //this auth was added finally to make only the admin can able to create a blogs
      auth.onAuthStateChanged((user)=>{
    if(user){
      console.log(user.uid)
      if(user.uid === "HgOxED5BblRCrDEIABQDVNx8eUA3"){
        setAdmin(true)
      }
    }
    else{
      console.log("Loggeed out")
      setAdmin(false)
    }
  })

      fetchblogs();
    },[])

    //to handle Like
    const handleLike = (id) => {
  axios.patch(`http://localhost:4000/api/blogs/like/${id}`)
    .then((res) => {
      // Update likes in state
      setBlogs(blogs.map(b => b._id === id ? res.data : b));
    })
    .catch(() => console.log("Error Liking Blog"));
};

//Adding data
  const handleadd = (e)=>{
    e.preventDefault();
    const today =new Date();
    const date = today.toLocaleDateString('en-US',{
        year:'numeric',
        month:'long',
        day:'numeric'
  })

    axios.post("http://localhost:4000/api/blogs",{newblog : {newTitle:btitle,newContent:bcontent,date,likes:0}})
    //setBlogs([...blogs,{newTitle:btitle,newContent:bcontent,date,likes:0}])
    .then((res)=>{
      fetchblogs()
      setBtitle("")
    setBcontent("")
    }).catch(()=>console.log("Error adding Blog"))

  }



  return (
    <div className="m-5 shadow-2xl py-14 flex flex-col items-center">
      <h1 className="mb-10 text-5xl font-bold text-center">
        Latest <span className="text-orange-500">Blogs 📚</span>
      </h1>

      {/* Form */}
     {admin ? <div>
      <form onSubmit={handleadd} className="w-[60%] flex flex-col gap-4">
        <input
          value={btitle}
          onChange={(e) => setBtitle(e.target.value)}
          className="border p-3 rounded-xl"
          type="text"
          placeholder="Blog Title"
          required
        />

        <textarea
          value={bcontent}
          onChange={(e) => setBcontent(e.target.value)}
          className="border p-3 rounded-xl"
          placeholder="Blog Content"
          required
        ></textarea>

        <button
          type="submit"
          className="border p-3 rounded-xl bg-orange-500 text-white"
        >
          Add Blog
        </button>
      </form>
      </div> : ""}

      {/* Show blogs */}
      <div className="mt-10 w-[60%] space-y-5">
        {blogs.map((item, idx) => (
            
          <div key={item._id || idx} className="border p-4 rounded-xl shadow">
            <h1 className="text-2xl font-semibold">{item.newTitle}</h1>
            <p>{item.date}</p>
            <p className="mt-2 text-gray-700">{item.newContent}</p>
             {/* Like button */}
      <button
        onClick={() => handleLike(item._id)}
        className="mt-3 px-1 py-1 text-white rounded-3xl hover:cursor-pointer hover:bg-red-200 hover:animate-pulse">
        ❤️ 
      </button><p>Likes: {item.likes}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Blogs
