import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RateLimitedUI from "../components/RateLimitedUi";

import toast from "react-hot-toast";
import api from "../lib/axios";
import { Loader } from "lucide-react";
import NoteCard from "../components/NoteCard";
import NoNotesFound from "../components/NoNotesFound";

const HomePage = () => {
  const [israteLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        if (res.status === 200) {
          setNotes(res.data);
          
          setIsRateLimited(false);
        }
        
      } catch (error) {
        console.log(error);
        if(error.response?.status === 429){
          setIsRateLimited(true);
        }else{
         toast.error("Something went wrong! Failed to load Notes");
         
        }
      } finally{
        setLoading(false);
      }
    }
fetchNotes();
  }, []);
  
  
  


  return (
    <div className="min-h-screen">
      <Navbar />
      {israteLimited && <RateLimitedUI />}
      <div className="max-w-7xl mx-auto p-4 mt-6">
        {loading && (
          <div className="text-center text-white py-0">Loading Notes...</div>
        )}

        {notes.length > 0 && !israteLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {notes.map((note)=>(
             <NoteCard key={note._id} note={note} setNotes={setNotes}/>
            ))}
            
          </div>
        )}
        {notes.length === 0 && !israteLimited && <NoNotesFound/>  }
      </div>
    </div>
  );
};

export default HomePage;
