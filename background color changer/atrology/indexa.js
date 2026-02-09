// --------------- ARRAYS ---------------
const zodiacSign = [
  "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo",
  "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

const compliments = [
  "Your energy lights up every room you enter.",
  "You have a heart that inspires others to be better.",
  "Your presence feels like a stroke of good luck.",
  "People feel safe and understood around you.",
  "You’re a masterpiece in progress, and it's beautiful.",
  "Your smile is like sunrise after a long night.",
  "You radiate grace effortlessly.",
  "Your creativity is a celestial gift.",
  "You are wiser than you realize.",
  "You make the universe feel a little kinder."
];

const victimCardCompliments = [
  "Even when the world has been unfair, you rise with dignity.",
  "Your resilience is something legends are written about.",
  "Life may not have always been easy, but you learned to dance in the storm.",
  "People may not see your struggles, but your strength shines through them.",
  "You've carried weights others couldn't imagine and still choose kindness.",
  "Your heart hasn’t given up — that’s powerful.",
  "One day, your story will be someone’s survival guide.",
  "The universe watches how hard you try — it will repay you.",
  "You deserved better before, but you’ll *receive* better now.",
  "You weren’t built to break; you were built to evolve."
];

const recommendation = [
  "Drink water and meditate for 10 minutes every morning.",
  "Keep toxic people at a peaceful distance — they drain celestial energy.",
  "Write down your goals; the universe moves when you do.",
  "Trust your intuition — it’s a message from your guides.",
  "Declutter your space; clarity in surroundings brings clarity in life.",
  "Sleep before midnight this week — cosmic alignment favors rested souls.",
  "Learn to say no without explaining why.",
  "Spend at least 30 minutes outdoors; nature resets your aura.",
  "Forgive someone silently, for your own freedom.",
  "Start a gratitude journal — it invites abundance."
];

const predictions = [
  "Something unexpected but positive will enter your life soon.",
  "A financial opportunity will reveal itself — trust your judgment.",
  "Someone from your past will resurface; observe before reacting.",
  "Your hard work will pay off sooner than you think.",
  "A new friendship will shift your perspective in the best way.",
  "Your confidence will grow this month — step into your power.",
  "A period of confusion is ending; clarity is coming.",
  "Trust timing — what you want wants you, too.",
  "Travel energy surrounds you, physically or spiritually.",
  "Your next chapter will make sense of all the pain."
];


// --------------- FORM LOGIC ---------------
const form = document.getElementById("astrology");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // ❗Stops page from refreshing

  const name = document.getElementById("name").value;
  const surname = document.getElementById("surname").value;
  const day = parseInt(document.getElementById("dob").value);
  const month = parseInt(document.getElementById("month").value);
  const year = parseInt(document.getElementById("year").value);

  const result = document.getElementById("result");

  // Validation
  if (!name || !surname || !day || !month || !year || month > 12 || day > 31) {
    result.textContent = "⚠️ Please fill all fields correctly!";
    result.style.display = "block";
    return;
  }

  // Zodiac index formula (simple month-based)
  const zodiac = zodiacSign[(month - 1) % 12];

  // Generate dynamic insight text
  const message = `
  🔮 <b>Hi ${name} ${surname}</b>  
  ⭐ Your Zodiac Sign is <b>${zodiac}</b>  

  💫 ${compliments[(month + year) % 10]}  
  💔 ${victimCardCompliments[(month * day) % 10]}  
  🌱 ${recommendation[(name.length + surname.length) % 10]}  
  🔮 ${predictions[(day * month) % 10]}
  `;

  result.innerHTML = message;
  result.style.display = "block";
});
