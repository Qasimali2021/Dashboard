// import multer from 'multer';
// import multerS3 from 'multer-s3';
// import aws from 'aws-sdk';
// import Connection from '@/app/DbConnection/page';
// import imageModel from '@/app/Models/image';


// aws.config.update({
//   accessKeyId: process.env.AWS_ACCESS_KEY_ID,
//   secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
//   region: process.env.AWS_REGION,
// }); 

// const s3 = new aws.S3();

// const upload = multer({
//   storage: multerS3({
//     s3,
//     bucket: process.env.AWS_BUCKET_NAME,
//     metadata: (req:any, file:any, cb:any) => {
//       cb(null, { fieldName: file.fieldname });
//     },
//       key: (req: any, file: any, cb: any) => {
//       const fileName = `uploads/${Date.now()}-${file.originalname}`;
//       cb(null, fileName);
//     },
//   }),
// });

// const uploadMiddleware = upload.single('file'); 

// function runMiddleware(req: any, file: any, fn: any) {
//   return new Promise((resolve, reject) => {
//     fn(req, res, (result) => {
//       if (result instanceof Error) {
//         return reject(result);
//       }
//       return resolve(result);
//     });
//   });
// }

// export default async function POST(req:any, res:any) {
  
//     await Connection()

//     try {
//       await runMiddleware(req, res, uploadMiddleware);

//       const file = new imageModel({
//         name: req.file.originalname,
//         url: req.file.location, 
//       });
//       await file.save();

//       res.status(200).json({ success: true, message: 'File uploaded successfully!', file });
//     } catch (error) {
//       console.error('Error uploading file:', error);
//       res.status(500).json({ success: false, message: 'File upload failed.', error });
//     }

// }

// export const config = {
//   api: {
//     bodyParser: false, 
//   },
// };
