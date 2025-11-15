import React from 'react'
import axios from "axios"
import {useState,useEffect} from 'react'

const ReadBooks = () => {
const [books,setBooks]=useState([{}]);
useEffect(()=>{
    fetchBook();

},[books]);
const fetchBook=async()=>{
    try{
        const res=await axios.get("http://localhost:5000/api/read");
        console.log(res.data);
        setBooks(res.data)
    }
    catch(err){
        console.log(err.message);
    }
}
  return (
    <>
    <div className="container mt-4">
        <ol className="list-group">
            {books.map((item)=>(
                <li className="list-group-item">Book Id: {item.bookid} Title: {item.title} Author: {item.author} Publication Year: {item.publicationYear} Price: {item.price}</li>
            ))}
        </ol>
    </div>
    <div className="container mt-4">
        <table className="table table-striped table-bordered">
            <thead className="table-secondary">
                <tr>
                    <th>Book ID</th>
                    <th>Book Title</th>
                    <th>Book Author</th>
                    <th>Book Publication Year</th>
                    <th>Book Price</th>
                </tr>
            </thead>
            <tbody>
                {books.map((item)=>(
                    <tr>
                        <td>{item.bookid}</td>
                        <td>{item.title}</td>
                        <td>{item.author}</td>
                        <td>{item.publicationYear}</td>
                        <td>{item.price}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
    </>
    
   
  )
}

export default ReadBooks