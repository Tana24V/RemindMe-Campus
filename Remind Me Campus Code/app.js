var ICON = {
  cap: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5"/></svg>',
  home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19V9.5"/></svg>',
  tugas:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/></svg>',
  jadwal:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3.5v3M16 3.5v3"/></svg>',
  kelas:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5c0-3 2.4-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/><circle cx="16.8" cy="9.5" r="2.3"/><path d="M15.8 14.3c2.4.3 4.2 2 4.7 5.2"/></svg>',
  lock: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8.5 11V7.5a3.5 3.5 0 0 1 7 0V11"/></svg>',
  bell: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
  plus: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  checkCircle:
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.4 2.4 4.8-5"/></svg>',
  back: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  external:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>',
  heroGeo:
    '<svg class="hero-geo" viewBox="0 0 120 120" fill="none" aria-hidden="true"><g transform="rotate(45 60 60)"><rect x="26" y="10" width="76" height="76" stroke="#ffffff" stroke-width="14"/><rect x="8" y="34" width="66" height="66" stroke="#ffffff" stroke-width="10" opacity="0.55"/></g></svg>',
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
var MONTH_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
];
var MONTH_LONG = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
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

function todayDateHeader() {
  var now = new Date();
  return (
    DAY_NAMES[now.getDay()] +
    ", " +
    now.getDate() +
    " " +
    MONTH_SHORT[now.getMonth()]
  );
}

function currentMonthYear() {
  var now = new Date();
  return MONTH_LONG[now.getMonth()] + " " + now.getFullYear();
}

function weekDates() {
  var now = new Date();
  now.setHours(0, 0, 0, 0);
  var jsDay = now.getDay(); // 0=Sun..6=Sat
  var mondayOffset = jsDay === 0 ? -6 : 1 - jsDay;
  var monday = new Date(now);
  monday.setDate(now.getDate() + mondayOffset);
  return DAYS.map(function (name, i) {
    var d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return {
      key: name,
      short: name.slice(0, 3),
      num: d.getDate(),
      isToday: d.getTime() === now.getTime(),
    };
  });
}

var state;
try {
  var saved = localStorage.getItem("rmc_state_v1");
  state = saved ? JSON.parse(saved) : defaultState();
} catch (e) {
  state = defaultState();
}
if (!state.schedule) state.schedule = defaultState().schedule;
if (state.editingScheduleId === undefined) state.editingScheduleId = null;
if (!state.subjects) state.subjects = defaultState().subjects;
if (state.editingSubjectId === undefined) state.editingSubjectId = null;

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

