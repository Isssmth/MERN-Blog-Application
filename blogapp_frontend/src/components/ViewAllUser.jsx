//import React from 'react'

import { useEffect, useState } from "react"

import axios from "axios"


const ViewAllUser = () => {

const[studData, changeData] = useState([]) 

const fetchData = async() =>{
  const token = localStorage.getItem("token");
   await axios.get("http://localhost:5000/api/admin/viewAllUser",{
    headers: {
      token: token
    }
   }).then(
        (res) => {
            changeData(res.data.data )
            console.log(res.data);
            

        }
    ).catch(
        (err) =>{
            alert("Error:", err)

        }
    )
}

useEffect(() => {
    fetchData() },[])

  return (
    <div>
      

      <div className="container mt-5">

        <h3>View Users</h3>
        <table className="table mt-5 table-success table-striped">
  <thead>
    <tr>
      <th scope="col">S.No</th>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Phone No</th>
     
      
      
    </tr>
  </thead>
  <tbody>

    {studData.length >0 ? 
     studData.map((value,index)=>{
        return ( <tr key ={value._id}>
      
      <td>{index +1}</td>
      <td>{value.name}</td>
      <td>{value.email}</td>
      <td>{value.phone}</td>
     
     
      
      
     
    </tr>)

    })
    :

   <tr>
    <td colSpan = {4} className="text-info fw-bold">No User data!</td>
</tr>

}
    </tbody>
</table>
      </div>
    </div>
  )
}

export default ViewAllUser
