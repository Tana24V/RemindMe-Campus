var ICON = {
  cap: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5"/></svg>',
  home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19V9.5"/></svg>',
  tugas:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 8.5h6M9 12.5h6M9 16.5h3.5"/></svg>',
  jadwal:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3.5v3M16 3.5v3"/></svg>',
  kelas:
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5c0-3 2.4-5.2 5.5-5.2s5.5 2.2 5.5 5.2"/><circle cx="16.8" cy="9.5" r="2.3"/><path d="M15.8 14.3c2.4.3 4.2 2 4.7 5.2"/></svg>',
  settings:
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 2.94-.08-.02a1.7 1.7 0 0 0-1.72.53l-.05.06h-3.4l-.05-.07a1.7 1.7 0 0 0-1.72-.52l-.08.02-1.7-2.94.06-.06A1.7 1.7 0 0 0 9.7 15l-.02-.08-2.94-1.7.02-.08a1.7 1.7 0 0 0-.53-1.72l-.06-.05v-3.4l.07-.05a1.7 1.7 0 0 0 .52-1.72l-.02-.08 2.94-1.7.06.06a1.7 1.7 0 0 0 1.88.34l.08-.02 1.7-2.94.08.02a1.7 1.7 0 0 0 1.72-.53l.05-.06h3.4l.05.07a1.7 1.7 0 0 0 1.72.52l.08-.02 1.7 2.94-.06.06A1.7 1.7 0 0 0 21.3 7l.02.08 2.94 1.7-.02.08a1.7 1.7 0 0 0 .53 1.72l.06.05v3.4l-.07.05a1.7 1.7 0 0 0-.52 1.72z" transform="translate(-2.3 -2.3) scale(.88)"/></svg>',
  profile: '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="7.5" r="4"/><path d="M3.5 21a8.5 8.5 0 0 1 17 0z"/></svg>',
  eye: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.5"/></svg>',
  eyeOff: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.6 6.2A10.8 10.8 0 0 1 12 6c5.5 0 9 6 9 6a16 16 0 0 1-3.4 3.8"/><path d="M6.6 6.6C4.2 8 3 12 3 12s3.5 6 9 6a10.4 10.4 0 0 0 3.4-.6"/><path d="m9.9 9.9a3 3 0 0 0 4.2 4.2"/><path d="m3 3 18 18"/></svg>',
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.3 15.1A8.5 8.5 0 0 1 8.9 3.7 8.7 8.7 0 1 0 20.3 15.1Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>',
  autoTheme: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M12 7v4m-2-2h4"/></svg>',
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
  calendarAdd:
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3.5v3M16 3.5v3M12 13v4.5M9.75 15.25h4.5"/></svg>',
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
var authRequired = false;
var authMode = "login";
var authPendingEmail = "";
var authVerifyType = "recovery";
var isRecoveryMode = false;
var rememberMe = false;
var authStateListenerBound = false;
var REMEMBER_ME_KEY = "rmc_remember_me";
var REMEMBER_EMAIL_KEY = "rmc_remember_email";
var supabaseSessionActive = false;
var authError = "";
var authNotice = "";
var authLoading = false;
var authSlow = false;
var authTimedOut = false;
var localDemoOnboarding = false;
var profileNameDraft = null;
var profileNameFeedback = "";
var profileNameFeedbackType = "";
var currentTheme = "dark";
var accountEmail = "";
var membershipStatus = null;
var membershipRole = null;
var pendingMembers = [];
var pendingMembersLoaded = false;
var pendingMembersLoading = false;
var pendingMembersError = "";
var pendingActionUserId = null;
var classMembersModalOpen = false;
var classMembers = [];
var classMembersLoading = false;
var classMembersLoaded = false;
var classMembersError = "";
var expiredTasksModalOpen = false;
var activeCardDetail = null;
var calendarFallbackUrl = "";
var CALENDAR_FALLBACK_NOTICE = "Jika kalender tidak terbuka, salin tautannya.";
var oldDoneExpanded = false;
var notificationModalOpen = false;
var notifications = [];
var notificationsLoading = false;
var notificationsLoaded = false;
var notificationsError = "";
var notificationFilter = "all";
var remoteSyncInFlight = false;
var ptrActive = false;
var lastRemoteSyncAt = 0;
var isInitialLoading = false;
var mutationInFlight = false;

function isFormHash(hash) {
  return hash === "tambah" || hash === "jadwalform" || hash === "subjectform" || hash === "pengaturan";
}

async function refreshRemoteState(options) {
  options = options || {};
  if (
    remoteSyncInFlight ||
    isRecoveryMode ||
    !window.RMCDB ||
    !RMCDB.isConfigured() ||
    authRequired ||
    !supabaseSessionActive
  ) return false;
  var now = Date.now();
  if (!options.force && now - lastRemoteSyncAt < 15000) return false;
  var currentHash = (location.hash || "#beranda").replace("#", "");
  if (options.skipOnForms && isFormHash(currentHash)) return false;

  remoteSyncInFlight = true;
  try {
    var remote = await RMCDB.sync();
    lastRemoteSyncAt = Date.now();
    applyRemoteState(remote, { skipNotifications: true });
    if (!isFormHash((location.hash || "#beranda").replace("#", ""))) {
      render();
    }
  } catch (error) {
    var syncMsg = error && error.message
      ? error.message
      : "Data kelas belum dapat disinkronkan dari server.";
    console.warn("Sinkronisasi data utama gagal.", error);
    if (!options.silentOnError && !isFormHash((location.hash || "#beranda").replace("#", ""))) {
      state.toast = syncMsg;
      render();
    }
    return false;
  } finally {
    remoteSyncInFlight = false;
  }

  // Refresh notifications independently so notification errors never mask main sync.
  refreshNotifications({ skipRender: isFormHash((location.hash || "#beranda").replace("#", "")) });
  return true;
}

async function refreshNotifications(options) {
  options = options || {};
  if (!window.RMCDB || !RMCDB.isConfigured() || membershipStatus !== "approved") return;
  try {
    notifications = await RMCDB.listNotifications();
    notificationsLoaded = true;
    notificationsError = "";
  } catch (error) {
    notificationsError = error && error.message
      ? error.message
      : "Notifikasi belum dapat dimuat.";
    console.warn("Notifikasi belum dapat dimuat.", error);
  }
  if (!options.skipRender && !isFormHash((location.hash || "#beranda").replace("#", ""))) {
    render();
  }
}

async function openNotifications() {
  if (notificationModalOpen) return;
  var trigger = document.querySelector(".notification-bell");
  transitionSharedElement(
    trigger,
    function () { return document.querySelector(".notifications-modal"); },
    function () {
      notificationModalOpen = true;
      notificationFilter = "all";
      notificationsLoading = true;
      notificationsLoaded = false;
      notificationsError = "";
    },
    false,
  );
  try {
    if (!window.RMCDB || !RMCDB.isConfigured()) {
      throw new Error("Notifikasi memerlukan koneksi Supabase.");
    }
    notifications = await RMCDB.listNotifications();
    notificationsLoaded = true;
  } catch (error) {
    notificationsError = error && error.message
      ? error.message
      : "Notifikasi belum dapat dimuat.";
  } finally {
    notificationsLoading = false;
    if (notificationModalOpen) render();
  }
}

function closeNotifications(afterClose) {
  if (!notificationModalOpen) return;
  var modal = document.querySelector(".notifications-modal");
  transitionSharedElement(
    modal,
    function () { return document.querySelector(".notification-bell"); },
    function () { notificationModalOpen = false; },
    true,
    afterClose,
  );
}

function setNotificationFilter(filter) {
  notificationFilter = filter === "unread" ? "unread" : "all";
  render();
}

async function markAllNotificationsRead() {
  var unreadIds = notifications.filter(function (item) { return item.unread; })
    .map(function (item) { return item.notification.id; });
  if (!unreadIds.length) return;
  try {
    await RMCDB.markNotificationsRead(unreadIds);
    notifications.forEach(function (item) { item.unread = false; });
    notificationsError = "";
  } catch (error) {
    notificationsError = error && error.message
      ? error.message
      : "Notifikasi belum dapat ditandai sudah dibaca.";
  }
  render();
}

async function openNotification(itemId) {
  var item = notifications.find(function (entry) {
    return String(entry.notification.id) === String(itemId);
  });
  if (!item) return;
  if (item.unread) {
    try {
      await RMCDB.markNotificationsRead([item.notification.id]);
      item.unread = false;
    } catch (error) {
      console.warn("Notifikasi belum dapat ditandai sudah dibaca.", error);
    }
  }
  var page = String(item.notification.target_page || "").replace(/^#/, "");
  closeNotifications(function () {
    if (VIEWS[page]) location.hash = "#" + page;
  });
}

function notificationDate(value) {
  var date = new Date(value);
  if (isNaN(date.getTime())) return "";
  var seconds = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000));
  if (seconds < 60) return "Baru saja";
  if (seconds < 3600) return Math.floor(seconds / 60) + " menit lalu";
  if (seconds < 86400) return Math.floor(seconds / 3600) + " jam lalu";
  if (seconds < 604800) return Math.floor(seconds / 86400) + " hari lalu";
  return date.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

function renderNotificationSkeleton() {
  var card =
    '<div class="notification-skeleton-card" aria-hidden="true">' +
    '<span class="skeleton notification-skeleton-dot"></span>' +
    '<div class="notification-skeleton-copy">' +
    '<span class="skeleton skeleton-line notification-skeleton-title"></span>' +
    '<span class="skeleton skeleton-line notification-skeleton-body"></span>' +
    '<span class="skeleton skeleton-line notification-skeleton-meta"></span>' +
    "</div></div>";
  return (
    '<div class="notifications-skeleton" role="status" aria-busy="true" aria-label="Memuat notifikasi">' +
    card +
    card +
    card +
    "</div>"
  );
}

function renderNotificationModal() {
  if (!notificationModalOpen) return "";
  var unreadCount = notifications.filter(function (item) { return item.unread; }).length;
  var body = renderNotificationSkeleton();
  if (!notificationsLoading && notificationsError) {
    body = '<div class="empty-state" role="alert">' + escapeHtml(notificationsError) + '</div>';
  } else if (!notificationsLoading && notificationsLoaded && !notifications.length) {
    body = '<div class="empty-state">Belum ada notifikasi</div>';
  } else if (!notificationsLoading && notificationsLoaded) {
    var visible = notifications.filter(function (item) {
      return notificationFilter !== "unread" || item.unread;
    });
    body = visible.length
      ? '<div class="notifications-list">' + visible.map(function (entry) {
          var item = entry.notification;
          return '<button type="button" class="notification-item' + (entry.unread ? ' is-unread' : '') + '" onclick="openNotification(' + escapeHtml(JSON.stringify(item.id)) + ')">' +
            (entry.unread ? '<span class="notification-dot" aria-label="Belum dibaca"></span>' : '<span class="notification-dot is-read" aria-hidden="true"></span>') +
            '<span class="notification-item-copy"><strong>' + escapeHtml(item.title || "Notifikasi") + '</strong><span>' + escapeHtml(item.body || "") + '</span><small>' + escapeHtml(notificationDate(item.created_at)) + '</small></span></button>';
        }).join("") + '</div>'
      : '<div class="empty-state">Tidak ada notifikasi belum dibaca</div>';
  }
  return '<div class="class-members-backdrop notification-backdrop" role="presentation" onclick="if(event.target===this)closeNotifications()">' +
    '<section class="class-members-modal notifications-modal" role="dialog" aria-modal="true" aria-labelledby="notificationsTitle"' +
    (notificationsLoading ? ' aria-busy="true"' : '') +
    ' tabindex="-1">' +
    '<div class="class-members-modal-head"><div><h2 id="notificationsTitle">Notifikasi</h2><p>' + unreadCount + ' belum dibaca</p></div>' +
    '<button type="button" class="modal-close" aria-label="Tutup" onclick="closeNotifications()">&times;</button></div>' +
    '<div class="notifications-toolbar"><div class="notification-filters" role="tablist" aria-label="Filter notifikasi">' +
    '<button type="button" role="tab" aria-selected="' + (notificationFilter === "all") + '" class="notification-filter' + (notificationFilter === "all" ? ' is-active' : '') + '" onclick="setNotificationFilter(\'all\')">Semua</button>' +
    '<button type="button" role="tab" aria-selected="' + (notificationFilter === "unread") + '" class="notification-filter' + (notificationFilter === "unread" ? ' is-active' : '') + '" onclick="setNotificationFilter(\'unread\')">Belum dibaca</button></div>' +
    '<button type="button" class="btn-text mark-all-read"' + (unreadCount ? '' : ' disabled') + ' onclick="markAllNotificationsRead()">Tandai semua dibaca</button></div>' +
    body + '<div class="class-members-modal-actions"><button type="button" class="btn-soft fx-btn" onclick="closeNotifications()">Tutup</button></div>' +
    '</section></div>';
}

function findSharedElement(key, className) {
  var elements = document.querySelectorAll("[data-shared-key]");
  for (var i = 0; i < elements.length; i++) {
    if (
      elements[i].getAttribute("data-shared-key") === key &&
      (!className || elements[i].classList.contains(className))
    ) return elements[i];
  }
  return null;
}

function transitionTransform(fromRect, toRect) {
  var scaleX = fromRect.width ? toRect.width / fromRect.width : 1;
  var scaleY = fromRect.height ? toRect.height / fromRect.height : 1;
  return "translate3d(" +
    (toRect.left - fromRect.left) +
    "px, " +
    (toRect.top - fromRect.top) +
    "px, 0) scale(" +
    scaleX +
    ", " +
    scaleY +
    ")";
}

function focusTransitionTarget(target) {
  if (!target || typeof target.focus !== "function") return;
  var focusTarget = target.classList.contains("class-members-modal")
    ? target.querySelector(".modal-close") || target
    : target;
  focusTarget.focus();
}

function transitionSharedElement(source, targetResolver, update, isClosing, afterRender) {
  var reducedMotion = prefersReducedMotion();
  var canUseViewTransition =
    !reducedMotion && typeof document.startViewTransition === "function";
  if (canUseViewTransition) {
    if (source) source.style.viewTransitionName = "shared-ui-element";
    try {
      var transition = document.startViewTransition(function () {
        update();
        render();
        var target = targetResolver();
        if (target) target.style.viewTransitionName = "shared-ui-element";
        focusTransitionTarget(target);
        if (afterRender) afterRender();
      });
      var clearNames = function () {
        var named = document.querySelectorAll(
          '[style*="view-transition-name: shared-ui-element"]',
        );
        for (var i = 0; i < named.length; i++) {
          named[i].style.viewTransitionName = "";
        }
      };
      transition.finished.then(clearNames, clearNames);
      return;
    } catch (error) {
      console.warn("View Transition tidak dapat dijalankan; memakai fallback.", error);
      if (source) source.style.viewTransitionName = "";
    }
  }

  if (isClosing && !reducedMotion && source && source.animate) {
    var destination = targetResolver();
    var sourceRect = source.getBoundingClientRect();
    var destinationRect = destination && destination.getBoundingClientRect();
    var closeAnimations = [];
    if (destinationRect) {
      closeAnimations.push(source.animate(
        [
          { transform: "none", transformOrigin: "top left", opacity: 1 },
          {
            transform: transitionTransform(sourceRect, destinationRect),
            transformOrigin: "top left",
            opacity: 0.72,
          },
        ],
        { duration: 340, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)" },
      ));
    } else {
      closeAnimations.push(source.animate(
        [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(0.96)", opacity: 0 }],
        { duration: 220, easing: "ease-in" },
      ));
    }
    var closingBackdrop = source.closest(".class-members-backdrop");
    if (closingBackdrop && closingBackdrop.animate) {
      closeAnimations.push(closingBackdrop.animate(
        [{ opacity: 1 }, { opacity: 0 }],
        { duration: 220, easing: "ease-in" },
      ));
    }
    Promise.all(closeAnimations.map(function (animation) {
      return animation.finished.catch(function () { return null; });
    })).then(function () {
      update();
      render();
      focusTransitionTarget(targetResolver());
      if (afterRender) afterRender();
    });
    return;
  }

  var sourceRect = source && source.getBoundingClientRect();
  update();
  render();
  var target = targetResolver();
  if (!reducedMotion && target && target.animate) {
    var targetRect = target.getBoundingClientRect();
    target.animate(
      sourceRect
        ? [
            {
              transform: transitionTransform(targetRect, sourceRect),
              transformOrigin: "top left",
              opacity: 0.72,
            },
            { transform: "none", transformOrigin: "top left", opacity: 1 },
          ]
        : [
            { transform: "scale(0.96)", opacity: 0 },
            { transform: "scale(1)", opacity: 1 },
          ],
      { duration: 340, easing: "cubic-bezier(0.2, 0.75, 0.25, 1)" },
    );
    var openingBackdrop = target.closest(".class-members-backdrop");
    if (openingBackdrop && openingBackdrop.animate) {
      openingBackdrop.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 220, easing: "ease-out" },
      );
    }
  }
  focusTransitionTarget(target);
  if (afterRender) afterRender();
}

