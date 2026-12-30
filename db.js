(function (global) {
  "use strict";

  var config = global.RMC_SUPABASE_CONFIG || {};
  var url = String(config.url || "").trim();
  var anonKey = String(config.anonKey || "").trim();
  var classId = String(config.classId || "").trim();
  var client = null;
  var configError = null;

  if (url && anonKey) {
    if (global.supabase && typeof global.supabase.createClient === "function") {
      try {
        client = global.supabase.createClient(url, anonKey);
      } catch (error) {
        var errorMessage =
          typeof error === "string"
            ? error.trim()
            : error && typeof error.message === "string"
              ? error.message.trim()
              : "";
        configError = errorMessage
          ? "Gagal menginisialisasi Supabase client: " + errorMessage
          : "Gagal menginisialisasi Supabase client. Periksa URL, public anon/publishable key, dan versi SDK.";
      }
    } else {
      configError = "Supabase SDK tidak termuat; data tetap memakai penyimpanan lokal.";
    }
  } else if (url || anonKey) {
    configError = "Isi SUPABASE_URL dan SUPABASE_ANON_KEY agar sinkronisasi aktif.";
  }
  if (client && !classId) {
    configError = "classId belum diatur; data tetap memakai penyimpanan lokal.";
  }

  function isConfigured() {
    return Boolean(client && classId);
  }

  function getRedirectUrl() {
    if (global.location) {
      return new global.URL("./", global.location.href).href;
    }
    return undefined;
  }

  function requireClient() {
    if (!client) throw new Error("Konfigurasi Supabase belum tersedia.");
    if (!classId) throw new Error("classId belum diatur di konfigurasi Supabase.");
    return client;
  }

  async function getCurrentMembership() {
    var db = requireClient();
    var result = await db.auth.getUser();
    if (result.error) throw result.error;
    var user = result.data.user;
    if (!user) throw new Error("Silakan masuk dengan akun Supabase terlebih dahulu.");

    var membership = await db
      .from("class_members")
      .select("role,status")
      .eq("class_id", classId)
      .eq("user_id", user.id)
      .maybeSingle();
    if (membership.error) throw membership.error;
    if (membership.data) {
      return { db: db, user: user, role: membership.data.role, status: membership.data.status };
    }
    var created = await db
      .from("class_members")
      .insert({ class_id: classId, user_id: user.id, role: "member", status: "pending" })
      .select("role,status")
      .single();
    if (created.error) {
      var retry = await db
        .from("class_members")
        .select("role,status")
        .eq("class_id", classId)
        .eq("user_id", user.id)
        .maybeSingle();
      if (retry.error || !retry.data) throw created.error;
      return { db: db, user: user, role: retry.data.role, status: retry.data.status };
    }
    return { db: db, user: user, role: created.data.role, status: created.data.status };
  }

  async function getContext(mustManage) {
    var context = await getCurrentMembership();
    if (context.status !== "approved") {
      throw new Error("Akun ini belum disetujui sebagai anggota kelas.");
    }
    if (
      mustManage &&
      context.role !== "korti" &&
      context.role !== "admin"
    ) {
      throw new Error("Hanya korti atau admin kelas yang dapat mengubah data.");
    }
    return context;
  }

  async function authorizeWrite() {
    return (await getContext(true)).role;
  }

  async function getSession() {
    var result = await requireClient().auth.getSession();
    if (result.error) throw result.error;
    return result.data.session;
  }

  async function updateDisplayName(newName) {
    var displayName = typeof newName === "string" ? newName.trim() : "";
    if (!displayName) throw new Error("Nama panggilan tidak boleh kosong.");

    var db = requireClient();
    var authResult = await db.auth.getUser();
    if (authResult.error) throw authResult.error;
    if (!authResult.data.user) {
      throw new Error("Silakan masuk dengan akun Supabase terlebih dahulu.");
    }

    var profileResult = await db
      .from("profiles")
      .update({ display_name: displayName })
      .eq("id", authResult.data.user.id)
      .select("display_name")
      .single();
    if (profileResult.error) throw profileResult.error;

    var metadataError = null;
    try {
      var metadataResult = await db.auth.updateUser({
        data: { name: displayName },
      });
      metadataError = metadataResult.error;
    } catch (error) {
      metadataError = error;
    }

    return {
      name: profileResult.data.display_name,
      metadataUpdated: !metadataError,
      metadataError: metadataError
        ? metadataError.message || "Metadata akun tidak dapat diperbarui."
        : "",
    };
  }

  function mapTask(row) {
    var due = new Date(row.due_at);
    return {
      id: row.id,
      subject: row.title,
      matkul: row.course_name,
      dosen: row.instructor || "",
      date: due.getFullYear() + "-" + String(due.getMonth() + 1).padStart(2, "0") + "-" + String(due.getDate()).padStart(2, "0"),
      time: String(due.getHours()).padStart(2, "0") + ":" + String(due.getMinutes()).padStart(2, "0"),
      link: row.source_url || "",
      description: row.description == null ? "" : String(row.description).trim(),
      done: Boolean(row.done),
    };
  }

  function mapSchedule(row) {
    return {
      id: row.id,
      day: row.weekday,
      start: String(row.starts_at).slice(0, 5),
      end: String(row.ends_at).slice(0, 5),
      subject: row.course_name,
      dosen: row.instructor || "",
      room: row.room || "",
      notes: row.notes == null ? "" : String(row.notes).trim(),
    };
  }

  function mapSubject(row) {
    return { id: row.id, name: row.course_name, dosen: row.instructor || "" };
  }

  async function getMemberCount(db) {
    try {
      var result = await db
        .from("class_members")
        .select("user_id", { count: "exact", head: true })
        .eq("class_id", classId)
        .eq("status", "approved");
      if (result.error) throw result.error;
      return Number.isInteger(result.count) && result.count >= 0
        ? result.count
        : null;
    } catch (error) {
      console.warn("Jumlah anggota kelas tidak dapat dimuat.", error);
      return null;
    }
  }

  async function sync() {
    if (!isConfigured()) return null;
    var context = await getCurrentMembership();
    if (context.status !== "approved") {
      var ownProfile = await context.db
        .from("profiles")
        .select("display_name")
        .eq("id", context.user.id)
        .maybeSingle();
      if (ownProfile.error) throw ownProfile.error;
      return {
        user: context.user,
        role: context.role,
        status: context.status,
        name: (ownProfile.data && ownProfile.data.display_name) || "",
        className: "",
        memberCount: null,
        tasks: [],
        schedule: [],
        subjects: [],
      };
    }
    var tables = await Promise.all([
      context.db.from("assignments").select("*").eq("class_id", classId).is("deleted_at", null).order("due_at"),
      context.db.from("class_schedules").select("*").eq("class_id", classId).is("deleted_at", null),
      context.db.from("class_subjects").select("*").eq("class_id", classId).is("deleted_at", null),
      context.db.from("profiles").select("display_name").eq("id", context.user.id).maybeSingle(),
      context.db.from("classes").select("id, name").eq("id", classId).maybeSingle(),
      getMemberCount(context.db),
    ]);
    var tableLabels = ["assignments", "class_schedules", "class_subjects", "profiles", "classes"];
    tables.slice(0, 5).forEach(function (result, index) {
      if (result.error) {
        var syncError = new Error(
          "Gagal menyinkronkan " + tableLabels[index] + ": " +
            (result.error.message || "akses ditolak.")
        );
        syncError.cause = result.error;
        throw syncError;
      }
    });
    return {
      user: context.user,
      role: context.role,
      status: context.status,
      name: (tables[3].data && tables[3].data.display_name) || "",
      className: (tables[4].data && tables[4].data.name) || "",
      memberCount: tables[5],
      tasks: tables[0].data.map(mapTask),
      schedule: tables[1].data.map(mapSchedule),
      subjects: tables[2].data.map(mapSubject),
    };
  }

  async function listPendingMembers() {
    var context = await getContext(false);
    if (context.role !== "admin") {
      throw new Error("Hanya admin kelas yang dapat meninjau permintaan anggota.");
    }
    var members = await context.db
      .from("class_members")
      .select("user_id,role,status,joined_at")
      .eq("class_id", classId)
      .eq("status", "pending")
      .order("joined_at", { ascending: true });
    if (members.error) throw members.error;
    if (!members.data.length) return [];

    var userIds = members.data.map(function (member) { return member.user_id; });
    var profiles = await context.db
      .from("profiles")
      .select("id,display_name")
      .in("id", userIds);
    if (profiles.error) throw profiles.error;
    var names = {};
    profiles.data.forEach(function (profile) { names[profile.id] = profile.display_name; });
    return members.data.map(function (member) {
      return {
        userId: member.user_id,
        name: names[member.user_id] || "Anggota baru",
        joinedAt: member.joined_at,
      };
    });
  }

  async function listApprovedMembers() {
    var context = await getContext(false);
    var members = await context.db
      .from("class_members")
      .select("user_id,role")
      .eq("class_id", classId)
      .eq("status", "approved");
    if (members.error) throw members.error;
    if (!members.data.length) return [];

    var userIds = members.data.map(function (member) { return member.user_id; });
    var profiles = await context.db
      .from("profiles")
      .select("id,display_name")
      .in("id", userIds);
    if (profiles.error) throw profiles.error;
    var names = {};
    profiles.data.forEach(function (profile) { names[profile.id] = profile.display_name; });
    return members.data.map(function (member) {
      var name = names[member.user_id] || "Anggota";
      return {
        name: name,
        role: member.role === "admin" ? "Admin" : member.role === "korti" ? "Korti" : "Mahasiswa",
      };
    }).sort(function (a, b) {
      return a.name.localeCompare(b.name, "id", { sensitivity: "base" });
    });
  }

  async function listNotifications() {
    var context = await getContext(false);
    var notifications = await context.db
      .from("notifications")
      .select("id,class_id,actor_id,event_type,title,body,target_page,target_id,created_at")
      .or("class_id.eq." + classId + ",class_id.is.null")
      .order("created_at", { ascending: false })
      .limit(30);
    if (notifications.error) {
      var notifErr = new Error(
        "Gagal memuat notifications: " + (notifications.error.message || "akses ditolak.")
      );
      notifErr.cause = notifications.error;
      throw notifErr;
    }
    var items = notifications.data || [];
    if (!items.length) return [];
    var reads = await context.db
      .from("notification_reads")
      .select("notification_id")
      .eq("user_id", context.user.id)
      .in("notification_id", items.map(function (item) { return item.id; }));
    if (reads.error) {
      var readsErr = new Error(
        "Gagal memuat notification_reads: " + (reads.error.message || "akses ditolak.")
      );
      readsErr.cause = reads.error;
      throw readsErr;
    }
    var readIds = {};
    (reads.data || []).forEach(function (read) { readIds[String(read.notification_id)] = true; });
    return items.map(function (item) {
      return { notification: item, unread: !readIds[String(item.id)] };
    });
  }

  async function markNotificationsRead(notificationIds) {
    var context = await getContext(false);
    var ids = Array.from(new Set((notificationIds || []).filter(function (id) { return id != null; })));
    if (!ids.length) return;
    var rows = ids.map(function (id) {
      return { notification_id: id, user_id: context.user.id, read_at: new Date().toISOString() };
    });
    var result = await context.db
      .from("notification_reads")
      .upsert(rows, { onConflict: "notification_id,user_id", ignoreDuplicates: true });
    if (result.error) throw result.error;
  }

  async function createNotification(input) {
    try {
      var context = await getContext(true);
      var result = await context.db.from("notifications").insert({
        class_id: classId,
        actor_id: context.user.id,
        event_type: input.eventType,
        title: input.title,
        body: input.body,
        target_page: input.targetPage || null,
        target_id: input.targetId == null ? null : input.targetId,
      });
      if (result.error) throw result.error;
      return true;
    } catch (error) {
      console.warn("Notifikasi tidak dapat disimpan.", error);
      return false;
    }
  }

  async function reviewPendingMember(userId, status) {
    if (status !== "approved" && status !== "rejected") {
      throw new Error("Status persetujuan tidak valid.");
    }
    var context = await getContext(false);
    if (context.role !== "admin") {
      throw new Error("Hanya admin kelas yang dapat meninjau permintaan anggota.");
    }
    var result = await context.db
      .from("class_members")
      .update({ status: status })
      .eq("class_id", classId)
      .eq("user_id", userId)
      .eq("status", "pending")
      .select("user_id,status")
      .maybeSingle();
    if (result.error) throw result.error;
    if (!result.data) throw new Error("Permintaan sudah ditinjau atau tidak ditemukan.");
    return result.data;
  }

  function taskValues(input, userId) {
    var values = {
      class_id: classId,
      course_name: input.matkul || input.subject,
      instructor: input.dosen || "",
      title: input.subject,
      due_at: new Date(input.date + "T" + input.time).toISOString(),
      source_url: input.link || "",
      done: Boolean(input.done),
      updated_by: userId,
    };
    if (Object.prototype.hasOwnProperty.call(input, "description")) {
      var description = input.description == null ? "" : String(input.description).trim();
      values.description = description || null;
    }
    return values;
  }

  async function saveTask(input, id) {
    var context = await getContext(true);
    var values = taskValues(input, context.user.id);
    var result;
    if (id) {
      delete values.class_id;
      result = await context.db.from("assignments").update(values).eq("id", id).eq("class_id", classId).select("*").single();
    } else {
      values.created_by = context.user.id;
      result = await context.db.from("assignments").insert(values).select("*").single();
    }
    if (result.error) throw result.error;
    return mapTask(result.data);
  }

  async function softDelete(table, id) {
    var context = await getContext(true);
    var existing = await context.db
      .from(table)
      .select("id")
      .eq("id", id)
      .eq("class_id", classId)
      .is("deleted_at", null)
      .maybeSingle();
    if (existing.error) throw existing.error;
    if (!existing.data) throw new Error("Data tidak ditemukan atau sudah dihapus.");
    var result = await context.db
      .from(table)
      .update({ deleted_at: new Date().toISOString(), updated_by: context.user.id })
      .eq("id", id)
      .eq("class_id", classId)
      .is("deleted_at", null)
      .select("id")
      .single();
    if (result.error) throw result.error;
    if (!result.data || result.data.id == null) {
      throw new Error("Data tidak ditemukan atau penghapusan diblokir oleh kebijakan akses.");
    }
  }

  async function saveSchedule(input, id) {
    var context = await getContext(true);
    var values = {
      class_id: classId,
      weekday: input.day,
      starts_at: input.start,
      ends_at: input.end,
      course_name: input.subject,
      instructor: input.dosen || "",
      room: input.room || "",
      updated_by: context.user.id,
    };
    if (Object.prototype.hasOwnProperty.call(input, "notes")) {
      var notes = input.notes == null ? "" : String(input.notes).trim();
      values.notes = notes || null;
    }
    var result;
    if (id) {
      delete values.class_id;
      result = await context.db.from("class_schedules").update(values).eq("id", id).eq("class_id", classId).select("*").single();
    } else {
      values.created_by = context.user.id;
      result = await context.db.from("class_schedules").insert(values).select("*").single();
    }
    if (result.error) throw result.error;
    return mapSchedule(result.data);
  }

  async function saveSubject(input, id) {
    var context = await getContext(true);
    var values = {
      class_id: classId,
      course_name: input.name,
      instructor: input.dosen || "",
      updated_by: context.user.id,
    };
    var result;
    if (id) {
      delete values.class_id;
      result = await context.db.from("class_subjects").update(values).eq("id", id).eq("class_id", classId).select("*").single();
    } else {
      values.created_by = context.user.id;
      result = await context.db.from("class_subjects").insert(values).select("*").single();
    }
    if (result.error) throw result.error;
    return mapSubject(result.data);
  }

  async function rotateInviteCode() {
    var context = await getContext(true);
    var code = Array.from(global.crypto.getRandomValues(new Uint8Array(18)))
      .map(function (byte) {
        return byte.toString(16).padStart(2, "0");
      })
      .join("");
    var result = await context.db.from("classes").update({ invite_code: code }).eq("id", classId).select("invite_code").single();
    if (result.error) throw result.error;
    return result.data.invite_code;
  }

  async function migrateLocalState(options) {
    var raw = global.localStorage.getItem("rmc_state_v1");
    if (!raw) throw new Error("Tidak ada state lokal tersimpan untuk dimigrasikan.");
    var local = JSON.parse(raw);
    var context = await getContext(true);
    var counts = await Promise.all([
      context.db.from("assignments").select("id", { count: "exact", head: true }).eq("class_id", classId).is("deleted_at", null),
      context.db.from("class_schedules").select("id", { count: "exact", head: true }).eq("class_id", classId).is("deleted_at", null),
      context.db.from("class_subjects").select("id", { count: "exact", head: true }).eq("class_id", classId).is("deleted_at", null),
    ]);
    counts.forEach(function (result) {
      if (result.error) throw result.error;
    });
    var preview = {
      tasks: Array.isArray(local.tasks) ? local.tasks.length : 0,
      schedule: Array.isArray(local.schedule) ? local.schedule.length : 0,
      subjects: Array.isArray(local.subjects) ? local.subjects.length : 0,
      destinationEmpty: counts.every(function (result) {
        return result.count === 0;
      }),
    };
    if (!options || options.confirm !== true) return preview;
    if (!preview.destinationEmpty) {
      throw new Error("Migrasi dibatalkan: data kelas tujuan tidak kosong.");
    }

    for (var i = 0; i < (local.subjects || []).length; i++) {
      await saveSubject(local.subjects[i]);
    }
    for (var j = 0; j < (local.schedule || []).length; j++) {
      await saveSchedule(local.schedule[j]);
    }
    for (var k = 0; k < (local.tasks || []).length; k++) {
      await saveTask(local.tasks[k]);
    }
    return preview;
  }

  global.RMCDB = {
    isConfigured: isConfigured,
    getConfigError: function () { return configError; },
    authorizeWrite: authorizeWrite,
    getSession: getSession,
    onAuthStateChange: function (callback) {
      return requireClient().auth.onAuthStateChange(callback);
    },
    sync: sync,
    listPendingMembers: listPendingMembers,
    listApprovedMembers: listApprovedMembers,
    listNotifications: listNotifications,
    markNotificationsRead: markNotificationsRead,
    createNotification: createNotification,
    reviewPendingMember: reviewPendingMember,
    updateDisplayName: updateDisplayName,
    saveTask: saveTask,
    deleteTask: function (id) { return softDelete("assignments", id); },
    saveSchedule: saveSchedule,
    deleteSchedule: function (id) { return softDelete("class_schedules", id); },
    saveSubject: saveSubject,
    deleteSubject: function (id) { return softDelete("class_subjects", id); },
    rotateInviteCode: rotateInviteCode,
    migrateLocalState: migrateLocalState,
    signIn: async function (email, password) {
      var result = await requireClient().auth.signInWithPassword({ email: email, password: password });
      if (result.error) throw result.error;
      return result.data.user;
    },
    signUp: async function (email, password, name) {
      var result = await requireClient().auth.signUp({
        email: email,
        password: password,
        options: {
          data: { name: name },
          emailRedirectTo: getRedirectUrl(),
        },
      });
      if (result.error) throw result.error;
      return result.data;
    },
    verifyEmailOtp: async function (email, token, type) {
      if (type !== "signup" && type !== "recovery") {
        throw new Error("Tipe verifikasi email tidak valid.");
      }
      var result = await requireClient().auth.verifyOtp({
        email: email,
        token: token,
        type: type,
      });
      if (result.error) throw result.error;
      return result.data;
    },
    sendPasswordReset: async function (email) {
      var redirectTo = getRedirectUrl();
      var result = redirectTo
        ? await requireClient().auth.resetPasswordForEmail(email, { redirectTo: redirectTo })
        : await requireClient().auth.resetPasswordForEmail(email);
      if (result.error) throw result.error;
      return result.data;
    },
    updatePassword: async function (newPassword) {
      var result = await requireClient().auth.updateUser({
        password: newPassword,
      });
      if (result.error) throw result.error;
      return result.data.user;
    },
    signOut: async function () {
      var result = await requireClient().auth.signOut();
      if (result.error) throw result.error;
    },
  };
})(window);
