import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import auth from '../../../config/firebase'
import { signOut } from 'firebase/auth'


const Navbar = () => {

  const navigate = useNavigate()
  const [log,setLog]= useState(false)

  useEffect(()=>{
    auth.onAuthStateChanged((user)=>{
    if(user){
      console.log("Logged in..")
      setLog(true)
    }
    else{
      console.log("Loggeed out")
    }
  })
  },[])

  //logout function
  const logout = ()=>{
    signOut(auth).then((res)=>{
      setLog(false)
    }).catch((error)=>{
      console.log(error)
    })
  }

  return (
    <div className='m-10 mt-10 flex items-center justify-between '>
        <div >
            <h1 className='text-2xl font-bold' >Personal</h1>
        </div>
        <div className='flex gap-16' >
            <Link to="/" >Home </Link>
            <Link to="/blogs" >Blogs </Link>
            <Link to="/about" >About </Link>
            <div> 
              {log ? <button className='bg-gradient-to-r from-orange-300 to-orange-500 p-2 rounded-md hover:from-orange-500 hover:to-orange-300 '  onClick={logout} >Logout </button> :
                <button className='bg-gradient-to-r from-orange-300 to-orange-500 p-2 rounded-md hover:from-orange-500 hover:to-orange-300 '  onClick={()=>navigate("/login")} >Login </button>}
                
            </div>
            
        </div>
    </div>
  )
}

export default Navbar