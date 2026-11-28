//import React from 'react'

import { useNavigate, useParams } from "react-router-dom"

import { useEffect, useState } from "react";
import axios from "axios";

const EditUser = () => {
   const navigate = useNavigate()

const {id} = useParams();



const [userData,changeData] = useState({
     
      name: "",
      email: "",
      phone: "",
      password: ""
      
});

const fetchData = async() => {
  const token = localStorage.getItem("token");

    await axios.get(`http://localhost:5000/api/user/profile`,{
      headers: {
        token: token
      }
    }).then(
        (res) => {
            console.log("Response:", res.data);
            changeData(res.data.data);
            
            
        }

    ).catch((err) => {

         console.log(err.response);
    console.log(err.response?.data);
        

    })
}


const inputHandler = (e) => {

    changeData({...userData,[e.target.name]:e.target.value});

   
};


const updateUser = async() => {

    const updatedData = {

      name: userData.name,
      email:userData.email,
      phone: userData.phone,
      password: userData.password
      


    }

    console.log("Updated Data --> ",updatedData);
    
  const token = localStorage.getItem("token");
    await axios.put(`http://localhost:5000/api/user/updateUser/${id}`,updatedData,
      {
        headers: {
          token:token 
        }
      }
    ).then(
        (res) => {

            if (res.status === 201) {

                alert(res.data.message)
                navigate("/")

                
            }

        }
    ).catch((er)=>{
        console.log(er.response);
    console.log(er.response?.data);
        

    })
    

}


useEffect(() => {

    fetchData();

},[]);




    
  return (
       <div>
     

      <div className="container bg-light border-rounded shadow mt-5 p-5" style={{ maxWidth: "650px" }}>
        <h4 className="text-center text-danger mb-4 bg-light border  p-2 rounded ">Update Student</h4>
        <div className="row">
          <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
            <div className="row text-start g-3 fs-7">
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                <label htmlFor="" className="form-label">Name:</label>
                <input type="text" name="name" value={userData.name}  className="form-control" onChange={inputHandler} />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                <label htmlFor="" className="form-label">Email:</label>
                <input type="email" name="email" value={userData.email}   id="" className="form-control" onChange={inputHandler}  />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                <label htmlFor="" className="form-label">Phone:</label>
                <input type="text" name="phone" value={userData.phone}  className="form-control" onChange={inputHandler} />
              </div>
              <div className="col col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                <label htmlFor="" className="form-label">Password:</label>
                <input type="text" name="password" value={userData.password}  className="form-control" onChange={inputHandler}  />

              </div>
             
              <div className="col col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                <button className="btn btn-success mt-4 mb-4 w-100" onClick={updateUser} >Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default EditUser
