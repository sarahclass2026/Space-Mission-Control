
let score = 0;

const user = prompt("Enter astronaut name:");
const userAge = Number(prompt("Enter your age:"));
const favPlanet = prompt("Favorite planet?");

alert(`👩‍🚀 Welcome ${user}! Age ${userAge} — Mission to ${favPlanet} is ready!`);

const items = ["Fuel Tank", "Oxygen Cylinder", "Food Pack", "Space Suit"];

const storage = {
  "Fuel Tank": { qty: 3, status: "full" },
  "Oxygen Cylinder": { qty: 5, status: "full" },
  "Food Pack": { qty: 10, status: "ready" },
  "Space Suit": { qty: 2, status: "ready" }
};
function fixInput(text) {
  return text
    .toLowerCase()
    .split(" ")
    .map(t => t[0].toUpperCase() + t.slice(1))
    .join(" ");
}

let t = 3;
while (t > 0) {
  alert(`⏳ ${t}...`);
  t--;
}
alert("🚀 Launch!");

let mission = 1;

while (mission <= 3) {

  let answer = prompt(`Mission ${mission}: Accept? (yes/no)`);

  if (!answer) continue;

  answer = answer.toLowerCase();

  if (answer === "yes") {

    let list = items.map(x => `• ${x}`).join("\n");

    let pick = prompt(`Choose item:\n${list}`);
    if (!pick) continue;

    pick = fixInput(pick);

    if (!storage[pick]) {
      alert("⚠️ Invalid choice!");
      continue;
    }

    if (storage[pick].qty === 0) {
      alert("❌ No supply left!");
      continue;
    }

    storage[pick].qty--;

    score += 10;

    alert(`✅ ${pick} used. +10 ⭐`);

    mission++;

  } else if (answer === "no") {
    alert("⏭️ Skipped");
    mission++;
  } else {
    alert("⚠️ Type yes or no");
  }
}

// ---------- 4. refill ----------
function addSupply(name, value) {
  if (storage[name]) {
    storage[name].qty += value;
    alert(`🔄 ${name} +${value}`);
  } else {
    alert("Invalid!");
  }
}

for (let i = 0; i < 2; i++) {

  let nameItem = prompt("Refill item:");
  if (!nameItem) { i--; continue; }

  nameItem = fixInput(nameItem);

  let val = Number(prompt("Amount:"));

  if (isNaN(val)) {
    alert("⚠️ number only!");
    i--;
    continue;
  }

  addSupply(nameItem, val);
}

// ---------- 5. گزارش ----------
let output = "📊 REPORT\n\n";

Object.keys(storage).forEach(key => {
  const { qty, status } = storage[key];
  output += `${key} => ${qty} (${status})\n`;
});

output += `\n⭐ Score: ${score}`;

alert(output);

alert(`🎉 Mission done, ${user}! Total score: ${score}`);