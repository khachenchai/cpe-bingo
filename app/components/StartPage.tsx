'use client';
import React, { useState } from 'react'

function StartPage({ onSubmit }: { onSubmit: Function }) {
    const [name, setName] = useState<string>('');

    return (
        <div className="min-w-screen min-h-screen z-20 bg-pink-900/80 fixed text-center flex flex-col justify-center items-center p-4">
            <h1 className="font-bold text-4xl text-white">ยินดีต้อนรับสู่ CPE Bingooo</h1>
            <p className="mt-4 font-medium text-lg text-white">หากน้องยังไม่ไปกรอกข้อมูลในแบบฟอร์มที่พี่ ๆ ให้ไป กรุณาไปกรอกด้วยนะครับ</p>
            <div className='mt-4 flex flex-col gap-3'>
                <p className='font-medium text-base text-white'>กรอกชื่อเล่น+รหัสนักศึกษา 3 ตัวสุดท้าย ตามที่ได้กรอกไว้ในฟอร์มเลยครับ</p>
                <input type="text" className='bg-white pl-3 py-1.5 rounded-lg border-3 w-full max-w-125 text-base focus:outline-none'
                    placeholder='กรอกชื่อกับรหัสนศ.เพื่อเล่นเลยย' value={name} onChange={(e) => setName(e.target.value)}
                />
                <hr />
                <button onClick={() => onSubmit(name)} className='bg-purple-500 hover:bg-purple-600 transition p-2 mt-2 rounded-full text-white font-medium text-xl border-3 border-purple-700'>ส่งชื่อไป</button>
            </div>
        </div>
    )
}

export default StartPage
