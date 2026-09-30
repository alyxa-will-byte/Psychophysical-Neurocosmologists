// Photon sphere lab. All radii in units of M = GM/c^2.
(function () {
  var canvas = document.getElementById("lab-canvas");
  if (!canvas) return;
  var ctx = canvas.getContext("2d");
  var metricEl = document.getElementById("metric");
  var paramWrap = document.getElementById("param-wrap");
  var paramEl = document.getElementById("param");
  var paramName = document.getElementById("param-name");
  var paramVal = document.getElementById("param-val");
  var oH = document.getElementById("o-h");
  var oP = document.getElementById("o-p");
  var oR = document.getElementById("o-r");
  var oB = document.getElementById("o-b");

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var VIEW = 5; // radius shown at the canvas edge, in M
  var PINK = "#ff4fa3", GREEN = "#00ff8c", PURPLE = "#b44fff";

  function compute(metric, p) {
    var rh, pro, ret, b;
    if (metric === "rn") {
      var q = p;
      rh = 1 + Math.sqrt(Math.max(0, 1 - q * q));
      pro = ret = (3 + Math.sqrt(9 - 8 * q * q)) / 2;
      var f = 1 - 2 / pro + (q * q) / (pro * pro);
      b = pro / Math.sqrt(f);
    } else if (metric === "kerr") {
      var a = p;
      rh = 1 + Math.sqrt(Math.max(0, 1 - a * a));
      pro = 2 * (1 + Math.cos((2 / 3) * Math.acos(-a)));
      ret = 2 * (1 + Math.cos((2 / 3) * Math.acos(a)));
      b = null; // depends on viewing angle and orbit direction
    } else {
      rh = 2; pro = ret = 3; b = 3 * Math.sqrt(3);
    }
    return { rh: rh, pro: pro, ret: ret, b: b };
  }

  var state = compute("schw", 0);
  var t = 0;

  function ring(cx, cy, r, color, width, dash, offset) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash || []);
    ctx.lineDashOffset = offset || 0;
    ctx.stroke();
  }

  function draw() {
    var W = canvas.width, H = canvas.height;
    var cx = W / 2, cy = H / 2;
    var scale = (Math.min(W, H) / 2) / VIEW;
    ctx.clearRect(0, 0, W, H);

    // faint grid rings at each M
    for (var i = 1; i <= VIEW; i++) ring(cx, cy, i * scale, "rgba(180,79,255,0.10)", 1);
    ctx.setLineDash([]);
    ctx.strokeStyle = "rgba(180,79,255,0.14)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();

    // horizon: filled disc
    ctx.beginPath();
    ctx.arc(cx, cy, state.rh * scale, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,79,163,0.10)";
    ctx.fill();
    ring(cx, cy, state.rh * scale, PINK, 3);

    // photon rings, counter-rotating dashes
    var off = reduce ? 0 : t;
    ring(cx, cy, state.ret * scale, PURPLE, 3, [10, 10], off);
    ring(cx, cy, state.pro * scale, GREEN, 3, [10, 10], -off);

    // singularity
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.setLineDash([]);

    // scale label
    ctx.fillStyle = "rgba(139,133,163,0.9)";
    ctx.font = "20px 'Share Tech Mono', monospace";
    ctx.fillText("1M rings", 14, H - 14);
  }

  function readouts() {
    oH.textContent = state.rh.toFixed(3);
    var p = state.pro;
    oP.textContent = state.pro === state.ret ? p.toFixed(3) : state.pro.toFixed(3) + " / " + state.ret.toFixed(3);
    oR.textContent = state.rh > 0 ? (state.pro / state.rh).toFixed(3) : "n/a";
    oB.textContent = state.b == null ? "n/a" : state.b.toFixed(3);
  }

  function update() {
    var m = metricEl.value;
    var show = m !== "schw";
    paramWrap.hidden = !show;
    if (m === "rn") paramName.textContent = "Charge Q / M";
    if (m === "kerr") paramName.textContent = "Spin a / M";
    var p = show ? parseFloat(paramEl.value) : 0;
    paramVal.textContent = p.toFixed(2);
    state = compute(m, p);
    readouts();
    if (reduce) draw();
  }

  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var px = Math.round(canvas.getBoundingClientRect().width * dpr) || 720;
    canvas.width = px; canvas.height = px;
    draw();
  }

  function loop() {
    t += 0.35;
    draw();
    requestAnimationFrame(loop);
  }

  metricEl.addEventListener("change", update);
  paramEl.addEventListener("input", update);
  window.addEventListener("resize", sizeCanvas);

  update();
  sizeCanvas();
  if (!reduce) requestAnimationFrame(loop);
})();
