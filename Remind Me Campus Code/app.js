var ICON = {
  home: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>',
  tugas:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  jadwal:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  kelas:
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 2.5-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14c2.8.4 4.5 2.4 4.5 6"/></svg>',
  lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  plus: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
};
var SUBJECT_COLORS = ["#2F5233", "#B06A1E", "#5B7A52", "#3E4A39", "#7A5A33"];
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
  return d.toISOString().slice(0, 10);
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
  render();
}
function resetProfile(ev) {
  ev.preventDefault();
  state.profile = null;
  save();
  render();
}
function radioOption(name, value, title, desc, checked) {
  return (
    '<label class="card" style="display:flex;gap:12px;align-items:flex-start;cursor:pointer">' +
    '<input type="radio" name="' +
    name +
    '" value="' +
    value +
    '" ' +
    (checked ? "checked" : "") +
    ' style="margin-top:3px;accent-color:var(--primary)">' +
    '<span><span style="display:block;font-weight:700;font-size:14px">' +
    title +
    "</span>" +
    '<span style="display:block;font-size:12px;color:var(--muted);margin-top:2px">' +
    desc +
    "</span></span></label>"
  );
}
function renderOnboarding() {
  return (
    '<div style="padding-top:30px;display:flex;flex-direction:column;gap:18px">' +
    '<div style="text-align:center"><div style="font-size:26px;font-weight:700">RemindMe Campus</div>' +
    '<p class="lead" style="margin-top:4px">Kenalan dulu yuk, biar tampilannya pas buat kamu</p></div>' +
    '<form onsubmit="submitOnboarding(event)" style="display:flex;flex-direction:column;gap:16px">' +
    '<div class="group"><label for="obName">Nama kamu</label><input id="obName" name="obName" class="field" type="text" placeholder="Contoh: Tana" required></div>' +
    '<div class="group"><label>Kamu di kelas ini sebagai</label>' +
    '<div style="display:flex;flex-direction:column;gap:10px;margin-top:6px">' +
    radioOption(
      "obRole",
      "mahasiswa",
      "Mahasiswa",
      "Lihat jadwal & tugas, centang progres sendiri",
      true,
    ) +
    radioOption(
      "obRole",
      "korti",
      "Korti",
      "Bisa tambah, ubah & hapus tugas untuk satu kelas",
      false,
    ) +
    "</div></div>" +
    '<button type="submit" class="btn-primary">Mulai</button>' +
    "</form>" +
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
  if (n === 0) return "Hari ini, " + task.time;
  if (n === 1) return "Besok, " + task.time;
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
  return (
    (name || "")
      .trim()
      .split(/\s+/)
      .map(function (w) {
        return w.charAt(0).toUpperCase();
      })
      .join("")
      .slice(0, 5) || "??"
  );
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
  var subject = f.mk.value,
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

function renderNav(active) {
  var items = [
    ["beranda", "Beranda", "home"],
    ["tugas", "Tugas", "tugas"],
    ["jadwal", "Jadwal", "jadwal"],
    ["kelas", "Kelas", "kelas"],
  ];
  return items
    .map(function (it) {
      var cls = it[0] === active ? "active" : "";
      var cur = it[0] === active ? ' aria-current="page"' : "";
      return (
        '<a href="#' +
        it[0] +
        '" class="' +
        cls +
        '"' +
        cur +
        ">" +
        ICON[it[2]] +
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
    "<h1>Hai, " +
    escapeHtml(state.profile.name) +
    '</h1><p class="lead">' +
    todayName +
    " &middot; Kelas SI 3A</p>";
  if (nearest) {
    html +=
      '<div class="urgent"><div class="tag">' +
      deadlineLabel(nearest) +
      "</div>" +
      '<div class="task-title">' +
      escapeHtml(nearest.subject) +
      "</div>" +
      '<div class="task-meta">Dikumpulkan via LMS &middot; ' +
      escapeHtml(nearest.dosen) +
      "</div></div>";
  } else {
    html += '<div class="banner">Semua tugas sudah selesai. Mantap!</div>';
  }
  html += '<div><p class="section-label">Kelas berikutnya</p>';
  if (nextClass) {
    html +=
      '<div class="card row"><div><div class="task-title">' +
      escapeHtml(nextClass.subject) +
      "</div>" +
      '<div class="task-meta">' +
      nextClass.room +
      " &middot; " +
      escapeHtml(nextClass.dosen) +
      "</div></div>" +
      '<div style="font-weight:700;color:var(--primary)">' +
      fmtTime(nextClass.start) +
      "</div></div>";
  } else {
    html +=
      '<div class="card task-meta">Tidak ada jadwal kelas hari ini.</div>';
  }
  html += "</div>";
  html +=
    '<div><p class="section-label">Tugas terdekat</p><div style="display:flex;flex-direction:column;gap:10px">';
  if (pending.length === 0) {
    html += '<div class="card task-meta">Tidak ada tugas yang tertunda.</div>';
  }
  pending.slice(0, 3).forEach(function (t) {
    html +=
      '<div class="card row"><div><div class="task-title">' +
      escapeHtml(t.subject) +
      "</div>" +
      '<div class="task-meta">' +
      escapeHtml(t.dosen) +
      "</div></div>" +
      '<div class="task-meta" style="font-weight:700">' +
      deadlineLabel(t) +
      "</div></div>";
  });
  html += "</div></div>";
  return html;
}

function renderTugas() {
  var tasks = state.tasks.slice().sort(function (a, b) {
    return daysLeft(a.date) - daysLeft(b.date);
  });
  var done = tasks.filter(function (t) {
    return t.done;
  }).length;
  var pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  var filtered = tasks.filter(function (t) {
    if (state.filter === "belum") return !t.done;
    if (state.filter === "selesai") return t.done;
    return true;
  });
  var toastMsg = state.toast;
  state.toast = "";
  var html =
    '<h1>Tugas</h1><p class="lead">Centang tugas yang sudah dikumpulkan lewat LMS</p>';
  if (toastMsg) {
    html += '<div class="banner">' + escapeHtml(toastMsg) + "</div>";
  }
  html +=
    '<div class="card"><div class="row" style="font-size:13px;color:var(--muted)">' +
    '<span>Progres</span><span style="font-weight:700;color:var(--ink)">' +
    done +
    " dari " +
    tasks.length +
    " selesai (" +
    pct +
    "%)</span></div>" +
    '<div class="progressbar"><div style="width:' +
    pct +
    '%"></div></div></div>';
  html +=
    '<div class="chips">' +
    ["semua", "belum", "selesai"]
      .map(function (f) {
        var label =
          f === "semua" ? "Semua" : f === "belum" ? "Belum" : "Selesai";
        return (
          '<button type="button" class="chip ' +
          (state.filter === f ? "active" : "") +
          '" onclick="setFilter(\'' +
          f +
          "')\">" +
          label +
          "</button>"
        );
      })
      .join("") +
    "</div>";
  html += '<div style="display:flex;flex-direction:column;gap:10px">';
  if (filtered.length === 0) {
    html +=
      '<div class="card task-meta">Tidak ada tugas di kategori ini.</div>';
  }
  filtered.forEach(function (t) {
    var urgent = !t.done && daysLeft(t.date) <= 1;
    html +=
      '<div class="card taskcard">' +
      '<input type="checkbox" ' +
      (t.done ? "checked" : "") +
      ' aria-label="Tandai selesai: ' +
      escapeHtml(t.subject) +
      '" onchange="toggleTask(' +
      t.id +
      ')">' +
      '<div style="flex:1">' +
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
      (t.done ? "ok" : urgent ? "soon" : "ok") +
      '">' +
      (t.done ? "Sudah dikumpulkan" : deadlineLabel(t)) +
      "</span>" +
      '<span style="display:flex;gap:14px;align-items:center">' +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-text" onclick="editTask(' +
          t.id +
          ')">Edit</button>'
        : "") +
      '<a class="link" href="' +
      encodeURI(t.link) +
      '" target="_blank" rel="noopener">Buka link LMS &#8599;</a>' +
      "</span></div></div></div>";
  });
  html += "</div>";
  return html;
}

function renderJadwal() {
  var toastMsg = state.toast;
  state.toast = "";
  var html =
    '<div style="display:flex;align-items:center;gap:8px"><h1 style="margin:0">Jadwal</h1>' +
    (state.profile.role === "korti"
      ? '<span style="font-size:11px;font-weight:700;color:var(--primary);background:var(--ok-bg);padding:3px 10px;border-radius:999px">MODE KORTI</span>'
      : "") +
    '</div><p class="lead">Jadwal kuliah SI 3A diatur oleh Korti</p>';
  if (toastMsg) {
    html += '<div class="banner">' + escapeHtml(toastMsg) + "</div>";
  }
  if (state.profile.role === "korti") {
    html +=
      '<button type="button" class="btn-primary" onclick="state.editingScheduleId=null;location.hash=\'#jadwalform\'" style="display:flex;align-items:center;justify-content:center;gap:6px">' +
      ICON.plus +
      " Tambah / Ubah Jadwal</button>";
  }
  html +=
    '<div class="daychips">' +
    DAYS.map(function (d) {
      return (
        '<button type="button" class="daychip ' +
        (state.selectedDay === d ? "active" : "") +
        '" onclick="setDay(\'' +
        d +
        "')\">" +
        '<div class="d">' +
        d.slice(0, 3).toUpperCase() +
        '</div><div class="n">&nbsp;</div></button>'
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
    '<div><p class="section-label">' +
    state.selectedDay +
    '</p><div style="display:flex;flex-direction:column;gap:10px">';
  if (items.length === 0) {
    html +=
      '<div class="card task-meta">Tidak ada jadwal kelas hari ini.</div>';
  }
  items.forEach(function (c) {
    html +=
      '<div class="card" style="display:flex;gap:12px;align-items:flex-start">' +
      '<div style="font-weight:700;color:var(--primary);min-width:76px;font-size:13px">' +
      fmtTime(c.start) +
      "&ndash;" +
      fmtTime(c.end) +
      "</div>" +
      '<div style="flex:1"><div class="task-title">' +
      escapeHtml(c.subject) +
      "</div>" +
      '<div class="task-meta">' +
      escapeHtml(c.room) +
      " &middot; " +
      escapeHtml(c.dosen) +
      "</div></div>" +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-text" onclick="editSchedule(' +
          c.id +
          ')">Edit</button>'
        : "") +
      "</div>";
  });
  html += "</div></div>";
  return html;
}

function renderKelas() {
  var toastMsg = state.toast;
  state.toast = "";
  var html =
    '<h1>Kelas</h1><p class="lead">SI 3A &middot; satu ruang sinkron, tanpa spam chat</p>';
  if (toastMsg) {
    html += '<div class="banner">' + escapeHtml(toastMsg) + "</div>";
  }
  html +=
    '<div class="card row"><div><div class="task-title">' +
    escapeHtml(state.profile.name) +
    " &middot; " +
    (state.profile.role === "korti" ? "Korti kelas" : "Mahasiswa") +
    "</div>" +
    '<div class="task-meta">10 anggota kelas &middot; <a href="#" class="link" onclick="resetProfile(event)">ganti profil</a></div></div>' +
    ICON.lock +
    "</div>";
  html +=
    '<div><div class="row" style="margin-bottom:8px"><p class="section-label" style="margin:0">Mata kuliah terhubung</p>' +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-text" onclick="state.editingSubjectId=null;location.hash=\'#subjectform\'">+ Tambah</button>'
      : "") +
    '</div><div style="display:flex;flex-direction:column;gap:10px">';
  state.subjects.forEach(function (s, i) {
    html +=
      '<div class="card" style="display:flex;gap:12px;align-items:center">' +
      '<div class="badge" style="background:' +
      SUBJECT_COLORS[i % SUBJECT_COLORS.length] +
      '">' +
      subjectCode(s.name) +
      "</div>" +
      '<div style="flex:1"><div class="task-title">' +
      escapeHtml(s.name) +
      '</div><div class="task-meta">' +
      escapeHtml(s.dosen) +
      "</div></div>" +
      (state.profile.role === "korti"
        ? '<button type="button" class="btn-text" onclick="editSubject(' +
          s.id +
          ')">Edit</button>'
        : "") +
      "</div>";
  });
  html += "</div></div>";
  html +=
    '<div><p class="section-label">Pengingat</p><div class="card row">' +
    '<span style="font-size:13px;font-weight:600">Ingatkan 1 hari sebelum deadline</span>' +
    '<button type="button" class="toggle" style="background:' +
    (state.reminder ? "var(--primary)" : "var(--line)") +
    '" ' +
    'role="switch" aria-checked="' +
    state.reminder +
    '" aria-label="Pengingat deadline" onclick="toggleReminder()">' +
    '<span class="knob" style="left:' +
    (state.reminder ? "21px" : "3px") +
    '"></span></button></div></div>';
  if (state.profile.role === "mahasiswa") {
    html +=
      '<div class="note">' +
      ICON.lock +
      "<span>Hanya Korti yang bisa menambah atau mengubah dosen, tugas, dan jadwal.</span></div>";
  } else {
    html +=
      '<button type="button" class="btn-primary" onclick="state.editingId=null;location.hash=\'#tambah\'" style="display:flex;align-items:center;justify-content:center;gap:6px">' +
      ICON.plus +
      " Tambah Tugas</button>";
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
    '<div style="display:flex;align-items:center;gap:8px">' +
    '<h1 style="margin:0">' +
    (editing ? "Edit Tugas" : "Tambah Tugas") +
    "</h1>" +
    '<span style="font-size:11px;font-weight:700;color:var(--primary);background:var(--ok-bg);padding:3px 10px;border-radius:999px">Mode Korti</span></div>' +
    '<p class="lead">' +
    (editing
      ? "Ubah detail tugas ini, perubahan otomatis tersinkron ke semua akun mahasiswa."
      : "Input sekali, otomatis muncul di semua akun mahasiswa. Pengumpulan tugas tetap lewat LMS kampus — bukan lewat aplikasi ini.") +
    "</p>";
  html +=
    '<form onsubmit="saveTask(event)">' +
    '<div class="group"><label for="mk">Mata Kuliah</label><input id="mk" name="mk" class="field" type="text" placeholder="Contoh: Basis Data Tingkat Lanjut" required value="' +
    (editing ? escapeHtml(editing.matkul || "") : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama Dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<div class="group"><label for="judul">Nama Tugas</label><input id="judul" name="judul" class="field" type="text" placeholder="Contoh: Basis Data Pertemuan 4" required value="' +
    (editing ? escapeHtml(editing.subject) : "") +
    '"></div>' +
    '<div class="group" style="display:flex;gap:12px">' +
    '<div style="flex:1"><label for="tgl">Tanggal Pengumpulan</label><input id="tgl" name="tgl" class="field" type="date" required value="' +
    (editing ? editing.date : "") +
    '"></div>' +
    '<div style="flex:1"><label for="jam">Jam Pengumpulan</label><input id="jam" name="jam" class="field" type="time" required value="' +
    (editing ? editing.time : "") +
    '"></div></div>' +
    '<div class="group"><label for="link">Link Pengumpulan (LMS)</label><input id="link" name="link" class="field" type="url" placeholder="https://lms.kampus.ac.id" value="' +
    (editing ? escapeHtml(editing.link) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-text" style="display:block;margin:14px auto 0;color:var(--warn)" onclick="deleteTask(' +
        editing.id +
        ')">Hapus Tugas Ini</button>'
      : "") +
    '<p class="lead" style="text-align:center;margin-top:10px">' +
    (editing
      ? ""
      : "Tugas langsung tampil di Beranda &amp; Tugas seluruh anggota SI 3A") +
    "</p>" +
    "</form>";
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
    '<div style="display:flex;align-items:center;gap:8px">' +
    '<h1 style="margin:0">' +
    (editing ? "Ubah Jadwal" : "Tambah Jadwal") +
    "</h1>" +
    '<span style="font-size:11px;font-weight:700;color:var(--primary);background:var(--ok-bg);padding:3px 10px;border-radius:999px">Mode Korti</span></div>' +
    '<p class="lead">Perubahan langsung tampil di jadwal semua mahasiswa.</p>';
  html +=
    '<form onsubmit="saveSchedule(event)">' +
    '<div class="group"><label for="hari">Hari</label><select id="hari" name="hari" class="field">' +
    opts +
    "</select></div>" +
    '<div class="group" style="display:flex;gap:12px">' +
    '<div style="flex:1"><label for="mulai">Jam Mulai</label><input id="mulai" name="mulai" class="field" type="time" required value="' +
    (editing ? editing.start : "") +
    '"></div>' +
    '<div style="flex:1"><label for="selesai">Jam Selesai</label><input id="selesai" name="selesai" class="field" type="time" required value="' +
    (editing ? editing.end : "") +
    '"></div></div>' +
    '<div class="group"><label for="mk">Mata Kuliah</label><input id="mk" name="mk" class="field" type="text" required placeholder="Contoh: Basis Data Tingkat Lanjut" value="' +
    (editing ? escapeHtml(editing.subject) : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama Dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<div class="group"><label for="ruang">Ruang / Keterangan</label><input id="ruang" name="ruang" class="field" type="text" placeholder="Contoh: R305/GS atau Online via Google Meet" value="' +
    (editing ? escapeHtml(editing.room) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-text" style="display:block;margin:14px auto 0;color:var(--warn)" onclick="deleteSchedule(' +
        editing.id +
        ')">Hapus Jadwal Ini</button>'
      : "") +
    "</form>";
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
    '<div style="display:flex;align-items:center;gap:8px">' +
    '<h1 style="margin:0">' +
    (editing ? "Edit Mata Kuliah" : "Tambah Mata Kuliah") +
    "</h1>" +
    '<span style="font-size:11px;font-weight:700;color:var(--primary);background:var(--ok-bg);padding:3px 10px;border-radius:999px">Mode Korti</span></div>' +
    '<p class="lead">Kode & warna badge dibuat otomatis dari nama mata kuliah.</p>';
  if (editing) {
    html +=
      '<div class="card" style="display:flex;gap:14px;align-items:center;margin-bottom:4px">' +
      '<div class="badge" style="background:var(--primary)">' +
      subjectCode(editing.name) +
      "</div>" +
      '<div class="task-meta">Pratinjau badge saat ini</div></div>';
  }
  html +=
    '<form onsubmit="saveSubject(event)">' +
    '<div class="group"><label for="mk">Nama Mata Kuliah</label><input id="mk" name="mk" class="field" type="text" required placeholder="Contoh: Basis Data Tingkat Lanjut" value="' +
    (editing ? escapeHtml(editing.name) : "") +
    '"></div>' +
    '<div class="group"><label for="dosen">Nama Dosen</label><input id="dosen" name="dosen" class="field" type="text" placeholder="Contoh: Dr. Ari" value="' +
    (editing ? escapeHtml(editing.dosen) : "") +
    '"></div>' +
    '<button type="submit" class="btn-primary">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-text" style="display:block;margin:14px auto 0;color:var(--warn)" onclick="deleteSubject(' +
        editing.id +
        ')">Hapus Mata Kuliah Ini</button>'
      : "") +
    "</form>";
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
  if (!state.profile) {
    document.querySelector(".topbar").style.display = "none";
    document.getElementById("bottomnav").innerHTML = "";
    document.getElementById("content").innerHTML = renderOnboarding();
    return;
  }
  document.querySelector(".topbar").style.display = "flex";
  var hash = (location.hash || "#beranda").replace("#", "");
  if (!VIEWS[hash]) hash = "beranda";
  document.getElementById("roleBadge").textContent =
    state.profile.role === "korti" ? "Korti" : "Mahasiswa";
  var content = document.getElementById("content");
  content.innerHTML = VIEWS[hash]();
  document.getElementById("bottomnav").innerHTML = renderNav(hash);
  if (hash !== "kelas") state.toast = "";
}

window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", function () {
  if (!location.hash) location.hash = "#beranda";
  render();
});
