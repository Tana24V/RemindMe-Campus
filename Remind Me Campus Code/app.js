var ICON = {
  logo: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5"/></svg>',
  home: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19V9.5"/></svg>',
  tugas:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/></svg>',
  jadwal:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3.5v3M16 3.5v3"/></svg>',
  kelas:
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5c0-3 2.4-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/><circle cx="16.8" cy="9.5" r="2.3"/><path d="M15.8 14.3c2.4.3 4.2 2 4.7 5.2"/></svg>',
  lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  checkCircle:
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.4 2.4 4.8-5"/></svg>',
  back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  external:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
};

var DAY_NAMES = [
  "Minggu",
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];
var DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];
var lastRenderedHash = null;

function defaultState() {
  return {
    profile: null,
    reminder: true,
    filter: "semua",
    editingId: null,
    selectedDay: DAY_NAMES[new Date().getDay()],
    toast: "",
    tasks: [
      {
        id: 1,
        subject: "Technopreneurship",
        dosen: "Dr. Kusuma Sanjaya",
        date: todayPlus(0),
        time: "14:00",
        link: "https://lms.kampus.ac.id",
        done: false,
      },
      {
        id: 2,
        subject: "Pengantar Artificial Intelligence",
        dosen: "Dr. Komang Wijaya",
        date: todayPlus(6),
        time: "23:59",
        link: "https://lms.kampus.ac.id",
        done: false,
      },
      {
        id: 3,
        subject: "Basis Data Tingkat Lanjut",
        dosen: "Dr. Ari",
        date: todayPlus(-2),
        time: "15:00",
        link: "https://lms.kampus.ac.id",
        done: true,
      },
    ],
    editingScheduleId: null,
    schedule: [
      {
        id: 1,
        day: "Senin",
        start: "08:00",
        end: "10:00",
        subject: "Pengantar Artificial Intelligence",
        dosen: "Dr. Komang Wijaya",
        room: "R307/GS",
      },
      {
        id: 2,
        day: "Senin",
        start: "14:00",
        end: "15:00",
        subject: "Basis Data Tingkat Lanjut",
        dosen: "Dr. Ari",
        room: "R305/GS",
      },
      {
        id: 3,
        day: "Selasa",
        start: "10:00",
        end: "12:00",
        subject: "Technopreneurship",
        dosen: "Dr. Kusuma Sanjaya",
        room: "R210/GS",
      },
      {
        id: 4,
        day: "Kamis",
        start: "08:00",
        end: "10:00",
        subject: "Pengantar Artificial Intelligence",
        dosen: "Dr. Komang Wijaya",
        room: "R307/GS",
      },
      {
        id: 5,
        day: "Jumat",
        start: "13:00",
        end: "14:30",
        subject: "Basis Data Tingkat Lanjut",
        dosen: "Dr. Ari",
        room: "R305/GS",
      },
    ],
    editingSubjectId: null,
    subjects: [
      {
        id: 1,
        name: "Pengantar Artificial Intelligence",
        dosen: "Dr. Komang Wijaya",
      },
      { id: 2, name: "Basis Data Tingkat Lanjut", dosen: "Dr. Ari" },
      { id: 3, name: "Technopreneurship", dosen: "Dr. Kusuma Sanjaya" },
    ],
  };
}

function todayPlus(n) {
  var d = new Date();
  d.setDate(d.getDate() + n);
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
}

var state;
try {
  var saved = localStorage.getItem("rmc_state_v1");
  state = saved ? JSON.parse(saved) : defaultState();
} catch (e) {
  state = defaultState();
}
if (!state.schedule) {
  state.schedule = defaultState().schedule;
}
if (state.editingScheduleId === undefined) {
  state.editingScheduleId = null;
}
if (!state.subjects) {
  state.subjects = defaultState().subjects;
}
if (state.editingSubjectId === undefined) {
  state.editingSubjectId = null;
}

function save() {
  try {
    localStorage.setItem("rmc_state_v1", JSON.stringify(state));
  } catch (e) {}
}

function submitOnboarding(ev) {
  ev.preventDefault();
  var f = ev.target;
  var name = f.obName.value.trim();
  var role = f.obRole.value;
  if (!name) return;
  state.profile = { name: name, role: role };
  save();
  lastRenderedHash = null;
  render();
}

function resetProfile(ev) {
  ev.preventDefault();
  state.profile = null;
  save();
  lastRenderedHash = null;
  render();
}

