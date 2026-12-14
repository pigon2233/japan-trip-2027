(function () {
  const idx = typeof window.DAY_INDEX === "number" ? window.DAY_INDEX : 0;
  const days = window.TRIP_DAYS || [];
  const d = days[idx];
  if (!d) return;

  const prev = idx > 0 ? days[idx - 1] : null;
  const next = idx < days.length - 1 ? days[idx + 1] : null;

  const app = document.getElementById("dayApp");
  app.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <a class="btn-pill" href="../index.html">📖 回家族手冊首頁</a>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${prev ? `<a class="btn-pill" href="${prev.slug}.html">← ${prev.dayLabel}</a>` : ""}
          ${next ? `<a class="btn-pill" href="${next.slug}.html">${next.dayLabel} →</a>` : ""}
          <button type="button" class="btn-pill" id="themeToggle">🌙 深色</button>
          <button type="button" class="btn-pill btn-print" onclick="window.print()">🖨️ 列印這天 (A4)</button>
        </div>
      </div>
    </header>

    <main class="page-wrap">
      <article class="sheet">
        <div class="hero-day">
          <div>
            <div class="day-badge">${d.dayLabel} · ${d.date}</div>
            <h1>${d.title}</h1>
            <p class="hero-summary">${d.summary}</p>
          </div>
          <div class="hero-art">${d.art}</div>
        </div>

        <div class="alert-box"><strong>⚠️ 當日提醒：</strong>${d.alert}</div>

        <h2 class="sec-title">🕒 今日行程節奏</h2>
        <div class="schedule-grid">
          ${d.schedule.map((s) => `
            <div class="sched-card">
              <div class="sched-time">${s.time}</div>
              <div class="sched-title">${s.title}</div>
              <div class="sched-note">${s.note}</div>
            </div>
          `).join("")}
        </div>

        <h2 class="sec-title">🎡 周邊特色景點 ＆ 推薦原因</h2>
        <div class="cards-2col">
          ${d.spots.map((sp) => `
            <div class="rec-card">
              <div class="rec-name">${sp.name}</div>
              <div class="rec-why"><strong>推薦原因：</strong>${sp.why}</div>
              <a class="rec-link" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${sp.lat},${sp.lng}">📍 開啟 Google 地圖導航 ↗</a>
            </div>
          `).join("")}
        </div>

        <h2 class="sec-title">🍽️ 周邊特色食物 ＆ 必吃理由</h2>
        <div class="cards-2col">
          ${d.foods.map((fd) => `
            <div class="rec-card">
              <div class="rec-name">${fd.name}</div>
              <div class="rec-why"><strong>必吃原因：</strong>${fd.why}</div>
            </div>
          `).join("")}
        </div>

        <h2 class="sec-title">📺 相關 YouTube 影片 ＆ 攻略文章</h2>
        <div class="media-grid">
          ${d.media.map((m) => `
            <a class="media-card ${m.type === "yt" ? "is-yt" : ""}" target="_blank" rel="noopener" href="${m.url}">
              <span class="media-icon">${m.type === "yt" ? "▶️" : "📰"}</span>
              <div>
                <div class="media-title">${m.title} ↗</div>
                <div class="media-sub">${m.sub}</div>
              </div>
            </a>
          `).join("")}
        </div>

        <div class="map-sec">
          <h2 class="sec-title">🗺️ 今日景點小地圖</h2>
          <div id="dayMap"></div>
        </div>

        <div class="photo-frame">
          <div style="font-weight:800;color:var(--navy);margin-bottom:4px;">${d.photoPrompt}</div>
          <div style="font-size:12.5px;color:var(--ink-muted);">列印後可將當日最滿意的照片貼在這裡作紀念！</div>
        </div>

        <div class="journal-box">
          <div style="font-size:12.5px;font-weight:800;color:var(--coral);margin-bottom:6px;">✏️ ${d.date} 家族手寫筆記・今天誰最開心？</div>
          <div class="write-line"></div>
          <div class="write-line"></div>
          <div class="write-line"></div>
        </div>

        <div class="day-nav-bottom">
          ${prev ? `<a class="btn-pill" href="${prev.slug}.html">← 上一天：${prev.date}</a>` : `<a class="btn-pill" href="../index.html">← 回到手冊總覽</a>`}
          <a class="btn-pill" href="../index.html">📖 手冊目錄</a>
          ${next ? `<a class="btn-pill" href="${next.slug}.html">下一天：${next.date} →</a>` : `<a class="btn-pill" href="../index.html">🎉 完成 11 天旅程！</a>`}
        </div>
      </article>
    </main>
  `;

  // Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const saved = localStorage.getItem("family-booklet-theme");
  if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  function syncTheme() {
    themeBtn.textContent = root.getAttribute("data-theme") === "dark" ? "☀️ 淺色" : "🌙 深色";
  }
  syncTheme();
  themeBtn.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    localStorage.setItem("family-booklet-theme", nextTheme);
    syncTheme();
  });

  // Mini Leaflet Map
  if (typeof L !== "undefined" && d.spots && d.spots.length) {
    const map = L.map("dayMap").setView([d.spots[0].lat, d.spots[0].lng], 12);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: "© OpenStreetMap"
    }).addTo(map);
    const pts = [];
    d.spots.forEach((sp, i) => {
      const icon = L.divIcon({
        className: "pin",
        html: `<div style="background:#d95d4c;color:#fff;font-weight:800;font-size:11px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,0.35);">${i + 1}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });
      L.marker([sp.lat, sp.lng], { icon }).addTo(map).bindPopup(`<strong>${sp.name}</strong>`);
      pts.push([sp.lat, sp.lng]);
    });
    if (pts.length > 1) {
      L.polyline(pts, { color: "#d95d4c", weight: 3, dashArray: "6,8" }).addTo(map);
      map.fitBounds(L.latLngBounds(pts), { padding: [32, 32], maxZoom: 14 });
    }
  }
})();
