"use client";

import { useState, useRef, useEffect } from "react";
import { csvToJson } from "../utils/csvToJson";
import { propsPool, transformData } from "../utils/helper";
import axios from "axios";
import Swal from "sweetalert2";
import Link from "next/link";
import { loadingAlert } from "../utils/loadingAlert";

const INITIAL_USERS: User[] = [
    { id: 1, username: "อันดา657", properties: "กินข้าวเช้า,กินเผ็ด,ผมยาว,สูงเกิน 160,CPE/ISNE,เล่นดนตรี,ใช้ Dark Mode,ใส่สร้อย", ig: "chenchoyyy", isFinished: false },
    { id: 2, username: "ไคโย่659", properties: "กินข้าวเช้า,กินเผ็ด,ผมสั้น,สูงเกิน 160,CPE/ISNE,เล่นดนตรี", ig: "kylee", isFinished: false },
    { id: 3, username: "โชกุน696", properties: "กินข้าวเช้า,กินเผ็ด,ผมยาว,สูงเกิน 160,CPE/ISNE,เล่นดนตรี,ใช้ Dark Mode,ใส่สร้อย", ig: "shokun", isFinished: true },
    { id: 4, username: "สมชาย685", properties: "กินข้าวเช้า,กินเผ็ด,ผมยาว,สูงเกิน 160,CPE/ISNE,ใช้ Dark Mode", ig: "somchai", isFinished: false },
    { id: 5, username: "สมหญิง659", properties: "กินข้าวเช้า,กินเผ็ด,ผมยาว,สูงเกิน 160,CPE/ISNE,เล่นดนตรี,ใช้ Dark Mode", ig: "somying", isFinished: false },
    { id: 6, username: "สมศักดิ์693", properties: "กินข้าวเช้า,กินเผ็ด,ผมยาว,สูงเกิน 160,CPE/ISNE,ใช้ Dark Mode", ig: "somsak", isFinished: false },
    { id: 7, username: "ชาติชาย546", properties: "กินข้าวเช้า,กินเผ็ด,ผมยาว,สูงเกิน 160,CPE/ISNE,เล่นดนตรี,ใช้ Dark Mode", ig: "chadchai", isFinished: false },
];

const IGS = ["Admin", "Editor", "Viewer"];
const EMPTY_FORM: UserForm = { username: "", properties: "", ig: "", isFinished: "no" };

type UserForm = { username: string, properties: string, ig: string, isFinished: "no" | "yes" }