function radioOption(name, value, title, desc, checked) {
  return (
    '<label class="role-option">' +
    '<input type="radio" name="' +
    name +
    '" value="' +
    value +
    '" ' +
    (checked ? "checked" : "") +
    ">" +
    "<span>" +
    '<span class="role-option-title">' +
    title +
    "</span>" +
    '<span class="role-option-desc">' +
    desc +
    "</span>" +
    "</span></label>"
  );
}

function renderOnboarding() {
  return (
    '<div class="onboarding">' +
    '<div class="ob-hero">' +
    '<div class="ob-logo">' +
    ICON.logo +
    "</div>" +
    "<h1>RemindMe Campus</h1>" +
    '<p class="lead">Kenalan dulu sebentar, supaya jadwal dan pengingat terasa pas buat kamu.</p>' +
    "</div>" +
    '<div class="ob-panel">' +
    '<form class="form-stack" onsubmit="submitOnboarding(event)">' +
    '<div class="group">' +
    '<label for="obName">Nama panggilan</label>' +
    '<input id="obName" name="obName" class="field" type="text" placeholder="Contoh: Tana" autocomplete="given-name" required>' +
    "</div>" +
    '<div class="group">' +
    "<label>Peran kamu di kelas</label>" +
    '<div class="role-list">' +
    radioOption(
      "obRole",
      "mahasiswa",
      "Mahasiswa",
      "Lihat jadwal & tugas, lalu centang progresmu sendiri",
      true,
    ) +
    radioOption(
      "obRole",
      "korti",
      "Korti",
      "Kelola jadwal, mata kuliah, dan tugas untuk satu kelas",
      false,
    ) +
    "</div></div>" +
    '<button type="submit" class="btn-primary">Mulai sekarang</button>' +
    "</form>" +
    "</div>" +
    "</div>"
  );
}

function toggleTask(id) {
  var t = state.tasks.find(function (t) {
    return t.id === id;
  });
  if (t) {
    t.done = !t.done;
    save();
    render();
  }
}

function setFilter(f) {
  state.filter = f;
  render();
}

function setDay(d) {
  state.selectedDay = d;
  render();
}

function toggleReminder() {
  state.reminder = !state.reminder;
  save();
  render();
}

function daysLeft(dateStr) {
  var now = new Date();
  now.setHours(0, 0, 0, 0);
  var d = new Date(dateStr + "T00:00:00");
  return Math.round((d - now) / 86400000);
}

function deadlineLabel(task) {
  var n = daysLeft(task.date);
  if (n < 0) return "Lewat tenggat";
  if (n === 0) return "Hari ini, " + fmtTime(task.time);
  if (n === 1) return "Besok, " + fmtTime(task.time);
  return n + " hari lagi";
}

function subjectOf(name) {
  return (
    state.subjects.find(function (s) {
      return s.name === name;
    }) || { dosen: "" }
  );
}

function fmtTime(t) {
  return (t || "").replace(":", ".");
}

function subjectCode(name) {
  var words = (name || "").trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "MK";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .map(function (w) {
      return w.charAt(0).toUpperCase();
    })
    .join("")
    .slice(0, 3);
}

function initialOf(name) {
  var trimmed = (name || "").trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : "M";
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
}

function saveTask(ev) {
  ev.preventDefault();
  var f = ev.target;
  var subject = f.mk.value.trim(),
    dosen = f.dosen.value.trim(),
    judul = f.judul.value.trim();
  var date = f.tgl.value,
    time = f.jam.value,
    link = f.link.value.trim();
  if (!judul || !date || !time) {
    return;
  }
  if (state.editingId) {
    var t = state.tasks.find(function (t) {
      return t.id === state.editingId;
    });
    if (t) {
      t.subject = judul;
      t.dosen = dosen || subjectOf(subject).dosen;
      t.date = date;
      t.time = time;
      t.link = link || "https://lms.kampus.ac.id";
      t.matkul = subject;
    }
    state.toast = 'Tugas "' + judul + '" berhasil diperbarui.';
    state.editingId = null;
  } else {
    var id = state.tasks.length
      ? Math.max.apply(
          null,
          state.tasks.map(function (t) {
            return t.id;
          }),
        ) + 1
      : 1;
    state.tasks.push({
      id: id,
      subject: judul,
      dosen: dosen || subjectOf(subject).dosen,
      date: date,
      time: time,
      link: link || "https://lms.kampus.ac.id",
      done: false,
      matkul: subject,
    });
    state.toast = 'Tugas "' + judul + '" tersimpan & tersinkron ke kelas.';
  }
  save();
  location.hash = "#tugas";
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(function (t) {
    return t.id !== id;
  });
  state.editingId = null;
  state.toast = "Tugas berhasil dihapus.";
  save();
  location.hash = "#tugas";
}

