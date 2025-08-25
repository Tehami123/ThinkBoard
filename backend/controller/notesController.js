import Note from "../models/Notes.js"


export const getAllNotes = async(req,res)=>{
    try {
        const notes = await Note.find();

        res.status(200).send(notes);
    } catch (error) {
        console.log(error);
        res.status(500).send({message:"Interal Server Error"});
    }
}

export const CreateNotes = async(req,res)=>{
    try {
        const {title,content} = req.body;
        const Newnotes = await Note({title,content})
      const Savednotes =  await Newnotes.save();
        res.status(201).send(Savednotes);

    } catch (error) {
        console.log(error);
        res.status(500).send({message:"Interal Server Error"});
    }
}

export const getOneNote = async(req,res)=>{
    try {
        const { id } = req.params;

        const note = await Note.findById(id);
        await note.save();
        res.status(200).send(note);
    } catch (error) {
        console.log(error);
        res.status(500).send({message:"Interal Server Error"});
    }
}

export const UpdateNotes = async(req,res)=>{
    try {
        const {title,content} = req.body;
        const Updatednotes = await Note.findByIdAndUpdate(
          req.params.id,
          { title, content },
          { new: true }
        );
      const Savednotes =  await Updatednotes.save();
        res.status(200).send(Savednotes);
    } catch (error) {
        
    }
}
export const DeleteNotes = async(req,res)=>{
        try {
        // const {title,content} = req.body;
        const Deletednotes = await Note.findByIdAndDelete(
          req.params.id,
        );

        res.status(200).send(Deletednotes);
        res.status(200).send({ message: "Note Deleted" });
    } catch (error) {
        
    }
}