import Book from './schema.js';
export const readBooks = async(req, res) => {
    try{
        const books = await Book.find();
        console.log(books);
        res.json(books);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
export const readBook = async(req, res) => {
    try{
        const books = await Book.findOne({bookid:req.params.id});
        console.log(books);
        res.json(books);
        res.json({message:"Book retrieved successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
export const creatBook = async(req, res) => {
    try{
        const books = await Book.create(req.body);
        console.log(books);
        res.json(books);
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
export const updBook = async(req, res) => {
    try{
        // await findOneAndUpdate({bookid:req.body.bookid},req.body);
        const books = await Book.updateOne({bookid:req.params.id},req.body);
        console.log(books);
        res.json(books);
        res.json({message:"Book updated successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}
export const delBook = async(req, res) => {
    try{
        // await findOneAndUpdate({bookid:req.body.bookid},req.body);
        const books = await Book.deleteOne({bookid:req.params.id});
        console.log(books);
        res.json(books);
        res.json({message:"Book updated successfully"});
    }catch(err){
        res.status(500).json({message:err.message});
    }
}