function editTask(id) {
  state.editingId = id;
  location.hash = "#tambah";
}

function saveSchedule(ev) {
  ev.preventDefault();
  var f = ev.target;
  var day = f.hari.value,
    start = f.mulai.value,
    end = f.selesai.value;
  var subject = f.mk.value.trim(),
    dosen = f.dosen.value.trim(),
    room = f.ruang.value.trim();
  if (!subject || !start || !end) {
    return;
  }
  if (state.editingScheduleId) {
    var c = state.schedule.find(function (c) {
      return c.id === state.editingScheduleId;
    });
    if (c) {
      c.day = day;
      c.start = start;
      c.end = end;
      c.subject = subject;
      c.dosen = dosen;
      c.room = room;
    }
    state.toast = 'Jadwal "' + subject + '" berhasil diperbarui.';
    state.editingScheduleId = null;
  } else {
    var id = state.schedule.length
      ? Math.max.apply(
          null,
          state.schedule.map(function (c) {
            return c.id;
          }),
        ) + 1
      : 1;
    state.schedule.push({
      id: id,
      day: day,
      start: start,
      end: end,
      subject: subject,
      dosen: dosen,
      room: room,
    });
    state.toast = 'Jadwal "' + subject + '" tersimpan & tersinkron ke kelas.';
  }
  state.selectedDay = day;
  save();
  location.hash = "#jadwal";
}

function deleteSchedule(id) {
  state.schedule = state.schedule.filter(function (c) {
    return c.id !== id;
  });
  state.editingScheduleId = null;
  state.toast = "Jadwal berhasil dihapus.";
  save();
  location.hash = "#jadwal";
}

function editSchedule(id) {
  state.editingScheduleId = id;
  location.hash = "#jadwalform";
}

function saveSubject(ev) {
  ev.preventDefault();
  var f = ev.target;
  var name = f.mk.value.trim(),
    dosen = f.dosen.value.trim();
  if (!name) {
    return;
  }
  if (state.editingSubjectId) {
    var s = state.subjects.find(function (s) {
      return s.id === state.editingSubjectId;
    });
    if (s) {
      s.name = name;
      s.dosen = dosen;
    }
    state.toast = 'Mata kuliah "' + name + '" berhasil diperbarui.';
    state.editingSubjectId = null;
  } else {
    var id = state.subjects.length
      ? Math.max.apply(
          null,
          state.subjects.map(function (s) {
            return s.id;
          }),
        ) + 1
      : 1;
    state.subjects.push({ id: id, name: name, dosen: dosen });
    state.toast =
      'Mata kuliah "' + name + '" ditambahkan & tersinkron ke kelas.';
  }
  save();
  location.hash = "#kelas";
}

function deleteSubject(id) {
  state.subjects = state.subjects.filter(function (s) {
    return s.id !== id;
  });
  state.editingSubjectId = null;
  state.toast = "Mata kuliah berhasil dihapus.";
  save();
  location.hash = "#kelas";
}

function editSubject(id) {
  state.editingSubjectId = id;
  location.hash = "#subjectform";
}

function renderBanner(msg) {
  if (!msg) return "";
  return (
    '<div class="banner" role="status">' +
    ICON.checkCircle +
    "<span>" +
    escapeHtml(msg) +
    "</span></div>"
  );
}

function renderNav(active) {
  var navActive = active;
  if (active === "tambah") navActive = "tugas";
  if (active === "jadwalform") navActive = "jadwal";
  if (active === "subjectform") navActive = "kelas";

  var items = [
    ["beranda", "Beranda", "home"],
    ["tugas", "Tugas", "tugas"],
    ["jadwal", "Jadwal", "jadwal"],
    ["kelas", "Kelas", "kelas"],
  ];
  return items
    .map(function (it) {
      var isAct = it[0] === navActive;
      return (
        '<a href="#' +
        it[0] +
        '" class="' +
        (isAct ? "active" : "") +
        '"' +
        (isAct ? ' aria-current="page"' : "") +
        ">" +
        '<span class="nav-icon">' +
        ICON[it[2]] +
        "</span>" +
        "<span>" +
        it[1] +
        "</span></a>"
      );
    })
    .join("");
}

