// import nextConnect from 'next-connect'; 
// import { useMulter } from '@/app/lib/multer';
// import handler from '@/app/lib/nextConnect';
// // const handler = nextConnect()
//  handler.use(useMulter)
//  .post((req:any, res:any) => {
//     const file = req.file;
//     console.log("file is here: " ,file)
//     if (!file) {
//       return res.status(400).json({ error: 'No file uploaded' });
//     }

  
//     res.status(200).json({
//       message: 'File uploaded successfully',
//       file: file,
//     });
//   });

// export default handler;

// export const config = {
//   api: {
//     bodyParser: false, 
//   },
// };












import nextConnect from 'next-connect';
import multer from 'multer';
import path from 'path';
import { NextResponse } from 'next/server';

// Configure Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(process.cwd(), 'public'));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({ storage });

const apiRoute = nextConnect({
  onError: (err:any, req:any, res:any) => {
  return  NextResponse.json(`Something went wrong: ${err}`);
  },
  onNoMatch: (req:any, res:any) => {
    return   NextResponse.json(`Method ${req.method} not allowed`);
  },
});

apiRoute.use(upload.single('file')); // Middleware to handle a single file upload

apiRoute.post((req:any, res:any) => {
  // Return the uploaded file information
  return NextResponse.json({ message: 'File uploaded successfully', file: req.file });
});

export default apiRoute;

export const config = {
  api: {
    bodyParser: false, // Disable Next.js body parsing to allow Multer to handle it
  },
};
