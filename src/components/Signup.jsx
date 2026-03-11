import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Signup = () => {
  // initialize the hooks
  const [username,setusername] = useState("");
  const[email,setemail] =useState("");
  const[password,setpassword] =useState("");
  const[phone,setphone]=useState("")
  return (
 <div className='row justify-content-center mt-4'>
  <div className="card col-md-6 shadow p-4">
    <h1 className='text-primary'>Sign Up</h1>

    <form>

      <input
        type='text'
        placeholder='Enter the username'
        className='form-control'
        value={username}
        onChange={(e)=>setusername(e.target.value)}
        required/>
      <br/>

      {/* {username} */}

      <input
        type="email"
        placeholder='Enter the email Address'
        className='form-control'
        onChange={(e)=> setemail(e.target.value)}
        required

      /><br/>
      {/* {email} */}

      <input
        type='password'
        placeholder='Enter your password'
        className='form-control'
        onChange={(e)=> setpassword(e.target.value)}
        required
      /><br/>
       {/* {password} */}
      <input
        type='number'
        placeholder='Enter your phone number'
        className='form-control'
        onChange={(e)=>setphone(e.target.value)}
        required
      /><br/>
      {/* {phone} */}

      <input
        type="button"
        value="Sign Up"
        className="btn btn-primary"
      /> <br/> <br/>
      Already have an account?<Link to ={'/signin'}>signin</Link>

    </form>
  </div>
</div>
  )
}


export default Signup;

// Rese