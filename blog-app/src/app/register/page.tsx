 
"use client";

import * as React from 'react';
import TextField from '@mui/material/TextField';
import { Button, Stack } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import Link from 'next/link';
import { registerUser } from '../../redux/features/userSlice';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '../../redux/store/store';

export default function Register() {
    const dispatch = useDispatch<AppDispatch>();
   


    const [userData, setUserData] = React.useState({
      name:'',
      email:'',
      password:'',
    });

    const router = useRouter();

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      setUserData({
        ...userData,
        [event.target.name]: event.target.value
      })
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        dispatch(registerUser(userData))
        console.log(userData);
        router.push('/login');
    }


     
  return (
    <div className="p-3 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Register</h1>
      <form onSubmit={handleSubmit}>
      <div className="space-y-3">
        <div>
          <label htmlFor="name" className="block text-lg mb-2">Name</label>
          <TextField
            helperText="Please enter your name"
            id="name"
            label="Name"
            name="name"
            type="text"
            value={userData.name}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={{ mb: 1 }}
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-lg mb-2">Email</label>
          <TextField
            helperText="Please enter a valid email"
            id="email"
            label="Email"
            name="email"
            type="email"
            value={userData.email}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={{ mb: 1 }}
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-lg mb-2">Password</label>
          <TextField
            helperText="Your password should be at least 8 characters"
            id="password"
            label="Password"
            type="password"
            name="password"
            value={userData.password}
            onChange={handleChange}
            variant="outlined"
            fullWidth
            sx={{ mb: 1 }}
          />
        </div>

        <div className="flex justify-center">
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              endIcon={<SendIcon />}
              className="w-full sm:w-auto"
              type="submit"
            >
              Register
            </Button>
          </Stack>
        </div>
        <div className='mt-4'>
          <p className="text-center">Already have an account? <Link href="/login" className="text-blue-500 hover:underline" >Login</Link></p>
        </div>
      </div>
      </form>
    </div>
  );
}
