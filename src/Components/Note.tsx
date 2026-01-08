"use client";
import { useRouter } from "next/navigation";
import React from "react";
import { TrashIcon } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

const Note = ({
  data,
  setNotes,
}: {
  data: Note;
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
}) => {
  const router = useRouter();
  const handleDelete = async () => {
    try {
      const result = await axios.post("api/delete-summary", { id: data.id });
      console.log(result);
      if (result?.data?.success) {
        // Update local state
        setNotes((prev: any) =>
          prev.filter((item: any) => item.id !== data.id)
        );
        toast.success("Deleted Successfully");
      } else {
        toast.error("Failed to delete");
      }
    } catch (err) {
      // console.error(err);
      toast.error("Server error");
    }
  };
  return (
    <div className="w-full max-w-4xl flex flex-col p-6 gap-3 shrink-0 rounded-2xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900/50 hover:shadow-lg hover:border-[#8068de]/30 transition-all duration-300 group/card">
      <div className="flex justify-between items-start gap-4">
        <h2
          className="tracking-tight text-2xl font-bold font-funnel cursor-pointer group-hover/card:text-[#8068de] transition-colors line-clamp-1"
          onClick={() => {
            router.push(`note/${data.id}`);
          }}
        >
          {data.name}
        </h2>
        <div className="cursor-pointer p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-all opacity-0 group-hover/card:opacity-100" onClick={handleDelete}>
          <TrashIcon size={18} />
        </div>
      </div>

      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
        {data.shortDesc}
      </p>

      <div className="flex w-full justify-between items-center mt-2 pt-4 border-t border-gray-100 dark:border-gray-800">
        <span className="text-xs font-medium text-gray-400 bg-gray-50 dark:bg-gray-800 px-3 py-1 rounded-full">
          {new Date(data.createdAt).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          })}
        </span>
      </div>
    </div>
  );
};

export default Note;
