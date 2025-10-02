import mongoose from "mongoose";


// 1. u need to create a schema for the note app
// 2. then u have to create the model for it
const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,'title is required'],
        trim:true
    },
    content:{
        type:String,
        required:[true,'content is required']
    }

},{
    timestamps:true // this will give createdAt and updatedAt
})

const Note = mongoose.model('Note',noteSchema);
export default Note;