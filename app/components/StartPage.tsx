'use client';
import React, { useState } from 'react'
// import { translateFunc } from '../utils/helper';

function StartPage({ onSubmit, translateFunc, lang, setLang }: { onSubmit: Function, translateFunc: Function, lang: string, setLang: Function }) {
    const [name, setName] = useState<string>('');

    const chosenStyle = 'w-1/2 py-2 text-base font-black tracking-wide bg-[#DC143C] text-white hover:bg-[#9B0F2B] transition-colors';
    const unchosenStyle = 'w-1/2 py-2 text-base font-black tracking-wide bg-[#F3E8FF] text-[#7B2D8B] hover:bg-[#E8D5F5] transition-colors';
    
    return (
        <div className="min-w-screen min-h-screen z-20 bg-pink-900/80 fixed text-center flex flex-col justify-center items-center p-4">
            <h1 className='text-white text-3xl font-bold'>{translateFunc('โปรดเลือกภาษา')}</h1>
            <div className='flex w-full max-w-xs border-2 border-[#E8D5F5] my-4 rounded-2xl overflow-hidden shadow-md shadow-[#C9A8E0]/20'>
                <button onClick={() => setLang('th')} className={lang === 'th' ? chosenStyle : unchosenStyle}>
                    ไทย
                </button>
                <button onClick={() => setLang('en')} className={lang === 'en' ? chosenStyle : unchosenStyle}>
                    English
                </button>
            </div>
            <h1 className="mt-4 font-bold text-4xl text-white">{translateFunc('ยินดีต้อนรับสู่ CPE BINGOOO')}</h1>
            <p className="mt-4 font-medium text-lg text-white">{translateFunc('หากน้องยังไม่ไปกรอกข้อมูลในแบบฟอร์มที่พี่ ๆ ให้ไป กรุณาไปกรอกด้วยนะครับ')}</p>
            <div className='mt-2 flex flex-col items-center gap-3'>
                <p className='font-medium text-base text-white'>{translateFunc('กรอกชื่อเล่น+รหัสนักศึกษา 4 ตัวสุดท้าย ตามที่ได้กรอกไว้ในฟอร์มเลยครับ')}</p>
                <input type="text" className='bg-white pl-3 py-1.5 rounded-lg border-3 w-full max-w-125 text-base focus:outline-none text-slate-800 placeholder-slate-400'
                    placeholder={translateFunc('เช่น เชน0657')} value={name} onChange={(e) => setName(e.target.value)}
                />
                <hr />
                <button onClick={() => onSubmit(name)} className='w-full bg-purple-500 hover:bg-purple-600 transition p-2 mt-2 rounded-full text-white font-medium text-xl border-3 border-purple-700'>{translateFunc('ส่งชื่อไป')}</button>
            </div>
        </div>
    )
}

export default StartPage
