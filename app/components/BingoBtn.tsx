import React from 'react'

function BingoBtn({
    title,
    isCorrect = false,
    idx,
    onClick,
    onFreeBtnClicked,
}: {
    title: string
    isCorrect: boolean
    idx: number
    onClick: Function
    onFreeBtnClicked: Function
}) {
    const baseClass =
        "relative flex items-center justify-center text-center aspect-square w-full rounded-lg border-2 font-bold overflow-hidden";

    const stamp = (
        <div className="rounded-full w-[55%] h-[55%] bg-red-800/40 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
    );

    /* ── FREE cell (idx 12) ── */
    if (idx === 12) {
        return isCorrect ? (
            <div className={`${baseClass} bg-amber-100 border-amber-700`}>
                {stamp}
                <span className="text-[clamp(14px,3.5vw,22px)] leading-none z-10">⭐</span>
            </div>
        ) : (
            <div
                onClick={() => onFreeBtnClicked()}
                className={`${baseClass} bg-[#F3E8FF] border-[#7B2D8B] cursor-pointer hover:scale-105 transition-transform`}
            >
                <span className="text-[clamp(14px,3.5vw,22px)] leading-none">⭐</span>
            </div>
        );
    }

    /* ── Normal cell ── */
    return (
        <div
            className={`${baseClass} transition-transform p-1 ${isCorrect
                    ? "bg-amber-100 border-amber-700 cursor-default"
                    : "bg-[#F3E8FF] border-[#C9A8E0] text-[#7B2D8B] hover:scale-105 cursor-pointer"
                }`}
            onClick={() => !isCorrect && onClick()}
        >
            {isCorrect && stamp}
            <span
                className={`relative z-10 leading-tight text-center w-full px-0.5
                ${title === "Wears watch" || title === "White shoelaces" || title === "Wears glasses" ? "text-[11.5px]" : "text-[clamp(10px,3vw,14px)]"}
    line-clamp-4 wrap-break-word hyphens-auto
                ${isCorrect ? "text-amber-900" : "text-[#7B2D8B]"}`}
            >
                {title}
            </span>
        </div>
    );
}

export default BingoBtn