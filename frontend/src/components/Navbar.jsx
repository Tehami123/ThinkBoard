import React from "react";
import { Building, NotebookPenIcon, PlusIcon } from "lucide-react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="bg-base-300 border-b border-base-content/10">
      <div className="mx-auto max-w-6xl p-4">
        <div className="flex items-center justify-between">
          <h1 className="flex items-center gap-2 text-green-500 text-3xl font-bold font-mono tracking-tight">
            <NotebookPenIcon className="w-8 h-8" />
            ThinkBoard
          </h1>
          <div className="flex items-center gap-4">
            <Link
              to={"/create"}
              className="btn btn-primary bg-gradient-to-r from-green-500 to-emerald-400 rounded-2xl hover:scale-105 hover:bg-green-500 px-4 py-2 text-lime-900/80 focus:outline-none hover:shadow-lg"
            >
              <PlusIcon className="h-5 w-5" /> <span>Create Notes</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
