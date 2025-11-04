'use client'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { User } from '@/types/index'
import { toast } from "sonner"
const page = () => {
    const [loading, setLoading] = useState(false)
    const [user, setUser] =  useState <User>({
        name:'',
        email:'',
        password:'',
        avatar:'https://picsum.photos/800'
    })

const handleUser=(e: React.ChangeEvent<HTMLInputElement>)=>{
let updatedUser = {...user}
if (e.target.name in updatedUser) {
    (updatedUser as any)[e.target.name] = e.target.value
}
setUser(updatedUser )
console.log(updatedUser)
    }

const handleSubmit=async(e: React.FormEvent<HTMLFormElement>)=>{
e.preventDefault()
setLoading(true)
try {
    let res =await fetch('https://api.escuelajs.co/api/v1/users')
    let result =await res.json()
    let filterUsers=result.filter((ele : User)=>{
    return ele.email == user.email
   })
   if(filterUsers.length>0){
        setLoading(false)
toast.error("Email Already Exist")
   }else{
        regHandle()
   }
} catch (error:any) {
    toast(error)
}

  }

  const regHandle = async ()=>{
    try {
    const res = await fetch(`https://api.escuelajs.co/api/v1/users/`,{
        method:"POST",
        headers:{
            "Content-Type":'application/json'
        },
        body:JSON.stringify(user)
    })
    const data = await res.json()
    console.log(data)
    if(data.message){
        toast.error(data?.message)
    }else{
    toast("Register Successfully")
    }
} catch (error:any) {
toast(error)
} finally {
    setLoading(false)
}
  }
  return (
<div className="flex h-[700px] w-full py-7 px-5">
    <div className="w-full hidden md:inline-block">
        <Image className="h-full" src="/sign-ph.jpg" width={500} height={100} alt="leftSideImage"/>
    </div>

    <div className="w-full flex flex-col items-center justify-center">

        <form onSubmit={handleSubmit} className="md:w-96 w-80 flex flex-col items-center justify-center">
            <h2 className="text-4xl text-gray-900 font-medium">Register Now</h2>
            <p className="text-sm text-gray-500/90 mt-3">Please fill Form to join us now !</p>

            <button type="button" className="w-full mt-8 bg-gray-500/10 flex items-center justify-center h-12 rounded-full">
                <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/login/googleLogo.svg" alt="googleLogo"/>
            </button>

            <div className="flex items-center gap-4 w-full my-5">
                <div className="w-full h-px bg-gray-300/90"></div>
                <p className="w-full text-nowrap text-sm text-gray-500/90">or sign up with email</p>
                <div className="w-full h-px bg-gray-300/90"></div>
            </div>
             <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2 my-5">
                 <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18.311 16.406a9.64 9.64 0 0 0-4.748-4.158 5.938 5.938 0 1 0-7.125 0 9.64 9.64 0 0 0-4.749 4.158.937.937 0 1 0 1.623.938c1.416-2.447 3.916-3.906 6.688-3.906 2.773 0 5.273 1.46 6.689 3.906a.938.938 0 0 0 1.622-.938M5.938 7.5a4.063 4.063 0 1 1 8.125 0 4.063 4.063 0 0 1-8.125 0" fill="#475569"/>
            </svg>
                <input type="text" name="name" placeholder="User Name" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required onChange={handleUser}/>
            </div>

            <div className="flex items-center w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <svg width="16" height="11" viewBox="0 0 16 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M0 .55.571 0H15.43l.57.55v9.9l-.571.55H.57L0 10.45zm1.143 1.138V9.9h13.714V1.69l-6.503 4.8h-.697zM13.749 1.1H2.25L8 5.356z" fill="#6B7280"/>
                </svg>
                <input type="email" name="email" placeholder="Email" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required onChange={handleUser}/>
            </div>

            <div className="flex items-center mt-6 w-full bg-transparent border border-gray-300/60 h-12 rounded-full overflow-hidden pl-6 gap-2">
                <svg width="13" height="17" viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13 8.5c0-.938-.729-1.7-1.625-1.7h-.812V4.25C10.563 1.907 8.74 0 6.5 0S2.438 1.907 2.438 4.25V6.8h-.813C.729 6.8 0 7.562 0 8.5v6.8c0 .938.729 1.7 1.625 1.7h9.75c.896 0 1.625-.762 1.625-1.7zM4.063 4.25c0-1.406 1.093-2.55 2.437-2.55s2.438 1.144 2.438 2.55V6.8H4.061z" fill="#6B7280"/>
                </svg>
                <input type="password" name="password" placeholder="Password" className="bg-transparent text-gray-500/80 placeholder-gray-500/80 outline-none text-sm w-full h-full" required onChange={handleUser}/>
            </div>

        
            <Button type="submit" disabled={loading} className="mt-8 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity">
                {loading ? 'Registering...' : 'Register'}
            </Button>
            <p className="text-gray-500/90 text-sm mt-4">Already have an account? <Link className="text-indigo-400 hover:underline" href="/signIn">Sign in</Link></p>
        </form>
    </div>
</div>
  )
}

export default page
