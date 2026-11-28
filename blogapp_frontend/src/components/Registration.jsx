//import React from 'react'

import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

const Registration = () => {
    const navigate = useNavigate()
 useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
        navigate("/");
    }

}, []);
    const[input,changeInput] = useState({
        name:"",
        email:"",
        phone:"",
        password:""
    })

    const inputHandler=(e)=>{
        changeInput({...input,[e.target.name]:e.target.value})
    }

     const readValues = async() => {
        console.log("My data -> ", input)

        axios.post("http://localhost:5000/api/auth/register",input).then((res)=>{
            console.log("SUCCESS:", res.data);
            if(res.data.status === "error"){
               alert(res.data.message);
            }
            
            else{
            alert(res.data.message);
            
            navigate("/login")

            }
            
        }).catch((err)=>{
           alert(err.response.data.message);
           console.log("ERROR:", err.response?.data);
            
        })
    }





  return (
    <div>
      <div className="container mt-4 p-5 border shadow rounded" style={{maxWidth:"900px" ,maxHeight:"900px"}}>
        <div className="row">
            <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12" >
                <h3 className="m-4 p-2 text-danger border shadow bg-light">Registration Form</h3>
                <div className="row">
                    <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <label htmlFor="" className="form">Name</label>
                        <input type="text" name="name" value={input.name} id="" className="form-control" onChange={inputHandler}/>
                       
                    </div>
                    <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <label htmlFor="" className="form">Email</label>
                        <input type="email" name="email" value={input.email} id="" className="form-control"onChange={inputHandler} />
                    </div>
                    <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <label htmlFor="" className="form">Phone</label>
                        <input type="text" name="phone" value={input.phone} id="" className="form-control"onChange={inputHandler} />
                    </div>
                    <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <label htmlFor="" className="form">Password</label>
                        <input type="text" name="password" value={input.password} id="" className="form-control"onChange={inputHandler} />
                    </div>
                    <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                        <button className=" mt-4 btn btn-primary w-100"  onClick={readValues}>Submit</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Registration
