
import { getAllNotes,CreateNotes,UpdateNotes,DeleteNotes, getOneNote } from "../controller/notesController.js";
import express from "express";




 const router = express.Router();




router.get('/',getAllNotes)
router.get('/:id',getOneNote)
router.post('/',CreateNotes)
router.put('/:id',UpdateNotes)
router.delete('/:id',DeleteNotes)


export default router;
