import React, { useState , useEffect} from 'react'
import axios from "axios"
import {useForm}  from 'react-hook-form'
const DeleteBook = () => {
  const [id,setid]=useState(null);
  const deleteBook=async()=>{
    
    try{
        const res=await axios.delete(`http://localhost:5000/api/delete/${id}`);
        console.log(res);
        
        if (res.data.deletedCount){
            alert("Successful");
        }
        else{
            alert("Enter valid id");
        }
    }
    catch(err){
        console.log(err.message);
    }
  }
  return (
    <div>
        <input type="number"
                value={id}
                onChange={(e)=>{setid(e.target.value)}} />
        <button onClick={deleteBook}>Submit</button>
    </div>
  )
}
export default DeleteBook;