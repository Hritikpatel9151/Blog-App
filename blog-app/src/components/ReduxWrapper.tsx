
"use client";

import { useSelector } from "react-redux";
import { useEffect } from "react";
import { RootState } from "@/redux/store/store";

export default function ReduxWrapper() {
  const user = useSelector((state: RootState) => state.user.user);

  useEffect(() => {
    console.log("User from Redux:", user);
    
  }, [user]);

  return null; 
}
