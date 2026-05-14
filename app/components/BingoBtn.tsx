import React from 'react'

function BingoBtn({ title, isCorrect = false, idx, onClick, onFreeBtnClicked }: { title: string, isCorrect: boolean, idx: number, onClick: Function, onFreeBtnClicked: Function }) {
    const baseClass =
        "p-1 sm:p-1.5 flex items-center justify-center text-center aspect-square w-full rounded-lg border-2 font-bold";
    return idx == 12 ? (
        isCorrect ? <div
            className={`${baseClass} bg-amber-100 border-amber-700 text-white relative`}
        >
            <div className="rounded-full w-[clamp(40px,8vw,60px)] h-[clamp(40px,8vw,60px)] bg-red-800/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <span className="text-base sm:text-lg md:text-xl leading-none">⭐</span>
        </div> : <div onClick={() => onFreeBtnClicked()}
            className={`${baseClass} bg-[#F3E8FF] border-[#7B2D8B] text-white`}
        >
            <span className="text-base sm:text-lg md:text-xl leading-none">⭐</span>
        </div>
    ) : (
        <div
            
            className={`${baseClass} transition-transform
    ${isCorrect
                    ? "bg-amber-100 border-amber-700 text-white cursor-default"
                    : "bg-[#F3E8FF] border-[#C9A8E0] text-[#7B2D8B] hover:scale-105 cursor-pointer"
                }`}
        >
            {isCorrect ? (
                <div className="text-base sm:text-lg md:text-xl text-amber-900 relative leading-tight">
                    <div className="rounded-full w-[clamp(40px,8vw,60px)] h-[clamp(40px,8vw,60px)] bg-red-800/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                    {title}
                </div>
            ) : (
                <div className="leading-tight text-base sm:text-lg md:text-xl" onClick={() => onClick()}>
                    {title}
                </div>
            )}
        </div>
    );

}

export default BingoBtn