'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import { databases, ID } from '../../lib/appwrite';

const Page = () => {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await databases.createDocument(
        "693d3d220017a846a1c0",   // ✅ database ID
        "early-access",     // ⚠️ replace this properly
        ID.unique(),
        { name, email }
      );

      setSuccess(true);
      setName("");
      setEmail("");

    } catch (error) {
      console.error("Appwrite Error:", error);
      alert(error.message || "Something went wrong");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='w-full'>
      <div className='max-w-[800px] mx-auto  p-4 md:p-0 flex-col flex justify-center'>
        
        <Image 
          className='mb-20 mt-10 md:mt-0' 
          src={'/vichento_logo_black.png'} 
          alt="Vichento Logo" 
          width={150} 
          height={100} 
        />

        <h1 className='font-creato tracking-tight text-2xl font-semibold'>
          Early Access.
        </h1>

        <p className='text-sm mt-1 text-black/60'>
          Be among the first to explore something new
          built for deeper ideas and meaningful content.
        </p>

        <form onSubmit={handleSubmit} className='flex flex-col md:flex-row gap-8 md:gap-4 mt-16 mb-4'>
          
          <input 
            onChange={(e) => setEmail(e.target.value)} 
            value={email} 
            required
            className='outline-none border-b pb-1 placeholder:text-sm font-creato border-black' 
            type="email" 
            placeholder="johndoe@gmail.com" 
          />

          <input 
            onChange={(e) => setName(e.target.value)} 
            value={name} 
            required
            className='outline-none border-b pb-1 placeholder:text-sm font-creato border-black' 
            type="text" 
            placeholder="John Doe" 
          />

          <button 
            disabled={loading}
            className='bg-black font-creato text-white cursor-pointer px-10 py-2.5 disabled:opacity-50'
            type='submit'
          >
            {loading ? "Joining..." : "Join early access"}
          </button>

        </form>

        {success && (
          <div className='w-fit bg-green-100 rounded-md'>
            <p className='text-sm text-green-800 p-3'>
              You’ll receive an email from us with further details.
            </p>
          </div>
        )}

        <div className='font-creato mt-14'>
          <h2 className='text-xl font-semibold'>Why Join</h2>
          <ul className='text-[14px] mt-4 list-decimal list-inside text-black/60'>
            <li>Early access before public launch</li>
            <li>Help shape the platform</li>
            <li>Be part of the first community</li>
          </ul>
        </div>

        <div className='font-creato mt-20 text-xs text-black/40'>
          <p>We respect your privacy. Unsubscribe anytime.</p>
        </div>

      </div>
    </div>
  )
}

export default Page;