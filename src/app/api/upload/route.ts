// // import {formidable} from "formidable";
// // import fs from "fs/promises";

// // export const config = {
// //     api: {
// //         bodyParser: false,
// //     },
// // };

// // export default async function handler(req:any, res:any) {
// //     if (req.method === "POST") {
// //         const form = new formidable.IncomingForm();
// //         form.uploadDir = "/public/uploads";
// //         form.keepExtensions = true;

// //         try {
// //             form.parse(req, async (err:any, fields:any, files:any) => {
// //                 if (err) {
// //                     console.error(err);
// //                     return res.status(500).send("Error parsing file");
// //                 }

// //                 const oldPath = files.file.filepath;
// //                 const newPath = `/public/uploads/${files.file.originalFilename}`;
// //                 await fs.rename(oldPath, newPath);
// // console.log("newPath is",newPath);
// //                return  res.status(200).send("File uploaded successfully!");
// //             });
// //         } catch (error) {
// //             console.error(error);
// //            return  res.status(500).send("Error uploading file");
// //         }
// //     } else {
// //         res.setHeader("Allow", ["POST"]);
// //        return res.status(405).end(`Method ${req.method} Not Allowed`);
// //     }
// // }

// // import { NextResponse } from "next/server";
// // import { formidable } from "formidable";
// // import fs from "fs/promises";
// // import imageModel from "@/app/Models/image";

// // export const config = {
// //     api: {
// //         bodyParser: false,
// //     },
// // };

 

// // export const POST = async (req:any, res:any) => {
  
// // try {
// //     const data = await req.formData();
// //     const file = await data.files.file;
// //     const { name, type, size } = file;
// //     // const oldPath = file.path;
// //     console.log("file is", file);
// //     console.log("name is", name);
// //     console.log("type is", type);
// //     console.log("size is", size);
// //     return NextResponse.json({ message: "File uploaded successfully!",    name, type, size });


// // } catch (error) {
// //     return NextResponse.json({ error: "Error uploading file" });
// // }
// //     }





// import multer, { FileFilterCallback } from "multer";
// import path from "path";
// import fs from "fs";
// import { NextApiRequest, NextApiResponse } from "next";

// // Ensure the upload directory exists
// const uploadDirectory = path.join(process.cwd(), "public/uploads");
// if (!fs.existsSync(uploadDirectory)) {
//     fs.mkdirSync(uploadDirectory, { recursive: true });
// }

// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, uploadDirectory);
//     },
//     filename: function (req, file, cb) {
//         cb(null, Date.now() + "-" + file.originalname);
//     },
// });

// const fileFilter = (
//     req: NextApiRequest,
//     file: Express.Multer.File,
//     cb: FileFilterCallback
// ) => {
//     if (
//         file.mimetype === "image/jpeg" ||
//         file.mimetype === "image/jpg" ||
//         file.mimetype === "image/png"
//     ) {
//         cb(null, true);
//     } else {
//         cb(new Error("Invalid file type. Only JPEG, JPG, and PNG are allowed."));
//     }
// };

// const upload = multer({
//     storage,
//     limits: {
//         fileSize: 1024 * 1024 * 5, // Limit file size to 5MB
//     },
//     fileFilter,
// });

// // Disable body parsing for this API route
// export const config = {
//     api: {
//         bodyParser: false,
//     },
// };

// const runMiddleware = (req: NextApiRequest, res: NextApiResponse) =>
//     new Promise<void>((resolve, reject) => {
//         upload.single("image")(req as any, {} as any, (err: unknown) => {
//             if (err) {
//                 reject(err);
//             } else {
//                 resolve();
//             }
//         });
//     });

// export const POST=async(
//     req: NextApiRequest,
//     res: NextApiResponse
// ) =>{
    
//         try {
           
//             await runMiddleware(req, res);

//             /
//             const file = (req as any).file as Express.Multer.File;

//             if (!file) {
//                 return res.status(400).json({ error: "No file uploaded." });
//             }

//             res.status(200).json({
//                 message: "Image uploaded successfully",
//                 filename: file.filename,
//             });
//         } catch (error) {
//             console.error("File upload error:", error);
//             res.status(500).json({
//                 error: (error as Error).message || "File upload failed.",
//             });
//         }
    
// }

