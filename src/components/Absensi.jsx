import React, { useState } from "react";
import Logobuku from "./picture/Logo-buku.png";

function Absensi() {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');
  const [nisn, setNisn] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const response = await fetch('http://api-pustaka.test/api/siswa', {
        method: 'POST',
        headers: {
          'content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          nama: nama,
          kelas: kelas,
          nisn: nisn,
        })
      })

      const result = await response.json();

      if(response.ok) {
        setMessage('Absensi Berhasil');
        setNama('');
        setKelas('');
        setNisn('');
      }else{
        const firstError = result.errors ? Object.values(result.errors)[0][0]:result.message;
        setError(firstError || 'Absensi gagal, Coba lagi')
      }
    }catch(err) {
      setError('Tidak dapat terhubung ke server backend');
    }
  }

  return (
      <div className="bg-blue-600/85 shadow-2xl border border-white/30 max-w-sm mx-auto text-center rounded-xl py-9 px-5 mt-4">
        <div>
          <img src={Logobuku} alt="" className="h-auto w-15 mx-auto"/>
          <h3 className="text-2xl font-bold text-white pb-2">ABSENSI PUSTAKA BIMA</h3>
          <p className="text-md text-white mb-1">Silahkan Isi Data Diri Anda</p>
          <p className="text-red-300 font-semibold pb-2">{error}</p>
          <p className="text-green-400 shadow-lg font-semibold pb-2">{message}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className=" flex flex-col gap-4 items-center">
            <input type="text" 
            placeholder="Masukan Nama Lengkap" 
            value={nama} 
            onChange={(e)=>setNama(e.target.value)} 
            className=" text-center w-full px-5 py-4 bg-white text-black rounded-xl text-sm border border-slate-200 focus:outline-none"/>

            <input type="text"
            placeholder="Masukan Kelas" 
            value={kelas} 
            onChange={(e)=>setKelas(e.target.value)} 
            className="text-center px-5 py-4 bg-white text-black rounded-xl text-sm w-full border border-slate-200 focus:outline-none"/>

            <input type="number" 
            placeholder="Masukan NISN(10 digit)" 
            maxLength={10} 
            value={nisn} 
            onChange={(e)=>setNisn(e.target.value)} 
            className="text-center px-5 py-4 bg-white text-black rounded-xl text-sm mb-7 w-full border border-slate-200 focus:outline-none"/>
          </div>
          <div>
            <button type="reset" 
            onClick={() => {setNama(''); setNisn(''); setKelas(''); setError(''); setMessage('')}}
            className="mr-7 bg-slate-600 hover:bg-slate-700 transition-all duration-300 px-4 py-2 text-sm rounded-xl font-semibold shadow-lg text-white"
            >Reset
            </button>

            <button type="submit" 
            className=" bg-amber-600 hover:bg-amber-700 px-4 py-2 text-sm font-semibold rounded-xl text-white transition-all duration-300 shadow-lg" 
            >Kirim
            </button>
          </div>
        </form>
      </div>
  );
}

export default Absensi;