function goScheduleDay(day) {
  state.selectedDay = day;
  location.hash = "#jadwal";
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

function subjectTone(name) {
  var key = (name || "").toLowerCase().trim();
  var idx = state.subjects.findIndex(function (s) {
    return s.name.toLowerCase().trim() === key;
  });
  if (idx >= 0) return idx % 5;
  var hash = 0;
  for (var i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) % 5;
  }
  return Math.abs(hash) % 5;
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

function progressRing(done, total, size) {
  size = size || 50;
  var stroke = 4.5;
  var r = (size - stroke) / 2;
  var c = 2 * Math.PI * r;
  var pct = total ? done / total : 0;
  var offset = c * (1 - pct);
  return (
    '<div class="ring-wrap" style="width:' +
    size +
    "px;height:" +
    size +
    'px">' +
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 ' +
    size +
    " " +
    size +
    '" aria-hidden="true">' +
    '<circle class="ring-bg" cx="' +
    size / 2 +
    '" cy="' +
    size / 2 +
    '" r="' +
    r +
    '" fill="none" stroke-width="' +
    stroke +
    '"/>' +
    '<circle class="ring-fg" cx="' +
    size / 2 +
    '" cy="' +
    size / 2 +
    '" r="' +
    r +
    '" fill="none" stroke-width="' +
    stroke +
    '" stroke-linecap="round" stroke-dasharray="' +
    c +
    '" stroke-dashoffset="' +
    offset +
    '"/>' +
    "</svg>" +
    '<span class="ring-label">' +
    Math.round(pct * 100) +
    "%</span>" +
    "</div>"
  );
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
  if (!judul || !date || !time) return;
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
  if (!subject || !start || !end) return;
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
  if (!name) return;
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

function radioOption(name, value, title, desc, checked) {
  return (
    '<label class="role-option fx-btn">' +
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
    "</span>" +
    '<span class="role-check">' +
    ICON.check +
    "</span>" +
    "</label>"
  );
}

function renderOnboarding() {
  return (
    '<div class="onboarding view-enter">' +
    '<div class="ob-hero">' +
    '<div class="ob-logo">' +
    ICON.cap +
    "</div>" +
    '<span class="ob-chip">Kelas SI 3A &middot; Sinkron Otomatis</span>' +
    "<h1>Satu tempat tenang untuk kuliahmu</h1>" +
    "<p>Pantau tenggat LMS, jadwal harian, dan info kelas tanpa tenggelam di grup chat.</p>" +
    "</div>" +
    '<div class="card ob-card">' +
    '<form class="form-stack" onsubmit="submitOnboarding(event)">' +
    '<div class="group">' +
    '<label for="obName">Nama panggilan</label>' +
    '<input id="obName" name="obName" class="field" type="text" placeholder="Contoh: Tana" autocomplete="given-name" required>' +
    "</div>" +
    '<div class="group">' +
    "<label>Peran di kelas</label>" +
    '<div class="role-list">' +
    radioOption(
      "obRole",
      "mahasiswa",
      "Mahasiswa",
      "Lihat jadwal & tandai progres sendiri",
      true,
    ) +
    radioOption(
      "obRole",
      "korti",
      "Korti Kelas",
      "Kelola jadwal, mata kuliah & tugas satu kelas",
      false,
    ) +
    "</div></div>" +
    '<button type="submit" class="btn-primary fx-btn">Masuk ke Beranda</button>' +
    "</form></div></div>"
  );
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
        '" class="nav-item fx-btn' +
        (isAct ? " active" : "") +
        '"' +
        (isAct ? ' aria-current="page"' : ' aria-label="' + it[1] + '"') +
        ">" +
        ICON[it[2]] +
        (isAct ? "<span>" + it[1] + "</span>" : "") +
        "</a>"
      );
    })
    .join("");
}

