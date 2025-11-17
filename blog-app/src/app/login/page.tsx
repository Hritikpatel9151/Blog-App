"use client";

import * as React from "react";
import TextField from "@mui/material/TextField";
import { Button, Stack } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import Link from "next/link";
import { login } from "../../redux/features/userSlice";
import { useRouter } from "next/navigation";
import { useDispatch ,useSelector} from "react-redux";
import { AppDispatch, RootState } from "../../redux/store/store";


export default function Login() {
    const dispatch = useDispatch<AppDispatch>();
    const error = useSelector((state: RootState) => state.user.error);

    const [userData, setUserData] = React.useState({
      email:'',
      password:'',
    })

const Router = useRouter();
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setUserData({
        ...userData,
        [event.target.name]: event.target.value
      })
    }

  const handleSubmit = async(event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const user = await dispatch(login(userData));
   if(login.fulfilled.match(user)){
    Router.push('/');
   }else{
    Router.push('/login');
   }
    
  }
  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Login</h1>
    <form onSubmit={handleSubmit}>
      <div className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-lg mb-2">
            Email
          </label>
          <TextField
            helperText="Please enter your email"
            id="email"
            label="Email"
            variant="outlined"
            name="email"
            onChange={handleChange}
            value={userData.email}
            fullWidth
            sx={{ mb: 2 }}
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-lg mb-2">
            Password
          </label>
          <TextField
            helperText="Your password"
            id="password"
            label="Password"
            type="password"
            name="password"
            onChange={handleChange}
            value={userData.password}
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
          />
        </div>

        <div className="flex justify-center">
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              endIcon={<LockIcon />}
              className="w-full sm:w-auto"
              type="submit"
            >
              Login
            </Button>
          </Stack>
        </div>

        <div className="text-center mt-4">
          <a href="#" className="text-sm text-blue-500 hover:underline">
            Forgot Password?
          </a>
          <p>
          Don&apos;t have an account?
          <Link href="/register"  className="text-sm text-blue-500 hover:underline" >
              Sign up
           
          </Link>
          </p>
          {error && <p className="text-red-500">{error}</p>}
        </div>
      </div>
    </form>
    </div>
  );
}
