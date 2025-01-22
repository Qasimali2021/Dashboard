'use client'
import React, { useState } from "react";
import axios from 'axios'
import { useRouter } from "next/navigation";
import { headers } from "next/headers";
export default function LoginPage() {

  const [email, setEmail] = useState<any>()
  const [password, setPassword] = useState<any>()
  const [message, setMessage] = useState();
  const router = useRouter();
  const [file, setFile] = useState<any>()
  const handleSubmit = async (e: any) => {

    // e.preventDefault();
    // const result = await axios.post('http://localhost:3000/api/auth/login', {
    //   email, password
      
    // });


    /////////////Testing For File Upload //////////

   e.preventDefault();
    const result = await axios.post('http://localhost:3000/api/fileUpload', {
     file
      
    });


    setMessage(result.data.message);
    console.log(result.data.message)

    if (result.data.status == '200') {
      router.push('/')
    }

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-md w-full">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-6">
        File Upload
        </h2>
        <form onSubmit={handleSubmit} encType="multipart/form-data">
      
<div className="mb-6">
          
            <input
              type="file"
              id="file"
              name="file"
              
              onChange={(e) => setFile(e.target.files[0])}
              className="w-full px-4 py-2 border rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
            />
          </div>

         
          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg transition-all"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6 text-sm text-gray-600">
          Don't have an account?{" "}
          <a
            href="/signup"
            className="text-blue-500 hover:underline"
          >
            Sign Up
          </a>
        </div>
      </div>
    </div>
  );
}
