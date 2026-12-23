const days = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์"];

const times = [
  "08:00–08:30",
  "08:30–09:20",
  "09:20–10:10",
  "10:10–11:00",
  "11:00–11:50",
  "11:50–12:40",
  "12:40–13:30",
  "13:30–14:20",
  "14:20–15:10",
  "15:10–16:00",
  "16:00–16:50",
  "16:50–17:40"
];

// ข้อมูลแต่ละช่อง: วิชา, ครู, ห้อง
const schedule = [
  [
    ["โฮมรูม","",""],
    ["เคมี","ครูฐิตาภา","643"],
    ["สุข","ครูธีรดา","ชค.03"],
    ["พัก","",""],
    ["IS","ครู...","846"],
    ["ง พฐ","ครู...","ฝึกงาน 1"],
    ["พละ","ครูวัฒนา","สนาม 3"],
    ["คณิต พฐ","ครูจันทร์จิ...","846"],
    ["ฟิสิกส์","ครูธีรศักดิ์","635"],
    ["ฟิสิกส์","ครูธีรศักดิ์","635"],
    ["","",""],
    ["","",""]
  ],
  [
    ["โฮมรูม","",""],
    ["ชีววิทยา","ครูกานุมาศ","634"],
    ["ชีววิทยา","ครูกานุมาศ","634"],
    ["พัก","",""],
    ["ท.พฐ","ครูวิวัฒชัย","221"],
    ["เคมี","ครูฐิตาภา","643"],
    ["เคมี","ครูฐิตาภา","643"],
    ["แนะแนว","ครูยุพา","135"],
    ["คณิต พต.","ครูวสันต์","846"],
    ["","",""],
    ["","",""],
    ["","",""]
  ],
  [
    ["โฮมรูม","",""],
    ["อ.พฐ","ครูกานต์พิช","846"],
    ["ประวัติ","ครูอัคนี","826"],
    ["พัก","",""],
    ["วิทย์ พฐ.","ครูรพีพัทธ์","633"],
    ["วิทย์ พฐ.","ครูรพีพัทธ์","633"],
    ["คณิต พต.","ครูวสันต์","822"],
    ["สังคม พฐ.","ครูเจษฎา","ชค.02"],
    ["ชุมนุม","",""],
    ["","",""],
    ["","",""],
    ["","",""]
  ],
  [
    ["โฮมรูม","",""],
    ["อ.พฐ","ครูกานต์พิช","826"],
    ["ชีววิทยา","ครูกานุมาศ","634"],
    ["ฟิสิกส์","ครูธีรศักดิ์","624"],
    ["ฟิสิกส์","ครูธีรศักดิ์","624"],
    ["พัก","",""],
    ["ท.พฐ","ครูวิวัฒชัย","237"],
    ["คณิต พต.","ครูวสันต์","846"],
    ["ศิลปะ พฐ","ครูจริยาวดี","736"],
    ["","",""],
    ["","",""],
    ["","",""]
  ],
  [
    ["โฮมรูม","",""],
    ["คณิต พฐ.","ครูจันทร์จิ...","846"],
    ["คณิต พต.","ครูวสันต์","846"],
    ["พัก","",""],
    ["TCP","ครู Ryan","815"],
    ["อ.อ่าน","ครูอรกมล","846"],
    ["สังคม พฐ.","ครูเจษฎา","843"],
    ["เทคโน","ครู...","131"],
    ["ประชุมระดับโดม","",""],
    ["","",""],
    ["","",""],
    ["","",""]
  ]
];

let selectedDay = new Date().getDay() - 1;

if (selectedDay < 0 || selectedDay > 4) {
  selectedDay = 0;
}

const dayButtons = document.getElementById("dayButtons");
const scheduleList = document.getElementById("scheduleList");

function createDayButtons() {
  dayButtons.innerHTML = "";

  days.forEach((day, index) => {
    const button = document.createElement("button");
    button.className = "day-btn";
    button.textContent = ["จ.","อ.","พ.","พฤ.","ศ."][index];

    button.addEventListener("click", () => {
      selectedDay = index;
      renderSchedule();
    });

    dayButtons.appendChild(button);
  });
}