function renderBeranda() {
  var allTasks = state.tasks.slice();
  var pending = allTasks
    .filter(function (t) {
      return !t.done;
    })
    .sort(function (a, b) {
      return daysLeft(a.date) - daysLeft(b.date);
    });
  var doneCount = allTasks.length - pending.length;
  var hero = pending[0];

  var todayIdx = new Date().getDay();
  var todayName = DAY_NAMES[todayIdx];
  var tomorrowName = DAY_NAMES[(todayIdx + 1) % 7];

  var classesToday = state.schedule
    .filter(function (c) {
      return c.day === todayName;
    })
    .sort(function (a, b) {
      return a.start < b.start ? -1 : 1;
    });
  var classesTomorrow = state.schedule
    .filter(function (c) {
      return c.day === tomorrowName;
    })
    .sort(function (a, b) {
      return a.start < b.start ? -1 : 1;
    });

  // Choose stat focus: today if there are classes today, otherwise tomorrow
  var focusLabel = classesToday.length ? "Hari ini" : "Besok &middot; " + tomorrowName;
  var focusDay = classesToday.length ? todayName : tomorrowName;
  var focusList = classesToday.length ? classesToday : classesTomorrow;

  // Choose mini-timeline agenda: today -> tomorrow -> nearest day with classes
  var agendaDay = focusDay;
  var agendaList = focusList;
  if (agendaList.length === 0) {
    for (var offset = 2; offset < 7; offset++) {
      var probeName = DAY_NAMES[(todayIdx + offset) % 7];
      var found = state.schedule
        .filter(function (c) {
          return c.day === probeName;
        })
        .sort(function (a, b) {
          return a.start < b.start ? -1 : 1;
        });
      if (found.length) {
        agendaDay = probeName;
        agendaList = found;
        break;
      }
    }
  }

  var html =
    '<div class="page-head">' +
    "<div>" +
    '<p class="page-head-sub">' +
    todayDateHeader() +
    " &middot; SI 3A</p>" +
    "<h1>Hai, " +
    escapeHtml(state.profile.name) +
    "</h1></div>" +
    '<div class="head-right">' +
    (state.profile.role === "korti"
      ? '<span class="mode-pill">Korti</span>'
      : "") +
    progressRing(doneCount, allTasks.length, 50) +
    "</div></div>";

  if (hero) {
    html +=
      '<div class="hero-card">' +
      ICON.heroGeo +
      '<div class="hero-top">' +
      '<span class="hero-badge"><span class="hero-dot" aria-hidden="true"></span>' +
      deadlineLabel(hero) +
      "</span>" +
      '<span class="hero-subject">' +
      escapeHtml(hero.matkul || hero.subject) +
      "</span></div>" +
      '<div class="hero-body">' +
      '<h2 class="hero-title">' +
      escapeHtml(hero.subject) +
      "</h2>" +
      '<p class="hero-meta">' +
      escapeHtml(hero.dosen) +
      " &middot; Kumpul via LMS</p></div>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn-hero-primary fx-btn" onclick="toggleTask(' +
      hero.id +
      ')">' +
      ICON.check +
      "<span>Tandai selesai</span></button>" +
      '<a class="btn-hero-ghost fx-btn" href="' +
      encodeURI(hero.link) +
      '" target="_blank" rel="noopener">LMS ' +
      ICON.external +
      "</a></div></div>";
  } else {
    html +=
      '<div class="card empty-state"><strong>Semua tugas selesai</strong>Waktunya istirahat sebentar.</div>';
  }

  html +=
    '<div class="stats-grid">' +
    '<button type="button" class="card card-interactive stat-card fx-btn" onclick="location.hash=\'#tugas\'">' +
    '<span class="stat-label">Tugas aktif</span>' +
    '<span class="stat-num">' +
    pending.length +
    "</span>" +
    '<span class="stat-sub">' +
    doneCount +
    " sudah selesai</span></button>" +
    '<button type="button" class="card card-interactive stat-card fx-btn" onclick="goScheduleDay(\'' +
    agendaDay +
    "')\">" +
    '<span class="stat-label">' +
    (agendaList.length && agendaDay !== focusDay ? agendaDay : focusLabel) +
    "</span>" +
    '<span class="stat-num">' +
    agendaList.length +
    "</span>" +
    '<span class="stat-sub">' +
    (agendaList.length
      ? "Mulai jam " + fmtTime(agendaList[0].start)
      : "Tidak ada kelas") +
    "</span></button></div>";

  html +=
    '<section class="section">' +
    '<div class="section-head">' +
    '<h3 class="section-title">Agenda terdekat</h3>' +
    '<a href="#jadwal" class="link fx-btn">Lihat semua</a></div>';

  if (agendaList.length) {
    html += '<div class="mini-timeline">';
    agendaList.slice(0, 3).forEach(function (c) {
      var tone = subjectTone(c.subject);
      html +=
        '<div class="mini-item tone-' +
        tone +
        '">' +
        '<span class="mini-dot tone-dot" aria-hidden="true"></span>' +
        '<div class="card card-interactive row">' +
        '<div class="flex-1">' +
        '<div class="item-title">' +
        escapeHtml(c.subject) +
        "</div>" +
        '<div class="item-meta">' +
        agendaDay +
        " &middot; " +
        escapeHtml(c.room || "Ruang TBD") +
        "</div></div>" +
        '<span class="time-tag tone-pill">' +
        fmtTime(c.start) +
        "</span></div></div>";
    });
    html += "</div>";
  } else {
    html +=
      '<div class="empty-state"><strong>Belum ada jadwal</strong>Tambahkan jadwal kelas untuk melihat agenda.</div>';
  }
  html += "</section>";
  return html;
}

