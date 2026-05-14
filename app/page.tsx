"use client";
import Image from "next/image";
import BingoBtn from "./components/BingoBtn";
import { useEffect, useState } from "react";
import NameForm from "./components/NameForm";
import { generatePeople, getLineStyle, propsPool, wait } from "./utils/helper";
import Swal from "sweetalert2";
import StartPage from "./components/StartPage";

type BingoBtnType = {
  id: number,
  title: string,
  nameInput: string,
  isCorrect: boolean
}

export default function Home() {
  const [stds, setStds] = useState<{ name: string; props: string[] }[]>([]);
  const [myName, setMyname] = useState<string>('');
  const [alreadyName, setAlreadyName] = useState<string[]>([]);
  const [winLine, setWinLine] = useState<WinType>(null);
  const [isEnd, setIsEnd] = useState<boolean>(false);
  const [isStart, setIsStart] = useState<boolean>(false);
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

  const updateField = (id: number, nameInput: string) => {
    setData(prev => (prev.map(item => item.id === id ? { ...item, isCorrect: true, nameInput: nameInput } : item)))
  }

  type WinType =
    | { type: "row"; index: number }
    | { type: "col"; index: number }
    | { type: "diag1" }
    | { type: "diag2" }
    | null;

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
      const result = checkBingo(data);

      if (result) {
        setWinLine(result);

        // await wait(1.5);

        const res = await Swal.fire({
          title: "BINGO!",
          text: "คุณชนะแล้ว 🎉",
          icon: "success",
        });

        if (res.isConfirmed) {
          setIsEnd(true);
        }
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

    const stdsFetch = generatePeople(20, allowedProps);
    console.log("stdsFetch: ", stdsFetch);
    
    setStds(stdsFetch);

  }, []);

  const checkStd = (name: string) => {
    console.log('checkStd: ', stds);

    if (name === myName) return Swal.fire({
      title: 'ไม่ให้กรอกชื่อตัวเองนะครับ',
      text: 'หาเพื่อนแล้วลองกรอกใหม่ดูนะ',
      icon: "warning"
    });

    const person = stds.find(std => std.name === name);
    if (!person) return Swal.fire({
      title: 'ไม่พบชื่อนี้ในระบบ',
      text: 'ลองกรอกใหม่ดูนะ',
      icon: "warning"
    });

    if (alreadyName.includes(person.name)) {
      return Swal.fire({
        title: 'ชื่อนี้ถูกกรอกไปแล้ว',
        text: 'ลองหาเพื่อนใหม่อีกคนดูนะ',
        icon: "warning"
      });
    }

    const isMatch = person.props.includes(toggleNameForm.property);

    if (!isMatch) return Swal.fire({
      title: 'ยังไม่ตรง',
      text: `${name} ไม่มี "${toggleNameForm.property}"`,
      icon: "error"
    });

    updateField(toggleNameForm.btnId, name);
    setAlreadyName(prev => [...prev, person.name]);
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

  const checkStdName = (name: string) => {
    const person = stds.find(std => std.name === name);

    if (!person) return Swal.fire({
      title: 'ไม่พบชื่อนี้ในระบบ',
      text: 'ลองกรอกดูใหม่นะ',
      icon: "warning"
    });

    setMyname(person.name);
    setIsStart(true);
    return;
  }

  return (
    <main className="">
      {isEnd && <div className="min-w-screen min-h-screen z-20 bg-fuchsia-900/80 fixed text-center flex flex-col justify-center items-center">
        <h1 className="font-bold text-4xl text-white">คุณชนะแล้ว ยินดีด้วยย</h1>
        <p className="mt-4 font-medium text-lg text-white">เอามือถือหน้านี้ไปหาพี่ ๆ สตาฟเลยค้าบบ🎉🎉</p>
        <div className="mt-4 text-white bg-purple-950/60 p-4 rounded-lg">
          <h1 className="text-2xl font-bold mb-2">รายชื่อเพื่อนที่คุณรู้จักแล้ว</h1>
          <p>{alreadyName.join(', ')}</p>
        </div>
      </div>}
      {!isStart && <StartPage onSubmit={checkStdName} />}
      {toggleNameForm.show && <NameForm onCloseBtnCLicked={() => setToggleNameForm(prev => ({ ...prev, show: false }))} onSubmitBtnClicked={checkStd} property={toggleNameForm.property} />}
      <div className="flex flex-col justify-center items-center">
        <h1 className="mt-4">CPE</h1>
        <div className=" flex items-center justify-center px-4 pt-2 pb-8">

          <div className="w-full max-w-[18rem] sm:max-w-88 md:max-w-104 select-none font-sans">

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2 mb-1.5 sm:mb-2">
              <div
                className="p-1 sm:p-1.5 flex items-center justify-center h-10 sm:h-12 md:h-14 rounded-lg bg-[#DC143C] text-white font-black text-xl sm:text-2xl md:text-3xl tracking-wider">
                B</div>
              <div
                className="p-1 sm:p-1.5 flex items-center justify-center h-10 sm:h-12 md:h-14 rounded-lg bg-[#C9A8E0] text-white font-black text-xl sm:text-2xl md:text-3xl tracking-wider">
                I</div>
              <div
                className="p-1 sm:p-1.5 flex items-center justify-center h-10 sm:h-12 md:h-14 rounded-lg bg-[#DC143C] text-white font-black text-xl sm:text-2xl md:text-3xl tracking-wider">
                N</div>
              <div
                className="p-1 sm:p-1.5 flex items-center justify-center h-10 sm:h-12 md:h-14 rounded-lg bg-[#C9A8E0] text-white font-black text-xl sm:text-2xl md:text-3xl tracking-wider">
                G</div>
              <div
                className="p-1 sm:p-1.5 flex items-center justify-center h-10 sm:h-12 md:h-14 rounded-lg bg-[#DC143C] text-white font-black text-xl sm:text-2xl md:text-3xl tracking-wider">
                O</div>
            </div>

            <hr className="my-3" />

            <div className="relative grid grid-cols-5 gap-1.5 sm:gap-2">
              {data.map((d, idx) => (
                <BingoBtn onFreeBtnClicked={() => updateTheMiddleBtn()} title={d.title} isCorrect={d.isCorrect} idx={idx} key={idx} onClick={d.id != 12 ? () => setToggleNameForm(prev => ({ ...prev, show: true, property: d.title, btnId: d.id })) : () => { }} />
              ))}
              {/* เส้น */}
              {winLine && (
                <div
                  className={`absolute bg-red-500/80 rounded-full transition-all duration-500`}
                  style={getLineStyle(winLine)}
                />
              )}
            </div>

            <hr className="my-3" />

            <div className="mt-2">
              <div className="px-2 py-2 bg-yellow-200 rounded-lg border-2 border-dashed my-2">สวัสดีคุณ {myName}</div>
              <h1 className="text-xl font-bold mt-3">รายชื่อเพื่อนที่คุณรู้จักแล้ว</h1>
              <p>{alreadyName.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
