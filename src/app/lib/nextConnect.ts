
// import nextConnect from 'next-connect';
import { default as nc } from 'next-connect';

const handler = nc();

export default handler;

// import nextConnect from 'next-connect';
// import cors from 'cors';

// const handler = nextConnect()
//   .use(cors()) // Add CORS support
//   .use((req:any, res:any, next:any) => {
//     console.log(`${req.method} ${req.url}`); 
//     next();
//   });

// export default handler;