function renderTugas() {
  var tasks = state.tasks.slice().sort(function (a, b) {
    return daysLeft(a.date) - daysLeft(b.date);
  });
  var doneCount = tasks.filter(function (t) {
    return t.done;
  }).length;
  var activeCount = tasks.length - doneCount;
  var filtered = tasks.filter(function (t) {
    if (state.filter === "belum") return !t.done;
    if (state.filter === "selesai") return t.done;
    return true;
  });
  var toastMsg = state.toast;
  state.toast = "";

  var html =
    '<div class="page-head">' +
    "<div>" +
    '<div class="page-head-row"><h1>Tugas</h1>' +
    (state.profile.role === "korti"
      ? '<span class="mode-pill">Mode Korti</span>'
      : "") +
    "</div>" +
    '<p class="page-head-desc">Pengumpulan tetap lewat LMS kampus</p></div>' +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-pill fx-btn" onclick="state.editingId=null;location.hash=\'#tambah\'">' +
        ICON.plus +
        "<span>Tambah</span></button>"
      : "") +
    "</div>";

  html += renderBanner(toastMsg);

  html +=
    '<div class="card row" style="gap:16px;justify-content:flex-start">' +
    progressRing(doneCount, tasks.length, 54) +
    '<div class="flex-1">' +
    '<div class="item-title">' +
    doneCount +
    " dari " +
    tasks.length +
    " tugas selesai</div>" +
    '<div class="item-meta">' +
    (doneCount === tasks.length && tasks.length > 0
      ? "Keren, semua sudah terkumpul!"
      : "Yuk bereskan satu per satu.") +
    "</div></div></div>";

  var tabs = [
    ["semua", "Semua", tasks.length],
    ["belum", "Aktif", activeCount],
    ["selesai", "Selesai", doneCount],
  ];
  html +=
    '<div class="segmented" role="tablist" aria-label="Filter tugas">' +
    tabs
      .map(function (it) {
        var active = state.filter === it[0];
        return (
          '<button type="button" role="tab" aria-selected="' +
          active +
          '" class="seg-btn fx-btn' +
          (active ? " active" : "") +
          '" onclick="setFilter(\'' +
          it[0] +
          "')\">" +
          "<span>" +
          it[1] +
          '</span><span class="seg-count">' +
          it[2] +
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
    var labelMatkul = t.matkul || t.subject;
    var tone = subjectTone(labelMatkul);
    html +=
      '<div class="card card-interactive task-card' +
      (t.done ? " is-done" : "") +
      '">' +
      '<button type="button" class="check-btn fx-btn' +
      (t.done ? " is-checked" : "") +
      '" aria-label="Tandai selesai: ' +
      escapeHtml(t.subject) +
      '" aria-pressed="' +
      t.done +
      '" onclick="toggleTask(' +
      t.id +
      ')">' +
      ICON.check +
      "</button>" +
      '<div class="flex-1">' +
      '<div class="task-top">' +
      '<span class="tag-subject tone-' +
      tone +
      ' tone-pill">' +
      escapeHtml(labelMatkul) +
      "</span>" +
      '<span class="due-text' +
      (urgent ? " is-soon" : "") +
      '">' +
      (t.done ? "Selesai" : deadlineLabel(t)) +
      "</span></div>" +
      '<div class="item-title' +
      (t.done ? " is-done" : "") +
      '">' +
      escapeHtml(t.subject) +
      "</div>" +
      '<div class="task-foot">' +
      "<span>" +
      escapeHtml(t.dosen) +
      "</span>" +
      '<span class="task-actions">' +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-soft fx-btn" onclick="editTask(' +
          t.id +
          ')">Edit</button>'
        : "") +
      '<a class="link fx-btn" href="' +
      encodeURI(t.link) +
      '" target="_blank" rel="noopener">LMS ' +
      ICON.external +
      "</a></span></div></div></div>";
  });
  html += "</div>";
  return html;
}

