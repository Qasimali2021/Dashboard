import multer from 'multer';
import { NextResponse } from 'next/server';
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/uploads'); 
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});
const upload = multer({ storage });
const multerMiddleware = upload.single('file');
export const useMulter = (req:any, res:any, next:any) => {
  multerMiddleware(req, res, (err) => {
    if (err) {
      return NextResponse.json({ error: err.message });
    }
    next();
  });
};