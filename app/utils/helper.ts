const namesPool = [
  "มิน","ฟ้า","เจ","ไอซ์","นัท","แพร","บอส","พี","แก้ม","ต้น",
  "มายด์","กาย","ปอนด์","เบล","คิว","น้ำ","โอม","อิง","ริว","พลอย",
  "กัน","เอิร์ธ","แบงค์","ปั้น","ไทด์","เจน","ใบเฟิร์น","พิม","นุ่น","ซัน"
];

export const propsPool = [
  "ผมตรง","ผมยาว","ผมสั้น","ผมหยิก",
  "ผิวขาว","ผิวคล้ำ","ผิวสองสี",
  "สูง","เตี้ย","ผอม","อ้วน",
  "ตาโต","ตาเล็ก","หน้ากลม","หน้าเรียว",
  "จมูกโด่ง","ปากบาง","ปากหนา",
  "หนวด","เครา","ยิ้มเก่ง","หน้าดุ","ขี้อาย",
  "ใส่แว่น", "ผมทำสี"
];

type WinType =
  | { type: "row"; index: number }
  | { type: "col"; index: number }
  | { type: "diag1" }
  | { type: "diag2" }
  | null;

// helper สุ่ม
const getRandom = (arr: string[]) =>
  arr[Math.floor(Math.random() * arr.length)];

// helper สุ่มหลายค่า (ไม่ซ้ำ)
const getRandomProps = (arr: string[], count: number) => {
  const clean = arr.filter(p => p && p.trim() !== "");
  const shuffled = [...clean].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

export const generatePeople = (
  count = 20,
  allowedProps: string[]
) => {
  const usedNames = new Set<string>();

  return Array.from({ length: count }).map(() => {
    let name = getRandom(namesPool);

    while (usedNames.has(name)) {
      name = getRandom(namesPool);
    }
    usedNames.add(name);

    return {
      name,
      props: getRandomProps(
        allowedProps, // 👈 ใช้ของ user เท่านั้น
        Math.floor(Math.random() * 3) + 2
      )
    };
  });
};

export const getLineStyle = (win: WinType): React.CSSProperties => {
  const cell = 100 / 5; // %

  switch (win?.type) {
    case "row":
      return {
        top: `${cell * win.index + cell / 2}%`,
        left: "0%",
        width: "100%",
        height: "6px",
        transform: "translateY(-50%)"
      };

    case "col":
      return {
        left: `${cell * win.index + cell / 2}%`,
        top: "0%",
        height: "100%",
        width: "6px",
        transform: "translateX(-50%)"
      };

    case "diag1": // ซ้ายบน → ขวาล่าง
      return {
        top: "50%",
        left: "50%",
        width: "141%", // √2 ≈ 1.414
        height: "6px",
        transform: "translate(-50%, -50%) rotate(45deg)"
      };

    case "diag2": // ขวาบน → ซ้ายล่าง
      return {
        top: "50%",
        left: "50%",
        width: "141%",
        height: "6px",
        transform: "translate(-50%, -50%) rotate(-45deg)"
      };

    default:
      return {};
  }
};

export const wait = (sec: number) => {
  return new Promise<void>((resolve) => {
    setTimeout(() => resolve(), sec * 1000);
  });
};