function renderJadwal() {
  var toastMsg = state.toast;
  state.toast = "";
  var week = weekDates();

  var html =
    '<div class="page-head">' +
    "<div>" +
    '<div class="page-head-row"><h1>Jadwal</h1>' +
    (state.profile.role === "korti"
      ? '<span class="mode-pill">Mode Korti</span>'
      : "") +
    "</div>" +
    '<p class="page-head-desc">' +
    currentMonthYear() +
    " &middot; SI 3A</p></div>" +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-pill fx-btn" onclick="state.editingScheduleId=null;location.hash=\'#jadwalform\'">' +
        ICON.plus +
        "<span>Atur</span></button>"
      : "") +
    "</div>";

  html += renderBanner(toastMsg);

  html +=
    '<div class="week-strip" role="tablist" aria-label="Pilih hari">' +
    week
      .map(function (d) {
        var active = state.selectedDay === d.key;
        var hasClass = state.schedule.some(function (c) {
          return c.day === d.key;
        });
        return (
          '<button type="button" role="tab" aria-selected="' +
          active +
          '" class="day-btn fx-btn' +
          (active ? " active" : "") +
          (d.isToday ? " is-today" : "") +
          '" onclick="setDay(\'' +
          d.key +
          "')\">" +
          '<span class="day-short">' +
          d.short +
          "</span>" +
          '<span class="day-num">' +
          d.num +
          "</span>" +
          '<span class="day-dot-slot">' +
          (hasClass ? '<span class="day-dot" aria-hidden="true"></span>' : "") +
          "</span></button>"
        );
      })
      .join("") +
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
    '<div class="section-head">' +
    '<h3 class="section-title">' +
    state.selectedDay +
    "</h3>" +
    '<span class="item-meta" style="margin:0">' +
    (items.length ? items.length + " sesi kuliah" : "Hari bebas") +
    "</span></div>";

  if (items.length) {
    html += '<div class="stack">';
    items.forEach(function (c) {
      var tone = subjectTone(c.subject);
      html +=
        '<div class="schedule-row">' +
        '<div class="schedule-hours">' +
        '<span class="start">' +
        fmtTime(c.start) +
        "</span>" +
        '<span class="end">' +
        fmtTime(c.end) +
        "</span></div>" +
        '<div class="schedule-block tone-' +
        tone +
        '">' +
        '<div class="schedule-block-head">' +
        '<div class="schedule-block-title">' +
        escapeHtml(c.subject) +
        "</div>" +
        (state.profile.role === "korti"
          ? '<button type="button" class="btn-block-edit fx-btn" onclick="editSchedule(' +
            c.id +
            ')">Edit</button>'
          : "") +
        "</div>" +
        '<div class="schedule-block-meta">' +
        '<span class="room-chip">' +
        escapeHtml(c.room || "Ruang TBD") +
        "</span>" +
        "<span>" +
        escapeHtml(c.dosen) +
        "</span></div></div></div>";
    });
    html += "</div>";
  } else {
    html +=
      '<div class="empty-state"><strong>Tidak ada jadwal kelas</strong>Gunakan hari ' +
      state.selectedDay +
      " untuk istirahat atau cicil tugas.</div>";
  }
  html += "</section>";
  return html;
}

