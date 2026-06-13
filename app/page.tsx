"use client";
import Image from "next/image";
import BingoBtn from "./components/BingoBtn";
import { useEffect, useState } from "react";
import NameForm from "./components/NameForm";
import { generatePeople, getLineStyle, propsPool, translateDic, wait } from "./utils/helper";
import Swal from "sweetalert2";
import StartPage from "./components/StartPage";
import axios from "axios";
import { loadingAlert } from "@/app/utils/loadingAlert";

type BingoBtnType = {
  id: number,
  title: string,
  nameInput: string,
  isCorrect: boolean
}

export default function Home() {
  const [stds, setStds] = useState<GameUser[]>([]);
  const [myName, setMyname] = useState<GameUser | null>(null);
  const [alreadyName, setAlreadyName] = useState<GameUser[]>([]);
  const [winLine, setWinLine] = useState<WinType>(null);
  const [isEnd, setIsEnd] = useState<boolean>(false);
  const [isStart, setIsStart] = useState<boolean>(false);
  const [isDataLoading, setIsDataLoading] = useState<boolean>(false);
  const [toggleNameForm, setToggleNameForm] = useState({
    show: false,
    btnId: 0,
    property: ''
  });
  const [data, setData] = useState<BingoBtnType[]>([
    {
      id: 0,
      title: "",
      nameInput: "",
      isCorrect: false
    },
    {
      id: 1,
      title: "",
      nameInput: "",
      isCorrect: false
    },
    {
      id: 2,
      title: "",
      nameInput: "",
      isCorrect: false
    },
    { id: 3, title: "", nameInput: "", isCorrect: false },
    { id: 4, title: "", nameInput: "", isCorrect: false },
    { id: 5, title: "", nameInput: "", isCorrect: false },
    { id: 6, title: "", nameInput: "", isCorrect: false },
    { id: 7, title: "", nameInput: "", isCorrect: false },
    { id: 8, title: "", nameInput: "", isCorrect: false },
    { id: 9, title: "", nameInput: "", isCorrect: false },
    { id: 10, title: "", nameInput: "", isCorrect: false },
    { id: 11, title: "", nameInput: "", isCorrect: false },
    { id: 12, title: "", nameInput: "", isCorrect: false },
    { id: 13, title: "", nameInput: "", isCorrect: false },
    { id: 14, title: "", nameInput: "", isCorrect: false },
    { id: 15, title: "", nameInput: "", isCorrect: false },
    { id: 16, title: "", nameInput: "", isCorrect: false },
    { id: 17, title: "", nameInput: "", isCorrect: false },
    { id: 18, title: "", nameInput: "", isCorrect: false },
    { id: 19, title: "", nameInput: "", isCorrect: false },
    { id: 20, title: "", nameInput: "", isCorrect: false },
    { id: 21, title: "", nameInput: "", isCorrect: false },
    { id: 22, title: "", nameInput: "", isCorrect: false },
    { id: 23, title: "", nameInput: "", isCorrect: false },
    { id: 24, title: "", nameInput: "", isCorrect: false },
  ]);
  const [lang, setLang] = useState<'th' | 'en'>('th');

  const translateFunc = (text: string) => {
    return lang === 'en' && translateDic[text] ? translateDic[text] : text;
  }

  const updateField = (id: number, nameInput: string) => {
    setData(prev => (prev.map(item => item.id === id ? { ...item, isCorrect: true, nameInput: nameInput } : item)))
  }

  loadingAlert(isDataLoading);

  const checkBingo = (data: { isCorrect: boolean }[]): WinType => {
    const grid = data.map(d => d.isCorrect);
    const size = 5;

    // row
    for (let r = 0; r < size; r++) {
      if ([0, 1, 2, 3, 4].every(c => grid[r * size + c])) {
        return { type: "row", index: r };
      }
    }

    // col
    for (let c = 0; c < size; c++) {
      if ([0, 1, 2, 3, 4].every(r => grid[r * size + c])) {
        return { type: "col", index: c };
      }
    }

    // diag1
    if ([0, 1, 2, 3, 4].every(i => grid[i * size + i])) {
      return { type: "diag1" };
    }

    // diag2
    if ([0, 1, 2, 3, 4].every(i => grid[i * size + (size - 1 - i)])) {
      return { type: "diag2" };
    }

    return null;
  };

  useEffect(() => {
    const run = async () => {
      try {
        const result = checkBingo(data);

        if (result) {
          setWinLine(result);

          // await wait(1.5);

          const endPopup = await Swal.fire({
            title: "BINGO!",
            text: translateFunc("คุณชนะแล้ว 🎉"),
            icon: "success",
          });

          if (endPopup.isConfirmed) {
            setIsDataLoading(true);
            await axios.put(`/api/user/setFinish/${myName?.id}`);
            setIsDataLoading(false);
            setIsEnd(true);
          }
        }
      } catch (error: any) {
        console.error(error.message);
      }
    };

    run();
  }, [data]);

  useEffect(() => {
    console.log('toggleNameForm: ', toggleNameForm);
  }, [toggleNameForm]);

  useEffect(() => {
    const shuffled = [...propsPool].sort(() => Math.random() - 0.5);

    const newGrid = shuffled.slice(0, 25).map((title, index) => ({
      id: index,
      title,
      nameInput: "",
      isCorrect: false
    }));

    setData(newGrid);

    const allowedProps = [
      ...new Set(
        newGrid
          .map(d => d.title)
          .filter(p => propsPool.includes(p))
      )
    ];

    // const stdsFetch = generatePeople(20, allowedProps);
    // console.log("stdsFetch: ", stdsFetch);

    // setStds(stdsFetch);

  }, []);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get('/api/user');

        if (res.data) {

          const allStds: User[] = res.data.data;

          const allStdsMapped = allStds.map(u => ({ ...u, properties: u.properties.split(',') }));

          setStds(allStdsMapped);

          console.log('All Students: ', allStdsMapped);
        } else {
          Swal.fire({
            title: translateFunc('เกิดข้อผิดพลาดในการโหลดข้อมูล'),
            icon: 'error'
          })
        }
      } catch (error: any) {
        if (!axios.isCancel(error)) {
          console.warn('Handled fetch error:', error.message);
          await Swal.fire({
            title: translateFunc('เกิดข้อผิดพลาดในการโหลดข้อมูล'),
            icon: 'error'
          });
        }
      }
    }

    fetchUser();
  }, [])

  const checkStd = (name: string) => {
    console.log('checkStd: ', stds);

    if (name === myName?.username) return Swal.fire({
      title: translateFunc('ไม่ให้กรอกชื่อตัวเองนะครับ'),
      text: translateFunc('หาเพื่อนแล้วลองกรอกใหม่ดูนะ'),
      icon: "warning"
    });

    const person = stds.find(std => std.username === name);
    if (!person) return Swal.fire({
      title: translateFunc('ไม่พบชื่อนี้ในระบบ'),
      text: translateFunc('ลองกรอกใหม่ดูนะ'),
      icon: "warning"
    });

    if (alreadyName.includes(person)) {
      return Swal.fire({
        title: translateFunc('ชื่อนี้ถูกกรอกไปแล้ว'),
        text: translateFunc('ลองหาเพื่อนใหม่อีกคนดูนะ'),
        icon: "warning"
      });
    }

    const isMatch = person.properties.includes(toggleNameForm.property);

    if (!isMatch) return Swal.fire({
      title: translateFunc('ยังไม่ตรง'),
      text: `${name} ${lang === 'en' ? 'There\'s no' : 'ไม่มี'} "${toggleNameForm.property}"`,
      icon: "error"
    });

    updateField(toggleNameForm.btnId, name);
    setAlreadyName(prev => [...prev, person]);
    setToggleNameForm(prev => ({ ...prev, show: false }))

    return;
  }

  const updateTheMiddleBtn = () => {
    setData(prev =>
      prev.map(item =>
        item.id === 12
          ? { ...item, isCorrect: true }
          : item
      )
    );
  };

  const chosenStyle = 'w-1/2 py-2 text-base font-black tracking-wide bg-[#DC143C] text-white hover:bg-[#9B0F2B] transition-colors';
  const unchosenStyle = 'w-1/2 py-2 text-base font-black tracking-wide bg-[#F3E8FF] text-[#7B2D8B] hover:bg-[#E8D5F5] transition-colors';

  const checkStdName = (name: string) => {
    const person = stds.find(std => std.username === name);

    if (!person) return Swal.fire({
      title: translateFunc('ไม่พบชื่อนี้ในระบบ'),
      text: translateFunc('ลองกรอกดูใหม่นะ'),
      icon: "warning"
    });

    if (person.isFinished) return Swal.fire({
      title: translateFunc('ผู้เล่นนี้ชนะเกมไปแล้ว'),
      text: translateFunc('เก่งมากครับน้อง 👍🎉'),
      icon: "warning"
    });

    setMyname(person);
    setIsStart(true);
    return;
  }

  return (
    <main className="">
      {isEnd && <div className="min-w-screen min-h-screen z-20 bg-fuchsia-900/80 fixed text-center flex flex-col justify-center items-center">
        <h1 className="font-bold text-4xl text-white">{translateFunc('คุณชนะแล้ว ยินดีด้วยย')}</h1>
        <p className="mt-4 font-medium text-lg text-white">{translateFunc('แคปหน้าจอ แล้วเอามือถือหน้านี้ไปหาพี่ ๆ สตาฟเลยค้าบบ🎉🎉')}</p>
        <div className="mt-4 text-white bg-purple-950/60 p-4 rounded-lg overflow-y-auto max-h-[60vh]">
          <h1 className="text-2xl font-bold mb-2">{translateFunc('รายชื่อเพื่อนที่คุณรู้จักแล้ว')}</h1>
          {alreadyName.map((n, idx) => (
            <p key={idx}>{n.username} (ig : {n.ig})</p>
          ))}
        </div>
      </div>}
      {!isStart && <StartPage lang={lang} setLang={setLang} onSubmit={checkStdName} translateFunc={translateFunc} />}
      {toggleNameForm.show && <NameForm translateFunc={translateFunc} onCloseBtnCLicked={() => setToggleNameForm(prev => ({ ...prev, show: false }))} onSubmitBtnClicked={checkStd} property={toggleNameForm.property} />}
      <div className="min-h-screen bg-linear-to-br p-2 from-[#FDF4FF] via-[#F3E8FF] to-[#FDE8EF] flex flex-col justify-center items-center">

        {/* Decorative blobs */}
        <div className="fixed -top-20 -left-20 w-64 h-64 bg-[#C9A8E0]/20 rounded-full blur-3xl pointer-events-none" />
        <div className="fixed -bottom-15 -right-15 w-72 h-72 bg-[#DC143C]/10 rounded-full blur-3xl pointer-events-none" />
        <h1 className='text-black text-3xl font-bold'>{translateFunc('โปรดเลือกภาษา')}</h1>
        <div className='mt-4 flex w-full max-w-xs border-2 border-[#E8D5F5] rounded-2xl overflow-hidden shadow-md shadow-[#C9A8E0]/20'>
          <button onClick={() => setLang('th')} className={lang === 'th' ? chosenStyle : unchosenStyle}>
            ไทย
          </button>
          <button onClick={() => setLang('en')} className={lang === 'en' ? chosenStyle : unchosenStyle}>
            English
          </button>
        </div>

        {/* Card wrapper */}
        <div className="relative z-10 w-full max-w-sm sm:max-w-md bg-white/70 backdrop-blur-md border border-[#E8D5F5] rounded-b-3xl rounded-t-xl shadow-xl shadow-[#C9A8E0]/20 mx-4 my-8">

          {/* Top accent bar */}
          <div className="h-2 w-full bg-linear-to-r from-[#DC143C] via-[#C9A8E0] to-[#DC143C] rounded-t-3xl" />

          <div className="flex flex-col items-center px-4 pt-4 pb-8">

            {/* Title */}
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#DC143C]" />
              <h1 className="text-lg font-black text-[#3B0764] tracking-widest uppercase">CPE</h1>
              <span className="w-2 h-2 rounded-full bg-[#C9A8E0]" />
            </div>

            {/* ─── Bingo Game Part — untouched ─── */}
            <div className="w-full max-w-[18rem] sm:max-w-88 md:max-w-104 select-none font-sans">
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
                {['B', 'I', 'N', 'G', 'O'].map((l, idx) => (
                  <div key={idx}
                    className={`p-1 sm:p-1.5 flex items-center justify-center h-10 sm:h-12 md:h-14 rounded-lg ${idx % 2 === 0 ? 'bg-[#DC143C]' : 'bg-[#C9A8E0]'} text-white font-black text-xl sm:text-2xl md:text-3xl tracking-wider`}>
                    {l}</div>
                ))}
              </div>

              <hr className="my-3" />

              <div className="relative grid grid-cols-5 gap-1.5 sm:gap-2">
                {data.map((d, idx) => (
                  <BingoBtn onFreeBtnClicked={() => updateTheMiddleBtn()} title={translateFunc(d.title)} isCorrect={d.isCorrect} idx={idx} key={idx} onClick={d.id != 12 ? () => setToggleNameForm(prev => ({ ...prev, show: true, property: d.title, btnId: d.id })) : () => { }} />
                ))}
                {winLine && (
                  <div
                    className={`absolute bg-red-500/80 rounded-full transition-all duration-500`}
                    style={getLineStyle(winLine)}
                  />
                )}
              </div>

              <hr className="my-3" />

              <div className="mt-2">
                <div className="px-2 py-2 bg-yellow-200 text-yellow-900 rounded-lg border-2 border-dashed my-2">
                  {lang === 'en' ? 'Hello,' : 'สวัสดีคุณ'} {myName?.username}
                </div>
                <h1 className={`font-bold mt-3 text-[#3B0764] ${lang === "en" ? 'text-lg' : 'text-xl'}`}>
                  {translateFunc('รายชื่อเพื่อนที่คุณรู้จักแล้ว')}
                </h1>
                {alreadyName.map((n, idx) => (
                  <p key={idx} className="text-[#7B2D8B]">{n.username} (ig : {n.ig})</p>
                ))}
              </div>
            </div>
            {/* ─── End Bingo Game Part ─── */}

          </div>
        </div>
      </div>
    </main>
  );
}
