import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import auth from '../../config/firebase'
import { createUserWithEmailAndPassword } from 'firebase/auth'


const Signup = () => {

const [email,setEmail] = useState('')
const [pass,setPass] = useState('')
const [cpass,setCpass] = useState('')
const [err,setErr] = useState('')

const navigate = useNavigate()

useEffect(()=>{
  auth.onAuthStateChanged((user)=>{
          if(user){
            navigate("/home")
          }
        })

    }, []);

const handleuser = (e)=>{
  e.preventDefault();

  if(pass !== cpass){
    setErr("Passwords donot match");
    return
  }

  createUserWithEmailAndPassword(auth,email,pass).then((res)=>{
    console.log(res)
  }).catch(()=>console.log("Failed To Add Data"))

  console.log("user registered",{email,pass})
  navigate("/")
}

  return (
    <div className='items-center'>
      <form onSubmit={handleuser} >
        <h2 className='mb-5 text-3xl font-bold p-2 ' >SignUp</h2>
        <div className='flex flex-col text-start ml-[30%] '> 
        <label  className='text-start '>Email:</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" placeholder='Email..'
         className='outline-none p-2  border border-gray-200 rounded-xl w-[60%]' required/><br/><br />
       </div>
       <div className='flex flex-col text-start ml-[30%] '>
        <label className='text-start'>Password:</label>
        <input value={pass} onChange={(e)=>setPass(e.target.value)} type="text" placeholder='Password..'
         className='outline-none p-2 border border-gray-200 rounded-xl w-[60%]' required/><br/><br />
       </div>

       <div className='flex flex-col text-start ml-[30%] '>
        <label className='text-start'>Confirm password:</label>
        <input value={cpass} onChange={(e)=>setCpass(e.target.value)} type="text" placeholder='Confirm password..'
         className=' outline-none p-2 border border-gray-200 rounded-xl w-[60%]' required/></div>

        {err && <p className='text-red-500 mt-2 animate-pulse' >{err}</p>}

          <button type='submit' className=' mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-md' >Signup</button>
      
      </form>

      <p className='mt-10'>Registered user? <Link className='text-blue-300 underline' to="/login">
         Login here!!</Link></p>
    </div>
  )
}

export default Signup