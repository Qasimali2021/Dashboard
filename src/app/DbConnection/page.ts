import mongoose from 'mongoose'
<<<<<<< HEAD

=======
>>>>>>> shabbir
const Connection = async ()=>{
    try {
       await mongoose.connect(process.env.db_URL||'mongodb://127.0.0.1:27017/Cars')
       
        console.log("Database Connected Successfully");
    } catch (error) {
          
                  console.log("DB Connection Error");
                  console.log(error) 
    }                                                   
}
export default Connection;