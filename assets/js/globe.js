/* کره تعاملی میهن؛ بدون نیاز به کتابخانه خارجی و قابل اجرا به‌صورت آفلاین */
(() => {
  const isEnglish = document.documentElement.lang.toLowerCase().startsWith('en');
  const mount = document.querySelector('#globeCanvas');
  if (!mount) return;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', isEnglish ? 'Interactive globe. Select a city or drag the globe.' : 'کره زمین تعاملی؛ شهر مورد نظر را انتخاب کنید یا کره را بکشید.');
  mount.replaceChildren(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { mount.textContent = isEnglish ? 'The globe cannot be displayed in this browser.' : 'نمایش کره در این مرورگر پشتیبانی نمی‌شود.'; return; }

  const cities = isEnglish ? {
    tehran: { name: 'Tehran', lat: 35.69, lon: 51.39, desc: 'Sample Tehran location in the distribution network.' },
    sari: { name: 'Sari', lat: 36.56, lon: 53.06, desc: 'Sample Sari location in northern Iran.' },
    ardabil: { name: 'Ardabil', lat: 38.25, lon: 48.30, desc: 'Sample Ardabil location in northwestern Iran.' },
    mashhad: { name: 'Mashhad', lat: 36.30, lon: 59.60, desc: 'Sample Mashhad location in northeastern Iran.' },
    tabriz: { name: 'Tabriz', lat: 38.08, lon: 46.29, desc: 'Sample Tabriz location in northwestern Iran.' },
    mamuniyeh: { name: 'Mamuniyeh', lat: 35.30, lon: 50.50, desc: 'Sample Mamuniyeh location in Markazi Province.' },
    bandarabbas: { name: 'Bandar Abbas', lat: 27.18, lon: 56.27, desc: 'Sample Bandar Abbas location in southern Iran.' },
    ahvaz: { name: 'Ahvaz', lat: 31.32, lon: 48.67, desc: 'Sample Ahvaz location in southwestern Iran.' },
    shiraz: { name: 'Shiraz', lat: 29.59, lon: 52.58, desc: 'Sample Shiraz location in southern Iran.' }
  } : {
    tehran: { name: 'تهران', lat: 35.69, lon: 51.39, desc: 'موقعیت نمونه تهران در شبکه توزیع.' },
    sari: { name: 'ساری', lat: 36.56, lon: 53.06, desc: 'موقعیت نمونه ساری در شمال ایران.' },
    ardabil: { name: 'اردبیل', lat: 38.25, lon: 48.30, desc: 'موقعیت نمونه اردبیل در شمال غرب ایران.' },
    mashhad: { name: 'مشهد', lat: 36.30, lon: 59.60, desc: 'موقعیت نمونه مشهد در شمال شرق ایران.' },
    tabriz: { name: 'تبریز', lat: 38.08, lon: 46.29, desc: 'موقعیت نمونه تبریز در شمال غرب ایران.' },
    mamuniyeh: { name: 'مأمونیه', lat: 35.30, lon: 50.50, desc: 'موقعیت نمونه مأمونیه در استان مرکزی.' },
    bandarabbas: { name: 'بندرعباس', lat: 27.18, lon: 56.27, desc: 'موقعیت نمونه بندرعباس در جنوب ایران.' },
    ahvaz: { name: 'اهواز', lat: 31.32, lon: 48.67, desc: 'موقعیت نمونه اهواز در جنوب غرب ایران.' },
    shiraz: { name: 'شیراز', lat: 29.59, lon: 52.58, desc: 'موقعیت نمونه شیراز در جنوب ایران.' }
  };

  // چند چندضلعی ساده و شماتیک برای نمایش خشکی‌ها؛ نقشه دقیق جغرافیایی نیست.
  const land = [
    [[-17,37],[-5,36],[10,37],[20,33],[32,30],[42,12],[50,5],[42,-12],[35,-26],[20,-35],[12,-20],[2,-5],[-10,5],[-17,20]],
    [[-10,72],[5,70],[25,65],[35,55],[28,45],[15,43],[5,50],[-8,55]],
    [[-82,10],[-78,0],[-75,-15],[-68,-28],[-62,-48],[-52,-55],[-43,-30],[-50,-5],[-62,8],[-72,14]],
    [[-168,65],[-145,70],[-125,60],[-115,50],[-105,40],[-95,25],[-82,18],[-90,8],[-105,20],[-118,30],[-130,48],[-150,55]],
    [[-80,12],[-66,8],[-58,-5],[-52,-20],[-60,-35],[-70,-52],[-78,-30]],
    [[-10,35],[0,45],[20,50],[35,60],[55,58],[70,48],[58,35],[42,28],[30,35],[15,30]],
    [[38,35],[50,48],[70,55],[90,55],[110,48],[130,50],[150,58],[165,48],[150,35],[135,25],[120,15],[105,5],[95,10],[80,8],[70,20],[55,24],[45,30]],
    [[112,-12],[130,-10],[145,-18],[153,-28],[145,-40],[130,-43],[115,-32]],
    [[45,-13],[50,-16],[49,-25],[45,-22]]
  ];

  let width = 520, height = 430, dpr = 1;
  let yaw = -51.39 * Math.PI / 180, pitch = 35.69 * Math.PI / 180;
  let targetYaw = yaw, targetPitch = pitch;
  let dragging = false, pointer = null, lastX = 0, lastY = 0, lastFrame = 0;
  let selected = 'tehran', pulse = 0;
  const TAU = Math.PI * 2;
  const rad = n => n * Math.PI / 180;

  function resize() {
    const rect = mount.getBoundingClientRect();
    width = Math.max(280, rect.width || 420);
    height = Math.max(260, rect.height || 360);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(mount);
  else window.addEventListener('resize', resize);
  resize();

  function project(lat, lon) {
    const p = rad(lat), l = rad(lon) + yaw;
    const x0 = Math.cos(p) * Math.sin(l);
    const y0 = Math.sin(p);
    const z0 = Math.cos(p) * Math.cos(l);
    const y = y0 * Math.cos(pitch) - z0 * Math.sin(pitch);
    const z = y0 * Math.sin(pitch) + z0 * Math.cos(pitch);
    const r = Math.min(width * .405, height * .405);
    return { x: width / 2 + x0 * r, y: height / 2 - y * r, z, r };
  }

  function drawPath(points, fill, stroke) {
    let open = false;
    ctx.beginPath();
    for (const [lon, lat] of points) {
      const p = project(lat, lon);
      if (p.z > 0.015) {
        if (!open) { ctx.moveTo(p.x, p.y); open = true; }
        else ctx.lineTo(p.x, p.y);
      } else open = false;
    }
    if (fill) { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
  }

  function drawCurve(points, color, lineWidth = 1) {
    ctx.beginPath(); let drawing = false;
    for (const [lat, lon] of points) {
      const p = project(lat, lon);
      if (p.z > 0) { if (!drawing) { ctx.moveTo(p.x, p.y); drawing = true; } else ctx.lineTo(p.x, p.y); }
      else drawing = false;
    }
    ctx.strokeStyle = color; ctx.lineWidth = lineWidth; ctx.stroke();
  }

  function frame(time = 0) {
    const dt = Math.min((time - (lastFrame || time)) / 16.67, 2); lastFrame = time;
    if (!dragging) {
      yaw += (targetYaw - yaw) * .075 * dt;
      pitch += (targetPitch - pitch) * .075 * dt;
      if (Math.abs(targetYaw - yaw) < .00015 && Math.abs(targetPitch - pitch) < .00015) {
        targetYaw -= .00042 * dt; yaw -= .00042 * dt;
      }
    }
    pulse = Math.max(0, pulse - .018 * dt);
    ctx.clearRect(0, 0, width, height);
    const radius = Math.min(width * .405, height * .405);
    const cx = width / 2, cy = height / 2;
    const shadow = ctx.createRadialGradient(cx - radius * .3, cy - radius * .35, radius * .08, cx, cy, radius * 1.25);
    shadow.addColorStop(0, '#1d77ca'); shadow.addColorStop(.72, '#0b397d'); shadow.addColorStop(1, '#061b43');
    ctx.save();
    ctx.shadowColor = '#04152c'; ctx.shadowBlur = 32; ctx.shadowOffsetY = 14;
    ctx.beginPath(); ctx.arc(cx, cy, radius, 0, TAU); ctx.fillStyle = shadow; ctx.fill(); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, radius, 0, TAU); ctx.clip();
    // خطوط طول و عرض جغرافیایی
    for (let lat = -80; lat <= 80; lat += 20) {
      const pts = []; for (let lon = -180; lon <= 180; lon += 3) pts.push([lat, lon]);
      drawCurve(pts, 'rgba(177,220,255,.19)', 1);
    }
    for (let lon = -180; lon < 180; lon += 20) {
      const pts = []; for (let lat = -90; lat <= 90; lat += 3) pts.push([lat, lon]);
      drawCurve(pts, 'rgba(177,220,255,.19)', 1);
    }
    land.forEach(poly => drawPath(poly, 'rgba(113,190,145,.88)', 'rgba(190,245,200,.48)'));
    // درخشش لبه کره
    const rim = ctx.createRadialGradient(cx, cy, radius * .75, cx, cy, radius * 1.02);
    rim.addColorStop(0, 'rgba(47,145,255,0)'); rim.addColorStop(1, 'rgba(80,180,255,.5)');
    ctx.fillStyle = rim; ctx.fillRect(cx-radius, cy-radius, radius*2, radius*2);
    const city = cities[selected];
    if (city) {
      const p = project(city.lat, city.lon);
      if (p.z > 0) {
        const pr = 5 + pulse * 10;
        ctx.beginPath(); ctx.arc(p.x, p.y, pr + 8, 0, TAU); ctx.fillStyle = 'rgba(255,211,78,.15)'; ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, pr, 0, TAU); ctx.fillStyle = '#ffd34e'; ctx.shadowColor = '#ffd34e'; ctx.shadowBlur = 16; ctx.fill(); ctx.shadowBlur = 0;
        ctx.font = 'bold 13px Tahoma'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.fillText(city.name, p.x, p.y - 17);
      }
    }
    ctx.restore();
    // برچسب و درخشش بیرونی
    ctx.beginPath(); ctx.arc(cx, cy, radius + 1, 0, TAU); ctx.strokeStyle = 'rgba(125,194,255,.42)'; ctx.lineWidth = 2; ctx.stroke();
    requestAnimationFrame(frame);
  }

  function selectCity(id) {
    const city = cities[id] || cities.tehran;
    selected = id in cities ? id : 'tehran';
    targetYaw = -rad(city.lon);
    targetPitch = rad(city.lat);
    pulse = 1;
    const name = document.querySelector('#selectedCityName');
    const desc = document.querySelector('#selectedCityDesc');
    const select = document.querySelector('#citySelect');
    if (name) name.textContent = city.name;
    if (desc) desc.textContent = city.desc;
    if (select) select.value = selected;
    document.querySelectorAll('.city-item').forEach(item => item.classList.toggle('open', item.querySelector('.city-toggle')?.dataset.city === selected));
  }

  document.querySelector('#citySelect')?.addEventListener('change', event => selectCity(event.target.value));
  document.querySelectorAll('.city-toggle[data-city]').forEach(button => button.addEventListener('click', () => selectCity(button.dataset.city)));
  canvas.addEventListener('pointerdown', event => { dragging = true; pointer = event.pointerId; lastX = event.clientX; lastY = event.clientY; canvas.setPointerCapture(pointer); });
  canvas.addEventListener('pointermove', event => {
    if (!dragging) return;
    const dx = event.clientX - lastX, dy = event.clientY - lastY;
    yaw += dx * .008; targetYaw = yaw; pitch = Math.max(-1.35, Math.min(1.35, pitch + dy * .006)); targetPitch = pitch;
    lastX = event.clientX; lastY = event.clientY;
  });
  const stopDrag = () => { dragging = false; pointer = null; };
  canvas.addEventListener('pointerup', stopDrag); canvas.addEventListener('pointercancel', stopDrag); canvas.addEventListener('lostpointercapture', stopDrag);
  selectCity('tehran');
  requestAnimationFrame(frame);
})();