function renderCardDetailModal() {
  if (!activeCardDetail) return "";
  var isTask = activeCardDetail.type === "task";
  var item = isTask
    ? state.tasks.find(function (task) {
        return String(task.id) === String(activeCardDetail.id);
      })
    : state.schedule.find(function (schedule) {
        return String(schedule.id) === String(activeCardDetail.id);
      });
  var key = (isTask ? "task-" : "sched-") + String(activeCardDetail.id);
  var title = isTask ? "Detail Tugas" : "Detail Kelas";
  var titleId = isTask ? "taskDetailTitle" : "scheduleDetailTitle";
  var body;
  if (!item) {
    body = '<p class="detail-empty" role="status">Detail tidak lagi tersedia.</p>';
  } else if (isTask) {
    var taskLink = sanitizeHttpUrl(item.link);
    var description = String(item.description || item.desc || item.details || "").trim();
    body =
      '<dl class="detail-fields">' +
      '<div><dt>Mata kuliah</dt><dd>' + escapeHtml(item.matkul || item.subject || "—") + "</dd></div>" +
      '<div><dt>Dosen</dt><dd>' + escapeHtml(item.dosen || "Belum ditentukan") + "</dd></div>" +
      '<div><dt>Tenggat</dt><dd>' + escapeHtml(formatShortDate(item.date)) +
      (item.time ? " · " + escapeHtml(fmtTime(item.time)) : "") + "</dd></div>" +
      '<div class="detail-field-wide"><dt>Deskripsi</dt><dd>' +
      escapeHtml(description || "Deskripsi belum tersedia.") + "</dd></div></dl>" +
      (taskLink
        ? '<a class="detail-external-link" href="' + escapeHtml(taskLink) +
          '" target="_blank" rel="noopener noreferrer">Link ' + ICON.external + "</a>"
        : '<p class="detail-empty">Link pengumpulan belum tersedia.</p>');
  } else {
    var room = String(item.room || "").trim();
    var roomLink = sanitizeHttpUrl(room);
    var notes = String(item.notes || item.note || item.description || "").trim();
    body =
      '<dl class="detail-fields">' +
      '<div><dt>Jam</dt><dd>' + escapeHtml(fmtTime(item.start)) + "–" + escapeHtml(fmtTime(item.end)) + "</dd></div>" +
      '<div><dt>Mata kuliah</dt><dd>' + escapeHtml(item.subject || "—") + "</dd></div>" +
      '<div><dt>Dosen</dt><dd>' + escapeHtml(item.dosen || "Belum ditentukan") + "</dd></div>" +
      '<div><dt>Ruang / link Meet</dt><dd>' +
      (roomLink
        ? '<a href="' + escapeHtml(roomLink) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(room) + " " + ICON.external + "</a>"
        : escapeHtml(room || "Belum ditentukan")) +
      "</dd></div>" +
      (notes
        ? '<div class="detail-field-wide"><dt>Catatan</dt><dd>' +
          escapeHtml(notes) + "</dd></div>"
        : "") +
      "</dl>";
  }

  return (
    '<div class="class-members-backdrop detail-backdrop" role="presentation" onclick="if(event.target===this)closeCardDetail()">' +
    '<section class="class-members-modal detail-modal ' +
    (isTask ? "task-detail-modal" : "schedule-detail-modal") +
    '" role="dialog" aria-modal="true" aria-labelledby="' + titleId +
    '" tabindex="-1" data-shared-key="' + escapeHtml(key) + '">' +
    '<div class="class-members-modal-head"><div><h2 id="' + titleId + '">' +
    title + "</h2><p>Informasi read-only</p></div>" +
    '<button type="button" class="modal-close" aria-label="Tutup ' +
    title.toLowerCase() + '" onclick="closeCardDetail()">&times;</button></div>' +
    '<div class="detail-modal-body">' +
    (item
      ? '<h3 class="detail-primary-title">' +
        escapeHtml(item.subject || item.title || item.matkul || "Kelas") + "</h3>" +
        (isTask
          ? ""
          : '<p class="detail-date">' + escapeHtml(formatShortDate(activeCardDetail.dateStr)) + "</p>")
      : "") +
    body +
    "</div></section></div>"
  );
}

function activateCardDetail(ev, card) {
  if (ev.target !== card || (ev.key !== "Enter" && ev.key !== " ")) return;
  ev.preventDefault();
  if (card.dataset.taskId) {
    openTaskDetail(card.dataset.taskId, ev);
  } else if (card.dataset.scheduleId) {
    openScheduleDetail(card.dataset.scheduleId, card.dataset.scheduleDate, ev);
  }
}

function isNestedCardAction(ev) {
  return Boolean(
    ev &&
      ev.target &&
      ev.target.closest &&
      ev.target.closest("a, button, input, select, textarea"),
  );
}

function handleTaskCardClick(id, ev) {
  if (!state.profile || activeCardDetail || isNestedCardAction(ev)) return;
  openTaskDetail(id, ev);
}

function activateTaskCard(ev, card) {
  if (ev.target !== card || (ev.key !== "Enter" && ev.key !== " ")) return;
  ev.preventDefault();
  handleTaskCardClick(card.dataset.taskId, ev);
}

function openTaskDetail(id, ev) {
  if (!state.profile || activeCardDetail) return;
  if (ev && ev.type === "click" && isNestedCardAction(ev)) return;
  var task = state.tasks.find(function (item) {
    return String(item.id) === String(id);
  });
  if (!task) return;
  var key = "task-" + String(task.id);
  var source = ev && ev.currentTarget
    ? ev.currentTarget
    : findSharedElement(key, "task-detail-source");
  transitionSharedElement(
    source,
    function () { return findSharedElement(key, "task-detail-modal"); },
    function () { activeCardDetail = { type: "task", id: task.id }; },
    false,
  );
}

function openScheduleDetail(id, dateStr, ev) {
  if (activeCardDetail || (ev && ev.type === "click" && isNestedCardAction(ev))) return;
  var schedule = state.schedule.find(function (item) {
    return String(item.id) === String(id);
  });
  if (!schedule) return;
  var key = "sched-" + String(schedule.id);
  var source = ev && ev.currentTarget
    ? ev.currentTarget
    : findSharedElement(key, "schedule-detail-source");
  transitionSharedElement(
    source,
    function () { return findSharedElement(key, "schedule-detail-modal"); },
    function () {
      activeCardDetail = {
        type: "schedule",
        id: schedule.id,
        dateStr: dateStr,
      };
    },
    false,
  );
}

function closeCardDetail() {
  if (!activeCardDetail) return;
  var detail = activeCardDetail;
  var isTask = detail.type === "task";
  var key = (isTask ? "task-" : "sched-") + String(detail.id);
  var source = document.querySelector(
    isTask ? ".task-detail-modal" : ".schedule-detail-modal",
  );
  transitionSharedElement(
    source,
    function () {
      return findSharedElement(
        key,
        isTask ? "task-detail-source" : "schedule-detail-source",
      );
    },
    function () { activeCardDetail = null; },
    true,
  );
}

function renderNotificationButton() {
  var unreadCount = notifications.filter(function (item) { return item.unread; }).length;
  return '<button type="button" class="settings-shortcut notification-bell fx-btn" aria-label="Notifikasi' +
    (unreadCount ? ', ' + unreadCount + ' belum dibaca' : '') + '" title="Notifikasi" onclick="openNotifications()">' +
    ICON.bell + (unreadCount ? '<span class="notification-badge">' + (unreadCount > 99 ? '99+' : unreadCount) + '</span>' : '') + '</button>';
}

async function publishInAppNotification(input) {
  if (!window.RMCDB || !RMCDB.isConfigured()) return;
  try {
    await RMCDB.createNotification(input);
    await refreshNotifications({ skipRender: true });
  } catch (error) {
    console.warn("Notifikasi belum dapat dipublikasikan.", error);
  }
}

async function openClassMembers() {
  classMembersModalOpen = true;
  classMembers = [];
  classMembersLoading = true;
  classMembersLoaded = false;
  classMembersError = "";
  render();
  try {
    if (!window.RMCDB || !RMCDB.isConfigured()) {
      throw new Error("Daftar anggota memerlukan koneksi Supabase.");
    }
    classMembers = await RMCDB.listApprovedMembers();
    classMembersLoaded = true;
  } catch (error) {
    classMembersError = error && error.message
      ? error.message
      : "Daftar anggota belum dapat dimuat.";
  } finally {
    classMembersLoading = false;
    if (classMembersModalOpen) render();
  }
}

function closeClassMembers() {
  classMembersModalOpen = false;
  render();
}

function renderClassMembersSkeleton() {
  var row =
    '<div class="class-member-skeleton-row" aria-hidden="true">' +
    '<span class="skeleton class-member-skeleton-avatar"></span>' +
    '<div class="class-member-skeleton-copy">' +
    '<span class="skeleton skeleton-line class-member-skeleton-name"></span>' +
    '<span class="skeleton skeleton-line class-member-skeleton-meta"></span>' +
    "</div></div>";
  return (
    '<div class="class-members-skeleton" role="status" aria-busy="true">' +
    '<span class="sr-only">Memuat anggota kelas...</span>' +
    row +
    row +
    row +
    row +
    "</div>"
  );
}

function renderClassMembersModal() {
  if (!classMembersModalOpen) return "";
  var body = renderClassMembersSkeleton();
  if (!classMembersLoading && classMembersError) {
    body = '<div class="empty-state" role="alert">' + escapeHtml(classMembersError) + '</div>';
  } else if (!classMembersLoading && classMembersLoaded && !classMembers.length) {
    body = '<div class="empty-state">Belum ada anggota yang disetujui.</div>';
  } else if (!classMembersLoading && classMembersLoaded) {
    body = '<div class="class-members-list">' + classMembers.map(function (member) {
      return '<div class="class-member-row"><span class="class-member-name">' +
        escapeHtml(member.name) + '</span><span class="class-member-role">' +
        escapeHtml(member.role) + '</span></div>';
    }).join("") + '</div>';
  }
  var count = classMembersLoaded && !classMembersError
    ? classMembers.length + " anggota tersinkron"
    : "Daftar anggota kelas";
  return '<div class="class-members-backdrop" role="presentation" onclick="if(event.target===this)closeClassMembers()">' +
    '<section class="class-members-modal" role="dialog" aria-modal="true" aria-labelledby="classMembersTitle"' +
    (classMembersLoading ? ' aria-busy="true"' : '') +
    '>' +
    '<div class="class-members-modal-head"><div><h2 id="classMembersTitle">Anggota Kelas</h2>' +
    '<p>' + escapeHtml(count) + '</p></div><button type="button" class="modal-close" aria-label="Tutup" onclick="closeClassMembers()">&times;</button></div>' +
    body + '<div class="class-members-modal-actions"><button type="button" class="btn-soft fx-btn" onclick="closeClassMembers()">Tutup</button></div>' +
    '</section></div>';
}

