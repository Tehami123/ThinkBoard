import mongoose from "mongoose";

// create a schema

const NotesSchema = new mongoose.Schema({
    title:{type:String,required:true},
    content:{type:String,required:true},
},{timestamps:true}) // timestamps are default provided CreatedAT and UpdatedAt

const Note = mongoose.model("Note",NotesSchema)
export default Note;