function renderSchedule() {
  const buttons = document.querySelectorAll(".day-btn");

  buttons.forEach((button, index) => {
    button.classList.toggle("active", index === selectedDay);
  });

  document.getElementById("todayName").textContent =
    "วัน" + days[selectedDay];

  document.getElementById("scheduleTitle").textContent =
    "ตารางวัน" + days[selectedDay];

  scheduleList.innerHTML = "";

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  schedule[selectedDay].forEach((lesson, index) => {
    if (!lesson[0]) return;

    const start = times[index].split("–")[0];
    const end = times[index].split("–")[1];

    const [startHour, startMin] = start.split(":").map(Number);
    const [endHour, endMin] = end.split(":").map(Number);

    const startTotal = startHour * 60 + startMin;
    const endTotal = endHour * 60 + endMin;

    const isToday = now.getDay() - 1 === selectedDay;
    const isCurrent = isToday &&
      currentMinutes >= startTotal &&
      currentMinutes < endTotal;

    const card = document.createElement("div");
    card.className = "period" + (isCurrent ? " current" : "");

    card.innerHTML = `
      <div class="period-time">
        ${times[index]}
      </div>
      <div class="period-info">
        <strong>${lesson[0]}</strong>
        <p>${lesson[1]} ${lesson[2] ? "· ห้อง " + lesson[2] : ""}</p>
      </div>
      ${isCurrent ? '<span class="status">กำลังเรียน</span>' : ""}
    `;

    scheduleList.appendChild(card);
  });
}

function updateClock() {
  const now = new Date();

  document.getElementById("clock").textContent =
    now.toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit"
    });

  document.getElementById("currentDate").textContent =
    now.toLocaleDateString("th-TH", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  renderSchedule();
}
// ===== VIRTUAL PIXEL CAT =====

const pet = document.getElementById("pixelCat");
const petMessage = document.getElementById("petMessage");

const petTalk = {
  normal: [
    "วันนี้มีเรียนอีกแล้วเหรอ...",
    "อย่าลืมกินข้าวด้วยนะ",
    "เรากำลังเฝ้าเว็บให้อยู่",
    "มีการบ้านก็อย่าดองนะ!",
    "เหมียว~"
  ],
  happy: [
    "วันนี้อารมณ์ดีจัง! ✨",
    "แบตยังเยอะ ชีวิตยังสดใส!",
    "ไปเรียนกันเถอะ!",
    "เหมียวววว!"
  ],
  tired: [
    "แบตจะหมดแล้ว... เหมือนเราเลย",
    "ขอพักแป๊บนึงนะ",
    "ชาร์จแบตด้วยสิ!",
    "วันนี้เหนื่อยจัง..."
  ],
  sleep: [
    "Zzz... อย่าปลุกนะ",
    "ดึกแล้ว ไปนอนได้แล้ว",
    "ราตรีสวัสดิ์...",
    "ขอนอนก่อนนะ..."
  ]
};

let currentMood = "normal";

function updatePetMood() {
  const hour = new Date().getHours();

  if (hour >= 23 || hour < 6) {
    currentMood = "sleep";
  } else {
    currentMood = "normal";
  }
}

function petSpeak() {
  const messages = petTalk[currentMood];
  const randomIndex = Math.floor(Math.random() * messages.length);

  petMessage.textContent = messages[randomIndex];
}

pet.addEventListener("click", petSpeak);

// ตรวจสอบอารมณ์ตามเวลา
updatePetMood();
setInterval(updatePetMood, 60000);

// ทดลองอ่านระดับแบตเตอรี่
if ("getBattery" in navigator) {
  navigator.getBattery().then(battery => {

    function checkBattery() {
      if (currentMood === "sleep") return;

      if (battery.level <= 0.20) {
        currentMood = "tired";
      } else if (battery.level >= 0.80) {
        currentMood = "happy";
      } else {
        currentMood = "normal";
      }
    }

    checkBattery();

    battery.addEventListener("levelchange", checkBattery);
    battery.addEventListener("chargingchange", checkBattery);

  }).catch(() => {});
}

createDayButtons();
updateClock();
setInterval(updateClock, 30000);
