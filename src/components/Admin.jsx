import React, { useEffect, useState } from 'react'

function Crud() {
    const [siswaList, setSiswaList] = useState([]);
    const [nama, setNama] = useState('');
    const [kelas, setKelas] = useState('');
    const [nisn, setNisn] = useState('');
    const [editId, setEditId] = useState('');
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const fetchSiswa = async () => {
       try {
        const response = await fetch('http://api-pustaka.test/api/siswa');
        const data = await response.json();

        console.log(data);

        if (response.ok) {
            setSiswaList(data.Daftar);
        }
    } catch (err) {
        setError('Gagal Memuat Data Dari Server');
    }
};

    useEffect(() => {
        fetchSiswa();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        try {
  
        }catch (err) {
            setError('terjadi kesalahan koneksi server');
        }
    };

  return (
    <div className='flex flex-col max-w-4xl mx-auto items-center mt-7 text-center'>
      <h3 className='text-2xl font-bold mb-5 text-sky-900 bg-amber-50/70 px-3 rounded-md'>DATA ABSENSI SISWA</h3>

      <table className='w-4/5 overflow-hidden rounded-xl'>
        <thead>
            <tr className='bg-sky-700 text-white text-center'>
                <th className="py-3 px-4  border-r">Nama</th>
                <th className="py-3 px-4  border-r">Kelas</th>
                <th className="py-3 px-4 border-r">NISN</th>
                <th className="py-3 px-4">Waktu Login</th>
            </tr>
        </thead>

        <tbody className='bg-white'>
            {siswaList.map((siswa) => (
                <tr key={siswa.id} className='border-b hover:bg-sky-100 transition'>
                    <td className="py-3 px-4 border-r">{siswa.nama}</td>
                    <td className="py-3 px-4 border-r">{siswa.kelas}</td>
                    <td className="py-3 px-4 border-r">{siswa.nisn}</td>
                    <td className="py-3 px-4">{siswa.waktu_absensi}</td>
                </tr>
            ))}
        </tbody>
      </table>
    </div>
  )
}

export default Crud
