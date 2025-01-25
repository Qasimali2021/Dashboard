// 'use client'
// import React from 'react'
// import { CldUploadWidget } from 'next-cloudinary'
// const MyComponent = () => {
//     return (
//         <CldUploadWidget uploadPreset="apz0wmnz">
//             {({ open }) => (
//                 <button
//                     className="bg-red-600 p-4 rounded-lg"
//                     onClick={() => open && open()}
//                 >
//                     Upload
//                 </button>
//             )}
//         </CldUploadWidget>
//     );
// };

// export default MyComponent;


"use client";

// import { useRouter } from "next/navigation";
import { useState } from "react";
export default function FileUpload() {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");
 
    const handleFileChange = (e:any) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e:any) => {
        e.preventDefault();
        if (!file) {
            setMessage("Please select a file first!");
            return;
        }

        setUploading(true);
        setMessage("");

        const formData = new FormData();
        formData.append("file", file);

        try {
            const response = await fetch("http://localhost:3000/api/upload", {
                method: "POST",
                body: formData,
            });
            if (response.ok) {
                setMessage("File uploaded successfully!");
                setFile(null);
                
                
            } else {
                setMessage("File upload failed. Please try again.");
            }
        } catch (error) {
            console.error("Error uploading file:", error);
            setMessage("Something went wrong. Please try again.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
            <form
                className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
                onSubmit={handleSubmit}
            >
                <h2 className="text-2xl font-semibold mb-4 text-center">
                    Upload Your File
                </h2>
                <div className="mb-4">
                    <label
                        htmlFor="fileInput"
                        className="block text-gray-700 font-medium mb-2"
                    >
                        Select File
                    </label>
                    <input
                        id="fileInput"
                        type="file"
                        className="block w-full text-gray-800 border border-gray-300 rounded-lg p-2"
                        onChange={handleFileChange}
                    />
                </div>
                <button
                    type="submit"
                    disabled={uploading}
                    className="w-full bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                >
                    {uploading ? "Uploading..." : "Upload"}
                </button>
                {message && (
                    <p className="mt-4 text-center text-sm font-medium text-red-600">
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
}
