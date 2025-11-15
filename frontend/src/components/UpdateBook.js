import React, { useState , useEffect} from 'react'
import axios from "axios"
import {useForm}  from 'react-hook-form'
const UpdateBook = () => {
  const [id,setid]=useState(null);
  const [data,setdata]=useState(null);
  const fetchdata = async()=>{
    try{
        const res=await axios.get(`http://localhost:5000/api/readone/${id}`);
        if (!res.data){
        
        alert("Enter valid id");
        return; }
        setdata(res.data);
        reset({
        bookid: res.data.bookid ?? "",
        title: res.data.title ?? "",
        author: res.data.author ?? "",
        publicationYear: res.data.publicationYear ?? "",
        price: res.data.price ?? "",
      });
    }
    catch(err){
        console.log(err.message);
    }
  }
  const {register,handleSubmit,formState : {errors},reset}=useForm();
  const onSubmit=async(data)=>{
    console.log(data);
    await axios.put(`http://localhost:5000/api/update/${id}`,data);
    alert("Successful");
  }
  return (
    <div>
        <input type="number"
                value={id}
                onChange={(e)=>{setid(e.target.value)}} />
        <button onClick={fetchdata}>Submit</button>
        {data &&
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="number"
            placeholder="Book ID"
            
            {...register("bookid",{required:"ID reequired"})}
            /><br></br>
            <input type="text"
            placeholder="Book Title"
            {...register("title",{required:"title reequired"})}
            /><br></br>
            <input type="text"
            placeholder="Author"
            {...register("author",{required:"author reequired"})}
            /><br></br>
            <input type="text"
            placeholder="Publication Year"
            {...register("publicationYear",{required:"year reequired"})}
            /><br></br>
            <input type="number"
            placeholder="Price"
            {...register("price",{required:"price reequired"})}
            /><br></br>
            <button type="submit">Submit</button>
        </form>}
    </div>
  )
}

export default UpdateBook