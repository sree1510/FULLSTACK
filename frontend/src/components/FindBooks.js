import React from 'react'
import axios from "axios"
import {useState,useEffect} from 'react'
import { useParams } from 'react-router-dom';

const FindBooks = () => {
//const {id}  = useParams();
const [id,setid]=useState(0);
const [books,setBooks]=useState(null);
const fetchBook=async()=>{
    
    try{
        const res=await axios.get(`http://localhost:5000/api/readone/${id}`);
        if (!res.data){
        
        alert("Enter valid id");
        return; }
    
        console.log(res.data);
        setBooks(res.data)
    }
    catch(err){
        console.log(err.message);
    }
}
  return (<>
    <div>
        <input type="number"
                value={id}
                onChange={(e)=>{setid(e.target.value)}} />
        <button onClick={fetchBook}>Submit</button>
    </div>
    {books &&
    <div>
        
        Book Id: {books.bookid} Title: {books.title} Author: {books.author} Publication Year: {books.publicationYear} Price: {books.price}
            
        
    </div>}
   </>
  )
}

export default FindBooks