function renderBeranda() {
  var pending = state.tasks
    .filter(function (t) {
      return !t.done;
    })
    .sort(function (a, b) {
      return daysLeft(a.date) - daysLeft(b.date);
    });
  var nearest = pending[0];
  var todayName = DAY_NAMES[new Date().getDay()];
  var classes = state.schedule
    .filter(function (c) {
      return c.day === todayName;
    })
    .sort(function (a, b) {
      return a.start < b.start ? -1 : 1;
    });
  var nextClass = classes[0];

  var html =
    '<div class="page-head">' +
    "<h1>Hai, " +
    escapeHtml(state.profile.name) +
    "</h1>" +
    '<p class="lead">' +
    todayName +
    " &middot; Kelas SI 3A</p>" +
    "</div>";

  if (nearest) {
    html +=
      '<div class="urgent">' +
      '<div class="urgent-top">' +
      '<span class="tag"><span class="urgent-dot" aria-hidden="true"></span>' +
      deadlineLabel(nearest) +
      "</span>" +
      '<a href="#tugas" class="urgent-link">Lihat tugas</a>' +
      "</div>" +
      "<div>" +
      '<h2 class="urgent-title">' +
      escapeHtml(nearest.subject) +
      "</h2>" +
      '<div class="urgent-meta">Dikumpulkan via LMS &middot; ' +
      escapeHtml(nearest.dosen) +
      "</div>" +
      "</div>" +
      '<div class="urgent-actions">' +
      '<span class="urgent-meta">Tenggat terdekat</span>' +
      '<a class="urgent-link" href="' +
      encodeURI(nearest.link) +
      '" target="_blank" rel="noopener">Buka LMS ' +
      ICON.external +
      "</a>" +
      "</div>" +
      "</div>";
  } else {
    html += renderBanner("Semua tugas sudah selesai. Mantap!");
  }

  html +=
    '<section class="section">' +
    '<div class="section-head"><p class="section-label">Kelas berikutnya</p>' +
    '<a href="#jadwal" class="link">Lihat jadwal</a></div>';
  if (nextClass) {
    html +=
      '<div class="card interactive row">' +
      '<div class="flex-1">' +
      '<div class="task-title">' +
      escapeHtml(nextClass.subject) +
      "</div>" +
      '<div class="task-meta">' +
      escapeHtml(nextClass.room) +
      " &middot; " +
      escapeHtml(nextClass.dosen) +
      "</div></div>" +
      '<span class="time-pill">' +
      fmtTime(nextClass.start) +
      "</span></div>";
  } else {
    html +=
      '<div class="empty-state"><strong>Hari ini santai</strong>Tidak ada jadwal kelas untuk hari ' +
      todayName +
      ".</div>";
  }
  html += "</section>";

  html +=
    '<section class="section">' +
    '<div class="section-head"><p class="section-label">Tugas terdekat</p>' +
    '<a href="#tugas" class="link">Semua (' +
    pending.length +
    ")</a></div>" +
    '<div class="stack">';
  if (pending.length === 0) {
    html +=
      '<div class="empty-state"><strong>Semua beres</strong>Tidak ada tugas yang tertunda saat ini.</div>';
  }
  pending.slice(0, 3).forEach(function (t) {
    var urgent = daysLeft(t.date) <= 1;
    html +=
      '<div class="card interactive row">' +
      '<div class="flex-1">' +
      '<div class="task-title">' +
      escapeHtml(t.subject) +
      "</div>" +
      '<div class="task-meta">' +
      escapeHtml(t.dosen) +
      "</div></div>" +
      '<span class="pill-dead ' +
      (urgent ? "soon" : "ok") +
      '">' +
      deadlineLabel(t) +
      "</span></div>";
  });
  html += "</div></section>";
  return html;
}

