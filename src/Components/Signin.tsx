import { SignInButton } from "@clerk/nextjs";
import React from "react";

const Signin = () => {
  return (
    <div className="flex flex-col w-full min-h-[80vh] justify-center items-center gap-10">
      <div className="text-center space-y-4">
        <h1 className="text-[70px] tracking-tighter font-funnel bg-gradient-to-br from-[#8068de] to-[#4b99d9] bg-clip-text text-transparent transform hover:scale-105 transition-transform duration-300">
          QuickBrief
        </h1>
        <p className="font-medium text-xl text-gray-500 dark:text-gray-400 max-w-md mx-auto leading-relaxed">
          Keep your PDFs concise, organized, and accessible in seconds.
        </p>
      </div>
      <div className="w-full flex justify-center">
        <SignInButton mode="modal" forceRedirectUrl="/">
          <button className="px-8 py-4 rounded-full bg-gradient-to-br from-[#8068de] to-[#4b99d9] text-white cursor-pointer font-bold text-lg shadow-lg hover:shadow-xl hover:opacity-90 transition-all transform hover:-translate-y-1 active:translate-y-0">
            Get Started
          </button>
        </SignInButton>
      </div>
    </div>
  );
};

export default Signin;
