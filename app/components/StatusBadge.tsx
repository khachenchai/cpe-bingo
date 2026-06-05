export const StatusBadge = ({ status }: { status: boolean }) => (
    <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${status
            ? "bg-[#DC143C]/10 text-[#DC143C]"
            : "bg-[#C9A8E0]/30 text-[#7B2D8B]"
            }`}
    >
        <span
            className={`w-1.5 h-1.5 rounded-full ${status ? "bg-[#DC143C]" : "bg-[#C9A8E0]"
                }`}
        />
        {status}
    </span>
);