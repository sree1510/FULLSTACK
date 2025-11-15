const mongoose = require('mongoose');
const bookSchema = new mongoose.Schema({
    bookid:{type:Number,required:true,unique:true},
    title:{type:String,required:true},
    author:{type:String,required:true},
    publicationYear:{type:String,required:true},
    price:{type:Number,required:true},
});
module.exports=mongoose.model("Book",bookSchema);