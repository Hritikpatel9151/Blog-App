"use client";

import React from "react";
import { Button } from "@mui/material";
import Link from "next/link";
import { useRouter } from "next/navigation";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store/store";
import { logout } from "../redux/features/userSlice";
import { toggleTheme } from "../redux/features/themeSlice";

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.user.user);
  const theme = useSelector((state: RootState) => state.theme.mode);

  const handlelogout = () => {
    dispatch(logout());
    router.push("/");
  };

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <div
      className={`p-4 sticky top-0 z-50 ${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <Link href="/" passHref>
            <Button
              variant="text"
              sx={{
                color: theme === "dark" ? "white" : "black",
                "&:hover": { backgroundColor: "#374151" },
              }}
            >
              Home
            </Button>
          </Link>
        </div>

        <div className="space-x-2">
          {user ? (
            <Button
              variant="text"
              sx={{
                color: theme === "dark" ? "white" : "black",
                "&:hover": { backgroundColor: "#374151" },
              }}
              onClick={handlelogout}
            >
              Logout
            </Button>
          ) : (
            <Link href="/login" passHref>
              <Button
                variant="text"
                sx={{
                  color: theme === "dark" ? "white" : "black",
                  "&:hover": { backgroundColor: "#374151" },
                }}
              >
                Login
              </Button>
            </Link>
          )}

          <button className="cursor-pointer" onClick={handleToggleTheme}>
            <LightModeIcon
              sx={{ color: theme === "dark" ? "white" : "black" }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
