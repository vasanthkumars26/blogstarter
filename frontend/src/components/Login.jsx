import { signInWithEmailAndPassword } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import auth from '../../config/firebase'


const Login = () => {

const [email,setEmail] = useState('')
const [pass,setPass] = useState('')
const [err,setErr] = useState('')
const navigate = useNavigate()

useEffect(() => {
        window.scrollTo(0, 0);
        
        //auth was added after logout button creation to remain the user on login page if logged in!!!
        auth.onAuthStateChanged((user)=>{
          if(user){
            navigate("/home") 
          }
        })

    }, []);

const handlelogin = (e)=>{
  e.preventDefault();

signInWithEmailAndPassword(auth,email,pass).then((res)=>{
navigate("/home")
}).catch(()=>{
  setErr("Passwords mismatch")
})
console.log("user loggedin",{email,pass})
}

  return (
    <div>

      <div className='items-center'>
            <form onSubmit={handlelogin} >
              <h2 className='mb-5 text-3xl font-bold p-2 ' >LogIn</h2>
              <div className='flex flex-col text-start ml-[20%] '> 
              <label  className='text-start '>Email:</label>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} type="text" placeholder='Email..'
               className='outline-none p-2  border border-gray-200 rounded-xl w-[60%]' required/><br/><br />
             </div>
             <div className='flex flex-col text-start ml-[20%] '>
              <label className='text-start'>Password:</label>
              <input value={pass} onChange={(e)=>setPass(e.target.value)} type="text" placeholder='Password..'
               className='outline-none p-2 border border-gray-200 rounded-xl w-[60%]' required/><br/><br />
             </div>

            {err && <p className='text-red-500 mt-2 animate-pulse' >{err}</p>}
            <button type='submit' className=' mt-4 bg-gradient-to-r from-yellow-500 to-orange-500 p-2 rounded-md' >Login</button>
            

            </form>
      
            <p> new user? <Link className='text-blue-300 underline' to="/signup">SignupHere!</Link></p>
          </div>
        

    </div>
  )
}

export default Login