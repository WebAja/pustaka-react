import React from 'react'

function navbar({setCurrentPage}) {
  return (
    <div className='flex justify-between px-25 py-3 w-full bg-slate-900/50  border-b border-white/10'>
        <a href="#" className='font-bold text-2xl text-white shadow-[0_20px_60px_rgba(0,0,0,0.35)]'>PUSTAKA BIMA</a>

        <div className="flex gap-7 text-sm font-normal text-white">
            <button onClick={() => setCurrentPage('absensi')} className='shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:text-amber-500 transition-all duration-300'>ABSENSI</button>
            <button onClick={() => setCurrentPage('admin')} className='shadow-[0_20px_60px_rgba(0,0,0,0.35)] hover:text-amber-500 transition-all duration-300'>DAFTAR PENGUNJUNG</button>
        </div>
    </div>
  )
}

export default navbar
