// Izris znaka podjetja SNAP z HTML5 Canvas metodo bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)
// Koordinate so 100% enake kot v znački <svg> v index.html!

let showControlPoints = false;

const startPoint = [328, 373];
const bezierCurves = [
  [302, 225, 554, 225, 530, 373],
  [569, 361, 600, 421, 538, 448],
  [540, 490, 604, 490, 603, 515],
  [601, 522, 595, 541, 565, 553],
  [556, 576, 509, 560, 502, 574],
  [509, 560, 463, 604, 430, 605],
  [404, 605, 384, 584, 364, 577],
  [361, 571, 341, 572, 318, 563],
  [341, 572, 301, 566, 301, 545],
  [305, 556, 257, 534, 255, 515],
  [255, 492, 310, 484, 321, 448],
  [332, 435, 267, 431, 285, 382],
  [297, 376, 312, 367, 328, 373]
];

function drawBezierLogo() {
  const canvas = document.getElementById("snapchatCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();

  // Uskladimo koordinatni sistem canvasa (400x425) s pogledom SVG viewBox="230 200 400 425"
  ctx.translate(-230, -200);

  ctx.beginPath();
  ctx.moveTo(328, 373);
  ctx.bezierCurveTo(302, 225, 554, 225, 530, 373);
  ctx.bezierCurveTo(569, 361, 600, 421, 538, 448);
  ctx.bezierCurveTo(540, 490, 604, 490, 603, 515);
  ctx.bezierCurveTo(601, 522, 595, 541, 565, 553);
  ctx.bezierCurveTo(556, 576, 509, 560, 502, 574);
  ctx.bezierCurveTo(509, 560, 463, 604, 430, 605);
  ctx.bezierCurveTo(404, 605, 384, 584, 364, 577);
  ctx.bezierCurveTo(361, 571, 341, 572, 318, 563);
  ctx.bezierCurveTo(341, 572, 301, 566, 301, 545);
  ctx.bezierCurveTo(305, 556, 257, 534, 255, 515);
  ctx.bezierCurveTo(255, 492, 310, 484, 321, 448);
  ctx.bezierCurveTo(332, 435, 267, 431, 285, 382);
  ctx.bezierCurveTo(297, 376, 312, 367, 328, 373);
  ctx.closePath();

  // Belo polnilo
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  // Črn obris (enake debeline kot stroke-width="18" v SVG)
  ctx.lineWidth = 18;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = "#000000";
  ctx.stroke();

  // Neobvezen prikaz kontrolnih točk (ročic) Bézierjevih krivulj
  if (showControlPoints) {
    let prevX = startPoint[0];
    let prevY = startPoint[1];

    for (const [cp1x, cp1y, cp2x, cp2y, x, y] of bezierCurves) {
      // Pomožne črte do kontrolnih točk
      ctx.beginPath();
      ctx.moveTo(prevX, prevY);
      ctx.lineTo(cp1x, cp1y);
      ctx.moveTo(x, y);
      ctx.lineTo(cp2x, cp2y);
      ctx.strokeStyle = "#FF0055";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Kontrolni točki (rdeči kvadratki)
      ctx.fillStyle = "#FF0055";
      ctx.fillRect(cp1x - 5, cp1y - 5, 10, 10);
      ctx.fillRect(cp2x - 5, cp2y - 5, 10, 10);

      // Vozlišče na krivulji (modra pikica)
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#0FADFF";
      ctx.fill();

      prevX = x;
      prevY = y;
    }
  }

  ctx.restore();
}

function togglePoints() {
  showControlPoints = !showControlPoints;
  const btn = document.getElementById("btnTogglePoints");
  if (btn) {
    btn.classList.toggle("active", showControlPoints);
    btn.textContent = showControlPoints ? "Skrij kontrolne točke" : "Prikaži kontrolne točke";
  }
  drawBezierLogo();
}

window.addEventListener("DOMContentLoaded", () => {
  drawBezierLogo();

  const form = document.getElementById("loginForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = document.getElementById("username").value.trim();
      alert(`Prijava za uporabnika "${user}" je pripravljena!`);
    });
  }
});