function renderKelas() {
  var toastMsg = state.toast;
  state.toast = "";
  var html =
    '<div class="page-head">' +
    "<div><h1>Kelas</h1>" +
    '<p class="page-head-desc">SI 3A &middot; 10 anggota tersinkron</p></div></div>';

  html += renderBanner(toastMsg);

  html +=
    '<div class="card row">' +
    '<div class="row" style="justify-content:flex-start;flex:1;min-width:0">' +
    '<div class="avatar">' +
    escapeHtml(initialOf(state.profile.name)) +
    "</div>" +
    '<div class="flex-1">' +
    '<div class="item-title">' +
    escapeHtml(state.profile.name) +
    "</div>" +
    '<div class="item-meta">' +
    (state.profile.role === "korti"
      ? "Korti kelas SI 3A"
      : "Mahasiswa SI 3A") +
    "</div></div></div>" +
    '<a href="#" class="btn-soft fx-btn" onclick="resetProfile(event)">Ganti</a></div>';

  html +=
    '<section class="section">' +
    '<div class="section-head">' +
    '<h3 class="section-title">Mata kuliah</h3>' +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-text fx-btn" onclick="state.editingSubjectId=null;location.hash=\'#subjectform\'">+ Tambah</button>'
      : "") +
    '</div><div class="stack">';

  state.subjects.forEach(function (s, i) {
    var tone = i % 5;
    var relatedCount = state.tasks.filter(function (t) {
      if (t.done) return false;
      var mk = (t.matkul || t.subject || "").toLowerCase().trim();
      return mk === s.name.toLowerCase().trim();
    }).length;
    html +=
      '<div class="card card-interactive row">' +
      '<div class="row" style="justify-content:flex-start;flex:1;min-width:0">' +
      '<div class="subject-badge tone-' +
      tone +
      ' tone-pill">' +
      subjectCode(s.name) +
      "</div>" +
      '<div class="flex-1">' +
      '<div class="item-title">' +
      escapeHtml(s.name) +
      "</div>" +
      '<div class="item-meta">' +
      escapeHtml(s.dosen) +
      "</div></div></div>" +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-soft fx-btn" onclick="editSubject(' +
          s.id +
          ')">Edit</button>'
        : relatedCount
          ? '<span class="task-count-chip">' + relatedCount + " tugas</span>"
          : "") +
      "</div>";
  });
  html += "</div></section>";

  html +=
    '<div class="card settings-card">' +
    '<div class="settings-row">' +
    '<div class="row" style="justify-content:flex-start;flex:1;min-width:0">' +
    '<span class="settings-icon">' +
    ICON.bell +
    "</span>" +
    '<div class="flex-1">' +
    '<div class="item-title">Pengingat H-1</div>' +
    '<div class="item-meta">Notifikasi sehari sebelum tenggat</div></div></div>' +
    '<button type="button" class="toggle" role="switch" aria-checked="' +
    state.reminder +
    '" aria-label="Pengingat deadline" onclick="toggleReminder()">' +
    '<span class="knob"></span></button></div>' +
    '<div class="settings-foot">' +
    "<span>Status sinkronisasi kelas</span>" +
    "<strong>Aktif</strong></div></div>";

  if (state.profile.role === "mahasiswa") {
    html +=
      '<div class="note">' +
      ICON.lock +
      "<span>Hanya Korti yang bisa menambah atau mengubah dosen, tugas, dan jadwal kelas.</span></div>";
  } else {
    html +=
      '<button type="button" class="btn-primary fx-btn" onclick="state.editingId=null;location.hash=\'#tambah\'">' +
      ICON.plus +
      "<span>Tambah Tugas Baru</span></button>";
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
  var subjectOptions = state.subjects
    .map(function (s) {
      return '<option value="' + escapeHtml(s.name) + '"></option>';
    })
    .join("");

  return (
    '<a href="#tugas" class="back-link fx-btn">' +
    ICON.back +
    "<span>Kembali ke Tugas</span></a>" +
    '<div class="page-head"><div>' +
    '<div class="page-head-row"><h1>' +
    (editing ? "Edit Tugas" : "Tambah Tugas") +
    '</h1><span class="mode-pill">Mode Korti</span></div>' +
    '<p class="page-head-desc">' +
    (editing
      ? "Perubahan otomatis tersinkron ke semua akun mahasiswa."
      : "Input sekali, otomatis tampil di seluruh akun mahasiswa. Pengumpulan tetap di LMS.") +
    "</p></div></div>" +
    '<div class="card"><form class="form-stack" onsubmit="saveTask(event)">' +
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
    '<button type="submit" class="btn-primary fx-btn">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger fx-btn" onclick="deleteTask(' +
        editing.id +
        ')">Hapus Tugas Ini</button>'
      : '<p class="helper-center">Tugas langsung tampil di Beranda &amp; Tugas anggota SI 3A.</p>') +
    "</form></div>"
  );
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

  return (
    '<a href="#jadwal" class="back-link fx-btn">' +
    ICON.back +
    "<span>Kembali ke Jadwal</span></a>" +
    '<div class="page-head"><div>' +
    '<div class="page-head-row"><h1>' +
    (editing ? "Ubah Jadwal" : "Tambah Jadwal") +
    '</h1><span class="mode-pill">Mode Korti</span></div>' +
    '<p class="page-head-desc">Perubahan langsung tampil di jadwal semua mahasiswa.</p></div></div>' +
    '<div class="card"><form class="form-stack" onsubmit="saveSchedule(event)">' +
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
    '<button type="submit" class="btn-primary fx-btn">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger fx-btn" onclick="deleteSchedule(' +
        editing.id +
        ')">Hapus Jadwal Ini</button>'
      : "") +
    "</form></div>"
  );
}

