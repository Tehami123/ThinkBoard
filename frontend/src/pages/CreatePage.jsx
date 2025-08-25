

import { ArrowLeftIcon } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import api from "../lib/axios";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  

  const handleSubmit = async (e) => {
    e.preventDefault()
   if(!title.trim() || !content.trim()) {
    toast.error("Please fill out all fields")
    return
   }
   setLoading(true)
   try {
     await api.post("/notes",{
      title,
      content,
     })
     toast.success("Note Created Successfully")
     navigate('/')
     setTitle('')
     setContent('')
   } catch (error) {
    console.log(error)
    toast.error("Failed to create note")
    if (error.response.status === 429) {
      toast.error("Too many Requests, Please Try Again Later")
    }
   } finally {
    setLoading(false)
   }
    
  }
  
  return (
    <div className="min-h-[100vh]  border-2 text-white">
      <div className="container bg-black h-auto min-h-[80vh] rounded-xl max-w-xl mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Link to={'/'} className="btn btn-ghost mb-6 rounded-3xl ">
          <ArrowLeftIcon className="size-5"/>
          Back To Notes
          </Link>
          <div className="card bg-base-100">
            <div className="card-body">
              <h2 className="card-title text-2xl mb-4">
              Create New Notes
              </h2>
              <form onSubmit={handleSubmit} className="">
                <div className="grid grid-cols mb-10 text-lg">
                  <label htmlFor="" className="mb-4">
                    <span className="">Title</span>
                  </label>
                  <input type="text" placeholder="Note Title" className="border-3 border-green-500 col-span-2 rounded-md w-md hover:ring-2 hover:ring-green-500" value={title} onChange={(e)=>setTitle(e.target.value)} name="" id="" />
                </div>
                <div className=" mb-10 grid grid-cols-2 text-lg">
                  <label htmlFor="" className="mb-4">
                    <span className="">Content</span>
                  </label>
                  <textarea type="text" placeholder="Note Content" className="border-3 border-green-500 col-span-2 rounded-md w-md h-20  hover:ring-2 hover:ring-green-500 " value={content} onChange={(e)=>setContent(e.target.value)} name="" id="" />
                </div>
                <div className="justify-center flex items-center" >
                  <button className="px-6 py-2 bg-gradient-to-r to-green-500 from-emerald-600 text-green-100 rounded-2xl hover:outline-2 hover:outline-offset-2  hover:outline-teal-400 hover:opacity-60" type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Note"}
                  </button>
                </div>
              </form>

            </div>

          </div>

        </div>

      </div>
     
    </div>
  );
};

export default CreatePage;
