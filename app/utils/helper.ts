const namesPool = [
  "มิน", "ฟ้า", "เจ", "ไอซ์", "นัท", "แพร", "บอส", "พี", "แก้ม", "ต้น",
  "มายด์", "กาย", "ปอนด์", "เบล", "คิว", "น้ำ", "โอม", "อิง", "ริว", "พลอย",
  "กัน", "เอิร์ธ", "แบงค์", "ปั้น", "ไทด์", "เจน", "ใบเฟิร์น", "พิม", "นุ่น", "ซัน"
];

export const propsPool = [
  "กินข้าวเช้า",
  "กินเผ็ด",
  "ชอบสีแดง",
  "เล่นกีฬา",
  "ดัดฟัน",
  "ขี่รถจักรยานยนต์มา",
  "ถนัดซ้าย",
  "ถักเปีย",
  "ทำเล็บ",
  "ฟังเพลงสากล",
  "สูงเกิน 160",
  "ห่อลิ้นได้",
  "เจาะหูข้างเดียว",
  "เกิดวันอังคาร",
  "เกิดมิถุนายน",
  "คนเชียงใหม่",
  "ชอบดื่มกาแฟ",
  "เล่นดนตรี",
  "ใช้ Dark Mode",
  "ชอบกินมัทฉะ",
  "ใส่ต่างหู",
  "ใส่นาฬิกา",
  "ใส่สร้อย",
  "ลูบเกียร์แล้ว",
  "ง่วง",
  "ใส่แว่น",
  "เชือกรองเท้าสีขาว",
  "ชอบกินผัก"
];

const fieldMap: Record<string, string> = {
  "ท่านใส่เเว่นหรือไม่ / Do you wear glasses?": "ใส่แว่น",
  "ท่านกินข้าวเช้าหรือยัง / Have you had breakfast yet?": "กินข้าวเช้า",
  "ท่านชอบกินเผ็ดหรือไม่ / Do you like spicy food?": "กินเผ็ด",
  "ท่านชอบสีเเดงหรือไม่ / Do you like the color red?": "ชอบสีแดง",
  "ท่านชอบเล่นกีฬาหรือไม่ / Do you like playing sports?": "เล่นกีฬา",
  "ท่านดัดฟันหรือไม่ / Do you have braces?": "ดัดฟัน",
  "ท่านขี่รถจักรยานยนต์มาหรือไม่ / Did you ride motorcycle?": "ขี่รถจักรยานยนต์มา",
  "ท่านถนัดซ้ายหรือไม่ / Are you left-handed?": "ถนัดซ้าย",
  "ท่านถักเปียหรือไม่ / Do you braid your hair?": "ถักเปีย",
  "ท่านทำเล็บมั้ย / Do you paint your nails?": "ทำเล็บ",
  "ท่านชอบฟังเพลงสากลหรือไม่ / Do you like listening to international music?": "ฟังเพลงสากล",
  "ท่านมีความสูงมากกว่า 160 เซนติเมตรขึ้นไปหรือไม่ / Are you taller than 160 cm?": "สูงเกิน 160",
  "ท่านสามารถห่อลิ้นได้หรือไม่ / Can you roll your tongue?": "ห่อลิ้นได้",
  "ท่านเจาะหูข้างเดียวป่าว / Do you have only one ear pierced?": "เจาะหูข้างเดียว",
  "ท่านเกิดวันอังคารหรือไม่ / Were you born on a Tuesday?": "เกิดวันอังคาร",
  "ท่านเกิดเดือนมิถุนายนหรือไม่ (ถ้าใช่ สุขสันต์เดือนเกิดครับ) / Were you born in June? (If yes, happy birthday month!)": "เกิดมิถุนายน",
  "ท่านเป็นคนเชียงใหม่หรือไม่ / Are you from Chiang Mai?": "คนเชียงใหม่",
  "ท่านชอบดื่มกาแฟหรือไม่ / Do you like coffee?": "ชอบดื่มกาแฟ",
  "ท่านเล่นดนตรีหรือไม่ / Do you play a musical instrument?": "เล่นดนตรี",
  "ท่านใช้ Dark Mode ในแอปต่าง ๆ ใช่หรือไม่ / Do you use Dark Mode in your apps?": "ใช้ Dark Mode",
  "ท่านชอบกินมัทฉะหรือไม่ / Do you like matcha?": "ชอบกินมัทฉะ",
  "ท่านใส่ต่างหูหรือไม่ / Do you wear earrings?": "ใส่ต่างหู",
  "ท่านใส่นาฬิกาหรือไม่ / Do you wear a watch?": "ใส่นาฬิกา",
  "ท่านใส่สร้อยคอหรือไม่ / Do you wear a necklace?": "ใส่สร้อย",
  "ท่านไปลูบเกียร์มาเเล้วหรือยัง / Have you touched the Entaneer gear yet?": "ลูบเกียร์แล้ว",
  "ท่านง่วงมั้ย / Are you sleepy?": "ง่วง",
  "ท่านเชือกรองเท้าสีขาวหรือไม่ / Do you have white shoelaces?": "เชือกรองเท้าสีขาว",
  "ท่านชอบกินผักหรือไม่ / Do you like to eat vegetables?": "ชอบกินผัก"
};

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

