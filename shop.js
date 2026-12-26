const page = document.documentElement;
const $ = id => document.getElementById(id);
page.classList.add("js");

// Say hello, using the visitor's own clock
const h = new Date().getHours();
$("hello").textContent = h < 5 ? "Up late? Me too." : h < 12 ? "Good morning!" : h < 18 ? "Good afternoon!" : "Good evening!";

// The bell above the door
function bell() {
  try {
    const a = new (window.AudioContext || window.webkitAudioContext)();
    [[1568, 0], [2093, .13]].forEach(([f, wait]) => {
      const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + wait;
      o.frequency.value = f;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(.16, t + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t + 1.2);
      o.connect(g).connect(a.destination);
      o.start(t); o.stop(t + 1.3);
    });
  } catch (e) { /* no sound is fine */ }
}

// The door
$("shop").inert = true;
$("street").onclick = () => {   // a tap anywhere on the street opens the door
  if (page.classList.contains("open")) return;
  bell();
  page.classList.add("open");
  setTimeout(() => {
    page.classList.add("in");
    $("shop").inert = false;
    $("street").inert = true;
    scrollTo(0, 0);
  }, 520);
};

// Small messages at the bottom
let hide;
function say(text) {
  clearTimeout(hide);
  $("note").textContent = text;
  $("note").classList.add("on");
  hide = setTimeout(() => $("note").classList.remove("on"), 3800);
}

// 100 cups. The names come from cups.js
const COLOURS = [["#2B4BA0", "#F4C04E"], ["#F2F0E6", "#C9302C"], ["#E9A13B", "#fff"], ["#D9566B", "#FFE1E6"], ["#22394A", "#7FC9BC"], ["#8CC7A5", "#1E5B4B"]];
const CAT = 73;
const make = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };
const draw = (id, cls) => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 60 60"); s.setAttribute("class", cls); s.setAttribute("aria-hidden", "true");
  const u = document.createElementNS("http://www.w3.org/2000/svg", "use");
  u.setAttribute("href", "#" + id); s.append(u); return s;
};
for (let i = 1; i <= 100; i++) {
  const owner = CUPS[i - 1], b = make("button", owner ? "cup full" : "cup"), [c, d] = COLOURS[(i * 7 + (i >> 3)) % 6];
  b.type = "button";
  b.style.setProperty("--c", c); b.style.setProperty("--d", d);
  if (owner) b.style.setProperty("--t", "#C98B4E");
  b.setAttribute("aria-label", owner ? `Cup ${i}: ${owner[0]}` : `Cup ${i}, empty`);
  if (i === CAT) b.append(draw("cat", "cat"));
  b.append(draw("cup", "c"));
  if (owner) { const n = make("b", ""); n.textContent = owner[0]; b.append(n); }
  b.onclick = () => {
    if (i === CAT && !b.classList.contains("found")) { b.classList.add("found"); say("You found the cat! Don't tell anybody where."); }
    else say(owner ? `Cup ${i} is ${owner[0]}'s. In it: ${owner[1]}` : `Cup ${i} is still empty. Is it yours?`);
  };
  $("grid").append(b);
}
const left = 100 - Math.min(100, CUPS.length);
$("count").textContent = left === 100 ? "They're all empty. Tell me in the video's comments what's in yours, with a nickname, and I'll put you on the shelf."
  : left ? `${CUPS.length} taken, ${left} to go. Tell me in the video's comments what's in yours.` : "The shelf is full. Can you find your cup?";
