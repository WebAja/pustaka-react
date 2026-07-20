import React, { useState } from 'react'
import Logoadmin from './picture/Logo-admin.png'

function Login({onLoginSuccess}) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [namaAdmin, setNamaAdmin] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async(e) => {
    e.preventDefault()
    setError('')

    try {
        const Response = await fetch('http://api-pustaka.test/api/admin/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },

            body: JSON.stringify({
                username: username,
                password: password,
                nama_admin: namaAdmin
            })
        })

        const result = await Response.json()

        if(Response.ok) {
            onLoginSuccess()
        }else{
            setError(result.error?.message?.[0] || 'login gagal, password atau username salah')
        }
    } catch(err) {
        setError('tidak dapat terhubung ke server backend')
    }
  }

  return (
    <div className="bg-blue-600/85 shadow-2xl border border-white/30 max-w-sm mx-auto text-center rounded-xl py-4 px-5 mt-4">
        <img src={Logoadmin} alt="" className="h-auto w-20 mx-auto"/>
        <h3 className="text-2xl font-bold text-white pb-2">Login Admin</h3>
        <p className="text-md text-white mb-1">Silahkan Isi Data Diri Admin</p>
        
        <p className="text-red-300 font-semibold pb-2">{error}</p>

        <form onSubmit={handleSubmit}>
            <div className=" flex flex-col gap-4 items-center">
                <input type="text" 
                value={namaAdmin} 
                onChange={(e) => setNamaAdmin(e.target.value)} 
                placeholder='Masukkan Nama Anda'
                className=" text-center w-full px-5 py-4 bg-white text-black rounded-xl text-sm border border-slate-200 focus:outline-none"/>

                <input type="text" 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder='Masukkan Username'
                className="text-center px-5 py-4 bg-white text-black rounded-xl text-sm w-full border border-slate-200 focus:outline-none"/>

                <input type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder='Masukkan Passowrd'
                className="text-center px-5 py-4 bg-white text-black rounded-xl text-sm mb-7 w-full border border-slate-200 focus:outline-none"/>
            </div>

            <button type='submit' className=" bg-amber-600 hover:bg-amber-700 px-4 py-2 text-sm font-semibold rounded-xl text-white transition-all duration-300 shadow-lg">Masuk</button>
        </form>
    </div>
  )
}

export default Login