export default function AdminPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState({ ...EMPTY_FORM });
    const [showModal, setShowModal] = useState(false);
    const [isAdding, setIsAdding] = useState(false);
    const [deleteId, setDeleteId] = useState<number | null>(null);
    const [csvFile, setCsvFile] = useState<File | null>(null);
    const [csvDragging, setCsvDragging] = useState(false);
    const [csvSuccess, setCsvSuccess] = useState(false);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [password, setPassword] = useState<string>('');
    const [isAccessable, setIsAccessable] = useState<boolean>(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const nextId = useRef(users.length + 1);
    const [isDataLoading, setIsDataLoading] = useState<boolean>(false);

    const PAGE_SIZE = 25;
    const passwordKey = process.env.NEXT_PUBLIC_ADMIN_PASSKEY || "cpe69";


    loadingAlert(isDataLoading);

    /* ── helpers ── */
    const filtered = users
        .filter(Boolean)
        .filter(
            (u) =>
                u.username.toLowerCase().includes(search.toLowerCase()) ||
                u.properties.toLowerCase().includes(search.toLowerCase()) ||
                u.ig.toLowerCase().includes(search.toLowerCase())
        ).sort((a, b) => a.id - b.id);

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const openAdd = () => {
        setForm({ ...EMPTY_FORM });
        setIsAdding(true);
        setEditingId(null);
        setShowModal(true);
    };

    const clearAllUsers = async () => {
        try {
            const confirm = await Swal.fire({
                title: 'ยืนยันที่จะลบผู้ใช้ทั้งหมด?',
                text: 'รายชื่อทั้งหมดที่ถูกลบจะไม่สามารถกู้คืนได้อีก',
                showConfirmButton: true,
                confirmButtonText: 'ใช่, ยืนยัน',
                showCancelButton: true,
                cancelButtonText: 'ยกเลิกการลบ',
                icon: "question"
            });

            if (!confirm.isConfirmed) return;

            setIsDataLoading(true);

            const res = await axios.delete('/api/user/clearAllUsers');

            if (!res) {
                setIsDataLoading(false);
                return Swal.fire({
                    title: 'ข้อผิดพลาด',
                    text: 'ไม่สามารถลบข้อมูลได้',
                    icon: "error"
                });
            }

            setIsDataLoading(false);
            setUsers([]);
            return Swal.fire({
                title: 'ลบข้อมูลผู้ใช้ทั้งหมดสำเร็จ',
                icon: "success"
            });

        } catch (error: any) {
            if (!axios.isCancel(error)) {
                console.warn('Handled fetch error:', error.message);
                await Swal.fire({
                    title: 'เกิดข้อผิดพลาดในการโหลดข้อมูล',
                    icon: 'error'
                });
            }
        }
    }

    const openEdit = (u: User) => {
        setForm({ username: u.username, properties: u.properties, ig: u.ig, isFinished: u.isFinished ? 'yes' : 'no' });
        setEditingId(u.id);
        setIsAdding(false);
        setShowModal(true);
    };

    const openProps = (id: number) => {
        const theUser = users.find(u => u.id === id);

        return Swal.fire({
            title: theUser?.username,
            text: theUser?.properties.split(',').join(', ')
        });
    }

    const saveUser = async () => {
        try {
            if (!form.username.trim() || !form.properties.trim() || !form.ig) return;
            if (isAdding) {
                const sameIds = users.filter(u => u.username !== form.username && u.username.slice(-3) === form.username.slice(-3));

                console.log('sameIds: ', sameIds);


                if (sameIds.length > 0) {
                    setIsDataLoading(false);
                    return Swal.fire({
                        title: 'ข้อผิดพลาด',
                        text: 'พบรหัสนศ.ซ้ำกับ ' + sameIds.map(u => u.username).join(', '),
                        icon: "error"
                    });
                }
                setIsDataLoading(true);
                const res = await axios.post(`/api/user/createOne`, { ...form, isFinished: form.isFinished === 'yes' });

                if (!res) {
                    setIsDataLoading(false);
                    return Swal.fire({
                        title: 'ข้อผิดพลาด',
                        text: 'ไม่สามารถเพิ่มข้อมูลได้',
                        icon: "error"
                    });
                }

                setIsDataLoading(false);
                Swal.fire({
                    title: 'เพิ่มข้อมูลสำเร็จ',
                    icon: "success"
                });
                setUsers((prev) => [...prev, { id: Math.max(0, ...users.map(u => u.id)) + 1, ...form, isFinished: form.isFinished === 'yes' }]);
            } else {
                const sameIds = users.filter(u => u.username !== form.username && u.username.slice(-3) === form.username.slice(-3));

                console.log('sameIds: ', sameIds);


                if (sameIds.length > 0) {
                    setIsDataLoading(false);
                    return Swal.fire({
                        title: 'ข้อผิดพลาด',
                        text: 'พบรหัสนศ.ซ้ำกับ ' + sameIds.map(u => u.username).join(', '),
                        icon: "error"
                    });
                }
                setIsDataLoading(true);
                const res = await axios.put(`/api/user/${editingId}`, { ...form, isFinished: form.isFinished === 'yes' });

                if (!res) {
                    setIsDataLoading(false);
                    return Swal.fire({
                        title: 'ข้อผิดพลาด',
                        text: 'ไม่สามารถแก้ไขข้อมูลได้',
                        icon: "error"
                    });
                }

                setIsDataLoading(false);
                Swal.fire({
                    title: 'แก้ไขข้อมูลสำเร็จ',
                    icon: "success"
                });
                setUsers((prev) =>
                    prev.map((u) => (u.id === editingId ? { ...u, ...form, isFinished: form.isFinished === 'yes' } : u))
                );
            }
            setShowModal(false);
        } catch (error: any) {
            if (!axios.isCancel(error)) {
                console.warn('Handled fetch error:', error.message);
                await Swal.fire({
                    title: 'เกิดข้อผิดพลาดในการโหลดข้อมูล',
                    icon: 'error'
                });
            }
        }
    };

    const confirmDelete = (id: number) => setDeleteId(id);

    const deleteUser = async () => {
        try {
            setIsDataLoading(true);
            const res = await axios.delete(`/api/user/${deleteId}`);

            if (!res) {
                setIsDataLoading(false);
                return Swal.fire({
                    title: 'ข้อผิดพลาด',
                    text: 'ไม่สามารถลบข้อมูลได้',
                    icon: "error"
                });
            }

            setIsDataLoading(false);
            Swal.fire({
                title: 'ลบข้อมูลสำเร็จ',
                icon: "success"
            });
            setUsers((prev) => prev.filter((u) => u.id !== deleteId));
            setDeleteId(null);
        } catch (error: any) {
            if (!axios.isCancel(error)) {
                console.warn('Handled fetch error:', error.message);
                await Swal.fire({
                    title: 'เกิดข้อผิดพลาดในการโหลดข้อมูล',
                    icon: 'error'
                });
            }
        }

    };

    /* ── CSV upload ── */
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setCsvDragging(false);
        const file = e.dataTransfer.files[0];
        if (file?.name.endsWith(".csv")) setCsvFile(file);
    };

    const handleCsvUpload = async () => {
        try {
            if (!csvFile) return;
            setCsvSuccess(true);
            setCsvFile(null);
            if (fileInputRef.current) fileInputRef.current.value = "";
            // validate

            const data = await csvToJson(csvFile);

            // console.log(data);
            const result = transformData(data);

            console.log(result);

            const res = await axios.post('/api/user', { data: result });

            console.log(res.data);

            
            const resGet = await axios.get('/api/user');
            
            if (!resGet) return Swal.fire({
                        title: 'เกิดข้อผิดพลาดในการโหลดข้อมูล',
                        icon: 'error'
                    })
            
            setTimeout(() => setCsvSuccess(false), 3000);
            setUsers(prev => ([...prev, ...(resGet.data.data)]));
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get('/api/user');

                if (res.data) {
                    console.log('All Students: ', res.data.data);
                    setUsers(res.data.data);
                } else {
                    Swal.fire({
                        title: 'เกิดข้อผิดพลาดในการโหลดข้อมูล',
                        icon: 'error'
                    })
                }
            } catch (error: any) {
                if (!axios.isCancel(error)) {
                    console.warn('Handled fetch error:', error.message);
                    await Swal.fire({
                        title: 'เกิดข้อผิดพลาดในการโหลดข้อมูล',
                        icon: 'error'
                    });
                }
            }
        }

        fetchUser();
    }, []);

    const checkPassword = (text: string) => {
        if (text === passwordKey) {
            setIsAccessable(true);
        } else {
            Swal.fire({
                title: 'รหัส Admin ผิด',
                text: 'กรอกใหม่นะครับ',
                icon: "error"
            });
            setIsAccessable(false);
        }
    }

    return (
        <div className="min-h-screen bg-[#FDF4FF]">
            {!isAccessable && <div className="bg-violet-600 w-screen h-screen fixed z-20 flex flex-col justify-center items-center">
                <form onSubmit={() => checkPassword(password)} className="flex flex-col justify-center items-center">
                    <h1 className="text-white text-3xl font-bold">กรอกรหัส Admin</h1>
                    <input name="admin-password" value={password} onChange={(e) => setPassword(e.target.value)} type="text" className="mt-4 bg-white px-4 py-2 rounded-lg border-4 border-purple-900 w-125 focus:outline-none text-slate-800 placeholder-slate-400" placeholder="XXXXX" />
                    <button onClick={() => checkPassword(password)} className="mt-4 text-white text-2xl font-bold bg-amber-600 hover:bg-amber-700 transition px-4 py-2 w-100 rounded-lg">ส่งไป</button></form>
            </div>}
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-8">

                {/* ── Page Title ── */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-[#3B0764] tracking-tight">
                        Admin Dashboard
                    </h1>
                    <p className="text-sm text-[#9B6BB5] mt-1">จัดการข้อมูลนักศึกษา</p>
                </div>

                {/* ── Stat Cards ── */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {[
                        { label: "นักศึกษาทั้งหมด", value: users.length, color: "bg-[#C9A8E0]" },
                        { label: "จบเกมแล้ว", value: users.filter((u) => u.isFinished).length, color: "bg-emerald-500" },
                        { label: "ยังไม่จบเกม", value: users.filter((u) => !u.isFinished).length, color: "bg-[#DC143C]" },
                    ].map((s) => (
                        <div key={s.label} className="bg-white rounded-2xl border border-[#E8D5F5] p-4 sm:p-5">
                            <div className={`w-2 h-2 rounded-full ${s.color} mb-3`} />
                            <p className="text-2xl sm:text-3xl font-black text-[#3B0764]">{s.value}</p>
                            <p className="text-base text-[#9B6BB5] mt-1 font-medium">{s.label}</p>
                        </div>
                    ))}
                </div>

                {/* ── Users Table ── */}
                <div className="bg-white rounded-2xl border border-[#E8D5F5] overflow-hidden">
                    <div className="px-5 py-4 border-b border-[#E8D5F5] flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                        <h2 className="font-black text-[#3B0764] text-lg">นักศึกษา ({users.length} รายการ)</h2>
                        <div className="flex gap-2 flex-col sm:flex-row">
                            <input
                                type="text"
                                placeholder="Search users..."
                                value={search}
                                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                                className="border border-[#E8D5F5] rounded-lg px-3 py-2 text-sm text-[#3B0764] placeholder-[#C9A8E0] focus:outline-none focus:ring-2 focus:ring-[#C9A8E0] w-full sm:w-48"
                            />
                            <button
                                onClick={openAdd}
                                className="bg-[#10c036] hover:bg-[#175b08] text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                            >
                                + Add User
                            </button>
                            <button
                                onClick={clearAllUsers}
                                className="bg-[#DC143C] hover:bg-[#9B0F2B] text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                            >
                                - Delete All Users
                            </button>
                        </div>
                    </div>

                    {/* Table — scrollable on mobile */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm min-w-130">
                            <thead>
                                <tr className="bg-[#FDF4FF] border-b border-[#E8D5F5]">
                                    {["ID", "Name", "Std ID", "IG", "Properties", "จบเกมยัง", "Actions"].map((h) => (
                                        <th
                                            key={h}
                                            className="px-5 py-3 text-left text-xs font-black text-[#9B6BB5] uppercase tracking-widest"
                                        >
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F3E8FF]">
                                {paginated.length === 0 ? (
                                    <tr>
                                        <td colSpan={7} className="px-5 py-10 text-center text-[#C9A8E0] font-medium">
                                            ไม่พบผู้ใช้ใด ๆ
                                        </td>
                                    </tr>
                                ) : (
                                    paginated.map((u) => (
                                        <tr key={u.id} className="hover:bg-[#FDF4FF] transition-colors">

                                            <td className="px-5 py-3.5 text-[#7B2D8B] font-bold">{u.id}</td>

                                            <td className="px-5 py-3.5 font-semibold text-[#3B0764]">
                                                <div className="flex items-center gap-2.5">
                                                    <div className="w-7 h-7 rounded-full bg-[#C9A8E0] flex items-center justify-center text-white font-black text-xs shrink-0">
                                                        {u.username.charAt(0)}
                                                    </div>
                                                    {u.username}
                                                </div>
                                            </td>

                                            <td className="px-5 py-3.5 text-[#7B2D8B] font-bold">690610{u.username.slice(-3)}</td>

                                            <td className="px-5 py-3.5">
                                                <Link target="_blank" href={`https://www.instagram.com/${u.ig}`} className="bg-[#F3E8FF] text-[#7B2D8B] text-xs font-bold px-2.5 py-0.5 rounded-full hover:underline">
                                                    {u.ig}
                                                </Link>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <button
                                                    onClick={() => openProps(u.id)}
                                                    className="text-xs font-bold text-[#7B2D8B] hover:text-[#461a4f] border border-[#E8D5F5] hover:border-[#461a4f] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    กดเพื่อดูคุณลักษณะ
                                                </button>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <span className={`${u.isFinished ? 'bg-[#acffa9]' : 'bg-[#ffa9a9]'} text-[#7B2D8B] text-xs font-bold px-2.5 py-0.5 rounded-full`}>
                                                    {u.isFinished ? 'จบเกมแล้ว' : 'ยังไม่จบเกม'}
                                                </span>
                                            </td>

                                            <td className="px-5 py-3.5">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => openEdit(u)}
                                                        className="text-xs font-bold text-[#7B2D8B] hover:text-amber-500 border border-[#E8D5F5] hover:border-amber-500 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        onClick={() => confirmDelete(u.id)}
                                                        className="text-xs font-bold text-[#DC143C] hover:text-white hover:bg-[#DC143C] border border-[#DC143C]/30 hover:border-[#DC143C] px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                    {/* ── Pagination Footer ── */}
                    <div className="px-5 py-3 border-t border-[#E8D5F5] flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs text-[#9B6BB5] font-medium">
                            Showing{" "}
                            <span className="font-black text-[#7B2D8B]">
                                {filtered.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1}–{Math.min(page * PAGE_SIZE, filtered.length)}
                            </span>{" "}
                            of <span className="font-black text-[#7B2D8B]">{filtered.length}</span> users
                        </p>
                        <div className="flex items-center gap-1.5">
                            <button
                                onClick={() => setPage(1)}
                                disabled={page === 1}
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E8D5F5] text-[#9B6BB5] hover:border-[#C9A8E0] hover:text-[#7B2D8B] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-xs font-bold"
                            >
                                «
                            </button>
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E8D5F5] text-[#9B6BB5] hover:border-[#C9A8E0] hover:text-[#7B2D8B] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-xs font-bold"
                            >
                                ‹
                            </button>

                            {Array.from({ length: totalPages }, (_, i) => i + 1)
                                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                                .reduce<(number | "...")[]>((acc, p, idx, arr) => {
                                    if (idx > 0 && p - (arr[idx - 1] as number) > 1) acc.push("...");
                                    acc.push(p);
                                    return acc;
                                }, [])
                                .map((p, i) =>
                                    p === "..." ? (
                                        <span key={`ellipsis-${i}`} className="w-8 h-8 flex items-center justify-center text-[#C9A8E0] text-xs">
                                            …
                                        </span>
                                    ) : (
                                        <button
                                            key={p}
                                            onClick={() => setPage(p as number)}
                                            className={`w-8 h-8 flex items-center justify-center rounded-lg text-xs font-bold transition-colors ${page === p
                                                ? "bg-[#DC143C] text-white border border-[#DC143C]"
                                                : "border border-[#E8D5F5] text-[#9B6BB5] hover:border-[#C9A8E0] hover:text-[#7B2D8B]"
                                                }`}
                                        >
                                            {p}
                                        </button>
                                    )
                                )}

                            <button
                                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E8D5F5] text-[#9B6BB5] hover:border-[#C9A8E0] hover:text-[#7B2D8B] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-xs font-bold"
                            >
                                ›
                            </button>
                            <button
                                onClick={() => setPage(totalPages)}
                                disabled={page === totalPages}
                                className="w-8 h-8 flex items-center justify-center rounded-lg border border-[#E8D5F5] text-[#9B6BB5] hover:border-[#C9A8E0] hover:text-[#7B2D8B] disabled:opacity-30 disabled:cursor-not-allowed transition-colors text-xs font-bold"
                            >
                                »
                            </button>
                        </div>
                    </div>
                </div>

                {/* ── CSV Upload ── */}
                <div className="bg-white rounded-2xl border border-[#E8D5F5] p-5 sm:p-6">
                    <h2 className="font-black text-[#3B0764] text-lg mb-1">เพิ่มนักศึกษาด้วยไฟล์ CSV</h2>
                    <p className="text-xs text-[#9B6BB5] mb-5">
                        Upload a <span className="font-bold">.csv</span> file with columns: name, properties, ig, isFinished
                    </p>

                    {/* Drop zone */}
                    <div
                        onDragOver={(e) => { e.preventDefault(); setCsvDragging(true); }}
                        onDragLeave={() => setCsvDragging(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${csvDragging
                            ? "border-[#DC143C] bg-[#DC143C]/5"
                            : csvFile
                                ? "border-[#C9A8E0] bg-[#F3E8FF]"
                                : "border-[#E8D5F5] hover:border-[#C9A8E0] hover:bg-[#FDF4FF]"
                            }`}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".csv"
                            className="hidden"
                            onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f?.name.endsWith(".csv")) setCsvFile(f);
                            }}
                        />
                        <div className="text-3xl mb-2">{csvFile ? "📄" : "☁️"}</div>
                        {csvFile ? (
                            <>
                                <p className="font-bold text-[#7B2D8B] text-sm">{csvFile.name}</p>
                                <p className="text-xs text-[#9B6BB5] mt-1">
                                    {(csvFile.size / 1024).toFixed(1)} KB · Ready to upload
                                </p>
                            </>
                        ) : (
                            <>
                                <p className="font-bold text-[#7B2D8B] text-sm">
                                    Drop your CSV here or click to browse
                                </p>
                                <p className="text-xs text-[#C9A8E0] mt-1">Only .csv files are accepted</p>
                            </>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <button
                            onClick={handleCsvUpload}
                            disabled={!csvFile}
                            className="bg-[#DC143C] hover:bg-[#9B0F2B] disabled:bg-[#E8D5F5] disabled:text-[#C9A8E0] disabled:cursor-not-allowed text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors"
                        >
                            Upload & Import
                        </button>
                        {csvFile && (
                            <button
                                onClick={() => { setCsvFile(null); if (fileInputRef.current) fileInputRef.current.value = ""; }}
                                className="text-sm font-bold text-[#9B6BB5] hover:text-[#DC143C] border border-[#E8D5F5] hover:border-[#DC143C] px-5 py-2.5 rounded-lg transition-colors"
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    {/* Success toast */}
                    {csvSuccess && (
                        <div className="mt-4 flex items-center gap-2 bg-[#F3E8FF] border border-[#C9A8E0] rounded-lg px-4 py-3">
                            <span className="text-[#DC143C] font-black text-base">✓</span>
                            <p className="text-sm text-[#7B2D8B] font-semibold">
                                CSV imported successfully!
                            </p>
                        </div>
                    )}
                </div>
            </div>

            {/* ── Add / Edit Modal ── */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div
                        className="absolute inset-0 bg-[#3B0764]/40 backdrop-blur-sm"
                        onClick={() => setShowModal(false)}
                    />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 z-10">
                        <h3 className="font-black text-[#3B0764] text-xl mb-5">
                            {isAdding ? "Add New User" : "Edit User"}
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-black text-[#9B6BB5] uppercase tracking-widest block mb-1.5">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={form.username}
                                    onChange={(e) => setForm({ ...form, username: e.target.value })}
                                    className="w-full border border-[#E8D5F5] rounded-lg px-3 py-2.5 text-sm text-[#3B0764] focus:outline-none focus:ring-2 focus:ring-[#C9A8E0]"
                                    placeholder="ชื่อเล่น ตามด้วย รหัสนศ. 3 ตัวท้าย"
                                />
                            </div>
                            <div>
                                <label className="text-xs space-x-2 font-black text-[#9B6BB5] uppercase tracking-widest mb-1.5">
                                    Properties
                                    <button
                                        onClick={() => {
                                            Swal.fire({
                                                title: 'Properties ทั้งหมด',
                                                text: propsPool.join(',')
                                            });
                                        }}
                                        className="ml-5 text-red-500 underline cursor-pointer">กดตรงนี้เพื่อดูคุณลักษณะทั้งหมด</button>
                                </label>
                                <input
                                    type="properties"
                                    value={form.properties}
                                    onChange={(e) => setForm({ ...form, properties: e.target.value })}
                                    className="w-full border border-[#E8D5F5] rounded-lg px-3 py-2.5 text-sm text-[#3B0764] focus:outline-none focus:ring-2 focus:ring-[#C9A8E0]"
                                    placeholder={"กินข้าวเช้า,กินเผ็ด,ชอบสีแดง,เล่นกีฬา,ดัดฟัน,..."}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-black text-[#9B6BB5] uppercase tracking-widest block mb-1.5">
                                        Ig
                                    </label>
                                    <input
                                        type="properties"
                                        value={form.ig}
                                        onChange={(e) => setForm({ ...form, ig: e.target.value })}
                                        className="w-full border border-[#E8D5F5] rounded-lg px-3 py-2.5 text-sm text-[#3B0764] focus:outline-none focus:ring-2 focus:ring-[#C9A8E0]"
                                        placeholder="ถ้าไม่มี ให้ใส่ -"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-black text-[#9B6BB5] uppercase tracking-widest block mb-1.5">
                                        จบเกมยัง?
                                    </label>
                                    <select
                                        value={form.isFinished}
                                        onChange={(e) => setForm({ ...form, isFinished: e.target.value as "yes" | "no" })}
                                        className="w-full border border-[#E8D5F5] rounded-lg px-3 py-2.5 text-sm text-[#3B0764] focus:outline-none focus:ring-2 focus:ring-[#C9A8E0] bg-white"
                                    >
                                        <option value={"yes"}>จบเกมแล้ว</option>
                                        <option value={"no"}>ยังไม่จบเกม</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 mt-6">
                            <button
                                onClick={saveUser}
                                className="flex-1 bg-[#DC143C] hover:bg-[#9B0F2B] text-white font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
                            >
                                {isAdding ? "Add User" : "Save Changes"}
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 border border-[#E8D5F5] hover:border-[#C9A8E0] text-[#9B6BB5] font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ── Delete Confirm Modal ── */}
            {deleteId !== null && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    <div
                        className="absolute inset-0 bg-[#3B0764]/40 backdrop-blur-sm"
                        onClick={() => setDeleteId(null)}
                    />
                    <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 z-10 text-center">
                        <div className="text-4xl mb-3">⚠️</div>
                        <h3 className="font-black text-[#3B0764] text-lg mb-2">ยืนยันที่จะลบผู้ใช้คนนี้?</h3>
                        <p className="text-sm text-[#9B6BB5] mb-6">
                            ผู้ใช้จะถูกลบออกจากระบบอย่างถาวร
                        </p>
                        <div className="flex gap-3">
                            <button
                                onClick={deleteUser}
                                className="flex-1 bg-[#DC143C] hover:bg-[#9B0F2B] text-white font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
                            >
                                ใช่, ลบเลย
                            </button>
                            <button
                                onClick={() => setDeleteId(null)}
                                className="flex-1 border border-[#E8D5F5] hover:border-[#C9A8E0] text-[#9B6BB5] font-bold text-sm py-2.5 rounded-lg transition-colors cursor-pointer"
                            >
                                ยกเลิก
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
