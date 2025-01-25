// 'use client';
// import React, { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import axios from 'axios'
// const UserProfile = () => {
//   const [user, setUser] = useState<{ role:string ,data:any ,fullName: string; email: string }>();
//    const [isLoading , setIsLoading] = useState(true);
//   const router = useRouter();
//   useEffect(() => {
//     const fetchUserDetails = async () => {
//       try {
//         const response = await fetch("/api/cookies");
//         const data = await response.json();
//         if (response.ok && data.user) {
//           setUser(data.user);
//           console.log(data.user)
//         } else {
//           console.error("Failed to fetch user details:", data.message);
//         }
//       } catch (error) {
//         console.error("Error fetching user details:", error);
//       }
//     };
   

//     fetchUserDetails();
//   }, []);
  
//   if(isLoading){
//    <h1>Loading</h1>
//   }

//   const handleLogOut=async()=>{
//     try {
     
//      const res = await axios.post('http://localhost:3000/api/auth/logOut')
//       // const data = await response.json();
    
//       if (res.data.message ==="Success"){
//         console.log("Loged Out Successfully")
//            router.push('/login')
           
//       }
//     } catch (error) {
//       console.log("Error in Log Out")
//     }
//   }

//   return (

//     <>

//     <div className="p-4">
//       {user ? (
//         <div>
//           <h3 className="text-2xl font-bold text-white">Welcome, {user.fullName}</h3>
//           <p className="text-whit-600">Email: {user.email}</p>
//          <p className="text-white-600">Role : {user.role}</p>
         
//         </div>
//       ) : (
//         <p className="text-gray-600">Loading user details...</p>
//       )}



//     </div>

//     {
//   user?.role==="driver" ? (
//     <button className="bg-blue-500 text-white px-4 py-2 rounded">Pick car</button>
//   ) : (
//     <>
//       <button className="bg-blue-500 text-white px-4 py-2 rounded">Drop Car</button>
//       <button className="bg-green-500 text-white px-4 py-2 rounded ml-2">Add Car</button>
//       <button className="bg-purple-500 text-white px-4 py-2 rounded ml-2">Add Driver</button>


//               <button onClick={handleLogOut} className="bg-purple-500 text-white px-4 py-2 rounded ml-2">LogOut</button>
      
//     </>
//   )
// }
   

//     </>
//   );
// };



// export default UserProfile;