function renderTugas() {
  var tasks = state.tasks.slice().sort(function (a, b) {
    return daysLeft(a.date) - daysLeft(b.date);
  });
  var done = tasks.filter(function (t) {
    return t.done;
  }).length;
  var pendingCount = tasks.length - done;
  var pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  var filtered = tasks.filter(function (t) {
    if (state.filter === "belum") return !t.done;
    if (state.filter === "selesai") return t.done;
    return true;
  });
  var toastMsg = state.toast;
  state.toast = "";

  var html =
    '<div class="page-head">' +
    '<div class="page-head-row"><h1>Tugas</h1>' +
    (state.profile.role === "korti"
      ? '<span class="mode-pill">Mode Korti</span>'
      : "") +
    "</div>" +
    '<p class="lead">Centang tugas yang sudah dikumpulkan lewat LMS</p>' +
    "</div>";
  html += renderBanner(toastMsg);

  html +=
    '<div class="card progress-card">' +
    '<div class="progress-meta">' +
    "<span>Progres pengumpulan</span>" +
    "<strong>" +
    done +
    " dari " +
    tasks.length +
    " &middot; " +
    pct +
    "%</strong></div>" +
    '<div class="progressbar"><div style="width:' +
    pct +
    '%"></div></div></div>';

  if (state.profile.role === "korti") {
    html +=
      '<button type="button" class="btn-primary" onclick="state.editingId=null;location.hash=\'#tambah\'">' +
      ICON.plus +
      "<span>Tambah Tugas</span></button>";
  }

  var chipDefs = [
    ["semua", "Semua", tasks.length],
    ["belum", "Belum", pendingCount],
    ["selesai", "Selesai", done],
  ];
  html +=
    '<div class="chips" role="tablist" aria-label="Filter tugas">' +
    chipDefs
      .map(function (item) {
        var f = item[0];
        var label = item[1];
        var count = item[2];
        var active = state.filter === f;
        return (
          '<button type="button" role="tab" aria-selected="' +
          active +
          '" class="chip ' +
          (active ? "active" : "") +
          '" onclick="setFilter(\'' +
          f +
          "')\">" +
          "<span>" +
          label +
          "</span>" +
          '<span class="chip-count">' +
          count +
          "</span></button>"
        );
      })
      .join("") +
    "</div>";

  html += '<div class="stack">';
  if (filtered.length === 0) {
    html +=
      '<div class="empty-state"><strong>Belum ada tugas</strong>Tidak ada tugas di kategori ini.</div>';
  }
  filtered.forEach(function (t) {
    var urgent = !t.done && daysLeft(t.date) <= 1;
    var showMatkul = t.matkul && t.matkul !== t.subject;
    html +=
      '<div class="card interactive taskcard ' +
      (t.done ? "is-done" : "") +
      '">' +
      '<label class="check-wrap">' +
      '<input type="checkbox" ' +
      (t.done ? "checked" : "") +
      ' aria-label="Tandai selesai: ' +
      escapeHtml(t.subject) +
      '" onchange="toggleTask(' +
      t.id +
      ')">' +
      '<span class="check-visual">' +
      ICON.check +
      "</span></label>" +
      '<div class="flex-1">' +
      (showMatkul
        ? '<span class="task-subtag">' + escapeHtml(t.matkul) + "</span>"
        : "") +
      '<div class="task-title ' +
      (t.done ? "done" : "") +
      '">' +
      escapeHtml(t.subject) +
      "</div>" +
      '<div class="task-meta">' +
      escapeHtml(t.dosen) +
      "</div>" +
      '<div class="task-foot">' +
      '<span class="pill-dead ' +
      (t.done ? "done" : urgent ? "soon" : "ok") +
      '">' +
      (t.done ? "Sudah dikumpulkan" : deadlineLabel(t)) +
      "</span>" +
      '<span class="task-actions">' +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-soft" onclick="editTask(' +
          t.id +
          ')">Edit</button>'
        : "") +
      '<a class="link" href="' +
      encodeURI(t.link) +
      '" target="_blank" rel="noopener">LMS ' +
      ICON.external +
      "</a>" +
      "</span></div></div></div>";
  });
  html += "</div>";
  return html;
}

