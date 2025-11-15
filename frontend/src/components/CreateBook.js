import React from 'react'
import axios from "axios"
import {useForm}  from 'react-hook-form'
const CreateBook = () => {
  const {register,handleSubmit,formState : {errors},reset}=useForm();
  const onSubmit=async(data)=>{
    console.log(data);
    await axios.post("http://localhost:5000/api/create",data);
    alert("Successful");
  }
  return (
    <div>
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="number"
            placeholder="Book ID"
            className="form-control"
            {...register("bookid",{required:"ID reequired"})}
            /><br></br>
            <input type="text"
            placeholder="Book Title"
            className="form-control"
            {...register("title",{required:"title reequired"})}
            /><br></br>
            <input type="text"
            placeholder="Author"
            className="form-control"
            {...register("author",{required:"author reequired"})}
            /><br></br>
            <input type="text"
            placeholder="Publication Year"
            className="form-control"
            {...register("publicationYear",{required:"year reequired"})}
            /><br></br>
            <input type="number"
            placeholder="Price"
            className="form-control"
            {...register("price",{required:"price reequired"})}
            /><br></br>
            <button type="submit" className="btn btn-primary">Submit</button>
        </form>
    </div>
  )
}

export default CreateBook