export const transformData = (data: any[]) => {
  return data.map(row => {
    const props = Object.entries(fieldMap)
      .filter(([key]) => row[key])
      .map(([, value]) => value) || [];
    return {
      username: row["จงกรอก ชื่อเล่นของท่าน ตามด้วย รหัสนศ. 4 ตัวท้าย / Please enter your nickname followed by the last 4 digits of your student ID"],
      ig: row["กรอก ig หน่อยยย (ไม่เล่น ig ให้ใส่ - นะ)"] || '-',
      properties: props.join(",").trim(),
      isFinished: false
    }
  }
  );
};

export const translateDic: Record<string, string> = {
  "ท่านกินข้าวเช้าหรือยัง": "Have you had breakfast yet?",
  "ท่านชอบกินเผ็ดหรือไม่": "Do you like spicy food?",
  "ท่านชอบสีเเดงหรือไม่": "Do you like the color red?",
  "ท่านชอบเล่นกีฬาหรือไม่": "Do you like playing sports?",
  "ท่านดัดฟันหรือไม่": "Do you have braces?",
  "ท่านขี่รถจักรยานยนต์มาหรือไม่": "Did you ride motorcycle?",
  "ท่านถนัดซ้ายหรือไม่": "Are you left-handed?",
  "ท่านถักเปียหรือไม่": "Do you braid your hair?",
  "ท่านทำเล็บมั้ย": "Do you paint your nails?",
  "ท่านชอบฟังเพลงสากลหรือไม่": "Do you like listening to international music?",
  "ท่านมีความสูงมากกว่า 160 เซนติเมตรขึ้นไปหรือไม่": "Are you taller than 160 cm?",
  "ท่านสามารถห่อลิ้นได้หรือไม่": "Can you roll your tongue?",
  "ท่านเจาะหูข้างเดียวป่าว": "Do you have only one ear pierced?",
  "ท่านเกิดวันอังคารหรือไม่": "Were you born on a Tuesday?",
  "ท่านเกิดเดือนมิถุนายนหรือไม่ (ถ้าใช่ สุขสันต์เดือนเกิดครับ)": "Were you born in June? (If yes, happy birthday month!)",
  "ท่านเป็นคนเชียงใหม่หรือไม่": "Are you from Chiang Mai?",
  "ท่านชอบดื่มกาแฟหรือไม่": "Do you like coffee?",
  "ท่านเล่นดนตรีหรือไม่": "Do you play a musical instrument?",
  "ท่านใช้ Dark Mode ในแอปต่าง ๆ ใช่หรือไม่": "Do you use Dark Mode in your apps?",
  "ท่านใช้ระบบปฏิบัติการ Linux เป็นหลักหรือไม่": "Do you primarily use Linux OS?",
  "ท่านใส่ต่างหูหรือไม่": "Do you wear earrings?",
  "ท่านใส่นาฬิกาหรือไม่": "Do you wear a watch?",
  "ท่านใส่สร้อยคอหรือไม่": "Do you wear a necklace?",
  "ท่านไปลูบเกียร์มาเเล้วหรือยัง": "Have you touched the Entaneer gear yet?",
  "ท่านง่วงมั้ย": "Are you sleepy?",
  "ท่านใส่เเว่นหรือไม่": "Do you wear glasses?",
  "ท่านเชือกรองเท้าสีขาวหรือไม่": "Do you have white shoelaces?",
  "ท่านชอบกินผักหรือไม่": "Do you like to eat vegetables?",

  "กินข้าวเช้า": "Had breakfast",
  "กินเผ็ด": "Likes spicy",
  "ชอบสีแดง": "Likes red",
  "เล่นกีฬา": "Plays sports",
  "ดัดฟัน": "Has braces",
  "ขี่รถจักรยานยนต์มา": "Ride motorcycle",
  "ถนัดซ้าย": "Left-handed",
  "ถักเปีย": "Braids hair",
  "ทำเล็บ": "Paints nails",
  "ฟังเพลงสากล": "Intl. music",
  "สูงเกิน 160": "Over 160cm",
  "ห่อลิ้นได้": "Rolls tongue",
  "เจาะหูข้างเดียว": "1 ear pierced",
  "เกิดวันอังคาร": "Born Tue.",
  "เกิดมิถุนายน": "Born in June",
  "คนเชียงใหม่": "From CNX",
  "ชอบดื่มกาแฟ": "Likes coffee",
  "เล่นดนตรี": "Plays music",
  "ใช้ Dark Mode": "Dark Mode",
  "ชอบกินมัทฉะ": "Likes matcha",
  "ใส่ต่างหู": "Earrings",
  "ใส่นาฬิกา": "Wears watch",
  "ใส่สร้อย": "Necklace",
  "ลูบเกียร์แล้ว": "Touch Gear",
  "ง่วง": "Sleepy",
  "ใส่แว่น": "Wears glasses",
  "เชือกรองเท้าสีขาว": "White shoelaces",
  "ชอบกินผัก": "Likes Veg",

  "คุณชนะแล้ว 🎉": "You won! 🎉",
  'เกิดข้อผิดพลาดในการโหลดข้อมูล': 'An error occurred while loading data',
  'ไม่ให้กรอกชื่อตัวเองนะครับ': "You can't enter your own name",
  'หาเพื่อนแล้วลองกรอกใหม่ดูนะ': 'Find a friend and try again',
  'ชื่อนี้ถูกกรอกไปแล้ว': 'This name has already been entered',
  'ลองหาเพื่อนใหม่อีกคนดูนะ': 'Try finding another friend',
  'ยังไม่ตรง': 'Not a match yet',

  'ไม่พบชื่อนี้ในระบบ': 'This name was not found in the system',
  'ลองกรอกดูใหม่นะ': 'Please try again',
  'ผู้เล่นนี้ชนะเกมไปแล้ว': 'This player has already won',
  'เก่งมากครับน้อง 👍🎉': 'Well done! 👍🎉',
  "คุณชนะแล้ว ยินดีด้วยย": "You won! Congratulations!",
  "แคปหน้าจอ แล้วเอามือถือหน้านี้ไปหาพี่ ๆ สตาฟเลยค้าบบ🎉🎉": "Take a screenshot and show this page to the staff! 🎉🎉",
  "รายชื่อเพื่อนที่คุณรู้จักแล้ว": "Friends you have already met",
  "สวัสดีคุณ ": "Hello, ",

  "ยินดีต้อนรับสู่ CPE BINGOOO": "Welcome to CPE BINGOOO",
  "หากน้องยังไม่ไปกรอกข้อมูลในแบบฟอร์มที่พี่ ๆ ให้ไป กรุณาไปกรอกด้วยนะครับ": "If you haven't filled out the form given by the staff yet, please do so first",
  "กรอกชื่อเล่น+รหัสนักศึกษา 4 ตัวสุดท้าย ตามที่ได้กรอกไว้ในฟอร์มเลยครับ": "Enter your nickname + last 4 digits of your student ID, exactly as filled in the form",
  "ส่งชื่อไป": "Submit",
  // "กรอกชื่อกับรหัสนศ.เพื่อเล่นเลยย": "Ex: chen657"
  "เช่น เชน0657": "Ex: chen0657",
  "โปรดเลือกภาษา": "Choose your language",
  "กรอกชื่อเล่น+รหัสนักศึกษา 4 ตัวสุดท้ายของเพื่อน": "Enter your friend's nickname and the last 4 digits of their student ID",
  "กรอกชื่อเล่น+รหัสนักศึกษา 4 ตัวสุดท้ายของเพื่อนที่": "Enter your friend who's",
  "ส่งชื่อเพื่อนไป": "Send your friend's name"
}
