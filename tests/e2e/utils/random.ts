export function randomBookTitle() {
  const words = ["Shadow", "Echo", "Rising", "Whisper", "Dream", "Night", "Storm", "Flame", "Secret", "Fate"];
  const second = ["Saga", "Chronicles", "Legacy", "Quest", "Journey", "Path", "Code", "Empire", "Winds", "Born"];

  const w1 = words[Math.floor(Math.random() * words.length)];
  const w2 = second[Math.floor(Math.random() * second.length)];

  return `${w1} ${w2}`;
}