function renderJadwal() {
  var toastMsg = state.toast;
  state.toast = "";
  var todayName = DAY_NAMES[new Date().getDay()];

  var html =
    '<div class="page-head">' +
    '<div class="page-head-row"><h1>Jadwal</h1>' +
    (state.profile.role === "korti"
      ? '<span class="mode-pill">Mode Korti</span>'
      : "") +
    "</div>" +
    '<p class="lead">Jadwal kuliah SI 3A diatur oleh Korti</p>' +
    "</div>";
  html += renderBanner(toastMsg);

  if (state.profile.role === "korti") {
    html +=
      '<button type="button" class="btn-primary" onclick="state.editingScheduleId=null;location.hash=\'#jadwalform\'">' +
      ICON.plus +
      "<span>Tambah Jadwal</span></button>";
  }

  html +=
    '<div class="daychips" role="tablist" aria-label="Pilih hari">' +
    DAYS.map(function (d) {
      var hasClass = state.schedule.some(function (c) {
        return c.day === d;
      });
      var isToday = d === todayName;
      var active = state.selectedDay === d;
      return (
        '<button type="button" role="tab" aria-selected="' +
        active +
        '" class="daychip ' +
        (active ? "active " : "") +
        (hasClass ? "has-class " : "") +
        (isToday ? "is-today" : "") +
        '" onclick="setDay(\'' +
        d +
        "')\">" +
        '<span class="d">' +
        d.slice(0, 3) +
        "</span>" +
        '<span class="dot" aria-hidden="true"></span></button>'
      );
    }).join("") +
    "</div>";

  var items = state.schedule
    .filter(function (c) {
      return c.day === state.selectedDay;
    })
    .sort(function (a, b) {
      return a.start < b.start ? -1 : 1;
    });

  html +=
    '<section class="section">' +
    '<div class="section-head"><p class="section-label">' +
    state.selectedDay +
    (state.selectedDay === todayName ? " &middot; Hari ini" : "") +
    "</p>" +
    '<span class="task-meta" style="margin:0">' +
    (items.length ? items.length + " mata kuliah" : "Kosong") +
    "</span></div>" +
    '<div class="stack">';
  if (items.length === 0) {
    html +=
      '<div class="empty-state"><strong>Tidak ada kelas</strong>Hari ' +
      state.selectedDay +
      " bebas dari jadwal kuliah.</div>";
  }
  items.forEach(function (c) {
    html +=
      '<div class="card interactive schedule-card">' +
      '<div class="schedule-time">' +
      '<span class="start">' +
      fmtTime(c.start) +
      "</span>" +
      '<span class="end">' +
      fmtTime(c.end) +
      "</span></div>" +
      '<div class="flex-1">' +
      '<div class="task-title">' +
      escapeHtml(c.subject) +
      "</div>" +
      '<div class="meta-row">' +
      '<span class="room-chip">' +
      escapeHtml(c.room || "Ruang TBD") +
      "</span>" +
      "<span>" +
      escapeHtml(c.dosen) +
      "</span></div></div>" +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-soft" onclick="editSchedule(' +
          c.id +
          ')">Edit</button>'
        : "") +
      "</div>";
  });
  html += "</div></section>";
  return html;
}

function renderKelas() {
  var toastMsg = state.toast;
  state.toast = "";
  var html =
    '<div class="page-head">' +
    "<h1>Kelas</h1>" +
    '<p class="lead">SI 3A &middot; satu ruang sinkron, tanpa spam chat</p>' +
    "</div>";
  html += renderBanner(toastMsg);

  html +=
    '<div class="card row">' +
    '<div class="row-start" style="align-items:center;min-width:0;flex:1">' +
    '<div class="avatar">' +
    escapeHtml(initialOf(state.profile.name)) +
    "</div>" +
    '<div class="flex-1">' +
    '<div class="task-title">' +
    escapeHtml(state.profile.name) +
    "</div>" +
    '<div class="task-meta">' +
    (state.profile.role === "korti" ? "Korti kelas" : "Mahasiswa") +
    " &middot; 10 anggota</div>" +
    "</div></div>" +
    '<a href="#" class="btn-soft" onclick="resetProfile(event)">Ganti</a>' +
    "</div>";

  html +=
    '<section class="section">' +
    '<div class="section-head"><p class="section-label">Mata kuliah terhubung</p>' +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-text" onclick="state.editingSubjectId=null;location.hash=\'#subjectform\'">+ Tambah</button>'
      : "") +
    '</div><div class="stack">';
  state.subjects.forEach(function (s, i) {
    html +=
      '<div class="card interactive row">' +
      '<div class="row-start" style="align-items:center;min-width:0;flex:1">' +
      '<div class="badge subject-tone-' +
      (i % 5) +
      '">' +
      subjectCode(s.name) +
      "</div>" +
      '<div class="flex-1">' +
      '<div class="task-title">' +
      escapeHtml(s.name) +
      "</div>" +
      '<div class="task-meta">' +
      escapeHtml(s.dosen) +
      "</div></div></div>" +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-soft" onclick="editSubject(' +
          s.id +
          ')">Edit</button>'
        : "") +
      "</div>";
  });
  html += "</div></section>";

  html +=
    '<section class="section">' +
    '<p class="section-label">Pengingat</p>' +
    '<div class="card row">' +
    '<div class="flex-1">' +
    '<div class="task-title" style="font-size:13.5px">Ingatkan sebelum tenggat</div>' +
    '<div class="task-meta">Notifikasi 1 hari sebelum deadline tugas</div>' +
    "</div>" +
    '<button type="button" class="toggle" role="switch" aria-checked="' +
    state.reminder +
    '" aria-label="Pengingat deadline" onclick="toggleReminder()">' +
    '<span class="knob"></span></button></div></section>';

  if (state.profile.role === "mahasiswa") {
    html +=
      '<div class="note">' +
      ICON.lock +
      "<span>Hanya Korti yang bisa menambah atau mengubah dosen, tugas, dan jadwal kelas.</span></div>";
  } else {
    html +=
      '<button type="button" class="btn-primary" onclick="state.editingId=null;location.hash=\'#tambah\'">' +
      ICON.plus +
      "<span>Tambah Tugas</span></button>";
  }
  return html;
}

