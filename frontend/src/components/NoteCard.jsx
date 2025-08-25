import { PenSquareIcon, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import api from "../lib/axios";
import toast from "react-hot-toast";

const NoteCard = ({ note,setNotes }) => {
 

  const handleDelete = async (e,id) => {
    e.preventDefault() // gets rid of navigation behaviour
    if(!window.confirm("Are you sure you want to delete this note?")) return;



    try {
     
     await api.delete(`/notes/${id}`)
     setNotes((prev)=>prev.filter(note=>note._id !== id )); //basically this gets the previous notes and then filters them and compares its id to the prev notes id which is obviously does not euqal to so thus it deletes it this is basically a delete funtion on its own
     toast.success("Note deleted successfully");
    } catch (error) {
      console.log(error)
      toast.error("Note deletion failed");
    } 
  };
  

  return (
    <Link
      className="card bg-black outline-4 hover:outline-green-500 outline-offset-4 to-green-500 from-emerald-600 rounded-2xl hover: hover:scale-105 transition-all duration-200 border-t-4 border-solid border-[#00FF9D]"
      to={`/note/${note._id}`}
    >
      <div className="card-body">
        <h3 className="card-title text-neutral-400 text-lg font-bold">
          {note.title}
        </h3>
        <p className="text-neutral-500 line-clamp-3">{note.content}</p>
        <div className="card-actions justify-between items-center mt-4">
          <span className="text-sm text-neutral-600">
            {formatDate(new Date(note.createdAt))}
          </span>
          <div className="flex items-center gap-2">
            <PenSquareIcon className="size-6 text-green-400" />
            <button
              onClick={(e) => {
                handleDelete(e, note._id);
              }}
              className="btn btn-ghost btn-xs text-red-400 border-none outline-none"
            >
              <Trash2 className="size-6" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard;
