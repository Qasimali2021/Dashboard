// import mongoose from 'mongoose'
// const Connection = async ()=>{
//     try {
//         await mongoose.connect('mongodb://https://dashboardcodebotx-production.up.railway.app/Cars')
       
//         console.log("Database Connected Successfully");
//     } catch (error) {
          
//                   console.log("DB Connection Error");
//                   console.log(error) 
//     }                                                   
// }
// export default Connection;


import mongoose from 'mongoose';

const Connection = async () => {
    try {
        await mongoose.connect('mongodb+srv://sabirtech:coinbounce@cluster0.3ofwpdj.mongodb.net/shabirstest?retryWrites=true&w=majority&appName=Cluster0');

        console.log("Database Connected Successfully");
    } catch (error) {
        console.log("DB Connection Error:", error);
    }
};

export default Connection;
