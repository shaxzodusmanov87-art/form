// import { useEffect, useState } from "react"
// import { Button } from "./components/ui/button"
// import { FaUser } from "react-icons/fa"
// import { GoNumber } from "react-icons/go"
// import { MdEmail } from "react-icons/md"
// import { RiLockPasswordFill } from "react-icons/ri"
// import { toast } from "sonner"
// import { Toaster } from "sonner"

// function App() {
//   const [name, setName] = useState<string>("")
//   const [age, setAge] = useState<string>("")
//   const [email, setEmail] = useState<string>("")
//   const [password, setPassword] = useState<string>("")

//   // Style
//   const [styleName, setStyleName] = useState<string>("")
//   const [styleAge, setStyleAge] = useState<string>("")
//   const [styleEmail, setStyleEmail] = useState<string>("")
//   const [stylePassword, setStylePassword] = useState<string>("")

//   // RegExp
//   const nameRegex = /^[a-zA-Z]+(?: [a-zA-Z]+)*$/;
//   const ageRegex = /^(1[6-9]|[2-8][0-9]|90)$/
//   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

//   // Incorrect
//   const [incorrectName, setIncorrectName] = useState(false)
//   const [incorrectAge, setIncorrectAge] = useState(false)
//   const [incorrectEmail, setIncorrectEmail] = useState(false)
//   const [incorrectPassword, setIncorrectPassword] = useState(false)


//   const submit = (e: any) => {
//     e.preventDefault()

//     const logData = {
//       name: name,
//       age: age,
//       email: email,
//       password: password
//     }

//     console.log(logData);


//   }

//   useEffect(() => {
//     if (name.trim() === "") { setStyleName("border-gray-100"); setIncorrectName(false) }
//     if (age.trim() === "") { setStyleAge("border-gray-100"); setIncorrectAge(false) }
//     if (email.trim() === "") { setStyleEmail("border-gray-100"); setIncorrectEmail(false) }
//     if (password.trim() === "") { setStylePassword("border-gray-100"); setIncorrectPassword(false) }
//   }, [name, age, email, password])


//   return (
//     <>
//       <main>
//         <div className="w-full h-screen flex justify-center items-center">
//           <div className="w-[500px] p-10 rounded-[10px] bg-gray-100">
//             <form onSubmit={submit} className="flex flex-col gap-5">

//               {/* name */}
//               <div>
//                 <label htmlFor="name" className="ml-2">Name</label>
//                 <div className={`${styleName} flex justify-center items-center gap-2 border-2 pl-3 rounded-[10px] mt-2 bg-white`}>
//                   <FaUser />
//                   <input
//                     type="text"
//                     name="name"
//                     id="name"
//                     value={name}
//                     placeholder="John"
//                     className="w-full outline-0 px-2 py-2 pb-4 mt-2 rounded-[10px]"
//                     onChange={(e) => {
//                       const value = e.target.value
//                       setName(value)

//                       if (nameRegex.test(value)) {
//                         setStyleName("border-green-300")
//                       } else {
//                         setIncorrectName(true)
//                         setStyleName("border-red-300")
//                         // toast.error("Name should only include letters. Avoid numbers or special symbols.")
//                       }

//                     }
//                     } />
//                 </div>
//                 {incorrectName &&
//                   <div className="text-red-500 text-[14px] px-6">
//                     <p>Name should only include letters. Avoid numbers or special symbols.</p>
//                   </div>
//                 }
//               </div>

//               {/* age */}
//               <div>
//                 <label htmlFor="age" className="ml-2">Age</label>
//                 <div className={`${styleAge} flex justify-center items-center gap-2 border-2 pl-3 rounded-[10px] mt-2 bg-white`}>
//                   <GoNumber />
//                   <input
//                     type="text"
//                     name="age"
//                     id="age"
//                     value={age}
//                     placeholder="18"
//                     className={`${styleAge} w-full outline-0 px-2 py-2 pb-4 mt-2 rounded-[10px]`}
//                     onChange={(e) => {
//                       const value = e.target.value
//                       setAge(value)

//                       if (ageRegex.test(value)) {
//                         setStyleAge("border-green-300")
//                         setIncorrectAge(false)
//                       } else {
//                         setIncorrectAge(true)
//                         setStyleAge("border-red-300")
//                         // toast.error("Please enter your age using numbers between 16 and 90.")
//                       }

//                     }
//                     } />
//                 </div>
//                 {incorrectAge &&
//                   <div className="text-red-500 text-[14px] px-6">
//                     <p>Please enter your age using numbers between 16 and 90.</p>
//                   </div>
//                 }
//               </div>

//               {/* email */}
//               <div>
//                 <label htmlFor="email" className="ml-2">Email</label>
//                 <div className={`${styleEmail} flex justify-center items-center gap-2 border-2 pl-3 rounded-[10px] mt-2 bg-white`}>
//                   <MdEmail />
//                   <input
//                     type="text"
//                     name="email"
//                     id="email"
//                     value={email}
//                     placeholder="johndoe@gmail.com"
//                     className={`${styleEmail} w-full outline-0 px-2 py-2 pb-4 mt-2 rounded-[10px]`}
//                     onChange={(e) => {

//                       const value = e.target.value
//                       setEmail(value)

//                       if (emailRegex.test(value)) {
//                         setStyleEmail("border-green-300")
//                         setIncorrectEmail(false)
//                       } else {
//                         setStyleEmail("border-red-300")
//                         setIncorrectEmail(true)
//                         // toast.error("Your email must include '@' and a valid domain like '.com' or '.uz'.")
//                       }

//                     }
//                     } />
//                 </div>
//                 {incorrectEmail &&
//                   <div className="text-red-500 text-[14px] px-6">
//                     <p>Your email must include '@' and a valid domain like '.com' or '.uz'.</p>
//                   </div>
//                 }
//               </div>

//               {/* password */}
//               <div>
//                 <label htmlFor="password" className="ml-2">Password</label>
//                 <div className={`${stylePassword} flex justify-center items-center gap-2 border-2 pl-3 rounded-[10px] mt-2 bg-white`}>
//                   <RiLockPasswordFill />
//                   <input
//                     type="text"
//                     name="password"
//                     id="password"
//                     value={password}
//                     placeholder="password"
//                     className={`${stylePassword} w-full outline-0 px-2 py-2 pb-4 mt-2 rounded-[10px]`}
//                     onChange={(e) => {
//                       const value = e.target.value
//                       setPassword(value)

//                       if (passwordRegex.test(value)) { 
//                         setStylePassword("border-green-300")
//                         setIncorrectPassword(false)
//                       } else {
//                         setStylePassword("border-red-300")
//                         setIncorrectPassword(true)
//                         // toast.error("Password must include uppercase and lowercase letters, numbers, and special characters.")
//                       }
//                     }
//                     } />
//                 </div>
//                 {incorrectPassword &&
//                   <div className="text-red-500 text-[14px] px-6">
//                     <p>Password must include uppercase and lowercase letters, numbers, and special characters.</p>
//                   </div>
//                 }
//               </div>


//               <Button type="submit"
//                 onClick={() => {
//                   if (styleName === "border-green-300" && styleAge === "border-green-300" && styleEmail === "border-green-300" && stylePassword === "border-green-300") {
//                     toast.success("All good!")
//                   } else {
//                     toast.error("Please check the highlighted fields and correct the errors.!")
//                   }
//                 }}
//               >
//                 Submit
//               </Button>
//             </form>

//           </div>

//         </div>
//       </main>
//       <Toaster position="top-center" richColors />
//     </>
//   )
// }

// export default App