function renderSubjectForm() {
  if (state.profile.role !== "korti") {
    location.hash = "#kelas";
    return "";
  }
  var editing = state.subjects.find(function (s) {
    return s.id === state.editingSubjectId;
  });
  var tone = editing ? Math.max(0, state.subjects.indexOf(editing)) % 5 : 0;

  return (
    '<a href="#kelas" class="back-link fx-btn">' +
    ICON.back +
    "<span>Kembali ke Kelas</span></a>" +
    '<div class="page-head"><div>' +
    '<div class="page-head-row"><h1>' +
    (editing ? "Edit Mata Kuliah" : "Tambah Mata Kuliah") +
    '</h1><span class="mode-pill">Mode Korti</span></div>' +
    '<p class="page-head-desc">Kode dan warna badge dibuat otomatis dari nama mata kuliah.</p></div></div>' +
    (editing
      ? '<div class="card row" style="justify-content:flex-start">' +
        '<div class="subject-badge tone-' +
        tone +
        ' tone-pill">' +
        subjectCode(editing.name) +
        "</div>" +
        '<div class="item-meta" style="margin:0">Pratinjau badge mata kuliah saat ini</div></div>'
      : "") +
    '<div class="card"><form class="form-stack" onsubmit="saveSubject(event)">' +
    '<div class="group"><label for="mk">Nama mata kuliah</label><input id="mk" name="mk" class="field" type="text" required placeholder="Contoh: Basis Data Tingkat Lanjut" value="' +
    (editing ? escapeHtml(editing.name) : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary fx-btn">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger fx-btn" onclick="deleteSubject(' +
        editing.id +
        ')">Hapus Mata Kuliah Ini</button>'
      : "") +
    "</form></div>"
  );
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
  var decorLayer = document.getElementById("decorLayer");
  var navWrap = document.getElementById("navWrap");
  var navFade = document.getElementById("navFade");
  var bottomnav = document.getElementById("bottomnav");
  var content = document.getElementById("content");

  if (!state.profile) {
    decorLayer.classList.add("is-onboarding");
    content.classList.add("is-onboarding");
    navWrap.style.display = "none";
    navFade.style.display = "none";
    bottomnav.innerHTML = "";
    content.innerHTML = renderOnboarding();
    return;
  }

  decorLayer.classList.remove("is-onboarding");
  content.classList.remove("is-onboarding");
  navWrap.style.display = "block";
  navFade.style.display = "block";

  var hash = (location.hash || "#beranda").replace("#", "");
  if (!VIEWS[hash]) hash = "beranda";

  var animate = hash !== lastRenderedHash;
  lastRenderedHash = hash;
  content.innerHTML =
    '<div class="view-stack' +
    (animate ? " view-enter" : "") +
    '">' +
    VIEWS[hash]() +
    "</div>";
  bottomnav.innerHTML = renderNav(hash);
  if (hash !== "kelas") state.toast = "";
}

/* Smooth tactile click ripple for buttons, tabs, nav pills & role cards */
document.addEventListener(
  "pointerdown",
  function (ev) {
    if (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    var target = ev.target.closest(".fx-btn");
    if (!target) return;
    var rect = target.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height) * 0.9;
    var wave = document.createElement("span");
    wave.className = "ripple-wave";
    wave.style.width = size + "px";
    wave.style.height = size + "px";
    wave.style.left = ev.clientX - rect.left - size / 2 + "px";
    wave.style.top = ev.clientY - rect.top - size / 2 + "px";
    target.appendChild(wave);
    setTimeout(function () {
      if (wave.parentNode) wave.parentNode.removeChild(wave);
    }, 600);
  },
  { passive: true },
);

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", function () {
  if (!location.hash) location.hash = "#beranda";
  render();
});