function applyTheme(theme) {
  if (["dark", "light", "auto"].indexOf(theme) < 0) theme = "dark";
  currentTheme = theme;
  var resolvedTheme = theme;
  if (theme === "auto") {
    resolvedTheme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  document.documentElement.setAttribute("data-theme", resolvedTheme);
  document.documentElement.style.colorScheme = resolvedTheme;
  var themeColor = document.getElementById("appThemeColor");
  if (themeColor) themeColor.content = resolvedTheme === "dark" ? "#121314" : "#f3f3f2";
  try { localStorage.setItem("rmc_theme", theme); } catch (error) {}
}

function setTheme(theme) {
  applyTheme(theme);
  render();
}

function defaultState() {
  return {
    profile: null,
    className: "",
    memberCount: null,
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

function formatLocalDate(d) {
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1).padStart(2, "0");
  var day = String(d.getDate()).padStart(2, "0");
  return y + "-" + m + "-" + day;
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
      dateStr: formatLocalDate(d),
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
if (typeof state.className !== "string") state.className = "";
if (!Number.isInteger(state.memberCount) || state.memberCount < 0) {
  state.memberCount = null;
}

function getClassName(fallback) {
  return state.className.trim() || fallback;
}

function getClassSyncLabel() {
  var className = getClassName("");
  return className
    ? escapeHtml(className) + " &middot; Sinkron Otomatis"
    : "Sinkron Otomatis Kelas";
}

function save() {
  try {
    localStorage.setItem("rmc_state_v1", JSON.stringify(state));
  } catch (e) {
    console.error("Gagal menyimpan state lokal.", e);
  }
}

async function ensureCanManageData() {
  if (window.RMCDB && RMCDB.isConfigured()) {
    await RMCDB.authorizeWrite();
    return;
  }
  if (!state.profile || state.profile.role !== "korti") {
    throw new Error("Hanya korti atau admin kelas yang dapat mengubah data.");
  }
}

function showMutationError(error, route) {
  state.toast = error && error.message ? error.message : "Perubahan gagal disimpan.";
  location.hash = route;
  render();
}

function submitOnboarding(ev) {
  ev.preventDefault();
  var f = ev.target;
  var name = f.obName.value.trim();
  var role = f.obRole.value;
  if (!name || (role !== "mahasiswa" && role !== "korti")) return;
  localDemoOnboarding = false;
  state.profile = { name: name, role: role };
  save();
  lastRenderedHash = null;
  render();
}

function detectRecoveryUrl() {
  try {
    var searchParams = new URLSearchParams(window.location.search || "");
    if (searchParams.get("type") === "recovery") return true;
    var hash = String(window.location.hash || "");
    if (hash.indexOf("type=recovery") >= 0) return true;
  } catch (e) {}
  return false;
}

function loadRememberPreference() {
  try {
    rememberMe = localStorage.getItem(REMEMBER_ME_KEY) === "true";
    var savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY) || "";
    if (rememberMe && savedEmail) {
      authPendingEmail = savedEmail;
    }
  } catch (e) {
    rememberMe = false;
  }
}

function saveRememberPreference(enabled, email) {
  rememberMe = Boolean(enabled);
  try {
    if (rememberMe) {
      localStorage.setItem(REMEMBER_ME_KEY, "true");
      if (email) localStorage.setItem(REMEMBER_EMAIL_KEY, String(email).trim());
    } else {
      localStorage.removeItem(REMEMBER_ME_KEY);
      localStorage.removeItem(REMEMBER_EMAIL_KEY);
    }
  } catch (e) {}
}

function toggleRememberMe(checked) {
  var emailInput = document.getElementById("authEmail");
  var emailVal = emailInput ? emailInput.value.trim() : authPendingEmail;
  authPendingEmail = emailVal;
  saveRememberPreference(checked, emailVal);
}

function toggleAuthPassword(inputId, button) {
  var input = document.getElementById(inputId);
  if (!input || !button) return;
  input.type = input.type === "password" ? "text" : "password";
  var isPasswordVisible = input.type === "text";
  var label = isPasswordVisible
    ? "Sembunyikan kata sandi"
    : "Tampilkan kata sandi";
  button.setAttribute("aria-pressed", String(isPasswordVisible));
  button.setAttribute("aria-label", label);
  button.setAttribute("title", label);
  button.innerHTML = isPasswordVisible ? ICON.eye : ICON.eyeOff;
}

async function submitSupabaseLogin(ev) {
  ev.preventDefault();
  if (authLoading) return;
  if (blockUnconfiguredAuthSubmit()) return;
  var form = ev.target;
  authPendingEmail = form.authEmail.value.trim();
  var password = form.authPassword.value;
  var rememberChecked = Boolean(form.authRemember && form.authRemember.checked);
  saveRememberPreference(rememberChecked, authPendingEmail);
  authError = "";
  authNotice = "";
  authLoading = true;
  authSlow = false;
  authTimedOut = false;
  isInitialLoading = true;
  render();
  var slowTimer = setTimeout(function () {
    if (!authLoading) return;
    authSlow = true;
    render();
  }, 8000);
  var timeoutTimer = setTimeout(function () {
    if (!authLoading) return;
    authTimedOut = true;
    render();
  }, 30000);
  try {
    await RMCDB.signIn(authPendingEmail, password);
    supabaseSessionActive = true;
    var remote = await RMCDB.sync();
    applyRemoteState(remote);
    isRecoveryMode = false;
    authRequired = false;
    authMode = "login";
    if (!location.hash) location.hash = "#beranda";
  } catch (error) {
    authRequired = true;
    state.profile = null;
    authError = isAuthNetworkError(error)
      ? "Koneksi ke server gagal. Periksa jaringan, lalu coba masuk lagi."
      : "Email atau kata sandi tidak valid, atau akun belum memiliki akses kelas.";
  } finally {
    clearTimeout(slowTimer);
    clearTimeout(timeoutTimer);
    authLoading = false;
    authSlow = false;
    authTimedOut = false;
    isInitialLoading = false;
    render();
  }
}

function isAuthNetworkError(error) {
  var statusValue = error && error.status;
  if (statusValue !== undefined && statusValue !== null) {
    var status = Number(statusValue);
    if (status === 0 || status >= 500) return true;
  }
  var message = String(
    error && (error.message || error.error_description || error.code)
      ? error.message || error.error_description || error.code
      : error || "",
  ).toLowerCase();
  return /failed to fetch|network|offline|timeout|timed out|connection|load failed/.test(message);
}

function setAuthMode(mode) {
  if (["login", "register", "verify", "forgot", "reset"].indexOf(mode) < 0) {
    return;
  }
  if (mode !== "reset") isRecoveryMode = false;
  authMode = mode;
  authError = "";
  authNotice = "";
  render();
}

async function submitSupabaseRegister(ev) {
  ev.preventDefault();
  if (blockUnconfiguredAuthSubmit()) return;
  var form = ev.target;
  var button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  authPendingEmail = form.authEmail.value.trim();
  authError = "";
  authNotice = "";
  try {
    await RMCDB.signUp(
      authPendingEmail,
      form.authPassword.value,
      form.authName.value.trim(),
    );
    authMode = "login";
    authNotice = "Pendaftaran berhasil. Mohon konfirmasi email Anda melalui tautan di kotak masuk atau folder Spam sebelum masuk.";
  } catch (error) {
    var errorText = String((error && (error.message || error.msg || error.code)) || error || "").toLowerCase();
    var isRateLimited = Boolean(
      error && (Number(error.status) === 429 || Number(error.statusCode) === 429)
    ) || /rate.?limit|too many requests|email rate limit|429/.test(errorText);
    authError = isRateLimited
      ? "Terlalu banyak permintaan email. Tunggu sebentar sebelum mencoba mendaftar lagi."
      : "Pendaftaran gagal. Periksa nama, format email, dan kata sandi (minimal 6 karakter).";
  } finally {
    if (button) button.disabled = false;
    render();
  }
}

async function submitSupabaseForgot(ev) {
  ev.preventDefault();
  if (blockUnconfiguredAuthSubmit()) return;
  var form = ev.target;
  var button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  authPendingEmail = form.authEmail.value.trim();
  authError = "";
  authNotice = "";
  try {
    await RMCDB.sendPasswordReset(authPendingEmail);
    authVerifyType = "recovery";
    authMode = "verify";
    authNotice = "Jika email dapat dipulihkan, kode verifikasi akan dikirim.";
  } catch (error) {
    authError = "Permintaan belum dapat diproses. Coba lagi nanti.";
  } finally {
    if (button) button.disabled = false;
    render();
  }
}

async function submitSupabaseVerify(ev) {
  ev.preventDefault();
  if (blockUnconfiguredAuthSubmit()) return;
  var form = ev.target;
  var button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  authError = "";
  authNotice = "";
  try {
    await RMCDB.verifyEmailOtp(authPendingEmail, form.authToken.value.trim(), authVerifyType);
    supabaseSessionActive = true;
    authMode = "reset";
    authNotice = "Email terverifikasi. Silakan buat kata sandi baru.";
  } catch (error) {
    authError = "Kode verifikasi tidak valid atau sudah kedaluwarsa.";
  } finally {
    if (button) button.disabled = false;
    render();
  }
}

async function submitSupabaseReset(ev) {
  ev.preventDefault();
  if (blockUnconfiguredAuthSubmit()) return;
  var form = ev.target;
  var newPassword = form.authPassword.value;
  var confirmPassword = form.authPasswordConfirm ? form.authPasswordConfirm.value : newPassword;
  if (newPassword !== confirmPassword) {
    authError = "Konfirmasi password tidak cocok.";
    authNotice = "";
    render();
    return;
  }
  var button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  authError = "";
  authNotice = "";
  try {
    await RMCDB.updatePassword(newPassword);
    isRecoveryMode = false;
    try {
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", window.location.pathname);
      }
    } catch (e) {}
    authMode = "login";
    authRequired = true;
    state.profile = null;
    authNotice = "Kata sandi berhasil diperbarui. Silakan masuk dengan kata sandi baru.";
    try {
      await RMCDB.signOut();
      supabaseSessionActive = false;
    } catch (error) {
      supabaseSessionActive = false;
    }
  } catch (error) {
    authError = "Kata sandi belum dapat diperbarui. Ulangi proses lupa sandi.";
  } finally {
    if (button) button.disabled = false;
    render();
  }
}

async function signOutSupabase() {
  try {
    await RMCDB.signOut();
    supabaseSessionActive = false;
    authRequired = true;
    authError = "";
    authNotice = "";
    authMode = "login";
    state.profile = null;
    accountEmail = "";
    membershipStatus = null;
    membershipRole = null;
    render();
  } catch (error) {
    state.toast = "Logout gagal. Coba lagi.";
    render();
  }
}

async function refreshMembershipApproval() {
  try {
    applyRemoteState(await RMCDB.sync());
    render();
  } catch (error) {
    state.toast = "Status persetujuan belum dapat diperbarui. Coba lagi.";
    render();
  }
}

async function loadPendingMembers() {
  if (
    pendingMembersLoading ||
    membershipStatus !== "approved" ||
    membershipRole !== "admin" ||
    !window.RMCDB ||
    !RMCDB.isConfigured()
  ) return;
  pendingMembersLoading = true;
  pendingMembersError = "";
  render();
  try {
    pendingMembers = await RMCDB.listPendingMembers();
    pendingMembersLoaded = true;
  } catch (error) {
    pendingMembersError = error && error.message
      ? error.message
      : "Permintaan anggota belum dapat dimuat.";
  } finally {
    pendingMembersLoading = false;
    if ((location.hash || "#beranda") === "#kelas") render();
  }
}

async function reviewPendingMember(userId, status) {
  pendingActionUserId = userId;
  try {
    await RMCDB.reviewPendingMember(userId, status);
    state.toast = status === "approved"
      ? "Anggota berhasil disetujui."
      : "Permintaan anggota ditolak.";
    pendingMembersLoaded = false;
    pendingMembersError = "";
    pendingMembers = [];
    render();
    await loadPendingMembers();
  } catch (error) {
    state.toast = error && error.message
      ? error.message
      : "Status anggota belum dapat diperbarui.";
    render();
  } finally {
    pendingActionUserId = null;
    if ((location.hash || "#beranda") === "#kelas") render();
  }
}

async function submitDisplayNameUpdate(ev) {
  ev.preventDefault();
  var form = ev.target;
  var newName = form.displayName.value.trim();
  profileNameDraft = newName;
  profileNameFeedback = "";
  profileNameFeedbackType = "";

  if (!newName) {
    profileNameFeedback = "Nama panggilan tidak boleh kosong.";
    profileNameFeedbackType = "error";
    render();
    return;
  }

  var button = form.querySelector('button[type="submit"]');
  if (button) button.disabled = true;
  try {
    if (window.RMCDB && RMCDB.isConfigured()) {
      var result = await RMCDB.updateDisplayName(newName);
      state.profile.name = result.name;
      profileNameFeedback = result.metadataUpdated
        ? "Nama panggilan berhasil diperbarui."
        : "Nama berhasil disimpan, tetapi metadata akun tidak tersinkron: " +
          result.metadataError;
      profileNameFeedbackType = result.metadataUpdated ? "success" : "warning";
    } else {
      state.profile.name = newName;
      profileNameFeedback = "Nama panggilan berhasil diperbarui.";
      profileNameFeedbackType = "success";
    }
    profileNameDraft = state.profile.name;
    save();
  } catch (error) {
    profileNameFeedback =
      error && error.message
        ? "Nama panggilan gagal diperbarui: " + error.message
        : "Nama panggilan gagal diperbarui. Coba lagi.";
    profileNameFeedbackType = "error";
  }
  render();
}

function resetProfile(ev) {
  ev.preventDefault();
  state.profile = null;
  save();
  lastRenderedHash = null;
  render();
}

async function toggleTask(id) {
  var t = state.tasks.find(function (item) {
    return item.id === id;
  });
  if (!t) return;
  var previousDone = t.done;
  t.done = !previousDone;
  save();
  render();

  if (window.RMCDB && RMCDB.isConfigured()) {
    try {
      var updated = await RMCDB.saveTask(t, t.id);
      if (updated) {
        var idx = state.tasks.findIndex(function (item) {
          return item.id === id;
        });
        if (idx >= 0) state.tasks[idx] = updated;
        save();
        render();
      }
    } catch (error) {
      t.done = previousDone;
      var rollbackIdx = state.tasks.findIndex(function (item) {
        return item.id === id;
      });
      if (rollbackIdx >= 0) state.tasks[rollbackIdx].done = previousDone;
      save();
      var message = error && error.message
        ? error.message
        : "Status tugas gagal disimpan ke server.";
      state.toast = "Perubahan status tugas gagal disinkronkan: " + message;
      render();
    }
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

var CALENDAR_INCLUDE_KEY = "rmc_calendar_include_details";

function getCalendarIncludeDetails() {
  try {
    var raw = localStorage.getItem(CALENDAR_INCLUDE_KEY);
    if (raw === null) return true;
    return raw === "true";
  } catch (e) {
    return true;
  }
}

function toggleCalendarIncludeDetails() {
  var next = !getCalendarIncludeDetails();
  try {
    localStorage.setItem(CALENDAR_INCLUDE_KEY, next ? "true" : "false");
  } catch (e) {}
  state.reminder = next;
  save();
  render();
}

function toggleReminder() {
  toggleCalendarIncludeDetails();
}

function parseLocalDateTime(dateStr, timeStr) {
  var dateParts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ""));
  var timeParts = /^(\d{1,2})[:.](\d{2})(?::(\d{2}))?$/.exec(String(timeStr || ""));
  if (!dateParts || !timeParts) return null;
  var y = Number(dateParts[1]);
  var m = Number(dateParts[2]);
  var day = Number(dateParts[3]);
  var hh = Number(timeParts[1]);
  var mm = Number(timeParts[2]);
  var ss = Number(timeParts[3] || 0);
  if (
    y < 1000 ||
    m < 1 ||
    m > 12 ||
    day < 1 ||
    day > 31 ||
    hh < 0 ||
    hh > 23 ||
    mm < 0 ||
    mm > 59 ||
    ss < 0 ||
    ss > 59
  ) return null;
  var result = new Date(y, m - 1, day, hh, mm, ss, 0);
  if (
    result.getFullYear() !== y ||
    result.getMonth() !== m - 1 ||
    result.getDate() !== day ||
    result.getHours() !== hh ||
    result.getMinutes() !== mm ||
    result.getSeconds() !== ss
  ) return null;
  return result;
}

function formatGCalDateTime(d) {
  if (!(d instanceof Date) || isNaN(d.getTime())) return "";
  return (
    d.getFullYear() +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0") +
    "T" +
    String(d.getHours()).padStart(2, "0") +
    String(d.getMinutes()).padStart(2, "0") +
    String(d.getSeconds()).padStart(2, "0")
  );
}

function localCalendarTimeZone() {
  try {
    var timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return /^(?:UTC|[A-Za-z_+-]+(?:\/[A-Za-z0-9_+.-]+)+)$/.test(timeZone)
      ? timeZone
      : "";
  } catch (error) {
    return "";
  }
}

function sanitizeHttpUrl(raw) {
  var val = String(raw || "").trim();
  return /^https?:\/\//i.test(val) ? val : "";
}

function buildGoogleCalendarUrl(opts) {
  if (
    !opts ||
    !(opts.start instanceof Date) ||
    !(opts.end instanceof Date) ||
    isNaN(opts.start.getTime()) ||
    isNaN(opts.end.getTime()) ||
    opts.end.getTime() <= opts.start.getTime()
  ) return "";
  var params = new URLSearchParams();
  params.set("action", "TEMPLATE");
  params.set("text", String(opts.title || "RemindMe Campus"));
  params.set("dates", formatGCalDateTime(opts.start) + "/" + formatGCalDateTime(opts.end));
  var timeZone = localCalendarTimeZone();
  if (timeZone) params.set("ctz", timeZone);
  if (opts.includeDetails) {
    if (opts.details) params.set("details", opts.details);
    if (opts.location) params.set("location", opts.location);
  }
  return "https://calendar.google.com/calendar/render?" + params.toString();
}

function buildTaskCalendarUrl(task) {
  var start = parseLocalDateTime(task.date, task.time);
  if (!start) return "";
  var end = new Date(start.getTime() + 30 * 60000);
  var includeDetails = getCalendarIncludeDetails();
  var lines = [];
  if (includeDetails) {
    if (task.matkul) lines.push("Mata kuliah: " + task.matkul);
    if (task.dosen) lines.push("Dosen: " + task.dosen);
    var safeLink = sanitizeHttpUrl(task.link);
    if (safeLink) lines.push("Link pengumpulan: " + safeLink);
  }
  return buildGoogleCalendarUrl({
    title: "[Tugas] " + (task.subject || "Tugas"),
    start: start,
    end: end,
    includeDetails: includeDetails,
    details: lines.join("\n"),
    location: "",
  });
}

function buildScheduleCalendarUrl(item, dateStr) {
  var start = parseLocalDateTime(dateStr, item.start);
  var end = parseLocalDateTime(dateStr, item.end);
  if (!start || !end) return "";
  if (end.getTime() <= start.getTime()) {
    end = new Date(start.getTime() + 60 * 60000);
  }
  var includeDetails = getCalendarIncludeDetails();
  var lines = [];
  if (includeDetails) {
    if (item.subject) lines.push("Mata kuliah: " + item.subject);
    if (item.dosen) lines.push("Dosen: " + item.dosen);
    if (item.room) lines.push("Ruang / keterangan: " + item.room);
  }
  return buildGoogleCalendarUrl({
    title: item.subject || "Sesi Kuliah",
    start: start,
    end: end,
    includeDetails: includeDetails,
    details: lines.join("\n"),
    location: includeDetails ? String(item.room || "").trim() : "",
  });
}

function openCalendarIntent(ev, url) {
  if (ev) ev.preventDefault();
  var safeUrl = sanitizeHttpUrl(url);
  if (!safeUrl || safeUrl.indexOf("https://calendar.google.com/calendar/render?") !== 0) {
    state.toast = "Link Google Calendar tidak valid.";
    calendarFallbackUrl = "";
    render();
    return false;
  }
  calendarFallbackUrl = safeUrl;
  try {
    window.open(safeUrl, "_blank", "noopener,noreferrer");
    state.toast = CALENDAR_FALLBACK_NOTICE;
  } catch (error) {
    console.warn("Google Calendar tidak dapat dibuka.", error);
    state.toast = "Google Calendar tidak dapat dibuka. Salin link untuk melanjutkan.";
  }
  render();
  return false;
}

function copyCalendarLink() {
  var url = calendarFallbackUrl;
  if (!url) return;
  if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
    window.prompt("Salin link Google Calendar:", url);
    calendarFallbackUrl = "";
    state.toast = "Link kalender siap disalin.";
    render();
    return;
  }
  navigator.clipboard.writeText(url).then(function () {
    calendarFallbackUrl = "";
    state.toast = "Link kalender berhasil disalin.";
    render();
  }).catch(function (error) {
    console.warn("Link kalender tidak dapat disalin.", error);
    state.toast = "Gagal menyalin link kalender. Coba lagi atau salin dari halaman Google Calendar.";
    render();
  });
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

function prefersReducedMotion() {
  return Boolean(
    window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function setMorphButtonState(form, phase) {
  if (!form) return;
  var btn = form.querySelector('button[type="submit"]');
  if (!btn) return;
  if (!btn.dataset.idleHtml) {
    btn.dataset.idleHtml = btn.innerHTML;
  }
  btn.classList.remove("is-saving", "is-saved");
  if (phase === "saving") {
    btn.disabled = true;
    btn.classList.add("is-saving");
    btn.innerHTML =
      '<span class="btn-spinner" aria-hidden="true"></span><span>Menyinkronkan...</span>';
  } else if (phase === "success") {
    btn.disabled = true;
    btn.classList.add("is-saved");
    btn.innerHTML = ICON.check + "<span>Tersimpan</span>";
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.idleHtml;
  }
}

function waitMs(ms) {
  return new Promise(function (resolve) {
    setTimeout(resolve, prefersReducedMotion() ? Math.min(ms, 60) : ms);
  });
}

async function saveTask(ev) {
  ev.preventDefault();
  if (mutationInFlight) return;
  var f = ev.target;
  var subject = f.mk.value.trim(),
    dosen = f.dosen.value.trim(),
    judul = f.judul.value.trim();
  var date = f.tgl.value,
    time = f.jam.value,
    link = f.link.value.trim(),
    description = f.deskripsi ? f.deskripsi.value.trim() : "";
  if (!judul || !date || !time) return;
  mutationInFlight = true;
  setMorphButtonState(f, "saving");
  try {
    await ensureCanManageData();
    var oldTask = state.editingId
      ? state.tasks.find(function (item) {
          return item.id === state.editingId;
        })
      : null;
    var editingTask = Boolean(state.editingId);
    if (state.editingId && !oldTask) throw new Error("Tugas yang diedit tidak ditemukan.");
    var task = {
      subject: judul,
      dosen: dosen || subjectOf(subject).dosen,
      date: date,
      time: time,
      link: link || "https://lms.kampus.ac.id",
      description: description || null,
      done: oldTask ? oldTask.done : false,
      matkul: subject,
    };
    var savedTask;
    if (window.RMCDB && RMCDB.isConfigured()) {
      savedTask = await RMCDB.saveTask(task, state.editingId);
    } else if (state.editingId) {
      task.id = oldTask.id;
      savedTask = task;
    } else {
      task.id = state.tasks.length
        ? Math.max.apply(null, state.tasks.map(function (item) { return item.id; })) + 1
        : 1;
      savedTask = task;
    }

    if (state.editingId) {
      var taskIndex = state.tasks.findIndex(function (item) {
        return item.id === state.editingId;
      });
      if (taskIndex >= 0 && savedTask) state.tasks[taskIndex] = savedTask;
      state.toast = 'Tugas "' + judul + '" berhasil diperbarui.';
      state.editingId = null;
    } else if (savedTask) {
      state.tasks.push(savedTask);
      state.toast = 'Tugas "' + judul + '" tersimpan & tersinkron ke kelas.';
    }
    if (savedTask) {
      await publishInAppNotification({
        eventType: editingTask ? "assignment_updated" : "assignment_created",
        title: editingTask ? "Tugas diperbarui" : "Tugas baru ditambahkan",
        body: (subject ? subject + " — " : "") + judul + " · tenggat " + date + " pukul " + time,
        targetPage: editingTask ? "tugas" : "tugas",
        targetId: savedTask.id,
      });
    }
    save();
    setMorphButtonState(f, "success");
    await waitMs(380);
    location.hash = "#tugas";
  } catch (error) {
    setMorphButtonState(f, "idle");
    showMutationError(error, "#tugas");
  } finally {
    mutationInFlight = false;
  }
}

async function deleteTask(id) {
  try {
    await ensureCanManageData();
    if (window.RMCDB && RMCDB.isConfigured()) await RMCDB.deleteTask(id);
    state.tasks = state.tasks.filter(function (t) {
      return t.id !== id;
    });
    state.editingId = null;
    state.toast = "Tugas berhasil dihapus.";
    save();
    location.hash = "#tugas";
  } catch (error) {
    showMutationError(error, "#tugas");
  }
}

function editTask(id) {
  state.editingId = id;
  location.hash = "#tambah";
}

async function saveSchedule(ev) {
  ev.preventDefault();
  if (mutationInFlight) return;
  var f = ev.target;
  var day = f.hari.value,
    start = f.mulai.value,
    end = f.selesai.value;
  var subject = f.mk.value.trim(),
    dosen = f.dosen.value.trim(),
    room = f.ruang.value.trim(),
    notes = f.catatan ? f.catatan.value.trim() : "";
  if (!subject || !start || !end) return;
  mutationInFlight = true;
  setMorphButtonState(f, "saving");
  try {
    await ensureCanManageData();
    var schedule = {
      day: day,
      start: start,
      end: end,
      subject: subject,
      dosen: dosen,
      room: room,
      notes: notes || null,
    };
    var savedSchedule;
    var editingSchedule = Boolean(state.editingScheduleId);
    var oldSchedule = state.editingScheduleId
      ? state.schedule.find(function (item) {
          return item.id === state.editingScheduleId;
        })
      : null;
    if (state.editingScheduleId && !oldSchedule) {
      throw new Error("Jadwal yang diedit tidak ditemukan.");
    }
    if (window.RMCDB && RMCDB.isConfigured()) {
      savedSchedule = await RMCDB.saveSchedule(schedule, state.editingScheduleId);
    } else if (state.editingScheduleId) {
      schedule.id = oldSchedule.id;
      savedSchedule = schedule;
    } else {
      schedule.id = state.schedule.length
        ? Math.max.apply(null, state.schedule.map(function (item) { return item.id; })) + 1
        : 1;
      savedSchedule = schedule;
    }

    if (state.editingScheduleId) {
      var scheduleIndex = state.schedule.findIndex(function (item) {
        return item.id === state.editingScheduleId;
      });
      if (scheduleIndex >= 0 && savedSchedule) state.schedule[scheduleIndex] = savedSchedule;
      state.toast = 'Jadwal "' + subject + '" berhasil diperbarui.';
      state.editingScheduleId = null;
    } else if (savedSchedule) {
      state.schedule.push(savedSchedule);
      state.toast = 'Jadwal "' + subject + '" tersimpan & tersinkron ke kelas.';
    }
    if (savedSchedule) {
      await publishInAppNotification({
        eventType: editingSchedule ? "schedule_updated" : "schedule_created",
        title: editingSchedule ? "Jadwal diperbarui" : "Jadwal baru ditambahkan",
        body: subject + " · " + day + ", pukul " + start + "–" + end + (room ? " · " + room : ""),
        targetPage: "jadwal",
        targetId: savedSchedule.id,
      });
    }
    state.selectedDay = day;
    save();
    setMorphButtonState(f, "success");
    await waitMs(380);
    location.hash = "#jadwal";
  } catch (error) {
    setMorphButtonState(f, "idle");
    showMutationError(error, "#jadwal");
  } finally {
    mutationInFlight = false;
  }
}

async function deleteSchedule(id) {
  try {
    await ensureCanManageData();
    if (window.RMCDB && RMCDB.isConfigured()) await RMCDB.deleteSchedule(id);
    state.schedule = state.schedule.filter(function (c) {
      return c.id !== id;
    });
    state.editingScheduleId = null;
    state.toast = "Jadwal berhasil dihapus.";
    save();
    location.hash = "#jadwal";
  } catch (error) {
    showMutationError(error, "#jadwal");
  }
}

function editSchedule(id) {
  state.editingScheduleId = id;
  location.hash = "#jadwalform";
}

async function saveSubject(ev) {
  ev.preventDefault();
  if (mutationInFlight) return;
  var f = ev.target;
  var name = f.mk.value.trim(),
    dosen = f.dosen.value.trim();
  if (!name) return;
  mutationInFlight = true;
  setMorphButtonState(f, "saving");
  try {
    await ensureCanManageData();
    var subject = { name: name, dosen: dosen };
    var savedSubject;
    var oldSubject = state.editingSubjectId
      ? state.subjects.find(function (item) {
          return item.id === state.editingSubjectId;
        })
      : null;
    var creatingSubject = !state.editingSubjectId;
    if (state.editingSubjectId && !oldSubject) {
      throw new Error("Mata kuliah yang diedit tidak ditemukan.");
    }
    if (window.RMCDB && RMCDB.isConfigured()) {
      savedSubject = await RMCDB.saveSubject(subject, state.editingSubjectId);
    } else if (state.editingSubjectId) {
      subject.id = oldSubject.id;
      savedSubject = subject;
    } else {
      subject.id = state.subjects.length
        ? Math.max.apply(null, state.subjects.map(function (item) { return item.id; })) + 1
        : 1;
      savedSubject = subject;
    }

    if (state.editingSubjectId) {
      var subjectIndex = state.subjects.findIndex(function (item) {
        return item.id === state.editingSubjectId;
      });
      if (subjectIndex >= 0 && savedSubject) state.subjects[subjectIndex] = savedSubject;
      state.toast = 'Mata kuliah "' + name + '" berhasil diperbarui.';
      state.editingSubjectId = null;
    } else if (savedSubject) {
      state.subjects.push(savedSubject);
      state.toast = 'Mata kuliah "' + name + '" ditambahkan & tersinkron ke kelas.';
    }
    if (savedSubject && creatingSubject) {
      await publishInAppNotification({
        eventType: "subject_created",
        title: "Mata kuliah ditambahkan",
        body: name + (dosen ? " · " + dosen : ""),
        targetPage: "kelas",
        targetId: savedSubject.id,
      });
    }
    save();
    setMorphButtonState(f, "success");
    await waitMs(380);
    location.hash = "#kelas";
  } catch (error) {
    setMorphButtonState(f, "idle");
    showMutationError(error, "#kelas");
  } finally {
    mutationInFlight = false;
  }
}

async function deleteSubject(id) {
  try {
    await ensureCanManageData();
    if (window.RMCDB && RMCDB.isConfigured()) await RMCDB.deleteSubject(id);
    state.subjects = state.subjects.filter(function (s) {
      return s.id !== id;
    });
    state.editingSubjectId = null;
    state.toast = "Mata kuliah berhasil dihapus.";
    save();
    location.hash = "#kelas";
  } catch (error) {
    showMutationError(error, "#kelas");
  }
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
  var toastMsg = state.toast || getSupabaseAvailabilityMessage();
  state.toast = "";
  return (
    '<div class="onboarding view-enter">' +
    '<div class="ob-hero">' +
    '<div class="ob-logo">' +
    '<img src="assets/icons/Desain%20tanpa%20judul.png?v=15" alt="Logo RemindMe Campus" width="64" height="64" decoding="async" />' +
    "</div>" +
    '<span class="ob-chip">' +
    getClassSyncLabel() +
    "</span>" +
    "<h1>Satu tempat tenang untuk kuliahmu</h1>" +
    "<p>Pantau tenggat LMS, jadwal harian, dan info kelas tanpa tenggelam di grup chat.</p>" +
    "</div>" +
    renderBanner(toastMsg) +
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
    "</form>" +
    '<button type="button" class="btn-text fx-btn" onclick="returnToAuth()">Kembali ke Masuk / Daftar</button>' +
    "</div></div>"
  );
}

function blockUnconfiguredAuthSubmit() {
  if (window.RMCDB && RMCDB.isConfigured()) return false;
  authError = "Supabase belum dikonfigurasi. Formulir belum dapat dikirim.";
  authNotice = "";
  render();
  return true;
}

function enterLocalDemoOnboarding() {
  localDemoOnboarding = true;
  authError = "";
  authNotice = "";
  state.toast = "";
  render();
}

function returnToAuth() {
  localDemoOnboarding = false;
  authMode = "login";
  authError = "";
  authNotice = "";
  render();
}

function getSupabaseAvailabilityMessage() {
  var config = window.RMC_SUPABASE_CONFIG || {};
  var url = String(config.url || "").trim();
  var anonKey = String(config.anonKey || "").trim();
  var classId = String(config.classId || "").trim();
  var missingFields = [];

  if (!url) missingFields.push("url");
  if (!anonKey) missingFields.push("anonKey");
  if (!classId) missingFields.push("classId");
  if (missingFields.length) {
    var missingList = missingFields.join(", ");
    return missingFields.length === 3
      ? "Mode lokal/offline — Supabase belum dikonfigurasi. Field kosong: " +
          missingList +
          "."
      : "Konfigurasi Supabase belum lengkap. Field kosong: " +
          missingList +
          ". Mode lokal/offline aktif.";
  }

  var error =
    window.RMCDB &&
    typeof RMCDB.getConfigError === "function" &&
    RMCDB.getConfigError();
  if (window.RMC_SUPABASE_SDK_ERROR) {
    error = "SDK Supabase gagal dimuat.";
  }
  if (!error && (!window.RMCDB || !RMCDB.isConfigured())) {
    error = "Client Supabase tidak tersedia.";
  }
  return error
    ? "Supabase belum siap: " + error + " Mode lokal/offline aktif."
    : "";
}

function renderAuthView() {
  var configured = Boolean(window.RMCDB && RMCDB.isConfigured());
  var message =
    authError ||
    authNotice ||
    state.toast ||
    (configured ? "" : getSupabaseAvailabilityMessage());
  state.toast = "";
  var authTabs = [
    ["login", "Masuk"],
    ["register", "Daftar"],
  ];
  var tabSwitcher =
    '<div class="segmented" role="tablist" aria-label="Autentikasi" style="width: 100%; box-sizing: border-box; grid-template-columns: repeat(2, 1fr);">' +
    authTabs
      .map(function (tab) {
        return (
          '<button type="button" role="tab" aria-selected="' +
          (authMode === tab[0]) +
          '" class="seg-btn fx-btn' +
          (authMode === tab[0] ? " active" : "") +
          '" style="min-width: 0;" onclick="setAuthMode(\'' +
          tab[0] +
          "')\">" +
          tab[1] +
          "</button>"
        );
      })
      .join("") +
    "</div>";
  var emailField =
    '<div class="group"><label for="authEmail">Email</label><input id="authEmail" name="authEmail" class="field" type="email" autocomplete="email" required value="' +
    escapeHtml(authPendingEmail) +
    '"></div>';
  var loginEmailField =
    '<div class="group"><label for="authEmail">Email</label><input id="authEmail" name="authEmail" class="field" type="email" autocomplete="username" required value="' +
    escapeHtml(authPendingEmail) +
    '"></div>';
  var form;

  if (authMode === "register") {
    form =
      '<form class="form-stack" onsubmit="submitSupabaseRegister(event)">' +
      '<div class="group"><label for="authName">Nama panggilan</label><input id="authName" name="authName" class="field" type="text" autocomplete="name" required maxlength="100"></div>' +
      emailField +
      '<div class="group"><label for="authPassword">Password</label><div class="password-input-wrap"><input id="authPassword" name="authPassword" class="field" type="password" autocomplete="new-password" minlength="6" required><button type="button" class="password-toggle" aria-label="Tampilkan kata sandi" title="Tampilkan kata sandi" aria-pressed="false" onclick="toggleAuthPassword(\'authPassword\', this)">' +
      ICON.eyeOff +
      "</button></div></div>" +
      '<button type="submit" class="btn-primary fx-btn">Daftar &amp; Konfirmasi Email</button></form>';
  } else if (authMode === "verify") {
    form =
      '<form class="form-stack" onsubmit="submitSupabaseVerify(event)">' +
      '<p class="item-meta">Masukkan kode 6 digit yang dikirim ke ' +
      escapeHtml(authPendingEmail) +
      ".</p>" +
      '<div class="group"><label for="authToken">Kode verifikasi</label><input id="authToken" name="authToken" class="field" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" minlength="6" required></div>' +
      '<button type="submit" class="btn-primary fx-btn">Verifikasi kode</button></form>';
  } else if (authMode === "forgot") {
    form =
      '<form class="form-stack" onsubmit="submitSupabaseForgot(event)">' +
      emailField +
      '<button type="submit" class="btn-primary fx-btn">Kirim Kode Pemulihan</button></form>';
  } else if (authMode === "reset") {
    form =
      '<form class="form-stack" onsubmit="submitSupabaseReset(event)">' +
      '<div class="group"><label for="authPassword">Password baru</label><div class="password-input-wrap"><input id="authPassword" name="authPassword" class="field" type="password" autocomplete="new-password" minlength="6" required><button type="button" class="password-toggle" aria-label="Tampilkan kata sandi" title="Tampilkan kata sandi" aria-pressed="false" onclick="toggleAuthPassword(\'authPassword\', this)">' +
      ICON.eyeOff +
      "</button></div></div>" +
      '<div class="group"><label for="authPasswordConfirm">Konfirmasi password baru</label><div class="password-input-wrap"><input id="authPasswordConfirm" name="authPasswordConfirm" class="field" type="password" autocomplete="new-password" minlength="6" required><button type="button" class="password-toggle" aria-label="Tampilkan kata sandi" title="Tampilkan kata sandi" aria-pressed="false" onclick="toggleAuthPassword(\'authPasswordConfirm\', this)">' +
      ICON.eyeOff +
      "</button></div></div>" +
      '<button type="submit" class="btn-primary fx-btn">Simpan Password Baru</button></form>';
  } else {
    form =
      '<form class="form-stack" onsubmit="submitSupabaseLogin(event)">' +
      loginEmailField +
      '<div class="group"><label for="authPassword">Password</label><div class="password-input-wrap"><input id="authPassword" name="authPassword" class="field" type="password" autocomplete="current-password" required><button type="button" class="password-toggle" aria-label="Tampilkan kata sandi" title="Tampilkan kata sandi" aria-pressed="false" onclick="toggleAuthPassword(\'authPassword\', this)">' +
      ICON.eyeOff +
      "</button></div></div>" +
      '<button type="submit" class="btn-primary fx-btn">Masuk</button>' +
      '<div class="remember-me-group"><label class="remember-me-row" for="authRemember">' +
      '<input id="authRemember" name="authRemember" type="checkbox"' +
      (rememberMe ? " checked" : "") +
      ' aria-describedby="authRememberHint" onchange="toggleRememberMe(this.checked)">' +
      '<span>Ingatkan saya</span></label><p id="authRememberHint" class="remember-me-hint">Password tidak disimpan; hanya email yang diingat.</p></div>' +
      '<button type="button" class="btn-text fx-btn" onclick="setAuthMode(\'forgot\')">Lupa kata sandi?</button></form>';
  }

  return (
    '<div class="onboarding view-enter">' +
    '<div class="ob-hero">' +
    '<div class="ob-logo auth-logo">' +
    '<img src="assets/icons/Desain%20tanpa%20judul.png?v=15" alt="Logo RemindMe Campus" width="64" height="64" decoding="async" />' +
    "</div>" +
    '<span class="ob-chip">' +
    getClassSyncLabel() +
    "</span>" +
    "<h1>" +
    (authMode === "register"
      ? "Buat akun"
      : authMode === "verify"
        ? "Verifikasi email"
        : authMode === "reset"
          ? "Buat Password Baru"
          : authMode === "forgot"
            ? "Pemulihan kata sandi"
            : "Masuk ke RemindMe Campus") +
    "</h1>" +
    "<p>Gunakan email untuk mengakses kelas RemindMe Campus.</p>" +
    "</div>" +
    renderBanner(message) +
    '<div class="card ob-card">' +
    tabSwitcher +
    form +
    (!configured
      ? '<button type="button" class="btn-text fx-btn" onclick="enterLocalDemoOnboarding()">Lanjut tanpa akun (mode demo lokal)</button>'
      : "") +
    (authMode !== "login" && authMode !== "register"
      ? '<button type="button" class="btn-soft fx-btn" onclick="setAuthMode(\'login\')">Kembali ke Masuk</button>'
      : "") +
    "</div></div>"
  );
}

function renderBanner(msg) {
  if (!msg) return "";
  return (
    '<div class="banner" role="status">' +
    ICON.checkCircle +
    "<span>" +
    escapeHtml(msg) +
    "</span>" +
    (msg === CALENDAR_FALLBACK_NOTICE && calendarFallbackUrl
      ? '<button type="button" class="calendar-copy-link" onclick="copyCalendarLink()">Salin link kalender</button>'
      : "") +
    "</div>"
  );
}

function resolveNavActive(active) {
  var navActive = active;
  if (active === "tambah") navActive = "tugas";
  if (active === "jadwalform") navActive = "jadwal";
  if (active === "subjectform") navActive = "kelas";
  if (active === "pengaturan") navActive = "kelas";
  return navActive;
}

var NAV_ITEMS = [
  ["beranda", "Beranda", "home"],
  ["tugas", "Tugas", "tugas"],
  ["jadwal", "Jadwal", "jadwal"],
  ["kelas", "Kelas", "kelas"],
];

function renderNav(active) {
  var navActive = resolveNavActive(active);
  return NAV_ITEMS.map(function (it) {
    var isAct = it[0] === navActive;
    return (
      '<a href="#' +
      it[0] +
      '" class="nav-item fx-btn' +
      (isAct ? " active" : "") +
      '" data-nav="' +
      it[0] +
      '" aria-label="' +
      it[1] +
      '"' +
      (isAct ? ' aria-current="page"' : "") +
      ">" +
      ICON[it[2]] +
      '<span class="nav-label">' +
      it[1] +
      "</span></a>"
    );
  }).join("");
}

function syncNav(active) {
  var bottomnav = document.getElementById("bottomnav");
  if (!bottomnav) return;
  var navActive = resolveNavActive(active);
  var links = bottomnav.querySelectorAll(".nav-item");
  var canUpdate =
    links.length === NAV_ITEMS.length &&
    links[0].querySelector(".nav-label") &&
    links[0].getAttribute("data-nav");
  if (!canUpdate) {
    bottomnav.innerHTML = renderNav(active);
    return;
  }
  for (var i = 0; i < links.length; i++) {
    var link = links[i];
    var isAct = link.getAttribute("data-nav") === navActive;
    link.classList.toggle("active", isAct);
    if (isAct) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function isExpiredTask(t) {
  return Boolean(t) && !t.done && daysLeft(t.date) < -7;
}

function isOldDoneTask(t) {
  return Boolean(t) && Boolean(t.done) && daysLeft(t.date) < -30;
}

function formatShortDate(dateStr) {
  var parts = String(dateStr || "").split("-");
  var y = Number(parts[0]);
  var m = Number(parts[1]);
  var d = Number(parts[2]);
  if (!y || !m || !d || m < 1 || m > 12) return String(dateStr || "");
  return d + " " + MONTH_SHORT[m - 1];
}

function openExpiredTasks() {
  expiredTasksModalOpen = true;
  render();
}

function closeExpiredTasks() {
  expiredTasksModalOpen = false;
  render();
}

function toggleOldDoneHistory() {
  oldDoneExpanded = !oldDoneExpanded;
  render();
}

function editExpiredTask(id) {
  expiredTasksModalOpen = false;
  editTask(id);
}

function renderExpiredTasksModal() {
  if (!expiredTasksModalOpen) return "";
  var expired = state.tasks
    .filter(isExpiredTask)
    .sort(function (a, b) {
      return daysLeft(b.date) - daysLeft(a.date);
    });
  var body = expired.length
    ? '<div class="notifications-list">' +
      expired
        .map(function (t) {
          var safeLink = sanitizeHttpUrl(t.link);
          var labelMatkul = t.matkul || "";
          return (
            '<div class="expired-task-row">' +
            '<div class="flex-1">' +
            (labelMatkul
              ? '<div class="expired-task-matkul">' +
                escapeHtml(labelMatkul) +
                "</div>"
              : "") +
            '<div class="expired-task-title">' +
            escapeHtml(t.subject) +
            "</div>" +
            '<div class="expired-task-meta">' +
            escapeHtml(t.dosen || "Tanpa dosen") +
            " &middot; " +
            escapeHtml(formatShortDate(t.date)) +
            " (" +
            Math.abs(daysLeft(t.date)) +
            " hari lalu)" +
            "</div></div>" +
            (state.profile.role === "korti" || safeLink
              ? '<span class="expired-task-actions">' +
                (state.profile.role === "korti"
                  ? '<button type="button" class="btn-soft fx-btn" onclick="editExpiredTask(' +
                    t.id +
                    ')">Edit</button>'
                  : "") +
                (safeLink
                  ? '<a class="link fx-btn expired-task-link" href="' +
                    escapeHtml(safeLink) +
                    '" target="_blank" rel="noopener noreferrer">Link ' +
                    ICON.external +
                    "</a>"
                  : "") +
                "</span>"
              : "") +
            "</div>"
          );
        })
        .join("") +
      "</div>"
    : '<div class="empty-state">Tidak ada tugas yang lewat lebih dari 7 hari.</div>';

  return (
    '<div class="class-members-backdrop expired-backdrop" role="presentation" onclick="if(event.target===this)closeExpiredTasks()">' +
    '<section class="class-members-modal notifications-modal expired-modal" role="dialog" aria-modal="true" aria-labelledby="expiredTasksTitle">' +
    '<div class="class-members-modal-head"><div><h2 id="expiredTasksTitle">Lewat &gt;7 hari</h2>' +
    "<p>" +
    expired.length +
    " tugas melewati tenggat lebih dari 7 hari</p></div>" +
    '<button type="button" class="modal-close" aria-label="Tutup" onclick="closeExpiredTasks()">&times;</button></div>' +
    body +
    '<div class="class-members-modal-actions"><button type="button" class="btn-soft fx-btn" onclick="closeExpiredTasks()">Tutup</button></div>' +
    "</section></div>"
  );
}

function renderBeranda() {
  var toastMsg = state.toast;
  state.toast = "";
  var allTasks = state.tasks.filter(function (t) {
    return !isExpiredTask(t);
  });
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
    renderBanner(toastMsg) +
    '<div class="page-head">' +
    '<div class="home-page-head-copy">' +
    '<p class="page-head-sub">' +
    todayDateHeader() +
    " &middot; " +
    escapeHtml(getClassName("Kelas Aktif")) +
    "</p>" +
    "<h1>Hai, " +
    escapeHtml(state.profile.name) +
    "</h1></div>" +
    '<div class="head-right home-head-right">' +
    '<div class="home-head-toprow">' +
    (state.profile.role === "korti"
      ? '<span class="mode-pill">Korti</span>'
      : "") +
    progressRing(doneCount, allTasks.length, 50) +
    '</div>' + renderNotificationButton() +
    "</div></div>";

  if (hero) {
    var heroLink = sanitizeHttpUrl(hero.link);
    var canOpenHeroDetail = Boolean(state.profile);
    var heroKey = "task-" + String(hero.id);
    var isHeroDetailOrigin =
      activeCardDetail &&
      activeCardDetail.type === "task" &&
      String(activeCardDetail.id) === String(hero.id);
    html +=
      '<div class="hero-card stagger-item' +
      (canOpenHeroDetail ? " task-detail-source" : "") +
      (isHeroDetailOrigin ? " is-detail-origin" : "") +
      '" style="--stagger-index:0"' +
      (canOpenHeroDetail
        ? ' role="article" tabindex="0" aria-label="Buka detail tugas: ' +
          escapeHtml(hero.subject) +
          '. Tekan Enter atau Spasi untuk membuka." data-shared-key="' +
          escapeHtml(heroKey) +
          '" data-task-id="' +
          escapeHtml(String(hero.id)) +
          '" onclick="openTaskDetail(this.dataset.taskId,event)" onkeydown="activateCardDetail(event,this)"'
        : "") +
      ">" +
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
      (heroLink ? " &middot; Kumpul via link" : "") +
      "</p></div>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn-hero-primary fx-btn" onclick="toggleTask(' +
      hero.id +
      ')">' +
      ICON.check +
      "<span>Tandai selesai</span></button>" +
      (heroLink
        ? '<a class="btn-hero-ghost fx-btn" href="' +
          escapeHtml(heroLink) +
          '" target="_blank" rel="noopener noreferrer">Link ' +
          ICON.external +
          "</a>"
        : "") +
      "</div></div>";
  } else {
    html +=
      '<div class="card empty-state stagger-item" style="--stagger-index:0"><strong>Semua tugas selesai</strong>Waktunya istirahat sebentar.</div>';
  }

  html +=
    '<div class="stats-grid">' +
    '<button type="button" class="card card-interactive stat-card fx-btn stagger-item" style="--stagger-index:1" data-flip-key="stat-tasks" onclick="location.hash=\'#tugas\'">' +
    '<span class="stat-label">Tugas aktif</span>' +
    '<span class="stat-num">' +
    pending.length +
    "</span>" +
    '<span class="stat-sub">' +
    doneCount +
    " sudah selesai</span></button>" +
    '<button type="button" class="card card-interactive stat-card fx-btn stagger-item" style="--stagger-index:2" data-flip-key="stat-agenda" onclick="goScheduleDay(\'' +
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
    var agendaDate = weekDates().find(function (date) {
      return date.key === agendaDay;
    });
    var agendaDateStr = agendaDate ? agendaDate.dateStr : todayPlus(0);
    html += '<div class="mini-timeline">';
    agendaList.slice(0, 3).forEach(function (c, idx) {
      var tone = subjectTone(c.subject);
      var scheduleKey = "sched-" + String(c.id);
      var isScheduleDetailOrigin =
        activeCardDetail &&
        activeCardDetail.type === "schedule" &&
        String(activeCardDetail.id) === String(c.id);
      html +=
        '<div class="mini-item tone-' +
        tone +
        ' stagger-item" style="--stagger-index:' +
        Math.min(3 + idx, 6) +
        '" data-flip-key="agenda-' +
        c.id +
        '">' +
        '<span class="mini-dot tone-dot" aria-hidden="true"></span>' +
        '<div class="card card-interactive row mini-schedule-card schedule-detail-source' +
        (isScheduleDetailOrigin ? " is-detail-origin" : "") +
        '" role="article" tabindex="0" aria-label="Buka detail kelas: ' +
        escapeHtml(c.subject) +
        '. Tekan Enter atau Spasi untuk membuka." data-shared-key="' +
        escapeHtml(scheduleKey) +
        '" data-schedule-id="' +
        escapeHtml(String(c.id)) +
        '" data-schedule-date="' +
        escapeHtml(agendaDateStr) +
        '" onclick="openScheduleDetail(this.dataset.scheduleId,this.dataset.scheduleDate,event)" onkeydown="activateCardDetail(event,this)">' +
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
  var tasks = state.tasks
    .filter(function (t) {
      return !isExpiredTask(t);
    })
    .sort(function (a, b) {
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
  var oldDone = [];
  if (state.filter === "selesai") {
    var sortedDone = filtered.slice().sort(function (a, b) {
      return daysLeft(b.date) - daysLeft(a.date);
    });
    filtered = sortedDone.filter(function (t) {
      return !isOldDoneTask(t);
    });
    oldDone = sortedDone.filter(isOldDoneTask);
  }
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
    '<p class="page-head-desc">Link pengumpulan tersedia di tiap tugas</p></div>' +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-pill fx-btn" onclick="state.editingId=null;location.hash=\'#tambah\'">' +
        ICON.plus +
        "<span>Tambah</span></button>"
      : "") +
    "</div>";

  html += renderBanner(toastMsg);

  html +=
    '<div class="card row stagger-item" style="gap:16px;justify-content:flex-start;--stagger-index:0" data-flip-key="tugas-progress">' +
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
    '<div class="segmented stagger-item" style="--stagger-index:1" role="tablist" aria-label="Filter tugas">' +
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
  if (filtered.length === 0 && oldDone.length === 0) {
    html +=
      '<div class="empty-state"><strong>Belum ada tugas</strong>Tidak ada tugas di kategori ini.</div>';
  }
  filtered.forEach(function (t, idx) {
    var urgent = !t.done && daysLeft(t.date) <= 1;
    var labelMatkul = t.matkul || t.subject;
    var tone = subjectTone(labelMatkul);
    var taskKey = "task-" + String(t.id);
    var isTaskDetailOrigin =
      activeCardDetail &&
      activeCardDetail.type === "task" &&
      String(activeCardDetail.id) === String(t.id);
    var calendarUrl = buildTaskCalendarUrl(t);
    var safeTaskLink = sanitizeHttpUrl(t.link);
    html +=
      '<div class="card card-interactive task-card stagger-item' +
      " task-detail-source" +
      (t.done ? " is-done" : "") +
      (isTaskDetailOrigin ? " is-detail-origin" : "") +
      '" style="--stagger-index:' +
      Math.min(2 + idx, 6) +
      '" data-flip-key="task-' +
      escapeHtml(String(t.id)) +
      '" data-task-id="' +
      escapeHtml(String(t.id)) +
      '" data-shared-key="' +
      escapeHtml(taskKey) +
      '" role="article" tabindex="0" aria-label="Buka detail tugas: ' +
      escapeHtml(t.subject) +
      '. Tekan Enter atau Spasi untuk membuka detail."' +
      ' onclick="handleTaskCardClick(this.dataset.taskId,event)" onkeydown="activateTaskCard(event,this)"' +
      ">" +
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
      (t.done
        ? '<span class="due-text">Selesai</span>'
        : '<span class="task-due-wrap">' +
          '<span class="due-text' +
          (urgent ? " is-soon" : "") +
          '">' +
          deadlineLabel(t) +
          "</span>" +
          (calendarUrl
            ? '<a class="cal-icon-btn fx-btn" href="' +
              escapeHtml(calendarUrl) +
              '" onclick="openCalendarIntent(event,this.href)" target="_blank" rel="noopener noreferrer" aria-label="Tambah ke Google Calendar: ' +
              escapeHtml(t.subject) +
              '" title="Tambah ke Google Calendar">' +
              ICON.calendarAdd +
              "</a>"
            : "") +
          "</span>") +
      "</div>" +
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
      (safeTaskLink
        ? '<a class="link fx-btn" href="' +
          escapeHtml(safeTaskLink) +
          '" target="_blank" rel="noopener noreferrer">Link ' +
          ICON.external +
          "</a>"
        : "") +
      "</span></div></div></div>";
  });
  if (state.filter === "selesai" && oldDone.length > 0) {
    html +=
      '<div class="archive-accordion">' +
      '<button type="button" class="archive-accordion-toggle fx-btn" aria-expanded="' +
      oldDoneExpanded +
      '" onclick="toggleOldDoneHistory()">' +
      '<span class="archive-arrow' +
      (oldDoneExpanded ? " is-open" : "") +
      '" aria-hidden="true">&#9656;</span>' +
      "<span>Riwayat selesai lama (" +
      oldDone.length +
      ")</span></button>";
    if (oldDoneExpanded) {
      html += '<div class="archive-done-list">';
      oldDone.forEach(function (t) {
        var safeLink = sanitizeHttpUrl(t.link);
        html +=
          '<div class="archive-done-row">' +
          '<span class="archive-done-title">' +
          escapeHtml(t.subject) +
          "</span>" +
          '<span class="archive-done-date">' +
          escapeHtml(formatShortDate(t.date)) +
          "</span>" +
          (safeLink
            ? '<a class="archive-done-link fx-btn" href="' +
              escapeHtml(safeLink) +
              '" target="_blank" rel="noopener noreferrer" aria-label="Buka link: ' +
              escapeHtml(t.subject) +
              '" title="Buka link">' +
              ICON.external +
              "</a>"
            : "") +
          "</div>";
      });
      html += "</div>";
    }
    html += "</div>";
  }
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
    " &middot; " +
    escapeHtml(getClassName("Kelas Aktif")) +
    "</p></div>" +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-pill fx-btn" onclick="state.editingScheduleId=null;location.hash=\'#jadwalform\'">' +
        ICON.plus +
        "<span>Atur</span></button>"
      : "") +
    "</div>";

  html += renderBanner(toastMsg);

  html +=
    '<div class="week-strip stagger-item" style="--stagger-index:0" role="tablist" aria-label="Pilih hari">' +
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

  var selectedDateObj = week.find(function (d) {
    return d.key === state.selectedDay;
  });
  var selectedDateStr = selectedDateObj ? selectedDateObj.dateStr : todayPlus(0);

  if (items.length) {
    html += '<div class="stack">';
    items.forEach(function (c, idx) {
      var tone = subjectTone(c.subject);
      var scheduleKey = "sched-" + String(c.id);
      var isScheduleDetailOrigin =
        activeCardDetail &&
        activeCardDetail.type === "schedule" &&
        String(activeCardDetail.id) === String(c.id);
      var calendarUrl = buildScheduleCalendarUrl(c, selectedDateStr);
      html +=
        '<div class="schedule-row stagger-item" style="--stagger-index:' +
        Math.min(1 + idx, 6) +
        '" data-flip-key="sched-' +
        c.id +
        '">' +
        '<div class="schedule-hours">' +
        '<span class="start">' +
        fmtTime(c.start) +
        "</span>" +
        '<span class="end">' +
        fmtTime(c.end) +
        "</span></div>" +
        '<div class="schedule-block tone-' +
        tone +
        (isScheduleDetailOrigin ? " is-detail-origin" : "") +
        ' schedule-detail-source" role="article" tabindex="0" aria-label="Buka detail kelas: ' +
        escapeHtml(c.subject) +
        '. Tekan Enter atau Spasi untuk membuka." data-shared-key="' +
        escapeHtml(scheduleKey) +
        '" data-schedule-id="' +
        escapeHtml(String(c.id)) +
        '" data-schedule-date="' +
        escapeHtml(selectedDateStr) +
        '" onclick="openScheduleDetail(this.dataset.scheduleId,this.dataset.scheduleDate,event)" onkeydown="activateCardDetail(event,this)">' +
        '<div class="schedule-block-head">' +
        '<div class="schedule-block-title">' +
        escapeHtml(c.subject) +
        "</div>" +
        '<span class="schedule-head-actions">' +
        (calendarUrl
          ? '<a class="schedule-cal-btn fx-btn" href="' +
            escapeHtml(calendarUrl) +
            '" onclick="openCalendarIntent(event,this.href)" target="_blank" rel="noopener noreferrer" aria-label="Tambah ke Google Calendar: ' +
            escapeHtml(c.subject) +
            '" title="Tambah ke Google Calendar">' +
            ICON.calendarAdd +
            "</a>"
          : "") +
        (state.profile.role === "korti"
          ? '<button type="button" class="btn-block-edit fx-btn" onclick="editSchedule(' +
            c.id +
            ')">Edit</button>'
          : "") +
        "</span></div>" +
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

function renderApprovalGate() {
  var rejected = membershipStatus === "rejected";
  return (
    '<section class="card approval-gate" aria-labelledby="approvalGateTitle">' +
    '<div class="settings-icon approval-gate-icon">' + ICON.lock + '</div>' +
    '<h1 id="approvalGateTitle">Menunggu persetujuan Korti / Admin</h1>' +
    '<p>' + (rejected
      ? "Permintaan bergabung ke kelas ini ditolak. Hubungi admin kelas jika Anda merasa ini keliru."
      : "Akun Anda sudah terdaftar. Beranda, Tugas, dan Jadwal akan terbuka setelah Korti atau Admin menyetujui permintaan Anda.") + '</p>' +
    (!rejected
      ? '<button type="button" class="btn-soft fx-btn" onclick="refreshMembershipApproval()">Periksa status</button>'
      : "") +
    '<button type="button" class="btn-danger fx-btn" onclick="signOutSupabase()">Keluar</button>' +
    '</section>'
  );
}

function renderPendingMembersSection() {
  var html =
    '<section class="section pending-approvals"><div class="section-head">' +
    '<h3 class="section-title">Permintaan bergabung</h3>' +
    '<button type="button" class="btn-text fx-btn" onclick="pendingMembersLoaded=false;pendingMembersError=\'\';loadPendingMembers()">Muat ulang</button></div>';
  if (pendingMembersLoading && !pendingMembersLoaded) {
    return html + '<div class="empty-state">Memuat permintaan anggota...</div></section>';
  }
  if (pendingMembersError) {
    return html + '<div class="banner"><span>' + escapeHtml(pendingMembersError) + '</span></div></section>';
  }
  if (!pendingMembersLoaded || pendingMembers.length === 0) {
    return html + '<div class="empty-state"><strong>Tidak ada permintaan</strong>Belum ada anggota yang menunggu persetujuan.</div></section>';
  }
  html += '<div class="stack">';
  pendingMembers.forEach(function (member) {
    var busy = pendingActionUserId !== null;
    html +=
      '<article class="card approval-request">' +
      '<div><div class="item-title">' + escapeHtml(member.name) + '</div>' +
      '<div class="item-meta">ID akun: ' + escapeHtml(member.userId) + '</div></div>' +
      '<div class="approval-actions">' +
      '<button type="button" class="btn-primary fx-btn"' + (busy ? ' disabled' : '') +
      ' onclick="reviewPendingMember(\'' + escapeHtml(member.userId) + '\',\'approved\')">Setujui</button>' +
      '<button type="button" class="btn-danger approval-reject fx-btn"' + (busy ? ' disabled' : '') +
      ' onclick="reviewPendingMember(\'' + escapeHtml(member.userId) + '\',\'rejected\')">Tolak</button>' +
      '</div></article>';
  });
  return html + '</div></section>';
}

function renderKelas() {
  var toastMsg = state.toast;
  state.toast = "";
  var expiredCount = state.tasks.filter(isExpiredTask).length;
  var html =
    '<div class="page-head">' +
    '<div><h1>Kelas</h1>' +
    '<p class="page-head-desc">' +
    escapeHtml(getClassName("Kelas Aktif")) +
    " &middot; " +
    (state.memberCount === null
      ? "anggota kelas"
      : state.memberCount + " anggota tersinkron") +
    "</p>" +
    '<div class="class-head-actions">' +
    '<button type="button" class="class-members-link fx-btn" onclick="openClassMembers()">Lihat anggota kelas</button>' +
    (expiredCount > 0
      ? '<button type="button" class="expired-badge fx-btn" onclick="openExpiredTasks()">Kedaluwarsa &middot; ' +
        expiredCount +
        "</button>"
      : "") +
    "</div>" +
    "</div>" +
    '<button type="button" class="settings-shortcut fx-btn" aria-label="Buka Profil dan Pengaturan" title="Profil dan Pengaturan" onclick="location.hash=\'#pengaturan\'">' +
    ICON.profile +
    "</button></div>";

  html += renderBanner(toastMsg);

  html +=
    '<section class="section">' +
    '<div class="section-head class-subjects-head">' +
    '<h3 class="section-title class-subjects-title">Mata kuliah</h3>' +
    (state.profile.role === "korti"
      ? '<button type="button" class="btn-soft class-add-subject fx-btn" onclick="state.editingSubjectId=null;location.hash=\'#subjectform\'">' + ICON.plus + ' Tambah</button>'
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
      '<div class="card card-interactive row stagger-item" style="--stagger-index:' +
      Math.min(i, 6) +
      '">' +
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

  if (membershipStatus === "approved" && membershipRole === "admin") {
    html += renderPendingMembersSection();
    if (!pendingMembersLoaded && !pendingMembersLoading && !pendingMembersError) {
      setTimeout(loadPendingMembers, 0);
    }
  }

  var calIncludeDetails = getCalendarIncludeDetails();
  html +=
    '<div class="card settings-card stagger-item" style="--stagger-index:' +
    Math.min(state.subjects.length, 6) +
    '">' +
    '<div class="settings-row">' +
    '<div class="row" style="justify-content:flex-start;flex:1;min-width:0">' +
    '<span class="settings-icon">' +
    ICON.jadwal +
    "</span>" +
    '<div class="flex-1">' +
    '<div class="item-title">Auto-include Link di Kalender</div>' +
    '<div class="item-meta">Sertakan link, ruang, dosen &amp; matkul saat membuka Google Calendar (bukan push OS)</div></div></div>' +
    '<button type="button" class="toggle" role="switch" aria-checked="' +
    calIncludeDetails +
    '" aria-label="Auto-include link di kalender" onclick="toggleCalendarIncludeDetails()">' +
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

function renderPengaturan() {
  var displayNameValue = profileNameDraft === null ? state.profile.name : profileNameDraft;
  var className = getClassName("SI 3A").replace(/^Kelas\s+/i, "");
  var email = accountEmail || "Tidak tersedia";
  var logoutButton = window.RMCDB && RMCDB.isConfigured()
    ? '<button type="button" class="btn-danger settings-logout fx-btn" onclick="signOutSupabase()">Keluar</button>'
    : '<button type="button" class="btn-danger settings-logout fx-btn" onclick="resetProfile(event)">Keluar</button>';
  return (
    '<div class="page-head"><div><h1>Pengaturan</h1><p class="page-head-desc">Profil dan preferensi tampilan</p></div>' +
    '<a class="settings-back fx-btn" href="#kelas" aria-label="Kembali ke Kelas">' + ICON.back + '</a></div>' +
    '<section class="section stagger-item" style="--stagger-index:0"><h3 class="section-title">Profil</h3>' +
    '<div class="card settings-profile-card"><div class="row settings-profile-main">' +
    '<div class="avatar">' + escapeHtml(initialOf(state.profile.name)) + '</div>' +
    '<div class="flex-1"><div class="item-title">' + escapeHtml(state.profile.name) + '</div>' +
    '<div class="item-meta">' + (membershipRole === "admin" ? "Admin" : state.profile.role === "korti" ? "Korti" : "Mahasiswa") + ' &middot; Kelas ' + escapeHtml(className) + '</div></div></div>' +
    '<div class="settings-profile-email"><span>Email terdaftar</span><strong>' + escapeHtml(email) + '</strong></div>' +
    '</div></section>' +
    '<section class="section stagger-item" style="--stagger-index:1"><h3 class="section-title">Nama panggilan</h3>' +
    '<div class="card"><form class="form-stack" novalidate onsubmit="submitDisplayNameUpdate(event)">' +
    '<div class="group"><label for="displayName">Nama yang ditampilkan</label>' +
    '<input id="displayName" name="displayName" class="field" type="text" autocomplete="nickname" required value="' + escapeHtml(displayNameValue) +
    '" aria-describedby="profileNameFeedback" oninput="profileNameDraft=this.value"></div>' +
    '<div id="profileNameFeedback" class="profile-name-feedback' + (profileNameFeedbackType ? " is-" + profileNameFeedbackType : "") +
    '" role="' + (profileNameFeedbackType === "error" ? "alert" : "status") + '" aria-live="polite">' + escapeHtml(profileNameFeedback) + '</div>' +
    '<button type="submit" class="btn-primary fx-btn">Simpan</button></form></div></section>' +
    '<section class="section theme-settings stagger-item" style="--stagger-index:2"><h3 class="section-title">Tema</h3>' +
    '<div class="theme-options" role="group" aria-label="Tema tampilan">' +
    [["dark", "Gelap"], ["light", "Terang"], ["auto", "Otomatis"]].map(function (option) {
      var icon = option[0] === "dark" ? ICON.moon : option[0] === "light" ? ICON.sun : ICON.autoTheme;
      return '<button type="button" class="theme-option' + (currentTheme === option[0] ? ' is-active' : '') + '" aria-pressed="' + (currentTheme === option[0]) + '" onclick="setTheme(\'' + option[0] + '\')">' + icon + '<span>' + option[1] + '</span></button>';
    }).join("") + '</div></section>' +
    '<div class="settings-actions stagger-item" style="--stagger-index:3">' + logoutButton + '</div>'
  );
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
    '<div class="group"><label for="link">Link pengumpulan (LMS / Drive / Form)</label><input id="link" name="link" class="field" type="url" placeholder="https://lms.kampus.ac.id" value="' +
    (editing ? escapeHtml(editing.link) : "") +
    '"></div>' +
    '<div class="group"><label for="deskripsi">Deskripsi (opsional)</label><textarea id="deskripsi" name="deskripsi" class="field" rows="3" placeholder="Tambahkan instruksi, format file, atau catatan tugas...">' +
    (editing ? escapeHtml(editing.description || "") : "") +
    "</textarea></div>" +
    '<button type="submit" class="btn-primary btn-morph fx-btn">' +
    (editing ? "Simpan Perubahan" : "Simpan &amp; Sinkronkan ke Kelas") +
    "</button>" +
    (editing
      ? '<button type="button" class="btn-danger fx-btn" onclick="deleteTask(' +
        editing.id +
        ')">Hapus Tugas Ini</button>'
      : '<p class="helper-center">Tugas langsung tampil di Beranda &amp; Tugas ' +
        (state.className.trim()
          ? "anggota kelas " + escapeHtml(state.className.trim())
          : "anggota kelas") +
        ".</p>") +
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
    '<div class="group"><label for="catatan">Catatan (opsional)</label><textarea id="catatan" name="catatan" class="field" rows="3" placeholder="Tambahkan catatan kelas, link materi, atau pengingat...">' +
    (editing ? escapeHtml(editing.notes || "") : "") +
    "</textarea></div>" +
    '<button type="submit" class="btn-primary btn-morph fx-btn">' +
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
    '<button type="submit" class="btn-primary btn-morph fx-btn">' +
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
  pengaturan: renderPengaturan,
  tambah: renderTambah,
  jadwalform: renderJadwalForm,
  subjectform: renderSubjectForm,
};

function renderAuthLoadingSkeleton() {
  var message = authTimedOut
    ? "Permintaan masuk melewati 30 detik. Periksa jaringan, lalu muat ulang untuk mencoba lagi."
    : authSlow
      ? "Koneksi lambat. Permintaan masuk masih diproses; pastikan jaringan tetap aktif."
      : "Sedang memeriksa akun Anda...";
  return (
    '<div class="onboarding auth-loading-state" role="status" aria-live="polite" aria-busy="true">' +
    '<div class="ob-hero"><div class="ob-logo"><div class="skeleton skeleton-circle"></div></div>' +
    '<div class="skeleton skeleton-line is-sm"></div><div class="skeleton skeleton-line is-lg"></div>' +
    '<div class="skeleton skeleton-line is-md"></div></div>' +
    '<div class="card ob-card auth-loading-card"><div class="auth-loading-message">' +
    (authTimedOut ? "" : '<span class="btn-spinner" aria-hidden="true"></span>') +
    "<strong>" +
    message +
    "</strong></div>" +
    '<div class="skeleton skeleton-pill" style="height:46px"></div>' +
    '<div class="skeleton skeleton-line is-md"></div>' +
    (authTimedOut
      ? '<button type="button" class="btn-primary fx-btn" onclick="location.reload()">Muat ulang</button>'
      : "") +
    "</div></div>"
  );
}

function renderSkeletonView(hash) {
  var header =
    '<div class="page-head">' +
    '<div class="flex-1" style="display:grid;gap:8px">' +
    '<div class="skeleton skeleton-line is-sm"></div>' +
    '<div class="skeleton skeleton-line is-lg"></div>' +
    "</div>" +
    '<div class="skeleton skeleton-circle"></div>' +
    "</div>";

  if (hash === "tugas") {
    return (
      '<div class="view-stack" aria-busy="true" aria-label="Memuat daftar tugas">' +
      header +
      '<div class="card row" style="gap:16px">' +
      '<div class="skeleton skeleton-circle" style="width:54px;height:54px"></div>' +
      '<div class="flex-1" style="display:grid;gap:8px">' +
      '<div class="skeleton skeleton-line is-md"></div>' +
      '<div class="skeleton skeleton-line is-sm"></div></div></div>' +
      '<div class="skeleton skeleton-pill" style="height:42px;border-radius:16px"></div>' +
      '<div class="stack">' +
      '<div class="card" style="display:grid;gap:10px"><div class="skeleton skeleton-line is-sm"></div><div class="skeleton skeleton-line is-md"></div><div class="skeleton skeleton-line"></div></div>' +
      '<div class="card" style="display:grid;gap:10px"><div class="skeleton skeleton-line is-sm"></div><div class="skeleton skeleton-line is-md"></div><div class="skeleton skeleton-line"></div></div>' +
      "</div></div>"
    );
  }

  if (hash === "jadwal") {
    return (
      '<div class="view-stack" aria-busy="true" aria-label="Memuat jadwal">' +
      header +
      '<div class="week-strip">' +
      '<div class="skeleton skeleton-pill" style="height:64px"></div>'.repeat(7) +
      "</div>" +
      '<div class="stack">' +
      '<div class="card" style="display:grid;gap:10px"><div class="skeleton skeleton-line is-md"></div><div class="skeleton skeleton-line is-sm"></div></div>' +
      '<div class="card" style="display:grid;gap:10px"><div class="skeleton skeleton-line is-md"></div><div class="skeleton skeleton-line is-sm"></div></div>' +
      "</div></div>"
    );
  }

  return (
    '<div class="view-stack" aria-busy="true" aria-label="Memuat beranda">' +
    header +
    '<div class="card" style="height:156px;display:grid;gap:12px;align-content:center">' +
    '<div class="skeleton skeleton-line is-sm"></div>' +
    '<div class="skeleton skeleton-line is-lg"></div>' +
    '<div class="skeleton skeleton-line is-md"></div></div>' +
    '<div class="stats-grid">' +
    '<div class="card" style="height:92px;display:grid;gap:8px"><div class="skeleton skeleton-line is-sm"></div><div class="skeleton skeleton-line is-lg"></div></div>' +
    '<div class="card" style="height:92px;display:grid;gap:8px"><div class="skeleton skeleton-line is-sm"></div><div class="skeleton skeleton-line is-lg"></div></div>' +
    "</div></div>"
  );
}

function shouldRunFlip(animate, hash) {
  if (animate) return false;
  if (prefersReducedMotion()) return false;
  if (isInitialLoading || ptrActive || remoteSyncInFlight) return false;
  if (classMembersModalOpen || notificationModalOpen) return false;
  if (isFormHash(hash)) return false;
  return true;
}

function captureFlipRects(container) {
  var rects = Object.create(null);
  if (!container) return rects;
  var nodes = container.querySelectorAll("[data-flip-key]");
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var key = el.getAttribute("data-flip-key");
    if (!key) continue;
    var rect = el.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      rects[key] = rect;
    }
  }
  return rects;
}

function playFlip(container, firstRects) {
  if (!container || !firstRects) return;
  var nodes = container.querySelectorAll("[data-flip-key]");
  var moved = [];
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    var key = el.getAttribute("data-flip-key");
    var first = key ? firstRects[key] : null;
    if (!first) continue;
    var last = el.getBoundingClientRect();
    var dx = first.left - last.left;
    var dy = first.top - last.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) continue;
    el.style.transition = "none";
    el.style.transform = "translate3d(" + dx + "px, " + dy + "px, 0)";
    moved.push(el);
  }
  if (!moved.length) return;
  void container.offsetHeight;
  requestAnimationFrame(function () {
    for (var j = 0; j < moved.length; j++) {
      (function (node) {
        node.classList.add("is-flipping");
        node.style.transition = "transform 0.34s var(--ease)";
        node.style.transform = "";
        var cleanup = function (ev) {
          if (ev && ev.target !== node) return;
          node.classList.remove("is-flipping");
          node.style.transition = "";
          node.removeEventListener("transitionend", cleanup);
        };
        node.addEventListener("transitionend", cleanup);
        setTimeout(cleanup, 380);
      })(moved[j]);
    }
  });
}

function syncModalScrollLock(locked) {
  document.documentElement.classList.toggle("modal-open", Boolean(locked));
  document.body.classList.toggle("modal-open", Boolean(locked));
  var background = document.querySelectorAll("#content > .view-stack, #navWrap");
  for (var i = 0; i < background.length; i++) {
    if (locked) {
      background[i].setAttribute("inert", "");
      background[i].setAttribute("aria-hidden", "true");
    } else {
      background[i].removeAttribute("inert");
      background[i].removeAttribute("aria-hidden");
    }
  }
}

function render() {
  var decorLayer = document.getElementById("decorLayer");
  var navWrap = document.getElementById("navWrap");
  var navFade = document.getElementById("navFade");
  var bottomnav = document.getElementById("bottomnav");
  var content = document.getElementById("content");

  if (isInitialLoading) {
    var skelHash = (location.hash || "#beranda").replace("#", "");
    syncModalScrollLock(false);
    if (authLoading) {
      decorLayer.classList.add("is-onboarding");
      content.classList.add("is-onboarding");
      navWrap.style.display = "none";
      navFade.style.display = "none";
      bottomnav.innerHTML = "";
      content.innerHTML = renderAuthLoadingSkeleton();
    } else {
      decorLayer.classList.remove("is-onboarding");
      content.classList.remove("is-onboarding");
      navWrap.style.display = "block";
      navFade.style.display = "block";
      content.innerHTML = renderSkeletonView(skelHash);
      syncNav(skelHash);
    }
    applyTheme(currentTheme);
    return;
  }

  if (
    window.RMCDB &&
    RMCDB.isConfigured() &&
    (isRecoveryMode || authRequired === true || !supabaseSessionActive)
  ) {
    syncModalScrollLock(false);
    decorLayer.classList.add("is-onboarding");
    content.classList.add("is-onboarding");
    navWrap.style.display = "none";
    navFade.style.display = "none";
    bottomnav.innerHTML = "";
    content.innerHTML = renderAuthView();
    applyTheme(currentTheme);
    return;
  }

  if (
    window.RMCDB &&
    RMCDB.isConfigured() &&
    state.profile &&
    membershipStatus !== "approved"
  ) {
    syncModalScrollLock(false);
    decorLayer.classList.add("is-onboarding");
    content.classList.add("is-onboarding");
    navWrap.style.display = "none";
    navFade.style.display = "none";
    bottomnav.innerHTML = "";
    content.innerHTML = renderApprovalGate();
    applyTheme(currentTheme);
    return;
  }

  if (!state.profile) {
    syncModalScrollLock(false);
    decorLayer.classList.add("is-onboarding");
    content.classList.add("is-onboarding");
    navWrap.style.display = "none";
    navFade.style.display = "none";
    bottomnav.innerHTML = "";
    content.innerHTML = localDemoOnboarding
      ? renderOnboarding()
      : renderAuthView();
    applyTheme(currentTheme);
    return;
  }

  decorLayer.classList.remove("is-onboarding");
  content.classList.remove("is-onboarding");
  navWrap.style.display = "block";
  navFade.style.display = "block";

  var hash = (location.hash || "#beranda").replace("#", "");
  if (!VIEWS[hash]) hash = "beranda";

  var animate = hash !== lastRenderedHash;
  var useFlip = shouldRunFlip(animate, hash);
  var firstRects = useFlip ? captureFlipRects(content) : null;
  lastRenderedHash = hash;
  content.innerHTML =
    '<div class="view-stack' +
    (animate ? " view-enter" : "") +
    '">' +
    (getSupabaseAvailabilityMessage()
      ? renderBanner(getSupabaseAvailabilityMessage())
      : "") +
    VIEWS[hash]() +
    "</div>" +
    (hash === "kelas" ? renderClassMembersModal() + renderExpiredTasksModal() : "") +
    renderCardDetailModal() +
    renderNotificationModal();
  if (useFlip && firstRects) {
    playFlip(content, firstRects);
  }
  syncModalScrollLock(
    notificationModalOpen ||
      activeCardDetail ||
      (hash === "kelas" && (classMembersModalOpen || expiredTasksModalOpen))
  );
  syncNav(hash);
  if (hash !== "kelas") state.toast = "";
  applyTheme(currentTheme);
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

document.addEventListener("keydown", function (ev) {
  if (!document.documentElement.classList.contains("modal-open")) return;
  var dialog = document.querySelector(".class-members-backdrop [role='dialog']");
  if (!dialog) return;
  if (ev.key === "Escape") {
    ev.preventDefault();
    if (notificationModalOpen) closeNotifications();
    else if (activeCardDetail) closeCardDetail();
    else if (classMembersModalOpen) closeClassMembers();
    else if (expiredTasksModalOpen) closeExpiredTasks();
    return;
  }
  if (ev.key !== "Tab") return;
  var focusable = dialog.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  if (!focusable.length) {
    ev.preventDefault();
    dialog.focus();
    return;
  }
  var first = focusable[0];
  var last = focusable[focusable.length - 1];
  if (ev.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
    ev.preventDefault();
    last.focus();
  } else if (!ev.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
    ev.preventDefault();
    first.focus();
  }
});

window.addEventListener("hashchange", function () {
  render();
  var activeHash = (location.hash || "#beranda").replace("#", "");
  if (!isFormHash(activeHash)) {
    refreshRemoteState({ skipOnForms: true });
  }
});
document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    refreshRemoteState({ force: true, skipOnForms: true });
  }
});
window.addEventListener("focus", function () {
  refreshRemoteState({ skipOnForms: true });
});
window.addEventListener("pageshow", function (ev) {
  if (ev.persisted) refreshRemoteState({ force: true, skipOnForms: true });
});
if (window.matchMedia) {
  var systemThemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var syncAutomaticTheme = function () {
    if (currentTheme === "auto") applyTheme("auto");
  };
  if (systemThemeQuery.addEventListener) systemThemeQuery.addEventListener("change", syncAutomaticTheme);
  else if (systemThemeQuery.addListener) systemThemeQuery.addListener(syncAutomaticTheme);
}
window.addEventListener("DOMContentLoaded", function () {
  initializeData();
});

function bindAuthStateListener() {
  if (authStateListenerBound || !window.RMCDB || typeof RMCDB.onAuthStateChange !== "function") {
    return;
  }
  authStateListenerBound = true;
  try {
    RMCDB.onAuthStateChange(function (event, session) {
      if (event === "PASSWORD_RECOVERY") {
        isRecoveryMode = true;
        supabaseSessionActive = Boolean(session);
        authRequired = true;
        authMode = "reset";
        authError = "";
        authNotice = "Silakan buat password baru untuk akun Anda.";
        state.profile = null;
        render();
      }
    });
  } catch (e) {
    console.warn("Gagal memasang listener auth state.", e);
  }
}

async function initializeData() {
  loadRememberPreference();
  try {
    var savedTheme = localStorage.getItem("rmc_theme");
    currentTheme = ["dark", "light", "auto"].indexOf(savedTheme) >= 0 ? savedTheme : "dark";
    applyTheme(currentTheme);
  } catch (error) { currentTheme = "dark"; }
  if (window.RMCDB && RMCDB.isConfigured()) {
    if (detectRecoveryUrl()) {
      isRecoveryMode = true;
      authMode = "reset";
      authNotice = "Silakan buat password baru untuk akun Anda.";
    }
    bindAuthStateListener();
    authRequired = true;
    state.profile = null;
    isInitialLoading = true;
    render();
    try {
      var session = await RMCDB.getSession();
      supabaseSessionActive = Boolean(session);
      if (isRecoveryMode) {
        authMode = "reset";
      } else {
        authError = "";
      }
    } catch (error) {
      supabaseSessionActive = false;
      authError = "";
    } finally {
      isInitialLoading = false;
    }
  } else {
    state.profile = null;
  }
  if (!isRecoveryMode && !location.hash) location.hash = "#beranda";
  render();
}

function applyRemoteState(remote, options) {
  options = options || {};
  if (!remote) throw new Error("Data kelas Supabase tidak tersedia.");
  state.tasks = remote.tasks;
  state.schedule = remote.schedule;
  state.subjects = remote.subjects;
  state.className =
    typeof remote.className === "string" ? remote.className : "";
  state.memberCount =
    Number.isInteger(remote.memberCount) && remote.memberCount >= 0
      ? remote.memberCount
      : null;
  membershipStatus = remote.status || null;
  membershipRole = remote.role || null;
  pendingMembers = [];
  pendingMembersLoaded = false;
  pendingMembersLoading = false;
  pendingMembersError = "";
  pendingActionUserId = null;
  var role =
    remote.role === "korti" || remote.role === "admin"
      ? "korti"
      : "mahasiswa";
  state.profile = {
    name:
      remote.name ||
      (state.profile && state.profile.name) ||
      (remote.user.email ? remote.user.email.split("@")[0] : "Mahasiswa"),
    role: role,
  };
  accountEmail = remote.user && remote.user.email ? remote.user.email : "";
  lastRemoteSyncAt = Date.now();
  save();
  if (!options.skipNotifications) {
    refreshNotifications();
  }
}

/* Pull-to-refresh gesture & status indicator */
(function initPullToRefresh() {
  var startY = 0;
  var startX = 0;
  var pulling = false;
  var syncing = false;
  var pullDist = 0;
  var THRESHOLD = 64;
  var hideTimer = null;

  function getEls() {
    return {
      indicator: document.getElementById("ptrIndicator"),
      label: document.querySelector("#ptrIndicator .ptr-label"),
      main: document.getElementById("content"),
    };
  }

  function canPullNow(ev) {
    if (syncing || remoteSyncInFlight || isInitialLoading) return false;
    if (!window.RMCDB || !RMCDB.isConfigured()) return false;
    if (authRequired || !supabaseSessionActive || !state.profile || membershipStatus !== "approved") return false;
    if (classMembersModalOpen || notificationModalOpen) return false;
    var activeHash = (location.hash || "#beranda").replace("#", "");
    if (isFormHash(activeHash)) return false;
    if ((window.scrollY || document.documentElement.scrollTop || 0) > 0) return false;
    if (ev.target && ev.target.closest && ev.target.closest("input, textarea, select, .class-members-backdrop")) {
      return false;
    }
    return true;
  }

  function updateIndicator(mode, text) {
    var els = getEls();
    if (!els.indicator || !els.label) return;
    clearTimeout(hideTimer);
    els.indicator.classList.remove("is-visible", "is-syncing", "is-done", "is-error");
    if (mode === "hidden") {
      els.indicator.setAttribute("aria-hidden", "true");
      return;
    }
    els.indicator.setAttribute("aria-hidden", "false");
    els.indicator.classList.add("is-visible");
    if (mode === "syncing") els.indicator.classList.add("is-syncing");
    if (mode === "done") els.indicator.classList.add("is-done");
    if (mode === "error") els.indicator.classList.add("is-error");
    els.label.textContent = text;
  }

  function resetPullOffset() {
    var els = getEls();
    if (els.main) {
      els.main.style.transition = prefersReducedMotion() ? "" : "transform 0.28s var(--ease-spring)";
      els.main.style.transform = "";
    }
  }

  document.addEventListener("touchstart", function (ev) {
    if (!ev.touches || ev.touches.length !== 1) return;
    if (!canPullNow(ev)) return;
    startY = ev.touches[0].clientY;
    startX = ev.touches[0].clientX;
    pulling = true;
    pullDist = 0;
  }, { passive: true });

  document.addEventListener("touchmove", function (ev) {
    if (!pulling || !ev.touches || ev.touches.length !== 1) return;
    var dy = ev.touches[0].clientY - startY;
    var dx = ev.touches[0].clientX - startX;
    if (dy <= 0 || Math.abs(dx) > dy) {
      if (pullDist > 0) {
        pullDist = 0;
        resetPullOffset();
        updateIndicator("hidden", "");
      }
      return;
    }
    if ((window.scrollY || document.documentElement.scrollTop || 0) > 0) {
      pulling = false;
      resetPullOffset();
      updateIndicator("hidden", "");
      return;
    }
    pullDist = Math.min(96, dy * 0.48);
    if (pullDist > 12) {
      ptrActive = true;
      var els = getEls();
      if (els.main && !prefersReducedMotion()) {
        els.main.style.transition = "none";
        els.main.style.transform = "translateY(" + Math.round(pullDist * 0.55) + "px)";
      }
      updateIndicator(
        "pull",
        pullDist >= THRESHOLD ? "Lepas untuk menyinkronkan" : "Tarik untuk menyinkronkan"
      );
    }
  }, { passive: true });

  document.addEventListener("touchend", async function () {
    if (!pulling) return;
    pulling = false;
    var shouldSync = pullDist >= THRESHOLD;
    pullDist = 0;
    resetPullOffset();
    if (!shouldSync) {
      ptrActive = false;
      updateIndicator("hidden", "");
      return;
    }
    syncing = true;
    ptrActive = true;
    updateIndicator("syncing", "Menyinkronkan...");
    var ok = await refreshRemoteState({ force: true, skipOnForms: true, silentOnError: true });
    syncing = false;
    ptrActive = false;
    if (ok) {
      updateIndicator("done", "✓ Tersinkron");
      hideTimer = setTimeout(function () { updateIndicator("hidden", ""); }, 1100);
    } else {
      updateIndicator("error", "Gagal menyinkronkan");
      hideTimer = setTimeout(function () { updateIndicator("hidden", ""); }, 1600);
    }
  }, { passive: true });

  document.addEventListener("touchcancel", function () {
    if (!pulling) return;
    pulling = false;
    ptrActive = false;
    pullDist = 0;
    resetPullOffset();
    updateIndicator("hidden", "");
  }, { passive: true });
})();