function renderTambah() {
  if (state.profile.role !== "korti") {
    location.hash = "#kelas";
    return "";
  }
  var editing = state.tasks.find(function (t) {
    return t.id === state.editingId;
  });
  var html =
    '<a href="#tugas" class="back-link">' +
    ICON.back +
    "<span>Kembali ke Tugas</span></a>" +
    '<div class="page-head">' +
    '<div class="page-head-row"><h1>' +
    (editing ? "Edit Tugas" : "Tambah Tugas") +
    '</h1><span class="mode-pill">Mode Korti</span></div>' +
    '<p class="lead">' +
    (editing
      ? "Ubah detail tugas ini. Perubahan langsung tersinkron ke semua akun mahasiswa."
      : "Input sekali, otomatis muncul di semua akun mahasiswa. Pengumpulan tetap lewat LMS kampus.") +
    "</p></div>";

  var subjectOptions = state.subjects
    .map(function (s) {
      return '<option value="' + escapeHtml(s.name) + '"></option>';
    })
    .join("");

  html +=
    '<div class="card">' +
    '<form class="form-stack" onsubmit="saveTask(event)">' +
    '<datalist id="subjectList">' +
    subjectOptions +
    "</datalist>" +
    '<div class="group"><label for="mk">Mata kuliah</label><input id="mk" name="mk" list="subjectList" class="field" type="text" placeholder="Contoh: Basis Data Tingkat Lanjut" required value="' +
    (editing ? escapeHtml(editing.matkul || "") : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<div class="group"><label for="judul">Nama tugas</label><input id="judul" name="judul" class="field" type="text" placeholder="Contoh: Basis Data Pertemuan 4" required value="' +
    (editing ? escapeHtml(editing.subject) : "") +
    '"></div>' +
    '<div class="form-grid">' +
    '<div class="group"><label for="tgl">Tanggal kumpul</label><input id="tgl" name="tgl" class="field" type="date" required value="' +
    (editing ? editing.date : "") +
    '"></div>' +
    '<div class="group"><label for="jam">Jam kumpul</label><input id="jam" name="jam" class="field" type="time" required value="' +
    (editing ? editing.time : "") +
    '"></div></div>' +
    '<div class="group"><label for="link">Link pengumpulan (LMS)</label><input id="link" name="link" class="field" type="url" placeholder="https://lms.kampus.ac.id" value="' +
    (editing ? escapeHtml(editing.link) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger" onclick="deleteTask(' +
        editing.id +
        ')">Hapus Tugas Ini</button>'
      : '<p class="helper-center">Tugas langsung tampil di Beranda &amp; Tugas seluruh anggota SI 3A.</p>') +
    "</form></div>";
  return html;
}

function renderJadwalForm() {
  if (state.profile.role !== "korti") {
    location.hash = "#jadwal";
    return "";
  }
  var editing = state.schedule.find(function (c) {
    return c.id === state.editingScheduleId;
  });
  var opts = DAYS.map(function (d) {
    var sel = editing ? editing.day === d : d === state.selectedDay;
    return (
      '<option value="' +
      d +
      '" ' +
      (sel ? "selected" : "") +
      ">" +
      d +
      "</option>"
    );
  }).join("");

  var html =
    '<a href="#jadwal" class="back-link">' +
    ICON.back +
    "<span>Kembali ke Jadwal</span></a>" +
    '<div class="page-head">' +
    '<div class="page-head-row"><h1>' +
    (editing ? "Ubah Jadwal" : "Tambah Jadwal") +
    '</h1><span class="mode-pill">Mode Korti</span></div>' +
    '<p class="lead">Perubahan langsung tampil di jadwal semua mahasiswa.</p></div>';

  html +=
    '<div class="card">' +
    '<form class="form-stack" onsubmit="saveSchedule(event)">' +
    '<div class="group"><label for="hari">Hari</label><select id="hari" name="hari" class="field">' +
    opts +
    "</select></div>" +
    '<div class="form-grid">' +
    '<div class="group"><label for="mulai">Jam mulai</label><input id="mulai" name="mulai" class="field" type="time" required value="' +
    (editing ? editing.start : "") +
    '"></div>' +
    '<div class="group"><label for="selesai">Jam selesai</label><input id="selesai" name="selesai" class="field" type="time" required value="' +
    (editing ? editing.end : "") +
    '"></div></div>' +
    '<div class="group"><label for="mk">Mata kuliah</label><input id="mk" name="mk" class="field" type="text" required placeholder="Contoh: Basis Data Tingkat Lanjut" value="' +
    (editing ? escapeHtml(editing.subject) : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<div class="group"><label for="ruang">Ruang / keterangan</label><input id="ruang" name="ruang" class="field" type="text" placeholder="Contoh: R305/GS atau Google Meet" value="' +
    (editing ? escapeHtml(editing.room) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger" onclick="deleteSchedule(' +
        editing.id +
        ')">Hapus Jadwal Ini</button>'
      : "") +
    "</form></div>";
  return html;
}

function renderSubjectForm() {
  if (state.profile.role !== "korti") {
    location.hash = "#kelas";
    return "";
  }
  var editing = state.subjects.find(function (s) {
    return s.id === state.editingSubjectId;
  });
  var html =
    '<a href="#kelas" class="back-link">' +
    ICON.back +
    "<span>Kembali ke Kelas</span></a>" +
    '<div class="page-head">' +
    '<div class="page-head-row"><h1>' +
    (editing ? "Edit Mata Kuliah" : "Tambah Mata Kuliah") +
    '</h1><span class="mode-pill">Mode Korti</span></div>' +
    '<p class="lead">Kode dan warna badge dibuat otomatis dari nama mata kuliah.</p></div>';

  if (editing) {
    var editingIdx = state.subjects.indexOf(editing);
    var toneIdx = editingIdx >= 0 ? editingIdx % 5 : 0;
    html +=
      '<div class="card row-start" style="align-items:center">' +
      '<div class="badge subject-tone-' +
      toneIdx +
      '">' +
      subjectCode(editing.name) +
      "</div>" +
      '<div class="task-meta" style="margin:0">Pratinjau badge mata kuliah saat ini</div></div>';
  }

  html +=
    '<div class="card">' +
    '<form class="form-stack" onsubmit="saveSubject(event)">' +
    '<div class="group"><label for="mk">Nama mata kuliah</label><input id="mk" name="mk" class="field" type="text" required placeholder="Contoh: Basis Data Tingkat Lanjut" value="' +
    (editing ? escapeHtml(editing.name) : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger" onclick="deleteSubject(' +
        editing.id +
        ')">Hapus Mata Kuliah Ini</button>'
      : "") +
    "</form></div>";
  return html;
}

var VIEWS = {
  beranda: renderBeranda,
  tugas: renderTugas,
  jadwal: renderJadwal,
  kelas: renderKelas,
  tambah: renderTambah,
  jadwalform: renderJadwalForm,
  subjectform: renderSubjectForm,
};

function render() {
  var topbar = document.querySelector(".topbar");
  var bottomnav = document.getElementById("bottomnav");
  var content = document.getElementById("content");

  if (!state.profile) {
    topbar.style.display = "none";
    bottomnav.style.display = "none";
    bottomnav.innerHTML = "";
    content.innerHTML = renderOnboarding();
    return;
  }

  topbar.style.display = "flex";
  bottomnav.style.display = "flex";
  var hash = (location.hash || "#beranda").replace("#", "");
  if (!VIEWS[hash]) hash = "beranda";
  document.getElementById("roleBadge").textContent =
    state.profile.role === "korti" ? "Korti" : "Mahasiswa";

  var animate = hash !== lastRenderedHash;
  lastRenderedHash = hash;
  content.innerHTML = animate
    ? '<div class="view-enter">' + VIEWS[hash]() + "</div>"
    : VIEWS[hash]();
  bottomnav.innerHTML = renderNav(hash);
  if (hash !== "kelas") state.toast = "";
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", function () {
  if (!location.hash) location.hash = "#beranda";
  render();
});
