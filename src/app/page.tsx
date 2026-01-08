"use client";

import Upload from "@/Components/Upload";
import { SignOutButton, useAuth } from "@clerk/nextjs";
import { LogOut, LoaderCircleIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import NoteWrapper from "@/Components/NoteWrapper";
import Star from "@/Components/Star";
import BackToTop from "@/Components/BackToTop";
import axios from "axios";

export default function Page() {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();
  const [user, setUser] = useState<{ id: string; credits: number } | null>(null);
  const [loading, setLoading] = useState(true);

  // redirect if not signed in
  useEffect(() => {
    if (isLoaded && !userId) {
      router.push("/signin");
    }
  }, [isLoaded, userId, router]);

  // fetch user from your API route
  useEffect(() => {
    if (!userId) return;
    const fetchUser = async () => {
      try {
        const res = await axios.post(`/api/get-user`, { id: userId });
        if (res && res.data) {
          setUser(res.data.user);
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [userId]);

  if (loading) {
    return (
      <div className="w-full flex justify-center items-center h-[80vh]">
        <LoaderCircleIcon className="w-6 h-6 animate-spin text-black dark:text-white" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="w-full">
      {/* top-hero */}
      <div className="w-full flex justify-between items-center py-6 border-b border-gray-100 dark:border-gray-800 mb-8">
        <div className="flex flex-col">
          <h1 className="text-[40px] tracking-tighter font-bold font-funnel bg-gradient-to-r from-[#8068de] to-[#4b99d9] bg-clip-text text-transparent">
            QuickBrief
          </h1>
        </div>

        {/* credits-logout */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {/* upload */}
            {user.credits <= 0 ? (
              <span className="font-medium text-red-500 bg-red-50 dark:bg-red-900/10 px-4 py-2 rounded-full text-sm">Out of Credits</span>
            ) : (
              <Upload />
            )}

            {/* credits */}
            <div className="flex items-center gap-2 bg-gray-50 dark:bg-gray-900 px-4 py-2 rounded-full border border-gray-200 dark:border-gray-700">
              <span className="text-sm font-medium text-gray-500">Credits</span>
              <span className="font-bold text-lg font-funnel text-[#8068de]">
                {user.credits}
              </span>
            </div>

            {/* logout */}
            <SignOutButton redirectUrl="/signin">
              <div className="h-10 w-10 flex justify-center items-center cursor-pointer rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-500">
                <LogOut size={20} />
              </div>
            </SignOutButton>
          </div>
        </div>
      </div>

      {/* notes */}
      <div className="w-full flex flex-col gap-4 py-4 max-sm:py-8">
        <NoteWrapper userId={user.id} />
      </div>

      <Star />
      <BackToTop />
    </div>
  );
}
