import React, { useState } from 'react'

function NameForm({ property, onCloseBtnCLicked, onSubmitBtnClicked, translateFunc }: { property: string, onCloseBtnCLicked: Function, onSubmitBtnClicked: Function, translateFunc: Function }) {
    const [name, setName] = useState<string>('');

    return (
        <div className="z-20 fixed inset-0 bg-fuchsia-300/30 flex items-center justify-center px-4">
            <div className="bg-white text-slate-800 w-full max-w-md sm:max-w-lg md:max-w-xl p-4 sm:p-6 rounded-xl shadow-lg flex flex-col relative">
                <button onClick={() => onCloseBtnCLicked()} className='absolute -right-3 -top-3 bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full font-bold'>X</button>
                <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-center">
                    {translateFunc("กรอกชื่อเล่น+รหัสนักศึกษา 4 ตัวสุดท้ายของเพื่อน")}
                </h1>

                <hr className="my-3 sm:my-4" />

                <input
                    type="text" value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 sm:py-3 border border-slate-400 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-fuchsia-400 bg-white text-slate-800 placeholder-slate-400"
                    placeholder={`${translateFunc("กรอกชื่อเล่น+รหัสนักศึกษา 4 ตัวสุดท้ายของเพื่อนที่")} "${translateFunc(property)}"`}
                />
                <hr className="my-3 sm:my-4" />

                <button onClick={() => onSubmitBtnClicked(name)} className='bg-fuchsia-400 hover:bg-fuchsia-600 p-2 rounded-lg text-lg  text-white'>{translateFunc("ส่งชื่อเพื่อนไป")}</button>

            </div>
        </div>
    )
}

export default NameForm