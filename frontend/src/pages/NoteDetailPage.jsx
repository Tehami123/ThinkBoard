import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, Loader2, Save, Trash2 } from "lucide-react";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get(`/notes/${id}`);

        setNote(res.data);
        console.log(note);

        // setIsRateLimited(false);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;
    const id = note._id
    try {
      await api.delete(`/notes/${id}`);
      toast.success("Note deleted successfully!");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete note.");
    } finally {
      setLoading(false);
    }
  }
  const handleSave = async () => {
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please fill in all fields to save the note.");
      return;
     
    }
    setSaving(true);
    try {
      await api.put(`/notes/${note._id}`,note);
      toast.success("Note saved successfully!");
      navigate("/");
    } catch (error) {
      console.log(error);
      toast.error("Failed to save note.");
    } finally {
      setSaving(false);
    }
  }
  

  console.log(note);

  if (loading === true) {
    return (
      <div className="absolute left-170 top-100 text-white text-xl">
        <Loader2 className="animate-spin " />
      </div>
    );
  }
    else if (loading === false && note !== null) {
      return (
        <div className="min-h-screen ">
          <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto">
              <div className="card bg-black text-white mt-10 p-4  rounded-3xl shadow-md shadow-green-400 hover:shadow-xl hover:shadow-green-500">
                <div className="flex justify-between items-center mb-6">
                  <Link
                    to={"/"}
                    className="btn btn-ghost w-40 bg-green-100 text-green-500  hover:bg-green-600 hover:text-white hover:border-2 hover:border-green-500 hover: rounded-3xl "
                  >
                    <ArrowLeftIcon className="size-5" />
                    Back To Notes
                  </Link>
                  <button
                    onClick={(e) => {
                      handleDelete(e, note._id);
                    }}
                    className="btn btn-ghost btn-xs bg-red-100 text-red-600 w-40  rounded-3xl hover:bg-red-600 hover:text-white px-3 py-6  border-none outline-none"
                  >
                    <Trash2 className="size-6" />
                    Delete Note
                  </button>
                </div>
                <div className="card-body">
                  <div className="grid grid-cols mb-10">
                    <label htmlFor="" className="mb-4">
                      <span className="text-xl">Title</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Note Title"
                      className=" col-span-2 w-150 h-8 rounded-md border-2 border-green-200  hover:ring-2 hover:ring-green-500"
                      value={note.title}
                      onChange={(e) =>
                        setNote({ ...note, title: e.target.value })
                      }
                      name=""
                      id=""
                    />
                  </div>
                  <div className="grid grid-cols mb-10">
                    <label htmlFor="" className="mb-4">
                      <span className="text-xl">Content</span>
                    </label>
                    <textarea
                      type="text"
                      placeholder="Note Content"
                      className=" col-span-2 w-150 h-20 rounded-md border-2 border-green-200  hover:ring-2 hover:ring-green-500"
                      value={note.content}
                      onChange={(e) =>
                        setNote({ ...note, content: e.target.value })
                      }
                      name=""
                      id=""
                    />
                  </div>
                </div>
                <div className="card-actions justify-end">
                  <button
                    onClick={(e) => {
                      handleSave(e, note._id);
                    }}
                    className="btn btn-primary btn-xs bg-green-100 text-green-500  hover:bg-green-600 hover:text-white w-40 text-md rounded-3xl px-3 py-6  border-none outline-none"
                    disabled={saving}
                  >
                    <Save />
                    Save Note
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
   
  
  }




export default NoteDetailPage;
