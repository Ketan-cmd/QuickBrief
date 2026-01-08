"use client";
import Signin from "@/Components/Signin";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import React from "react";

const Page = () => {
  const { userId, isLoaded } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (isLoaded && userId) {
      router.push("/");
    }
  }, [isLoaded, userId, router]);

  if (!isLoaded || userId) return null;

  return <Signin />;
};

export default Page;
