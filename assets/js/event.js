/* TIIP Community — event page, registration, payment & admin mock-up (event.html)
   Front-end only. All state lives in localStorage so the whole flow can be
   clicked through: apply → seat hold → admin review → pay → profile →
   attendance. The "Developer notes" screen describes the production design. */
(function () {
  "use strict";

  var KEY = "tiip-event-demo-v2";
  var MIN = 60000, HOUR = 60 * MIN, DAY = 24 * HOUR;
  var ADMIN = "Musa Adem";
  var CHECKOUT_MIN = 15;

  /* =========================================================
     Content (would come from the Event record in production)
     ========================================================= */
  var SPEAKERS = [
    { name: "Dr. Hooman Keshavarzi", role: "Executive Director, Khalil Center", ini: "HK",
      bio: "Licensed clinical psychologist and founder of Khalil Center, the largest provider of Muslim mental healthcare in North America. Programme Director and Assistant Professor of Islamic Psychology at Hamad Bin Khalifa University, and a senior fellow of the International Association for Islamic Psychology." },
    { name: "Dr. Fahad Khan", role: "Deputy & Clinical Director, Khalil Center", ini: "FK",
      bio: "Licensed clinical psychologist and Assistant Professor of Islamic Psychology at Hamad Bin Khalifa University. Supervises clinical and research work at Khalil Center and edits for several peer-reviewed journals. Recipient of the APA's 2021 Early Career Psychologist Champion and 2020 Early Career Achievement awards." },
    { name: "Dr. Heba El-Haddad", role: "Clinical Training & Educational Director", ini: "HE",
      bio: "TIIP practitioner who leads clinical education and training at Khalil Center's Bay Area branch. Contributor to Applying Islamic Principles to Clinical Mental Health Care, former mental health instructor at Kaiser Permanente, and a long-time student of the Islamic sciences." }
  ];

  var CATEGORIES = [
    { code: "student", label: "Graduate student in a mental health field", hint: "Counselling, psychology, social work, marriage & family therapy, etc.",
      proof: "Upload your student ID, a transcript, or an enrolment letter for your mental health programme." },
    { code: "professional", label: "Mental health professional", hint: "Therapist, psychotherapist, psychiatrist, counsellor, etc.",
      proof: "Upload your licence or professional registration (for example HCPC, BACP, UKCP or a state licence)." },
    { code: "chaplain", label: "Chaplain with mental health training", hint: "",
      proof: "Upload your chaplaincy certificate and a certificate for your mental health training." },
    { code: "seminary", label: "Islamic seminary graduate with a psychology or mental health background", hint: "",
      proof: "Upload your seminary certificate and evidence of your psychology or mental health study." },
    { code: "other", label: "Another mental health qualification", hint: "Tell us which qualification or training you hold and the team will check it.",
      proof: "Upload the certificate or other proof of your mental health qualification or training." }
  ];
  function catOf(c) { return CATEGORIES.filter(function (k) { return k.code === c; })[0] || CATEGORIES[CATEGORIES.length - 1]; }
  function catLabel(c) { var x = CATEGORIES.filter(function (k) { return k.code === c; })[0]; return x ? x.label : c; }

  var ELEMENTS = [["عقل", "ʿAql", "Cognition"], ["نفس", "Nafs", "Behavioural inclinations"], ["روح", "Rūḥ", "Spirit"], ["إحساس", "Iḥsās", "Emotions"]];

  var EVENTS = {
    "london-l1-2027": {
      id: "london-l1-2027", code: "LDN27", level: 1, levelName: "Level 1 · Foundations",
      title: "TIIP London, 2027", city: "London", start: "2027-01-14", end: "2027-01-17",
      utcOffset: 0, tzLabel: "GMT", datesShort: "14–17 Jan 2027", datesLong: "Thu 14 – Sun 17 January 2027",
      format: "In person · 4-day intensive", capacity: 24, currency: "USD", closes: "Thu 7 January 2027",
      intro: "Khalil Center's signature TIIP training is coming to London for the first time. Seats are limited and in high demand.",
      about: "A four-day intensive orientation to the foundations of Traditional Islamically Integrated Psychotherapy. It opens with Islamic epistemology, a framework for reconciling empirical, rational and scriptural knowledge, then covers holistic schemas of health and pathology, the nature of the human being, the composition of the psyche, principles of change, and the role of the TIIP practitioner. You'll learn to conceptualise and treat psychological difficulties with the model.",
      techniques: [
        ["Inherently Islamic approaches", "Inspired by the Qur'an, the Prophetic tradition, and the scholars of the spiritual sciences (tazkiyat al-nafs)."],
        ["Adapted mainstream interventions", "Methods from contemporary orientations that are consistent with the foundational principles of TIIP."]
      ],
      partner: { name: "Ibn Sina Sanctuary", about: "A Muslim mental health and wellbeing platform integrating evidence-based psychotherapy with Islamic psychology, founded by psychotherapist Rebecca Kibria. It has supported over 500 clients through more than 5,000 therapy sessions." },
      venue: { name: "London Muslim Centre / East London Mosque", short: "London Muslim Centre, Whitechapel", address: "46 Whitechapel Road, London, E1 1JX",
        about: "The London Muslim Centre is part of the East London Mosque complex on Whitechapel Road. The mosque opened its current building in 1985, the Centre followed next door in 2004, and the Maryam Centre in 2013. The complex offers daily prayers, classes, advice and counselling for communities across East London.",
        map: "https://www.google.com/maps/search/?api=1&query=London+Muslim+Centre+46+Whitechapel+Road+London+E1+1JX" },
      hotels: [
        { name: "Ibis London Whitechapel", addr: "100 Whitechapel Road, E1 1JG", dist: "83 m · 1 min walk" },
        { name: "Hyatt Place London City East", addr: "Black Lion House, 45 Whitechapel Road", dist: "160 m · 2 min walk" }
      ],
      tuition: [
        { code: "general", label: "General tuition", amount: 989, note: "Full course, daily brunches, and course materials (handouts, worksheets, charts)." },
        { code: "student", label: "Student tuition", amount: 855, proof: true, note: "For students in a mental health programme. Upload a student ID or transcript." }
      ],
      schedule: [
        { date: "2027-01-14", start: "10:00", end: "16:00", slots: [
          ["10:00", "Welcome and orientation"], ["10:30", "Islamic epistemology", "Reconciling empirical, rational and scriptural sources of knowledge"],
          ["12:00", "Brunch and prayer", null, true], ["13:00", "Foundations of TIIP and the role of the TIIP clinician"],
          ["14:30", "Break and prayer", null, true], ["14:45", "Holistic schemas of health and pathology"] ] },
        { date: "2027-01-15", start: "15:00", end: "20:00", slots: [
          ["15:00", "The nature of the human being", "Fiṭrah and the composition of the psyche"],
          ["16:15", "Break and prayer", null, true], ["16:45", "The elements of the psyche: ʿaql and nafs"],
          ["18:15", "Break and prayer", null, true], ["18:45", "The elements of the psyche: iḥsās and rūḥ"] ] },
        { date: "2027-01-16", start: "10:00", end: "16:00", slots: [
          ["10:00", "Assessment and conceptualisation"], ["12:00", "Brunch and prayer", null, true],
          ["13:00", "Principles of change"], ["14:30", "Break and prayer", null, true],
          ["14:45", "Inherently Islamic interventions", "Drawing on the Qur'an, the Prophetic tradition and tazkiyat al-nafs"] ] },
        { date: "2027-01-17", start: "10:00", end: "16:00", slots: [
          ["10:00", "Adapting and integrating mainstream interventions"], ["12:00", "Brunch and prayer", null, true],
          ["13:00", "Case formulation workshop", "Working through the TIIP Case Formulation Sheet"],
          ["14:30", "Break and prayer", null, true], ["14:45", "Islamic virtues in clinical practice"],
          ["15:30", "Next steps", "Modules, your case formulation, and Level 2"] ] }
      ]
    },
    "chicago-l2-2027": {
      id: "chicago-l2-2027", code: "CHI27", level: 2, levelName: "Level 2 · Intermediate", sample: true,
      title: "TIIP Chicago, 2027", city: "Chicago", start: "2027-04-22", end: "2027-04-25",
      utcOffset: -5, tzLabel: "CT", datesShort: "22–25 Apr 2027", datesLong: "Thu 22 – Sun 25 April 2027",
      format: "In person · 4-day intensive", capacity: 30, currency: "USD", closes: "Thu 15 April 2027",
      intro: "The next step after Foundations: advanced seminars and applied skills that prepare you for supervised practice.",
      about: "Level 2 deepens the model across all four domains of the psyche and moves from understanding to practice: advanced intervention seminars, applied skills labs with live demonstrations, and preparation for entering supervised practicum work in Level 3.",
      techniques: [
        ["Advanced intervention seminars", "Across the four domains of ʿaql, nafs, iḥsās and rūḥ."],
        ["Applied skills labs", "Live demonstrations and practice, with readiness for supervision."]
      ],
      partner: null,
      venue: { name: "Chicago area venue", short: "Chicago, Illinois", address: "Venue address is shared with registrants", about: "The venue will be announced to registered attendees. This sample event shows how the page reads before venue details are final.", map: "" },
      hotels: [],
      tuition: [
        { code: "general", label: "General tuition", amount: 989, note: "Full course, daily brunches, and course materials." },
        { code: "student", label: "Student tuition", amount: 855, proof: true, note: "Upload a student ID or transcript at checkout." }
      ],
      schedule: [
        { date: "2027-04-22", start: "10:00", end: "16:00", slots: [["10:00", "Welcome and Level 1 review"], ["11:00", "Advanced seminar: ʿaql"], ["12:30", "Brunch and prayer", null, true], ["13:30", "Applied skills lab"]] },
        { date: "2027-04-23", start: "15:00", end: "20:00", slots: [["15:00", "Advanced seminar: nafs"], ["17:00", "Break and prayer", null, true], ["17:30", "Live demonstration and debrief"]] },
        { date: "2027-04-24", start: "10:00", end: "16:00", slots: [["10:00", "Advanced seminar: iḥsās"], ["12:30", "Brunch and prayer", null, true], ["13:30", "Applied skills lab"]] },
        { date: "2027-04-25", start: "10:00", end: "16:00", slots: [["10:00", "Advanced seminar: rūḥ"], ["12:30", "Brunch and prayer", null, true], ["13:30", "Practicum entry and supervision readiness"], ["15:30", "Next steps toward Level 3"]] }
      ]
    }
  };

  var PERSONAS = {
    visitor: { name: "Visitor", signedIn: false },
    zaid: { name: "Zaid Mahmood", email: "zaid.mahmood@example.org", ini: "ZM", signedIn: true, certified: 0, enrolled: 0, label: "TIIP Trainee · Level 0", past: [] },
    imran: { name: "Imran Baig", email: "imran.baig@example.org", ini: "IB", signedIn: true, certified: 0, enrolled: 1, label: "Enrolled in Level 1",
      note: "Attended Level 1 in Chicago (2026). Case formulation submitted and in review.",
      past: [{ title: "Level 1 · Foundations, Chicago", when: "2026", status: "Attended" }] },
    nadia: { name: "Nadia Bouchard", email: "nadia.bouchard@example.org", ini: "NB", signedIn: true, certified: 1, enrolled: 0, label: "Level 1 certified",
      note: "Completed Level 1 in Chicago (2026).",
      past: [{ title: "Level 1 · Foundations, Chicago", when: "2026", status: "Attended · case formulation passed" }] }
  };

  /* =========================================================
     Helpers
     ========================================================= */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function money(n, cur) {
    try { return new Intl.NumberFormat("en-US", { style: "currency", currency: cur || "USD" }).format(n); }
    catch (e) { return "$" + Number(n).toFixed(2); }
  }
  function money0(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function fmtDT(ms) {
    return new Date(ms).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }
  function fmtD(ms) { return new Date(ms).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }); }
  function dur(ms) {
    if (ms <= 0) return "0m";
    var h = Math.floor(ms / HOUR), m = Math.floor((ms % HOUR) / MIN), s = Math.floor((ms % MIN) / 1000);
    return h >= 1 ? h + "h " + pad(m) + "m" : m + ":" + pad(s);
  }
  function localDate(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function ev(id) { return EVENTS[id || S.eventId]; }
  function set(id) { return S.settings[id || S.eventId]; }
  function tuition(e, code) { return e.tuition.filter(function (t) { return t.code === code; })[0] || e.tuition[0]; }
  function first(name) { return String(name).split(" ")[0]; }

  /* =========================================================
     State
     ========================================================= */
  var S;
  var ui = { confirm: null, cal: null, modal: null, ck: null, adminMsg: {} };

  function now() { return Date.now() + S.offset; }
  function uid(p) { S.seq++; return p + S.seq; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* demo still works without storage */ } }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var s = JSON.parse(raw);
        /* re-seed stale demos so the sample holds and deadlines look current */
        if (s && s.v === 1 && Date.now() - s.seededAt < 2 * DAY) return s;
      }
    } catch (e) { /* ignore */ }
    return seed();
  }

  function seed() {
    var t = Date.now();
    var s = {
      v: 1, seededAt: t, offset: 0, persona: "zaid", eventId: "london-l1-2027", screen: "event",
      adminTab: "review", regFilter: "all", tz: "venue", seq: 1040,
      settings: {}, regs: [], payments: [], emails: [],
      elig: { zaid: { l1: "none" }, imran: { l1: "approved", at: t - 200 * DAY, by: ADMIN }, nadia: { l1: "approved", at: t - 300 * DAY, by: ADMIN } }
    };
    Object.keys(EVENTS).forEach(function (id) {
      s.settings[id] = { capacity: EVENTS[id].capacity, holdHours: 72, payHours: 48, onExpiry: "release" };
    });
    var cats = ["professional", "student", "professional", "chaplain", "professional", "seminary", "student", "professional"];
    var methods = ["Visa •••• 4242", "Mastercard •••• 4444", "Visa •••• 1881", "Apple Pay · Visa", "Amex •••• 0005"];
    var n = 1000;
    var DOCS = {
      student: function (nm) { return nm.replace(/\s+/g, "_") + "_enrolment_letter.pdf"; },
      professional: function (nm) { return nm.replace(/\s+/g, "_") + "_registration_certificate.pdf"; },
      chaplain: function () { return "Chaplaincy_and_counselling_certificates.pdf"; },
      seminary: function () { return "Seminary_certificate_and_transcript.pdf"; },
      other: function () { return "Certificate.pdf"; }
    };
    function add(evId, name, status, o) {
      var e = EVENTS[evId];
      n++;
      var r = {
        id: "r" + n, ev: evId, who: null, name: name, email: name.toLowerCase().replace(/[^a-z]+/g, ".") + "@example.org",
        path: e.level === 1 ? "approval" : "auto", status: status, category: o.cat || "professional",
        role: o.role || "", org: o.org || "", cred: o.cred || "", docs: o.docs || (e.level === 1 ? [DOCS[o.cat || "professional"](name)] : []), statement: o.st || "", rate: o.rate || "general",
        created: t - (o.ago || 10) * HOUR, holdExp: o.hold ? t + o.hold * HOUR : null,
        approvedAt: o.appAgo ? t - o.appAgo * HOUR : null, payBy: o.payIn ? t + o.payIn * HOUR : null,
        paidAt: null, amount: 0, att: {}, info: o.info || "", reply: "", reason: o.reason || "", reminded: !!o.reminded, payment: null
      };
      if (status === "paid") {
        var amt = tuition(e, r.rate).amount;
        r.paidAt = t - (o.paidAgo || 72) * HOUR; r.amount = amt;
        var pid = "p" + n;
        s.payments.push({ id: pid, reg: r.id, ev: evId, name: name, email: r.email, amount: amt, base: amt, discount: 0, currency: e.currency,
          method: methods[n % methods.length], at: r.paidAt, status: "succeeded", receipt: "TIIP-" + e.code + "-" + n, code: "", rate: r.rate, needsCheck: !!o.needsCheck });
        r.payment = pid;
      }
      s.regs.push(r);
      return r;
    }
    var L = "london-l1-2027", C = "chicago-l2-2027";
    ["Aisha Rahman", "Bilal Hussain", "Maryam Ahmed", "Yusuf Patel", "Khadijah Begum", "Idris Okafor", "Sofia Malik", "Hamza Ali",
      "Ruqayyah Islam", "Tariq Chowdhury", "Nusrat Jahan", "Adam Whitfield", "Safiya Osman", "Ibrahim Kaya", "Halima Abdi", "Zakariya Mirza"
    ].forEach(function (nm, i) {
      add(L, nm, "paid", { cat: cats[i % cats.length], rate: i % 5 === 1 ? "student" : "general", ago: 420 - i * 20, paidAgo: 400 - i * 20 });
    });
    add(L, "Omar Farah", "approved", { role: "Psychotherapist", org: "NHS Talking Therapies", cred: "UKCP registered", ago: 40, appAgo: 18, payIn: 30 });
    add(L, "Noor Hassan", "approved", { cat: "student", rate: "student", role: "MSc Psychology", org: "Sample University", ago: 60, appAgo: 42, payIn: 6, reminded: true });
    add(L, "Hafsa Karim", "held", { cat: "student", rate: "student", role: "Doctorate in Counselling Psychology, year 1", org: "Sample University",
      cred: "Student no. 1934027", docs: ["Hafsa_Karim_student_ID.pdf"], ago: 16, hold: 56,
      st: "I'm training as a counselling psychologist and want a framework that lets me work with Muslim clients' faith rather than around it." });
    add(L, "Mustafa Sharif", "held", { cat: "chaplain", role: "Muslim chaplain", org: "Sample Hospital NHS Trust", cred: "Certificate in Pastoral Counselling (2022)",
      docs: ["Chaplaincy_certificate.pdf", "Pastoral_counselling_certificate.pdf"], ago: 5, hold: 67,
      st: "Much of my chaplaincy work touches on anxiety and grief. I'd like a structured, Islamically grounded way to understand what I'm seeing and when to refer." });
    add(L, "Amira Saleh", "info", { cat: "seminary", role: "ʿĀlimah graduate and peer-support volunteer", org: "Sample Institute", docs: ["Alimah_certificate.pdf"], ago: 26, hold: 60,
      st: "I completed the ʿālimah programme and volunteer with a women's peer-support line. I want to understand how traditional concepts of the nafs relate to therapy.",
      info: "Thank you for applying. Your ʿālimah certificate came through, but we couldn't see a mental health qualification. Could you upload a certificate for any mental health training you've completed?" });
    add(L, "Jordan Ellis", "declined", { cat: "other", role: "Life coach", org: "Self-employed", docs: ["Life_coaching_certificate.pdf"], ago: 50, st: "I'd like to add Islamic content to my coaching sessions.",
      reason: "Level 1 needs a mental health qualification, or current training toward one, and a coaching certificate doesn't count. We'd suggest starting with the free Level 0 series." });
    ["Sana Qureshi", "Maha Ali", "Farah Nadeem", "Omar Siddiqui", "Layla Haddad", "Yasir Anwar", "Hamza Sheikh", "Idris Mahmoud", "Tariq Mansour", "Ayesha Siddiqa", "Kareem Daniels"
    ].forEach(function (nm, i) {
      add(C, nm, "paid", { rate: i === 4 ? "student" : "general", needsCheck: i === 4, ago: 300 - i * 18, paidAgo: 300 - i * 18 });
    });
    s.emails.push({ id: "e1", to: "Nadia Bouchard", subject: "Level 2 training posted: TIIP Chicago, 2027",
      body: "A new Level 2 · Intermediate training is open: Chicago, 22–25 April 2027.\nYou've completed Level 1, so you can register and pay straight away. No application needed.", at: t - 30 * HOUR });
    s.emails.push({ id: "e2", to: ADMIN, subject: "New Level 1 application: Mustafa Sharif",
      body: "Mustafa Sharif applied for TIIP London, 2027 (chaplain).\nTheir seat is held until " + fmtDT(t + 67 * HOUR) + ". Review it in the admin console.", at: t - 5 * HOUR });
    return s;
  }

  /* ---- queries ---- */
  function regsOf(who, evId) {
    return S.regs.filter(function (r) { return r.who === who && r.ev === evId; }).sort(function (a, b) { return b.created - a.created; });
  }
  function latest(who, evId) { return regsOf(who, evId)[0] || null; }
  function regById(id) { return S.regs.filter(function (r) { return r.id === id; })[0]; }
  function payById(id) { return S.payments.filter(function (p) { return p.id === id; })[0]; }
  function counts(evId) {
    var c = { cap: +set(evId).capacity, paid: 0, pay: 0, hold: 0 };
    S.regs.forEach(function (r) {
      if (r.ev !== evId) return;
      if (r.status === "paid" || r.status === "attended" || r.status === "cancel_requested") c.paid++;
      else if (r.status === "approved" || r.status === "checkout") c.pay++;
      else if (r.status === "held" || r.status === "info") c.hold++;
    });
    c.used = c.paid + c.pay + c.hold; c.free = Math.max(0, c.cap - c.used);
    return c;
  }
  function queue(evId) {
    return S.regs.filter(function (r) { return r.ev === evId && (r.status === "held" || r.status === "info"); })
      .sort(function (a, b) { return (b.who ? 1 : 0) - (a.who ? 1 : 0) || (a.holdExp || 0) - (b.holdExp || 0); });
  }
  function emailsTo(name) { return S.emails.filter(function (m) { return m.to === name; }).sort(function (a, b) { return b.at - a.at; }); }

  /* What the registration card should show for this member and event */
  function cardState(e, pk) {
    var p = PERSONAS[pk];
    if (!p.signedIn) return { k: "signin" };
    var r = latest(pk, e.id);
    if (r && r.status !== "checkout") {
      var reentry = ["declined", "expired", "lapsed", "withdrawn", "refunded"].indexOf(r.status) >= 0;
      if (!reentry || e.level === 1) return { k: r.status, r: r };
    }
    if (e.level === 1) {
      if (p.certified >= 1) return { k: "done-l1" };
      if (p.enrolled === 1) return { k: "enrolled-l1" };
      if (S.elig[pk].l1 === "approved") return { k: "approved-elig" };
      return { k: "apply" };
    }
    if (p.certified >= 1) return { k: "eligible" };
    if (p.enrolled === 1) return { k: "not-yet" };
    return { k: "need-l1" };
  }

  /* =========================================================
     Notifications (demo outbox) and toasts
     ========================================================= */
  function notify(to, subject, body) {
    S.emails.push({ id: uid("e"), to: to, subject: subject, body: body, at: now() });
    toast("Email to " + to, subject);
  }
  function toast(label, text) {
    var box = $("toasts"); if (!box) return;
    var t = document.createElement("div");
    t.className = "toast";
    t.innerHTML = "<small>" + esc(label) + "</small>" + esc(text);
    box.appendChild(t);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 5200);
  }
  function log(r, text) { (r.log = r.log || []).push({ at: now(), t: text }); }

  /* =========================================================
     Timers: hold expiry, payment windows, reminders, checkout holds
     ========================================================= */
  function tick() {
    var t = now(), changed = false;
    S.regs.slice().forEach(function (r) {
      var e = EVENTS[r.ev], st = set(r.ev);
      if (r.status === "held" && r.holdExp && t > r.holdExp && st.onExpiry === "release") {
        r.status = "expired"; changed = true; log(r, "Hold ended before review; seat released");
        notify(r.name, "Your seat hold for " + e.title + " has ended", "We couldn't finish reviewing your application before your seat hold ended, so the seat was released.\nIf seats remain you can reserve again from the event page.");
        notify(ADMIN, "Hold expired before review: " + r.name, r.name + "'s seat for " + e.title + " was released because the application wasn't reviewed in time.");
      } else if (r.status === "info" && r.holdExp && t > r.holdExp) {
        r.status = "expired"; changed = true; log(r, "No reply before the hold ended; seat released");
        notify(r.name, "Your seat hold for " + e.title + " has ended", "We didn't receive the information we asked for, so the seat was released. You can apply again if seats remain.");
      } else if (r.status === "approved" && r.payBy) {
        if (t > r.payBy) {
          r.status = "lapsed"; changed = true; log(r, "Payment window closed; seat released");
          notify(r.name, "Payment window closed: " + e.title, "Your seat was released because payment wasn't received by " + fmtDT(r.payBy) + ".\nYour Level 1 approval is still on your account, so you can pay straight away if a seat is free.");
        } else if (!r.reminded && r.payBy - t < 12 * HOUR) {
          r.reminded = true; changed = true;
          notify(r.name, "Reminder: pay by " + fmtDT(r.payBy) + " to keep your seat", "You're approved for " + e.title + ". Pay before " + fmtDT(r.payBy) + " to confirm your seat.");
        }
      } else if (r.status === "checkout" && r.holdExp && t > r.holdExp) {
        S.regs.splice(S.regs.indexOf(r), 1); changed = true;
        if (ui.ck && ui.ck.regId === r.id && ui.ck.phase !== "done") { ui.ck.phase = "timeout"; renderCheckout(); }
      }
    });
    return changed;
  }

  /* =========================================================
     Actions — member
     ========================================================= */
  function apply(data) {
    var e = ev(), st = set(), c = counts(e.id);
    if (c.free < 1) { toast("Event full", "There are no seats left to hold."); return false; }
    var p = PERSONAS[S.persona];
    var r = {
      id: uid("r"), ev: e.id, who: S.persona, name: p.name, email: p.email, path: "approval", status: "held",
      category: data.category, role: data.role, org: data.org, cred: data.cred, docs: data.docs, statement: data.statement, rate: data.rate,
      created: now(), holdExp: now() + st.holdHours * HOUR, approvedAt: null, payBy: null, paidAt: null, amount: 0, att: {},
      info: "", reply: "", reason: "", reminded: false, payment: null, log: []
    };
    log(r, "Applied and reserved a seat");
    S.regs.push(r);
    notify(p.name, "Seat reserved: your application for " + e.title + " is in review",
      "Your seat is held until " + fmtDT(r.holdExp) + " while the TIIP team reviews your application.\nYou won't be charged unless you're approved. We'll email you as soon as there's a decision.");
    notify(ADMIN, "New Level 1 application: " + p.name, p.name + " applied for " + e.title + " (" + catLabel(r.category) + ").\nTheir seat is held until " + fmtDT(r.holdExp) + ".");
    return true;
  }
  function withdraw(r) {
    r.status = "withdrawn"; log(r, "Withdrew; seat released");
    notify(ADMIN, "Application withdrawn: " + r.name, r.name + " withdrew from " + ev(r.ev).title + ". The seat is free again.");
  }
  function reply(r, text, file) {
    r.reply = text + (file ? "\n[Attached: " + file + "]" : ""); if (file) r.docs.push(file);
    r.status = "held"; r.holdExp = now() + set(r.ev).holdHours * HOUR; log(r, "Replied to the team's question");
    notify(ADMIN, "Applicant replied: " + r.name, r.name + " answered your question about " + ev(r.ev).title + ":\n" + text);
  }
  function requestCancel(r) {
    r.status = "cancel_requested"; log(r, "Asked to cancel");
    notify(r.name, "We received your cancellation request", "The TIIP team will process your refund for " + ev(r.ev).title + " under the cancellation policy.");
    notify(ADMIN, "Cancellation request: " + r.name, r.name + " asked to cancel their place at " + ev(r.ev).title + ". Refund it from Payments.");
  }
  /* Level 2, or Level 1 when already approved: a short checkout hold */
  function startCheckout() {
    var e = ev(), p = PERSONAS[S.persona], c = counts(e.id);
    if (c.free < 1) { toast("Event full", "There are no seats left."); return; }
    var prev = latest(S.persona, e.id);
    var r = {
      id: uid("r"), ev: e.id, who: S.persona, name: p.name, email: p.email, path: e.level === 1 ? "approval" : "auto", status: "checkout",
      category: prev ? prev.category : "", role: prev ? prev.role : "", org: prev ? prev.org : "", cred: prev ? prev.cred : "",
      docs: prev ? prev.docs.slice() : [], statement: prev ? prev.statement : "", rate: prev ? prev.rate : "general",
      created: now(), holdExp: now() + CHECKOUT_MIN * MIN, approvedAt: S.elig[S.persona].at || null, payBy: null, paidAt: null, amount: 0, att: {},
      info: "", reply: "", reason: "", reminded: false, payment: null, log: []
    };
    log(r, "Opened checkout (15-minute hold)");
    S.regs.push(r); save();
    openCheckout(r);
  }
  function completePayment(r, rate, base, discount, method, org, proof) {
    var e = ev(r.ev), amt = Math.round((base - discount) * 100) / 100;
    r.status = "paid"; r.paidAt = now(); r.rate = rate; r.amount = amt; r.holdExp = null;
    if (proof) r.docs.push(proof);
    var pay = { id: uid("p"), reg: r.id, ev: r.ev, name: r.name, email: r.email, amount: amt, base: base, discount: discount, currency: e.currency,
      method: method, at: now(), status: "succeeded", receipt: "TIIP-" + e.code + "-" + S.seq, code: discount ? ui.ck.code : "", rate: rate,
      org: org, needsCheck: rate === "student" && r.path === "auto" };
    S.payments.push(pay); r.payment = pay.id;
    log(r, "Paid " + money(amt, e.currency));
    notify(r.name, "You're registered: " + e.title, "Payment received: " + money(amt, e.currency) + " (receipt " + pay.receipt + ").\n" + e.datesLong + " · " + e.venue.short + ".\nThe event is now on your profile with the schedule, venue and hotel details.");
    notify(ADMIN, "Payment received: " + r.name, r.name + " paid " + money(amt, e.currency) + " for " + e.title + (pay.needsCheck ? ". Student rate: check the uploaded ID." : "."));
    return pay;
  }

  /* =========================================================
     Actions — admin
     ========================================================= */
  function approve(r) {
    var e = ev(r.ev), st = set(r.ev);
    r.status = "approved"; r.approvedAt = now(); r.payBy = now() + st.payHours * HOUR; r.holdExp = null; r.reminded = false;
    if (r.who) S.elig[r.who] = { l1: "approved", at: now(), by: ADMIN };
    log(r, "Approved by " + ADMIN);
    notify(r.name, "You're approved for " + e.title + ". Pay by " + fmtDT(r.payBy) + " to confirm your seat",
      "Good news: your Level 1 application was approved.\nPay " + money(tuition(e, r.rate).amount, e.currency) + " before " + fmtDT(r.payBy) + " to confirm your seat. After that the seat is released, but your Level 1 approval stays on your account.");
  }
  function askInfo(r, msg) {
    var e = ev(r.ev);
    r.status = "info"; r.info = msg; r.reply = ""; r.holdExp = now() + set(r.ev).holdHours * HOUR;
    log(r, "Asked for more information");
    notify(r.name, "A question about your application for " + e.title, msg + "\n\nReply from the event page by " + fmtDT(r.holdExp) + " to keep your seat.");
  }
  function decline(r, reason) {
    var e = ev(r.ev);
    r.status = "declined"; r.reason = reason; r.holdExp = null;
    if (r.who) S.elig[r.who] = { l1: "declined", at: now(), by: ADMIN };
    log(r, "Declined by " + ADMIN);
    notify(r.name, "An update on your application for " + e.title, reason + "\n\nYour seat has been released and you have not been charged.");
  }
  function setAttendance(r, date, present) {
    var e = ev(r.ev);
    r.att[date] = present;
    var all = e.schedule.every(function (d) { return r.att[d.date]; });
    if (all && r.status === "paid") {
      r.status = "attended"; log(r, "Attendance confirmed for all days");
      notify(r.name, "Attendance confirmed: " + e.title, e.level === 1
        ? "Your attendance at Level 1 is confirmed and your certification journey has been updated.\nNext: work through the Level 1 modules and submit your TIIP Case Formulation Sheet."
        : "Your attendance at Level 2 is confirmed and your certification journey has been updated.\nNext: submit your Level 2 case conceptualization.");
    } else if (!all && r.status === "attended") {
      r.status = "paid"; log(r, "Attendance un-confirmed");
    }
  }
  function refund(pay) {
    var r = regById(pay.reg), e = ev(pay.ev);
    pay.status = "refunded"; pay.refundedAt = now();
    if (r) { r.status = "refunded"; log(r, "Refunded " + money(pay.amount, pay.currency)); }
    notify(pay.name, "Refund processed: " + e.title, money(pay.amount, pay.currency) + " has been refunded to " + pay.method + ". It can take 5–10 working days to appear.");
  }

  /* =========================================================
     Rendering — shared pieces
     ========================================================= */
  function skyline(city) {
    var stars = [[24, 16], [66, 30], [128, 12], [212, 22], [262, 10], [334, 30], [300, 18], [176, 8]].map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="1.2" fill="#fff" opacity=".7"/>';
    }).join("");
    var far, near;
    if (city === "Chicago") {
      far = [[0, 24, 34], [22, 18, 52], [40, 26, 28], [66, 16, 44], [240, 22, 50], [262, 18, 36], [280, 26, 58], [306, 20, 30], [326, 34, 44]];
      near = '<g fill="#0d1838">' +
        '<rect x="112" y="52" width="44" height="52"/><rect x="120" y="30" width="28" height="74"/><rect x="126" y="12" width="2.5" height="18"/><rect x="141" y="15" width="2.5" height="15"/>' +
        '<polygon points="198,104 205,34 227,34 234,104"/><rect x="209" y="14" width="2.5" height="20"/><rect x="221" y="17" width="2.5" height="17"/>' +
        '<rect x="160" y="62" width="30" height="42"/><rect x="84" y="70" width="26" height="34"/><rect x="236" y="74" width="30" height="30"/>' +
        '</g><g fill="#5ba69f" opacity=".55"><rect x="124" y="40" width="3" height="3"/><rect x="133" y="48" width="3" height="3"/><rect x="141" y="60" width="3" height="3"/><rect x="210" y="52" width="3" height="3"/><rect x="218" y="66" width="3" height="3"/></g>';
    } else {
      far = [[0, 26, 30], [24, 18, 44], [40, 22, 26], [60, 14, 50], [222, 20, 40], [270, 26, 34], [330, 30, 46], [350, 14, 28]];
      near = '<polygon points="244,104 256,22 268,104" fill="rgba(255,255,255,.18)"/>' +
        '<g fill="#0d1838">' +
        '<path d="M20 86 Q52 62 84 50" stroke="#0d1838" stroke-width="3" fill="none"/><path d="M186 50 Q220 62 252 86" stroke="#0d1838" stroke-width="3" fill="none"/>' +
        '<rect x="84" y="44" width="22" height="60"/><rect x="164" y="44" width="22" height="60"/>' +
        '<polygon points="82,44 95,24 108,44"/><polygon points="162,44 175,24 188,44"/>' +
        '<rect x="106" y="49" width="58" height="4"/><rect x="106" y="57" width="58" height="3"/><rect x="18" y="86" width="238" height="5"/>' +
        '<rect x="296" y="36" width="8" height="68"/><polygon points="294,36 300,18 306,36"/><rect x="292.5" y="52" width="15" height="3"/>' +
        '<path d="M306 104 A21 21 0 0 1 348 104 Z"/>' +
        '</g><circle cx="300" cy="15" r="1.8" fill="#8fc4bf"/>' +
        '<g fill="#5ba69f" opacity=".6"><rect x="91" y="62" width="8" height="12" rx="4"/><rect x="171" y="62" width="8" height="12" rx="4"/></g>';
    }
    return '<svg viewBox="0 0 360 128" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + stars +
      '<g fill="rgba(255,255,255,.12)">' + far.map(function (b) { return '<rect x="' + b[0] + '" y="' + (104 - b[2]) + '" width="' + b[1] + '" height="' + b[2] + '"/>'; }).join("") + "</g>" +
      near + '<rect x="0" y="104" width="360" height="24" fill="#0a1430" opacity=".85"/>' +
      '<g fill="#8fc4bf" opacity=".25"><rect x="40" y="110" width="60" height="1.5"/><rect x="150" y="116" width="80" height="1.5"/><rect x="270" y="112" width="50" height="1.5"/></g></svg>';
  }

  function pass(e, foot, stamp) {
    return '<div class="ev-pass">' +
      '<div class="sky">' + skyline(e.city) + "</div>" + (stamp ? '<span class="stamp">' + esc(stamp) + "</span>" : "") +
      '<div class="body"><div class="lvl">' + esc(e.levelName) + '</div><div class="dates">' + esc(e.datesShort) + '</div>' +
      '<div class="where">' + esc(e.venue.short) + "<br>" + esc(e.venue.address) + '</div><div class="perf"></div></div>' +
      '<div class="foot">' + foot + "</div></div>";
  }

  function seatMeter(e, detailed) {
    var c = counts(e.id);
    var pct = function (x) { return (c.cap ? Math.min(100, x / c.cap * 100) : 0).toFixed(2) + "%"; };
    var bar = detailed
      ? '<span class="s-paid" style="width:' + pct(c.paid) + '"></span><span class="s-pay" style="width:' + pct(c.pay) + '"></span><span class="s-hold" style="width:' + pct(c.hold) + '"></span>'
      : '<span class="s-paid" style="width:' + pct(c.used) + '"></span>';
    return '<div class="seat-meter"><div class="row"><span><b>' + c.free + "</b> of " + c.cap + " seats left</span>" +
      (c.free <= 3 ? '<span class="low">' + (c.free ? "Almost full" : "Full") + "</span>" : "") + "</div>" +
      '<div class="bar">' + bar + "</div>" +
      (detailed ? '<div class="row" style="justify-content:flex-start;flex-wrap:wrap;gap:6px 16px;">' +
        '<span><i class="s-paid" style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;"></i>Paid ' + c.paid + "</span>" +
        '<span><i class="s-pay" style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;"></i>Approved, awaiting payment ' + c.pay + "</span>" +
        '<span><i class="s-hold" style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;"></i>Held for review ' + c.hold + "</span>" +
        '<span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;background:var(--cream-200)"></i>Free ' + c.free + "</span></div>" : "") +
      "</div>";
  }

  function countdown(label, until, extra) {
    var left = until - now();
    return '<div class="cd' + (left < 6 * HOUR ? " urgent" : "") + '"><span>' + label + (extra ? "<br><small>" + extra + "</small>" : "") + '</span><b data-until="' + until + '">' + dur(left) + "</b></div>";
  }

  function steps(list) {
    return '<ol class="reg-steps">' + list.map(function (s, i) {
      return '<li class="' + (s[2] || "") + '"><span class="dot">' + (s[2] === "done" ? "✓" : i + 1) + "</span><span><b>" + s[0] + "</b>" + (s[1] ? "<small>" + s[1] + "</small>" : "") + "</span></li>";
    }).join("") + "</ol>";
  }

  function calLinks(e) {
    var d1 = e.start.replace(/-/g, ""), endD = localDate(e.end); endD.setDate(endD.getDate() + 1);
    var d2 = endD.getFullYear() + pad(endD.getMonth() + 1) + pad(endD.getDate());
    var loc = e.venue.name + ", " + e.venue.address;
    var details = e.levelName + ". Daily times are on your TIIP profile.";
    var g = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(e.title + " · " + e.levelName) + "&dates=" + d1 + "/" + d2 + "&location=" + encodeURIComponent(loc) + "&details=" + encodeURIComponent(details);
    var o = "https://outlook.live.com/calendar/0/deeplink/compose?subject=" + encodeURIComponent(e.title + " · " + e.levelName) + "&startdt=" + e.start + "&enddt=" + endD.getFullYear() + "-" + pad(endD.getMonth() + 1) + "-" + pad(endD.getDate()) + "&allday=true&location=" + encodeURIComponent(loc);
    return '<div class="cal-pop"><a href="' + g + '" target="_blank" rel="noopener">Google Calendar ↗</a><a href="' + o + '" target="_blank" rel="noopener">Outlook ↗</a></div>';
  }

  /* =========================================================
     Screen 1 — public event page
     ========================================================= */
  function renderEvent() {
    var e = ev(), c = counts(e.id), stt = cardState(e, S.persona), st = set();
    var ctaText = { signin: "Register", apply: "Reserve a seat", "approved-elig": "Register & pay", eligible: "Register & pay", approved: "Pay to confirm", paid: "You're registered", attended: "Attended", held: "Application in review", info: "Reply to the team" }[stt.k] || "Registration";
    var stamp = stt.k === "paid" ? "Confirmed" : stt.k === "attended" ? "Attended" : "";
    var html =
      '<section class="page-head ev-hero"><div class="container">' +
      '<div class="breadcrumb"><a href="index.html">Home</a> / <a href="events.html">Events</a> / ' + esc(e.title) + "</div>" +
      '<div class="ev-hero-grid"><div>' +
      '<span class="ev-level"><i></i>' + esc(e.levelName) + (e.sample ? " · sample event" : "") + "</span>" +
      "<h1>" + esc(e.title) + '</h1><p class="lead">' + esc(e.intro) + "</p>" +
      '<div class="ev-facts"><div class="ev-fact"><small>Dates</small><b>' + esc(e.datesLong) + '</b></div><div class="ev-fact"><small>Venue</small><b>' + esc(e.venue.short) + '</b></div><div class="ev-fact"><small>Format</small><b>' + esc(e.format) + "</b></div></div>" +
      '<div class="cta-row"><a class="btn btn-gold" href="#register">' + ctaText + ' →</a><a class="btn btn-ghost" href="#schedule">See the schedule</a></div>' +
      "</div>" + pass(e, seatMeter(e, false), stamp) + "</div></div>" +
      '<div class="page-head-wave"><svg viewBox="0 0 1440 56" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M0,32 C240,60 480,4 720,24 C960,44 1200,60 1440,28 L1440,56 L0,56 Z" fill="#fcfaf5"></path></svg></div></section>' +

      '<div class="container ev-main"><div class="ev-layout"><div class="ev-content">' +
      '<nav class="ev-toc" aria-label="On this page"><a href="#overview">Overview</a><a href="#who">Who can attend</a><a href="#schedule">Schedule</a><a href="#speakers">Instructors</a><a href="#venue">Venue &amp; hotels</a><a href="#tuition">Tuition</a><a href="#textbook">Textbook</a><a href="#policies">Policies</a></nav>' +
      secOverview(e) + secWho(e, st) + secSchedule(e) + secSpeakers() + secVenue(e) + secTuition(e) + secTextbook() + secPolicies(e) +
      '</div><aside class="ev-side" id="register">' + regCard(e, stt, c) + "</aside></div></div>";
    $("scr-event").innerHTML = html;
  }

  function secOverview(e) {
    return '<section class="ev-sec" id="overview"><h2>About this training</h2><p>' + esc(e.about) + "</p>" +
      '<div class="ev-elements">' + ELEMENTS.map(function (x) { return '<div class="ev-el"><div class="ar" lang="ar">' + x[0] + "</div><b>" + x[1] + "</b><small>" + x[2] + "</small></div>"; }).join("") + "</div>" +
      '<div class="ev-two">' + e.techniques.map(function (t) { return '<div class="ev-box"><h4>' + esc(t[0]) + "</h4><p>" + esc(t[1]) + "</p></div>"; }).join("") + "</div>" +
      (e.partner ? '<div class="ev-box mt-1"><h4>In partnership with ' + esc(e.partner.name) + "</h4><p>" + esc(e.partner.about) + "</p></div>" : "") +
      "</section>";
  }

  function secWho(e, st) {
    if (e.level === 1) {
      return '<section class="ev-sec" id="who"><h2>Who should take this training</h2><p>Level 1 is for people who hold a mental health qualification, or are training toward one:</p>' +
        '<ul class="ev-who">' + CATEGORIES.slice(0, 4).map(function (c) { return '<li><span class="ck">✓</span><span><b>' + esc(c.label) + "</b>" + (c.hint ? "<small>" + esc(c.hint) + "</small>" : "") + "</span></li>"; }).join("") + "</ul>" +
        "<p>When you reserve your seat you'll upload proof of your qualification, such as a licence or professional registration, a student ID or enrolment letter, or a chaplaincy or seminary certificate. Not sure you qualify? Email <a href=\"mailto:events@tiip.community\">events@tiip.community</a>.</p>" +
        "<h3>How Level 1 registration works</h3>" +
        '<div class="ev-route"><div><span class="num">1</span><b>Reserve a seat and submit your qualification</b><small>A short form plus proof of your qualification. Your seat is held for ' + st.holdHours + ' hours.</small></div>' +
        '<div><span class="num">2</span><b>The TIIP team checks your qualification</b><small>We check your qualification against the Level 1 requirements. We may ask a question first.</small></div>' +
        '<div><span class="num">3</span><b>Pay to confirm</b><small>Once approved you have ' + st.payHours + " hours to pay. Nothing is charged before then.</small></div></div></section>";
    }
    return '<section class="ev-sec" id="who"><h2>Who can register</h2><p>Level 2 is open to members who have completed Level 1. Your TIIP record already shows this, so there\'s no application: sign in, pay, and your seat is confirmed.</p>' +
      '<div class="ev-route"><div><span class="num">1</span><b>Sign in</b><small>We check your record for a completed Level 1.</small></div>' +
      '<div><span class="num">2</span><b>Pay</b><small>Your seat is held for ' + CHECKOUT_MIN + ' minutes while you check out.</small></div>' +
      '<div><span class="num">3</span><b>You\'re confirmed</b><small>The event appears on your profile with every detail.</small></div></div>' +
      "<p class=\"mt-1\">Haven't done Level 1 yet? <button type=\"button\" class=\"linkbtn\" data-event-go=\"london-l1-2027\">See TIIP London · Level 1</button></p></section>";
  }

  function secSchedule(e) {
    var tzName = "your time";
    try { tzName = Intl.DateTimeFormat().resolvedOptions().timeZone || tzName; } catch (x) { /* ignore */ }
    var conv = function (date, hm) {
      if (S.tz === "venue") return hm;
      var d = date.split("-"), t = hm.split(":");
      var ms = Date.UTC(+d[0], +d[1] - 1, +d[2], +t[0], +t[1]) - e.utcOffset * HOUR;
      var dt = new Date(ms), shift = dt.getDate() - (+d[2]);
      return dt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + (shift > 0 ? " +1d" : shift < 0 ? " −1d" : "");
    };
    return '<section class="ev-sec" id="schedule"><h2>Schedule</h2>' +
      '<div class="ev-tz">Show times in <button type="button" class="chip' + (S.tz === "venue" ? " active" : "") + '" data-tz="venue">Venue time (' + e.tzLabel + ')</button>' +
      '<button type="button" class="chip' + (S.tz === "local" ? " active" : "") + '" data-tz="local">My time (' + esc(tzName) + ")</button></div>" +
      e.schedule.map(function (d) {
        var dt = localDate(d.date);
        return '<div class="ev-day"><div class="when"><b>' + dt.toLocaleDateString("en-GB", { weekday: "long" }) + "</b><span>" + dt.toLocaleDateString("en-GB", { day: "numeric", month: "long" }) + '</span><span class="hrs">' + conv(d.date, d.start) + " – " + conv(d.date, d.end) + "</span></div><div>" +
          d.slots.map(function (s) {
            return '<div class="ev-slot' + (s[3] ? " brk" : "") + '"><span class="t">' + conv(d.date, s[0]) + '</span><span class="s">' + esc(s[1]) + (s[2] ? "<small>" + esc(s[2]) + "</small>" : "") + "</span></div>";
          }).join("") + "</div></div>";
      }).join("") +
      '<p class="mt-1"><span class="sample-note">Sample agenda</span> Day times match the published event. Session topics follow the course description and will be replaced by the TIIP team\'s final agenda.</p></section>';
  }

  function secSpeakers() {
    return '<section class="ev-sec" id="speakers"><h2>Instructors</h2><div class="ev-speakers">' + SPEAKERS.map(function (s) {
      return '<div class="ev-spk"><div class="ev-av" aria-hidden="true">' + s.ini + '</div><div><div class="role">' + esc(s.role) + "</div><h3>" + esc(s.name) + "</h3><p>" + esc(s.bio) + "</p></div></div>";
    }).join("") + "</div></section>";
  }

  function secVenue(e) {
    return '<section class="ev-sec" id="venue"><h2>Venue and hotels</h2><div class="ev-venue">' +
      '<div class="ev-box"><h4>' + esc(e.venue.name) + '</h4><p class="ev-addr">' + esc(e.venue.address) + "</p><p class=\"mt-1\">" + esc(e.venue.about) + "</p>" +
      (e.venue.map ? '<p class="mt-1"><a href="' + e.venue.map + '" target="_blank" rel="noopener">Get directions ↗</a></p>' : "") + "</div>" +
      '<div class="ev-box"><h4>Hotels nearby</h4>' +
      (e.hotels.length ? e.hotels.map(function (h) { return '<div class="ev-hotel"><span><b>' + esc(h.name) + "</b><small>" + esc(h.addr) + '</small></span><span class="d">' + esc(h.dist) + "</span></div>"; }).join("")
        : '<p>Hotel suggestions will be posted with the venue.</p>') +
      '<p class="mt-1" style="font-size:.86rem;">Travel and accommodation aren\'t included in tuition.</p></div></div></section>';
  }

  function secTuition(e) {
    return '<section class="ev-sec" id="tuition"><h2>Tuition</h2><div class="ev-table-wrap"><table class="ev-table"><thead><tr><th>Rate</th><th>Price</th><th>What it covers</th></tr></thead><tbody>' +
      e.tuition.map(function (t) { return "<tr><td><b>" + esc(t.label) + '</b></td><td class="amt">' + money(t.amount, e.currency) + "</td><td>" + esc(t.note) + "</td></tr>"; }).join("") +
      "</tbody></table></div><p class=\"mt-1\">" + (e.level === 1 ? "You won't be charged until your application is approved. " : "") + "Registration closes " + esc(e.closes) + " or when seats run out.</p></section>";
  }

  function secTextbook() {
    return '<section class="ev-sec" id="textbook"><h2>Required textbook</h2><div class="ev-book"><div class="cover" aria-hidden="true">Applying Islamic Principles to Clinical Mental Health Care</div>' +
      "<div><h3>Applying Islamic Principles to Clinical Mental Health Care</h3><p>Written by Khalil Center leadership, the first structured articulation of TIIP and the main reference for the training. Read it before you arrive if you can.</p>" +
      '<a href="https://www.amazon.com/s?k=Applying+Islamic+Principles+to+Clinical+Mental+Health+Care" target="_blank" rel="noopener">Find it on Amazon ↗</a></div></div></section>';
  }

  function secPolicies(e) {
    return '<section class="ev-sec" id="policies"><h2>Policies</h2>' +
      '<details open><summary>Cancellation and refunds</summary><p><span class="sample-note">Sample policy</span> Full refund up to 30 days before the event. 50% refund up to 14 days before. No refund after that, but you can move your place to a later ' + (e.level === 1 ? "Level 1" : "Level 2") + " event once at no charge. Request a cancellation from your profile.</p></details>" +
      "<details><summary>Staying safe while travelling</summary><ul>" +
      ["Plan the safest route to the venue; choose well-lit, busy streets.", "Share your travel plans and an emergency contact with family or friends.", "At night, stay in well-lit areas, travel in groups where you can, and avoid short cuts through isolated places.",
        "If you think you're being followed, go to the nearest open business and ask them to call the police.", "Keep valuables out of sight, your bag close, and your keys separate from it.",
        "If you drive, park in a well-lit area, keep the car locked, and check it before getting in."].map(function (x) { return "<li>" + x + "</li>"; }).join("") +
      "</ul></details></section>";
  }

  /* ---- the registration card (the heart of the mock-up) ---- */
  function regCard(e, stt, c) {
    var k = stt.k, r = stt.r, st = set(), price = tuition(e, (r && r.rate) || "general");
    var head = '<div class="reg-head"><div class="reg-price"><b>' + money0(e.tuition[0].amount) + "</b><span>general · " + money0(e.tuition[1].amount) + " student</span></div>" + seatMeter(e, false) + "</div>";
    var b = "", foot = "";
    var full = c.free < 1;

    if (k === "signin") {
      b = "<h3>Sign in to register</h3><p>" + (e.level === 1 ? "Level 1 needs proof of a mental health qualification. You reserve a seat and upload it, the team checks it, then you pay." : "Level 2 is automatic if your record shows Level 1 completed.") + "</p>" +
        '<button class="btn btn-gold" data-act="signin">Sign in</button><button class="btn btn-outline" data-act="signin">Create a free account</button>';
      foot = "Demo: signing in picks Zaid (Level 0).";
    } else if (k === "apply") {
      b = "<h3>Register for Level 1</h3><p>Level 1 needs a mental health qualification, or current training toward one, so the team checks each application.</p>" +
        steps([["Reserve a seat and submit your qualification", "Your seat is held for " + st.holdHours + " hours", "now"], ["The TIIP team checks your qualification", "We may ask a question first"], ["Pay to confirm", "Within " + st.payHours + " hours of approval"]]) +
        (full ? '<div class="reg-msg warn"><b>This event is full</b>A waitlist is one of the open questions in the developer notes.</div><button class="btn btn-outline" disabled>Join the waitlist</button>'
          : '<button class="btn btn-gold" data-act="apply">Reserve a seat &amp; submit qualification</button>');
      foot = "No payment now. You only pay once you're approved.";
    } else if (k === "held") {
      var ended = r.holdExp && now() > r.holdExp;
      b = '<span class="reg-status st-wait">● Seat reserved · in review</span><h3>Your seat is held</h3>' +
        (ended ? '<div class="cd"><span>Hold extended until the team has reviewed</span><b>—</b></div>' : countdown("Hold ends in", r.holdExp, "on " + fmtDT(r.holdExp))) +
        steps([["Seat reserved, qualification submitted", fmtDT(r.created), "done"], ["The TIIP team checks your qualification", r.reply ? "You answered their question" : "You'll get an email with the decision", "now"], ["Pay to confirm", "Within " + st.payHours + " hours of approval"]]) +
        "<p>You won't be charged unless you're approved.</p>" + confirmBlock(r, "withdraw", "Withdraw and release your seat?", "Withdraw", "Keep my seat") +
        '<div class="reg-links"><button class="linkbtn" data-act="view-app" data-id="' + r.id + '">View my application</button>' + (ui.confirm === r.id ? "" : '<button class="linkbtn danger" data-act="ask-withdraw" data-id="' + r.id + '">Withdraw</button>') + "</div>";
      foot = "Seats held: counted against the " + c.cap + " seats until a decision.";
    } else if (k === "info") {
      b = '<span class="reg-status st-info">● More information needed</span><h3>The team has a question</h3>' +
        '<div class="reg-msg info"><b>From the TIIP team</b>' + esc(r.info) + "</div>" + countdown("Reply within", r.holdExp, "to keep your seat") +
        '<div class="x-form"><div class="f"><label class="l" for="reply-text">Your reply</label><textarea id="reply-text" rows="4">I completed a 10-week certificate in Islamic counselling skills (2023) and have had monthly supervision with a qualified counsellor since joining the helpline. Certificate attached.</textarea></div>' +
        '<div class="f"><label class="l" for="reply-file">Attach a document (optional)</label><input type="file" id="reply-file"></div></div>' +
        '<button class="btn btn-primary" data-act="reply" data-id="' + r.id + '">Send reply</button>';
    } else if (k === "approved") {
      b = '<span class="reg-status st-ok">✓ Approved</span><h3>Pay to confirm your seat</h3>' + countdown("Pay by " + fmtDT(r.payBy), r.payBy) +
        steps([["Qualification submitted", "", "done"], ["Approved", fmtDT(r.approvedAt), "done"], ["Pay to confirm", "Your seat is released if payment isn't made in time", "now"]]) +
        '<button class="btn btn-gold" data-act="pay" data-id="' + r.id + '">Pay ' + money(price.amount, e.currency) + "</button>";
      foot = "Your Level 1 approval stays on your account even if the payment window passes.";
    } else if (k === "paid" || k === "cancel_requested") {
      var pay = payById(r.payment);
      b = (k === "paid" ? '<span class="reg-status st-ok">✓ Registered · paid</span>' : '<span class="reg-status st-wait">● Cancellation requested</span>') +
        "<h3>" + (k === "paid" ? "You're going to " + esc(e.city) : "We're processing your cancellation") + "</h3>" +
        "<p>" + (pay ? "Receipt " + esc(pay.receipt) + " · " + money(pay.amount, pay.currency) + " paid " + fmtD(pay.at) + "." : "") + (k === "cancel_requested" ? " The team will refund you under the cancellation policy." : " The event is on your profile with the schedule, venue and hotel details.") + "</p>" +
        '<button class="btn btn-primary" data-go="profile">View in my profile</button>' +
        (k === "paid" ? '<button class="btn btn-outline" data-act="cal">Add to calendar</button>' + (ui.cal === r.id ? calLinks(e) : "") : "") +
        confirmBlock(r, "cancel", "Ask to cancel your place? Refunds follow the cancellation policy.", "Ask to cancel", "Keep my place") +
        '<div class="reg-links"><button class="linkbtn" data-act="receipt" data-id="' + (pay ? pay.id : "") + '">View receipt</button>' + (k === "paid" && ui.confirm !== r.id ? '<button class="linkbtn danger" data-act="ask-cancel" data-id="' + r.id + '">Request cancellation</button>' : "") + "</div>";
    } else if (k === "attended") {
      b = '<span class="reg-status st-ok">✓ Attended</span><h3>Attendance confirmed</h3><p>' +
        (e.level === 1 ? "Next: work through the Level 1 modules and submit your TIIP Case Formulation Sheet. Once it's passed you're Level 1 certified and Level 2 opens to you." : "Next: submit your Level 2 case conceptualization.") + "</p>" +
        '<a class="btn btn-primary" href="portal.html#certification">Open my certification journey</a><button class="btn btn-outline" data-go="profile">View in my profile</button>';
    } else if (k === "declined") {
      b = '<span class="reg-status st-bad">Not approved</span><h3>Your application wasn\'t approved</h3><div class="reg-msg bad"><b>From the TIIP team</b>' + esc(r.reason) + "</div>" +
        '<a class="btn btn-outline" href="trainings.html">Start the free Level 0 series</a>';
      foot = "You were not charged. Questions: events@tiip.community";
    } else if (k === "expired" || k === "withdrawn") {
      b = '<span class="reg-status st-dim">' + (k === "expired" ? "Hold ended" : "Withdrawn") + "</span><h3>" + (k === "expired" ? "Your seat hold ended" : "You withdrew your application") + "</h3><p>" +
        (k === "expired" ? "The seat was released. You can reserve again while seats remain." : "Your seat was released. You can apply again while seats remain.") + "</p>" +
        (full ? '<div class="reg-msg warn"><b>This event is now full</b></div>' : '<button class="btn btn-gold" data-act="apply">Reserve a seat &amp; submit qualification</button>');
    } else if (k === "lapsed" || k === "approved-elig" || (k === "refunded" && S.elig[S.persona] && S.elig[S.persona].l1 === "approved" && e.level === 1)) {
      var el = S.elig[S.persona];
      b = '<span class="reg-status ' + (k === "lapsed" ? "st-dim" : "st-ok") + '">' + (k === "lapsed" ? "Payment window closed" : k === "refunded" ? "Refunded" : "✓ Approved for Level 1") + "</span>" +
        "<h3>" + (k === "lapsed" ? "Your seat was released" : k === "refunded" ? "Your place was refunded" : "Register and pay") + "</h3>" +
        "<p>You were approved for Level 1 on " + fmtD(el.at) + ", so you don't need to apply again" + (full ? "." : ". Pay now to take a seat.") + "</p>" +
        (full ? '<div class="reg-msg warn"><b>This event is full</b></div>' : '<button class="btn btn-gold" data-act="checkout">Register &amp; pay ' + money(tuition(e, "general").amount, e.currency) + "</button>");
      foot = "Your seat is held for " + CHECKOUT_MIN + " minutes while you pay.";
    } else if (k === "refunded") {
      b = '<span class="reg-status st-dim">Refunded</span><h3>Your place was refunded</h3><p>The seat was released.</p>';
    } else if (k === "eligible") {
      var p = PERSONAS[S.persona];
      b = '<span class="reg-status st-ok">✓ You\'re eligible</span><h3>Register for Level 2</h3><div class="reg-msg info"><b>Level 1 completed</b>' + esc(p.note) + " No application needed.</div>" +
        (full ? '<div class="reg-msg warn"><b>This event is full</b></div>' : '<button class="btn btn-gold" data-act="checkout">Register &amp; pay ' + money(tuition(e, "general").amount, e.currency) + "</button>");
      foot = "Your seat is held for " + CHECKOUT_MIN + " minutes while you pay.";
    } else if (k === "need-l1") {
      b = '<span class="reg-status st-dim">Level 1 required</span><h3>Complete Level 1 first</h3><p>Level 2 opens automatically once your record shows Level 1 completed.</p>' +
        '<button class="btn btn-gold" data-event-go="london-l1-2027">See TIIP London · Level 1</button>';
    } else if (k === "not-yet") {
      b = '<span class="reg-status st-wait">Not yet eligible</span><h3>Almost there</h3><p>Level 2 registration opens automatically when your Level 1 is complete.</p>' +
        steps([["Attended Level 1", "Chicago, 2026", "done"], ["Level 1 modules", "", "done"], ["Case formulation passed", "Submitted, in review", "now"]]) +
        '<a class="btn btn-outline" href="portal.html#certification">Open my certification journey</a>';
    } else if (k === "done-l1") {
      b = '<span class="reg-status st-ok">✓ Level 1 completed</span><h3>You\'ve already done Level 1</h3><p>' + esc(PERSONAS[S.persona].note) + "</p>" +
        '<button class="btn btn-gold" data-event-go="chicago-l2-2027">See Level 2 events</button>';
    } else if (k === "enrolled-l1") {
      b = '<span class="reg-status st-info">Enrolled in Level 1</span><h3>You\'re already enrolled</h3><p>' + esc(PERSONAS[S.persona].note) + " Finish your case formulation to complete the level.</p>" +
        '<a class="btn btn-outline" href="portal.html#certification">Open my certification journey</a>';
    }
    return '<div class="reg-card">' + head + '<div class="reg-body">' + b + "</div>" + (foot ? '<div class="reg-foot">' + foot + "</div>" : "") + "</div>";
  }

  function confirmBlock(r, act, q, yes, no) {
    if (ui.confirm !== r.id) return "";
    return '<div class="reg-msg warn"><b>' + q + '</b><div class="flex gap wrap" style="gap:8px;margin-top:8px;"><button class="btn btn-bad btn-xs" data-act="' + act + '" data-id="' + r.id + '">' + yes + '</button><button class="btn btn-outline btn-xs" data-act="unconfirm">' + no + "</button></div></div>";
  }

  /* =========================================================
     Modals: application, checkout, receipt
     ========================================================= */
  function openModal(html, wide) {
    var m = $("x-modal");
    m.className = "x-modal" + (wide ? " wide" : "");
    m.innerHTML = '<button type="button" class="x-close" data-act="close-modal" aria-label="Close">×</button>' + html;
    $("x-overlay").hidden = false;
    $("x-overlay").scrollTop = 0;
    document.body.style.overflow = "hidden";
    var f = m.querySelector("input, textarea, button:not(.x-close)"); if (f) f.focus({ preventScroll: true });
  }
  function closeModal() {
    if (ui.ck) {
      var r = regById(ui.ck.regId);
      if (r && r.status === "checkout") { S.regs.splice(S.regs.indexOf(r), 1); toast("Checkout closed", "The 15-minute seat hold was released."); }
      ui.ck = null;
    }
    $("x-overlay").hidden = true; $("x-modal").innerHTML = "";
    document.body.style.overflow = "";
    save(); render();
  }

  function openApply() {
    var e = ev(), st = set(), p = PERSONAS[S.persona];
    var html = "<h2>Apply for " + esc(e.title) + '</h2><p class="sub">' + esc(e.levelName) + " · " + esc(e.datesLong) + ". Submitting your qualification holds a seat for " + st.holdHours + " hours while the TIIP team checks it. Demo answers are filled in.</p>" +
      '<form class="x-form" id="apply-form" novalidate><div class="form-err" id="ap-err" hidden></div>' +
      "<fieldset><legend>Which describes you best?</legend>" + CATEGORIES.map(function (c, i) {
        return '<label class="opt"><input type="radio" name="ap-cat" value="' + c.code + '"' + (i === 0 ? " checked" : "") + "><span><b>" + esc(c.label) + "</b>" + (c.hint ? "<small>" + esc(c.hint) + "</small>" : "") + "</span></label>";
      }).join("") + "</fieldset>" +
      '<div class="f ap-proof"><label class="l" for="ap-docs">Proof of qualification <span class="req">Required</span></label><div class="hint" id="ap-proof-hint">' + esc(CATEGORIES[0].proof) + '</div>' +
      '<input type="file" id="ap-docs" multiple accept=".pdf,.jpg,.jpeg,.png"><div class="file-list" id="ap-files"></div></div>' +
      '<div class="row2"><div class="f"><label class="l" for="ap-role">Current role or programme</label><input id="ap-role" value="Trainee counsellor, MSc Counselling (year 2)"></div>' +
      '<div class="f"><label class="l" for="ap-org">Organisation or university</label><input id="ap-org" value="Sample University"></div></div>' +
      '<div class="f"><label class="l" for="ap-cred">Licence, registration or student number</label><input id="ap-cred" value="Student no. 2209134"><div class="hint">If you have one. Leave blank if not.</div></div>' +
      '<div class="f"><label class="l" for="ap-why">Why do you want to take TIIP Level 1?</label><textarea id="ap-why" rows="3">I\'m in my second year of counselling training and many of my placement clients are Muslim. I want a model that takes their faith seriously and fits with my clinical training.</textarea></div>' +
      "<fieldset><legend>Tuition</legend>" + e.tuition.map(function (t, i) {
        return '<label class="opt"><input type="radio" name="ap-rate" value="' + t.code + '"' + (i === 1 ? " checked" : "") + '><span><span class="amt">' + money(t.amount, e.currency) + "</span><b>" + esc(t.label) + "</b><small>" + esc(t.note) + "</small></span></label>";
      }).join("") + "</fieldset>" +
      '<label class="check"><input type="checkbox" id="ap-ok" checked> <span>The information is accurate, and I\'ve read the cancellation policy.</span></label>' +
      '<button class="btn btn-gold" type="submit">Submit qualification &amp; reserve my seat</button>' +
      '<p class="hint" style="margin-top:10px;">Signed in as ' + esc(p.name) + ". Nothing leaves your browser in this mock-up.</p></form>";
    openModal(html);
    var files = ["Zaid_Mahmood_student_ID.pdf"];
    var drawFiles = function () {
      $("ap-files").innerHTML = files.length
        ? files.map(function (f, i) { return '<span class="fchip">' + esc(f) + (i === 0 && f === "Zaid_Mahmood_student_ID.pdf" ? " <em>(sample)</em>" : "") + ' <button type="button" class="linkbtn" data-rm="' + i + '">Remove</button></span>'; }).join("")
        : '<span class="none">No file attached yet. You can\'t reserve a seat without one.</span>';
    };
    drawFiles();
    $("ap-docs").addEventListener("change", function () {
      files = files.concat([].map.call(this.files, function (f) { return f.name; }).filter(function (n) { return files.indexOf(n) < 0; }));
      this.value = ""; drawFiles();
    });
    $("ap-files").addEventListener("click", function (ev3) {
      var b = ev3.target.closest("[data-rm]"); if (!b) return;
      files.splice(+b.getAttribute("data-rm"), 1); drawFiles();
    });
    [].forEach.call(document.querySelectorAll('input[name="ap-cat"]'), function (inp) {
      inp.addEventListener("change", function () { $("ap-proof-hint").textContent = catOf(this.value).proof; });
    });
    $("apply-form").addEventListener("submit", function (ev2) {
      ev2.preventDefault();
      var cat = (document.querySelector('input[name="ap-cat"]:checked') || {}).value;
      var rate = (document.querySelector('input[name="ap-rate"]:checked') || {}).value;
      var role = $("ap-role").value.trim(), org = $("ap-org").value.trim(), why = $("ap-why").value.trim();
      var errs = [];
      if (!files.length) errs.push("proof of your qualification");
      if (!role) errs.push("your current role or programme");
      if (!org) errs.push("your organisation or university");
      if (!why) errs.push("why you want to take Level 1");
      if (!$("ap-ok").checked) errs.push("the confirmation tick");
      if (errs.length) { var er = $("ap-err"); er.hidden = false; er.textContent = "Please add " + errs.join(", ") + "."; er.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      if (apply({ category: cat, role: role, org: org, cred: $("ap-cred").value.trim(), docs: files.slice(), statement: why, rate: rate })) {
        $("x-overlay").hidden = true; document.body.style.overflow = "";
        save(); render();
        var side = $("register"); if (side) side.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  function viewApplication(r) {
    var e = ev(r.ev);
    openModal("<h2>Your application</h2><p class=\"sub\">" + esc(e.title) + " · submitted " + fmtDT(r.created) + "</p>" + appDetails(r) +
      '<button class="btn btn-outline" data-act="close-modal" style="margin-top:12px;">Close</button>');
  }
  function appDetails(r) {
    var e = ev(r.ev);
    return '<div class="ad-kv"><div><small>Category</small>' + esc(catLabel(r.category)) + "</div><div><small>Role or programme</small>" + esc(r.role || "—") + "</div><div><small>Organisation</small>" + esc(r.org || "—") + "</div>" +
      "<div><small>Licence or student no.</small>" + esc(r.cred || "—") + "</div><div><small>Tuition requested</small>" + esc(tuition(e, r.rate).label) + " · " + money(tuition(e, r.rate).amount, e.currency) + "</div>" +
      '<div class="ad-proof"><small>Proof of qualification</small><div class="ad-docs">' + (r.docs.length ? r.docs.map(function (d) { return "<span>" + esc(d) + "</span>"; }).join("") : "<span>None uploaded</span>") + '</div><div class="ad-exp">Expected for this category: ' + esc(catOf(r.category).proof.replace(/^Upload (your |the )?/, "").replace(/\.$/, "")) + "</div></div></div>" +
      (r.statement ? '<div class="ad-quote">' + esc(r.statement) + "</div>" : "");
  }

  /* ---- Checkout (payment module) ---- */
  function openCheckout(r) {
    var e = ev(r.ev);
    var studentOk = r.path === "auto" || r.rate === "student";
    ui.ck = { regId: r.id, rate: r.rate === "student" && studentOk ? "student" : "general", pm: "card", code: "", discount: 0, phase: "form", err: "" };
    renderCheckout(true);
  }
  function ckBase() { var r = regById(ui.ck.regId); return tuition(ev(r.ev), ui.ck.rate).amount; }

  function renderCheckout(first) {
    var r = regById(ui.ck.regId);
    if (!r && ui.ck.phase !== "timeout") return;
    var e = ev(r ? r.ev : S.eventId), p = PERSONAS[S.persona];
    var phase = ui.ck.phase;
    var stepsBar = '<div class="ck-steps"><span class="done">1 ' + (e.level === 1 ? "Approved" : "Eligible") + ' ✓</span><span class="' + (phase === "done" ? "done" : "on") + '">2 Payment' + (phase === "done" ? " ✓" : "") + '</span><span class="' + (phase === "done" ? "on" : "") + '">3 Confirmation</span></div>';
    var html;
    if (phase === "timeout") {
      html = "<h2>Your hold ended</h2>" + stepsBar + '<div class="reg-msg warn"><b>The 15-minute seat hold ran out</b>The seat went back into the pool. You can start again if seats remain.</div><button class="btn btn-primary" data-act="close-modal">Back to the event</button>';
    } else if (phase === "done") {
      var pay = payById(r.payment);
      html = stepsBar + '<div class="ck-done"><div class="ok">✓</div><h2>You\'re registered</h2><p class="sub">' + esc(e.title) + " · " + esc(e.datesLong) + "</p>" +
        "<p>Payment of <b>" + money(pay.amount, pay.currency) + "</b> received. Receipt <b>" + esc(pay.receipt) + "</b> was emailed to " + esc(r.email) + ".</p>" +
        '<div class="btns"><button class="btn btn-primary" data-act="ck-profile">View in my profile</button><button class="btn btn-outline" data-act="receipt" data-id="' + pay.id + '">View receipt</button><button class="btn btn-outline" data-act="close-modal">Done</button></div></div>';
    } else {
      var hold = r.status === "checkout"
        ? '<div class="ck-hold"><span>Your seat is held while you pay</span><b data-until="' + r.holdExp + '">' + dur(r.holdExp - now()) + "</b></div>"
        : '<div class="ck-hold"><span>Pay by ' + fmtDT(r.payBy) + " to keep your seat</span><b data-until=\"" + r.payBy + '">' + dur(r.payBy - now()) + "</b></div>";
      var studentAllowed = r.path === "auto" || r.rate === "student" || r.status === "checkout";
      var rates = e.tuition.map(function (t) {
        var dis = t.code === "student" && !studentAllowed;
        var sm = t.code === "student" ? (r.path === "approval" && r.rate === "student" && r.status === "approved" ? "Student status checked during review." : r.path === "auto" ? "Upload proof below. The team checks it after payment." : "Upload proof below.") : t.note;
        return '<label class="opt"' + (dis ? ' style="opacity:.5"' : "") + '><input type="radio" name="ck-rate" value="' + t.code + '"' + (ui.ck.rate === t.code ? " checked" : "") + (dis ? " disabled" : "") + '><span><span class="amt">' + money(t.amount, e.currency) + "</span><b>" + esc(t.label) + "</b><small>" + esc(sm) + "</small></span></label>";
      }).join("");
      var needProof = ui.ck.rate === "student" && !(r.path === "approval" && r.rate === "student" && r.status === "approved");
      html = "<h2>Checkout</h2>" + stepsBar + '<div class="ck-grid"><form class="x-form" id="ck-form" novalidate>' + hold +
        '<div class="form-err" id="ck-err"' + (ui.ck.err ? "" : " hidden") + ">" + esc(ui.ck.err) + "</div>" +
        "<fieldset><legend>Tuition</legend>" + rates + "</fieldset>" +
        '<div class="f" id="ck-proof-wrap"' + (needProof ? "" : " hidden") + '><label class="l" for="ck-proof">Student ID or transcript</label><input type="file" id="ck-proof"><div class="hint">If it can\'t be verified you\'ll be asked to pay the difference.</div></div>' +
        "<fieldset><legend>Payment method</legend>" +
        '<div class="ck-pm"><button type="button" data-pm="card" class="' + (ui.ck.pm === "card" ? "on" : "") + '">Card</button><button type="button" data-pm="wallet" class="' + (ui.ck.pm === "wallet" ? "on" : "") + '">Apple Pay / Google Pay</button></div>' +
        '<div id="pm-card"' + (ui.ck.pm === "card" ? "" : " hidden") + '><div class="f"><label class="l" for="ck-num">Card number</label><input id="ck-num" inputmode="numeric" autocomplete="cc-number" value="4242 4242 4242 4242"></div>' +
        '<div class="row3"><div class="f"><label class="l" for="ck-name">Name on card</label><input id="ck-name" autocomplete="cc-name" value="' + esc(p.name) + '"></div><div class="f"><label class="l" for="ck-exp">Expiry</label><input id="ck-exp" inputmode="numeric" placeholder="MM / YY" value="12 / 28"></div><div class="f"><label class="l" for="ck-cvc">CVC</label><input id="ck-cvc" inputmode="numeric" value="123"></div></div>' +
        '<div class="hint" style="margin-top:-6px;margin-bottom:10px;">Test card filled in. Use 4000 0000 0000 0002 to see a declined payment.</div></div>' +
        '<div id="pm-wallet"' + (ui.ck.pm === "wallet" ? "" : " hidden") + '><p class="hint">Shown only on devices and browsers that support it. In this mock-up the button below pays straight away.</p></div>' +
        "</fieldset>" +
        "<fieldset><legend>Billing details</legend>" +
        '<div class="row2"><div class="f"><label class="l" for="ck-email">Email for the receipt</label><input id="ck-email" type="email" value="' + esc(r.email) + '"></div>' +
        '<div class="f"><label class="l" for="ck-country">Country</label><select id="ck-country">' + ["United Kingdom", "United States", "Canada", "Ireland", "Other"].map(function (c) { return "<option" + ((e.city === "London" && c === "United Kingdom") || (e.city === "Chicago" && c === "United States") ? " selected" : "") + ">" + c + "</option>"; }).join("") + "</select></div></div>" +
        '<div class="row2"><div class="f"><label class="l" for="ck-post">Postcode</label><input id="ck-post" value="' + (e.city === "London" ? "E1 6AN" : "60605") + '"></div>' +
        '<div class="f"><label class="l" for="ck-org">Organisation on receipt (optional)</label><input id="ck-org" placeholder="If your employer is reimbursing you"></div></div></fieldset>' +
        '<div class="f"><label class="l" for="ck-code">Discount code</label><div class="flex" style="gap:8px;"><input id="ck-code" placeholder="Try DEMO10" value="' + esc(ui.ck.code) + '"><button type="button" class="btn btn-outline btn-sm" data-act="ck-code">Apply</button></div></div>' +
        '<label class="check"><input type="checkbox" id="ck-terms"> <span>I agree to the cancellation and refund policy.</span></label>' +
        '<button class="btn btn-gold" type="submit" id="ck-pay" style="width:100%;justify-content:center;"' + (phase === "processing" ? " disabled" : "") + ">" + (phase === "processing" ? '<span class="spinner"></span> Processing…' : (ui.ck.pm === "wallet" ? "Pay with wallet · " : "Pay ") + money(ckBase() - ui.ck.discount, e.currency)) + "</button>" +
        '<div class="ck-secure">Card details go straight to the payment provider (for example Stripe). TIIP never sees or stores them.</div>' +
        '</form><aside class="ck-sum" id="ck-sum">' + ckSummary(e) + "</aside></div>";
    }
    if (first) openModal(html, true);
    else {
      var m = $("x-modal");
      var keep = {};
      ["ck-num", "ck-name", "ck-exp", "ck-cvc", "ck-email", "ck-post", "ck-org", "ck-country"].forEach(function (id) { if ($(id)) keep[id] = $(id).value; });
      var terms = $("ck-terms") ? $("ck-terms").checked : false;
      m.innerHTML = '<button type="button" class="x-close" data-act="close-modal" aria-label="Close">×</button>' + html;
      Object.keys(keep).forEach(function (id) { if ($(id)) $(id).value = keep[id]; });
      if ($("ck-terms")) $("ck-terms").checked = terms;
    }
    bindCheckout();
  }

  function ckSummary(e) {
    var base = ckBase(), d = ui.ck.discount;
    var d0 = localDate(e.start);
    return "<h4>Order summary</h4>" +
      '<div class="ck-mini"><div class="d"><small>' + d0.toLocaleDateString("en-GB", { month: "short" }) + "</small><b>" + d0.getDate() + "</b></div><div><strong>" + esc(e.title) + "</strong><span>" + esc(e.levelName) + "<br>" + esc(e.datesShort) + "</span></div></div>" +
      '<div class="ck-line"><span>' + esc(tuition(e, ui.ck.rate).label) + "</span><span>" + money(base, e.currency) + "</span></div>" +
      (d ? '<div class="ck-line"><span>Discount (' + esc(ui.ck.code) + ")</span><span>−" + money(d, e.currency) + "</span></div>" : "") +
      '<div class="ck-line tot"><span>Total</span><span>' + money(base - d, e.currency) + "</span></div>" +
      '<p class="hint" style="font-size:.8rem;color:var(--ink-500);margin:8px 0 0;">Charged in ' + e.currency + ". Includes daily brunches and course materials. Travel and accommodation aren't included.</p>";
  }

  function bindCheckout() {
    var form = $("ck-form"); if (!form) return;
    form.querySelectorAll('input[name="ck-rate"]').forEach(function (x) {
      x.addEventListener("change", function () { ui.ck.rate = x.value; ui.ck.discount = ui.ck.code ? Math.round(ckBase() * 10) / 100 : 0; renderCheckout(); });
    });
    var num = $("ck-num");
    if (num) num.addEventListener("input", function () {
      var d = num.value.replace(/\D/g, "").slice(0, 16); num.value = d.replace(/(.{4})/g, "$1 ").trim();
    });
    var exp = $("ck-exp");
    if (exp) exp.addEventListener("input", function () {
      var d = exp.value.replace(/\D/g, "").slice(0, 4); exp.value = d.length > 2 ? d.slice(0, 2) + " / " + d.slice(2) : d;
    });
    form.addEventListener("submit", function (e2) { e2.preventDefault(); submitPayment(); });
  }

  function submitPayment() {
    var r = regById(ui.ck.regId); if (!r) return;
    var errs = [];
    var method = "Apple Pay · Visa";
    if (ui.ck.pm === "card") {
      var n = $("ck-num").value.replace(/\D/g, ""), ex = $("ck-exp").value.replace(/\D/g, ""), cvc = $("ck-cvc").value.replace(/\D/g, "");
      if (n.length < 15) errs.push("a full card number");
      var mm = +ex.slice(0, 2), yy = +ex.slice(2, 4), nd = new Date(now());
      if (ex.length !== 4 || mm < 1 || mm > 12 || (2000 + yy) * 12 + mm < nd.getFullYear() * 12 + nd.getMonth() + 1) errs.push("a valid expiry date");
      if (cvc.length < 3) errs.push("the 3- or 4-digit security code");
      if (!$("ck-name").value.trim()) errs.push("the name on the card");
      method = (n[0] === "5" ? "Mastercard" : n[0] === "3" ? "Amex" : "Visa") + " •••• " + n.slice(-4);
    }
    if (!/.+@.+\..+/.test($("ck-email").value)) errs.push("an email for the receipt");
    var proofEl = $("ck-proof"), proofWrap = $("ck-proof-wrap");
    var proof = proofEl && proofEl.files && proofEl.files[0] ? proofEl.files[0].name : "";
    if (proofWrap && !proofWrap.hidden && !proof) proof = "student_ID_uploaded_at_checkout.pdf";
    if (!$("ck-terms").checked) errs.push("your agreement to the cancellation policy");
    if (errs.length) { ui.ck.err = "Please add " + errs.join(", ") + "."; renderCheckout(); return; }
    var declined = ui.ck.pm === "card" && $("ck-num").value.replace(/\D/g, "") === "4000000000000002";
    var org = $("ck-org").value.trim();
    ui.ck.err = ""; ui.ck.phase = "processing"; renderCheckout();
    setTimeout(function () {
      if (!ui.ck || ui.ck.phase !== "processing") return;
      if (declined) {
        ui.ck.phase = "form"; ui.ck.err = "Your card was declined. No money was taken and your seat is still held. Try another card.";
        renderCheckout(); return;
      }
      var rr = regById(ui.ck.regId);
      if (!rr) { ui.ck.phase = "timeout"; renderCheckout(); return; }
      completePayment(rr, ui.ck.rate, ckBase(), ui.ck.discount, method, org, proof);
      ui.ck.phase = "done"; save(); render(); renderCheckout();
    }, 1200);
  }

  function openReceipt(pay) {
    var e = ev(pay.ev);
    ui.ck = null;
    openModal("<h2>Receipt</h2><p class=\"sub\">Keep this for your records or your employer.</p>" +
      '<div class="rc"><div class="rc-top"><span>TIIP Community<br><b>' + esc(pay.receipt) + "</b></span><span style=\"text-align:right\">" + fmtDT(pay.at) + "<br>" + (pay.status === "refunded" ? "Refunded" : "Paid") + "</span></div>" +
      '<div class="rc-body"><div class="ck-line"><span>Billed to</span><span>' + esc(pay.name) + (pay.org ? ", " + esc(pay.org) : "") + "</span></div>" +
      '<div class="ck-line"><span>Event</span><span>' + esc(e.title) + "</span></div>" +
      '<div class="ck-line"><span>' + esc(tuition(e, pay.rate).label) + "</span><span>" + money(pay.base, pay.currency) + "</span></div>" +
      (pay.discount ? '<div class="ck-line"><span>Discount (' + esc(pay.code) + ")</span><span>−" + money(pay.discount, pay.currency) + "</span></div>" : "") +
      '<div class="ck-line tot"><span>Total paid</span><span>' + money(pay.amount, pay.currency) + "</span></div>" +
      '<div class="ck-line"><span>Payment method</span><span>' + esc(pay.method) + "</span></div>" +
      (pay.status === "refunded" ? '<div class="ck-line"><span>Refunded</span><span>' + fmtDT(pay.refundedAt) + "</span></div>" : "") +
      "</div></div>" + '<button class="btn btn-outline" data-act="close-modal" style="margin-top:14px;">Close</button>');
  }

  /* =========================================================
     Screen 2 — attendee profile (member portal "My events")
     ========================================================= */
  function renderProfile() {
    var pk = S.persona, p = PERSONAS[pk], box = $("scr-profile");
    if (!p.signedIn) {
      box.innerHTML = '<div class="container pf-wrap"><div class="empty" style="padding:40px;"><h3>Sign in to see your events</h3><p>The attendee profile lives in the member portal.</p><button class="btn btn-primary" data-act="signin">Sign in as Zaid (demo)</button></div></div>';
      return;
    }
    var regs = S.regs.filter(function (r) { return r.who === pk && r.status !== "checkout"; }).sort(function (a, b) { return b.created - a.created; });
    var active = regs.filter(function (r) { return ["held", "info", "approved", "paid", "attended", "cancel_requested"].indexOf(r.status) >= 0; });
    var closed = regs.filter(function (r) { return active.indexOf(r) < 0; });
    var mails = emailsTo(p.name);
    var el = S.elig[pk];
    var eligText = p.certified >= 1 ? "Level 1 completed" : el.l1 === "approved" ? "Approved " + fmtD(el.at) + " by " + esc(el.by) : el.l1 === "declined" ? "Not approved" : active.some(function (r) { return r.status === "held" || r.status === "info"; }) ? "Application in review" : "Not yet applied";

    var html = '<div class="container pf-wrap"><div class="pf-grid">' +
      '<nav class="pf-nav" aria-label="Member portal"><div class="pf-me"><div class="ev-av" aria-hidden="true">' + p.ini + "</div><div><b>" + esc(p.name) + "</b><small>" + esc(p.label) + "</small></div></div>" +
      '<a href="portal.html">Dashboard</a><a class="on" href="#">My events <span class="n">' + active.length + '</span></a><a href="portal.html#certification">Certification journey</a><a href="portal.html#profile">Profile &amp; listing</a><a href="portal.html#notifications">Notifications <span class="n">' + mails.length + "</span></a>" +
      '<p class="hint" style="font-size:.78rem;color:var(--ink-400);margin:12px 6px 0;">The member portal, with the new My events page.</p></nav><div>' +
      '<div class="pf-h"><h2>My events</h2><button class="btn btn-outline btn-sm" data-go="event">Browse events</button></div>' +
      '<div class="pf-panel"><div class="pf-elig"><div><b>Certified level</b>' + (p.certified >= 1 ? "Level 1" : "Level 0 · TIIP Trainee") + (p.enrolled ? " · enrolled in Level " + p.enrolled : "") + "</div><div><b>Level 1 eligibility</b>" + eligText + "</div></div></div>" +
      (active.length ? active.map(profileCard).join("") : '<div class="empty" style="margin-bottom:18px;">No upcoming events yet. <button class="linkbtn" data-go="event">Browse events</button></div>') +
      journeyPanel(pk) +
      (closed.length || p.past.length ? '<div class="pf-panel"><h3>Past and closed</h3>' + closed.map(function (r) {
        var lbl = { declined: "Not approved", expired: "Hold ended", lapsed: "Payment window closed", withdrawn: "Withdrawn", refunded: "Refunded" }[r.status] || r.status;
        return '<div class="ev-hotel"><span><b>' + esc(ev(r.ev).title) + "</b><small>" + esc(ev(r.ev).levelName) + '</small></span><span class="d" style="color:var(--ink-500)">' + lbl + "</span></div>";
      }).join("") + p.past.map(function (x) { return '<div class="ev-hotel"><span><b>' + esc(x.title) + "</b><small>" + esc(x.when) + '</small></span><span class="d">' + esc(x.status) + "</span></div>"; }).join("") + "</div>" : "") +
      '<div class="pf-panel"><h3>Emails</h3>' + (mails.length ? mails.slice(0, 8).map(function (m) { return '<div class="mail"><b>' + esc(m.subject) + "</b><time>" + fmtDT(m.at) + "</time><p>" + esc(m.body) + "</p></div>"; }).join("") : '<div class="empty">No emails yet.</div>') + "</div>" +
      "</div></div></div>";
    box.innerHTML = html;
  }

  function profileCard(r) {
    var e = ev(r.ev), pay = payById(r.payment), d0 = e.schedule[0];
    var tag = { held: '<span class="reg-status st-wait">● Application in review</span>', info: '<span class="reg-status st-info">● The team has a question</span>', approved: '<span class="reg-status st-ok">✓ Approved · pay to confirm</span>',
      paid: '<span class="reg-status st-ok">✓ Registered · paid</span>', attended: '<span class="reg-status st-ok">✓ Attended</span>', cancel_requested: '<span class="reg-status st-wait">● Cancellation requested</span>' }[r.status];
    var stamp = r.status === "paid" ? "Confirmed" : r.status === "attended" ? "Attended" : "";
    var foot = '<small style="color:var(--ink-500);font-size:.78rem;">Attendee</small><br><b>' + esc(r.name) + "</b>" + (pay ? '<br><small style="color:var(--ink-500)">' + esc(pay.receipt) + "</small>" : "");
    var isPaid = r.status === "paid" || r.status === "attended" || r.status === "cancel_requested";
    var kv = '<div class="pf-kv"><div><small>Dates</small><span>' + esc(e.datesLong) + "</span></div><div><small>Daily times (" + e.tzLabel + ")</small><span>" + e.schedule.map(function (d) { return localDate(d.date).toLocaleDateString("en-GB", { weekday: "short" }) + " " + d.start + "–" + d.end; }).join(" · ") + "</span></div>" +
      "<div><small>Venue</small><span>" + esc(e.venue.name) + "<br>" + esc(e.venue.address) + (e.venue.map ? ' · <a href="' + e.venue.map + '" target="_blank" rel="noopener">Directions ↗</a>' : "") + "</span></div>" +
      (isPaid ? "<div><small>Paid</small><span>" + (pay ? money(pay.amount, pay.currency) + " · " + esc(tuition(e, pay.rate).label) + " · " + fmtD(pay.at) : "—") + "</span></div>"
        : r.status === "approved" ? "<div><small>Pay by</small><span>" + fmtDT(r.payBy) + " · <b data-until=\"" + r.payBy + '">' + dur(r.payBy - now()) + "</b> left</span></div>"
        : "<div><small>Seat held until</small><span>" + fmtDT(r.holdExp) + "</span></div>") + "</div>";
    var more = isPaid ? "<details><summary>Schedule</summary><div class=\"pf-mini-sched\">" + e.schedule.map(function (d) {
      return "<div><b>" + localDate(d.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "short" }) + "</b><span>" + d.start + "–" + d.end + " · " + d.slots.filter(function (s) { return !s[3]; }).map(function (s) { return esc(s[1]); }).join(", ") + "</span></div>";
    }).join("") + "</div></details>" +
      "<details><summary>Hotels and travel</summary><div class=\"pf-mini-sched\">" + (e.hotels.length ? e.hotels.map(function (h) { return "<div><b>" + esc(h.name) + "</b><span>" + esc(h.addr) + " · " + esc(h.dist) + "</span></div>"; }).join("") : "<div><span>Hotel suggestions will be posted with the venue.</span></div>") + "</div></details>" +
      "<details><summary>Before you go</summary><div class=\"pf-mini-sched\"><div><b>Textbook</b><span>Applying Islamic Principles to Clinical Mental Health Care</span></div><div><b>Included</b><span>Daily brunches and course materials</span></div><div><b>Attendance</b><span>Confirmed by the TIIP team each day; it updates your certification journey</span></div></div></details>" : "";
    var acts = '<div class="pf-actions">' +
      (r.status === "approved" ? '<button class="btn btn-gold btn-sm" data-act="pay" data-id="' + r.id + '">Pay ' + money(tuition(e, r.rate).amount, e.currency) + "</button>" : "") +
      (r.status === "held" || r.status === "info" ? '<button class="btn btn-primary btn-sm" data-go="event" data-event="' + e.id + '">' + (r.status === "info" ? "Reply to the team" : "View application status") + "</button>" : "") +
      (r.status === "paid" ? '<button class="btn btn-outline btn-sm" data-act="cal" data-id="' + r.id + '">Add to calendar</button>' : "") +
      (pay ? '<button class="btn btn-outline btn-sm" data-act="receipt" data-id="' + pay.id + '">Receipt</button>' : "") +
      (r.status === "attended" && e.level === 1 ? '<a class="btn btn-primary btn-sm" href="portal.html#certification">Next: case formulation</a>' : "") +
      '<button class="btn btn-outline btn-sm" data-go="event" data-event="' + e.id + '">Event page</button></div>' +
      (r.status === "paid" && ui.cal === r.id ? calLinks(e) : "");
    var att = r.status === "paid" ? '<div class="reg-msg info" style="margin-top:12px;"><b>Attendance</b>' + e.schedule.map(function (d) { return localDate(d.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }) + (r.att[d.date] ? " ✓" : " ·"); }).join("   ") + "<br><small>The TIIP team confirms attendance at the event. When every day is confirmed, your next steps unlock.</small></div>" : "";
    return '<article class="pf-ev">' + pass(e, foot, stamp) + '<div class="pf-ev-main">' + tag + "<h3>" + esc(e.title) + '</h3><div class="muted" style="font-size:.92rem;">' + esc(e.levelName) + " · " + esc(e.format) + "</div>" + kv + att + more + acts + "</div></article>";
  }

  function journeyPanel(pk) {
    var list, intro;
    if (pk === "nadia") {
      var r2 = latest("nadia", "chicago-l2-2027"), s2 = r2 ? r2.status : "";
      list = [["Level 1 certified", "Chicago, 2026", true], ["Registered for Level 2", "", ["paid", "attended", "cancel_requested"].indexOf(s2) >= 0], ["Attended Level 2", "Confirmed by the team", s2 === "attended"], ["Case conceptualization", "Reviewed by an admin", false], ["Level 2 certified", "", false]];
      intro = "Level 2";
    } else if (pk === "imran") {
      list = [["Approved for Level 1", "", true], ["Registered & paid", "Chicago, 2026", true], ["Attended", "", true], ["Case formulation", "In review", false], ["Level 1 certified", "", false]];
      intro = "Level 1";
    } else {
      var lr = latest(pk, "london-l1-2027"), s = lr ? lr.status : "", el = S.elig[pk];
      list = [["Approved for Level 1", lr && (s === "held" || s === "info") ? "In review" : "", el.l1 === "approved"], ["Registered & paid", "", ["paid", "attended", "cancel_requested"].indexOf(s) >= 0], ["Attended", "Confirmed by the team", s === "attended"], ["Modules & case formulation", "", false], ["Level 1 certified", "", false]];
      intro = "Level 1";
    }
    var cur = -1;
    list.forEach(function (x, i) { if (cur < 0 && !x[2]) cur = i; });
    return '<div class="pf-panel"><h3>Certification journey · ' + intro + '</h3><ol class="pf-journey">' + list.map(function (x, i) {
      return '<li class="' + (x[2] ? "done" : i === cur ? "now" : "") + '"><i>' + (x[2] ? "✓" : i + 1) + "</i><b>" + x[0] + "</b>" + (x[1] ? x[1] : "") + "</li>";
    }).join("") + "</ol></div>";
  }

  /* =========================================================
     Screen 3 — admin console
     ========================================================= */
  var STATUS_LABEL = { held: "Held · in review", info: "Waiting on applicant", approved: "Approved · awaiting payment", checkout: "In checkout", paid: "Paid", attended: "Attended",
    cancel_requested: "Cancellation requested", declined: "Declined", expired: "Hold ended", lapsed: "Payment window closed", withdrawn: "Withdrawn", refunded: "Refunded" };
  var STATUS_CLASS = { held: "st-wait", info: "st-info", approved: "st-wait", checkout: "st-info", paid: "st-ok", attended: "st-ok", cancel_requested: "st-wait", declined: "st-bad", expired: "st-dim", lapsed: "st-dim", withdrawn: "st-dim", refunded: "st-dim" };
  function pill(s) { return '<span class="reg-status ' + (STATUS_CLASS[s] || "st-dim") + '" style="margin:0">' + (STATUS_LABEL[s] || s) + "</span>"; }

  function renderAdmin() {
    var e = ev(), c = counts(e.id), q = queue(e.id), st = set();
    var pays = S.payments.filter(function (p) { return p.ev === e.id; });
    var collected = pays.reduce(function (a, p) { return a + (p.status === "succeeded" ? p.amount : 0); }, 0);
    var refunds = pays.filter(function (p) { return p.status === "refunded"; }).reduce(function (a, p) { return a + p.amount; }, 0);
    var cancels = S.regs.filter(function (r) { return r.ev === e.id && r.status === "cancel_requested"; }).length;
    var tabs = [["review", "Review queue", e.level === 1 ? q.length : 0], ["regs", "Registrations", 0], ["attendance", "Attendance", 0], ["payments", "Payments", cancels], ["settings", "Settings", 0], ["emails", "Emails", 0]];
    var html = '<div class="container ad-wrap"><div class="ad-top"><div><p class="eyebrow">Admin console · signed in as ' + ADMIN + "</p><h2>" + esc(e.title) + '</h2><div class="muted">' + esc(e.levelName) + " · " + esc(e.datesLong) + " · " + esc(e.venue.short) + '</div></div><button class="btn btn-outline btn-sm" data-go="event">View public page</button></div>' +
      '<div class="ad-tiles">' +
      '<div class="ad-tile"><small>Capacity</small><b>' + c.cap + "</b></div>" +
      '<div class="ad-tile"><small><i class="s-paid"></i>Paid</small><b>' + c.paid + "</b></div>" +
      '<div class="ad-tile"><small><i class="s-pay"></i>Awaiting payment</small><b>' + c.pay + "</b></div>" +
      '<div class="ad-tile"><small><i class="s-hold"></i>Held for review</small><b>' + c.hold + "</b></div>" +
      '<div class="ad-tile"><small>Seats left</small><b>' + c.free + "</b></div>" +
      '<div class="ad-tile"><small>Collected</small><b>' + money0(collected - 0) + "</b></div></div>" +
      '<div class="ad-seatbar">' + seatMeter(e, true) + "</div>" +
      '<div class="ad-tabs" role="tablist">' + tabs.map(function (t) { return '<button type="button" data-adtab="' + t[0] + '" class="' + (S.adminTab === t[0] ? "on" : "") + '">' + t[1] + (t[2] ? '<span class="n">' + t[2] + "</span>" : "") + "</button>"; }).join("") + "</div>";

    var tab = S.adminTab;
    if (tab === "review") {
      if (e.level !== 1) html += '<div class="empty">Level 2 registrations don\'t need review. Eligibility is checked automatically from each member\'s record (Level 1 certified).</div>';
      else if (!q.length) html += '<div class="empty">Nothing waiting for review.</div>';
      else html += q.map(function (r) {
        var ended = r.holdExp && now() > r.holdExp;
        return '<div class="ad-app' + (r.who ? " me" : "") + '"><div class="ad-app-h"><div><h3>' + esc(r.name) + (r.who ? ' <span class="tag teal" style="vertical-align:middle;">Demo applicant</span>' : "") + "</h3><small>" + esc(r.email) + " · applied " + fmtDT(r.created) + "</small></div>" +
          (ended ? '<div class="cd"><span>Hold extended until reviewed</span></div>' : countdown(r.status === "info" ? "Applicant has" : "Hold ends in", r.holdExp)) + "</div>" +
          appDetails(r) +
          (r.status === "info" ? '<div class="reg-msg info"><b>You asked</b>' + esc(r.info) + "</div>" : "") +
          (r.reply ? '<div class="reg-msg info" style="background:#e2f4ea;color:#12663f;"><b>Applicant replied</b>' + esc(r.reply) + "</div>" : "") +
          '<div class="ad-acts"><button class="btn btn-ok btn-xs" data-adm="approve" data-id="' + r.id + '">Approve</button>' +
          '<input id="msg-' + r.id + '" placeholder="Question or reason, sent to the applicant" value="' + esc(ui.adminMsg[r.id] || "") + '">' +
          '<button class="btn btn-outline btn-xs" data-adm="info" data-id="' + r.id + '">Ask for info</button><button class="btn btn-bad btn-xs" data-adm="decline" data-id="' + r.id + '">Decline</button></div></div>';
      }).join("");
    } else if (tab === "regs") {
      var groups = { all: null, review: ["held", "info"], pay: ["approved", "checkout"], confirmed: ["paid", "cancel_requested"], attended: ["attended"], closed: ["declined", "expired", "lapsed", "withdrawn", "refunded"] };
      var names = [["all", "All"], ["review", "In review"], ["pay", "Awaiting payment"], ["confirmed", "Confirmed"], ["attended", "Attended"], ["closed", "Closed"]];
      var rows = S.regs.filter(function (r) { return r.ev === e.id && (!groups[S.regFilter] || groups[S.regFilter].indexOf(r.status) >= 0); })
        .sort(function (a, b) { return (b.who ? 1 : 0) - (a.who ? 1 : 0) || b.created - a.created; });
      html += '<div class="ad-filter">' + names.map(function (n) { return '<button type="button" class="chip' + (S.regFilter === n[0] ? " active" : "") + '" data-regf="' + n[0] + '">' + n[1] + "</button>"; }).join("") + "</div>" +
        '<div class="ev-table-wrap"><table class="ev-table ad-table"><thead><tr><th>Name</th><th>Status</th><th>Key date</th><th>Tuition</th><th>Path</th></tr></thead><tbody>' +
        (rows.length ? rows.map(function (r) {
          var key = r.status === "held" || r.status === "info" || r.status === "checkout" ? "Hold ends " + fmtDT(r.holdExp) : r.status === "approved" ? "Pay by " + fmtDT(r.payBy) : r.paidAt ? "Paid " + fmtD(r.paidAt) : "Applied " + fmtD(r.created);
          return '<tr class="' + (r.who ? "me" : "") + '"><td><b>' + esc(r.name) + "</b><small>" + esc(r.email) + "</small></td><td>" + pill(r.status) + "</td><td>" + key + "</td><td>" + esc(tuition(e, r.rate).label) + "</td><td>" + (r.path === "auto" ? "Automatic" : "Approval") + "</td></tr>";
        }).join("") : '<tr><td colspan="5">No registrations in this group.</td></tr>') + "</tbody></table></div>";
    } else if (tab === "attendance") {
      var att = S.regs.filter(function (r) { return r.ev === e.id && (r.status === "paid" || r.status === "attended"); }).sort(function (a, b) { return (b.who ? 1 : 0) - (a.who ? 1 : 0) || a.name.localeCompare(b.name); });
      html += '<div class="ad-banner"><b>Back end in progress.</b> This is the intended admin view for confirming attendance. Ticking every day moves the registration to Attended, emails the member, and moves their certification journey on.</div>' +
        '<div class="ev-table-wrap"><table class="ev-table ad-table"><thead><tr><th>Attendee</th><th>Days present</th><th>Status</th><th></th></tr></thead><tbody>' +
        (att.length ? att.map(function (r) {
          return '<tr class="' + (r.who ? "me" : "") + '"><td><b>' + esc(r.name) + "</b><small>" + esc(r.email) + '</small></td><td><div class="ad-att">' + e.schedule.map(function (d) {
            return '<label><input type="checkbox" data-att="' + r.id + "|" + d.date + '"' + (r.att[d.date] ? " checked" : "") + "> " + localDate(d.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric" }) + "</label>";
          }).join("") + "</div></td><td>" + pill(r.status) + '</td><td><button class="btn btn-outline btn-xs" data-adm="allpresent" data-id="' + r.id + '">All present</button></td></tr>';
        }).join("") : '<tr><td colspan="4">No paid registrations yet.</td></tr>') + "</tbody></table></div>";
    } else if (tab === "payments") {
      var reqs = S.regs.filter(function (r) { return r.ev === e.id && r.status === "cancel_requested"; });
      html += '<div class="ad-tiles"><div class="ad-tile"><small>Collected</small><b>' + money0(collected) + '</b></div><div class="ad-tile"><small>Refunded</small><b>' + money0(refunds) + '</b></div><div class="ad-tile"><small>Payments</small><b>' + pays.length + "</b></div></div>" +
        (reqs.length ? '<div class="ad-banner"><b>Cancellation requests</b>' + reqs.map(function (r) { return '<div class="flex between center wrap" style="gap:8px;margin-top:8px;"><span>' + esc(r.name) + " · paid " + fmtD(r.paidAt) + '</span><button class="btn btn-bad btn-xs" data-adm="refund" data-id="' + r.payment + '">Refund ' + money(r.amount, e.currency) + "</button></div>"; }).join("") + "</div>" : "") +
        '<div class="ev-table-wrap"><table class="ev-table ad-table"><thead><tr><th>Receipt</th><th>Name</th><th>Amount</th><th>Method</th><th>Status</th><th></th></tr></thead><tbody>' +
        pays.slice().sort(function (a, b) { return b.at - a.at; }).map(function (p) {
          var r = regById(p.reg);
          return '<tr class="' + (r && r.who ? "me" : "") + '"><td><b>' + esc(p.receipt) + "</b><small>" + fmtDT(p.at) + "</small></td><td>" + esc(p.name) + (p.needsCheck ? '<small style="color:#8a5300;font-weight:700;">Student rate: check ID</small>' : "") + '</td><td class="amt">' + money(p.amount, p.currency) + (p.discount ? "<small>code " + esc(p.code) + "</small>" : "") + "</td><td>" + esc(p.method) + "</td><td>" + (p.status === "refunded" ? pill("refunded") : '<span class="reg-status st-ok" style="margin:0">Succeeded</span>') + "</td>" +
            '<td><button class="linkbtn" data-act="receipt" data-id="' + p.id + '">Receipt</button>' + (p.status === "succeeded" ? ' · <button class="linkbtn danger" data-adm="refund" data-id="' + p.id + '">Refund</button>' : "") + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    } else if (tab === "settings") {
      html += '<div class="ad-set">' +
        '<div class="ev-box"><label for="set-cap">Capacity</label><input id="set-cap" type="number" min="1" max="500" value="' + st.capacity + '"><p class="mt-1">Seats in use: ' + c.used + ". Holds and unpaid approvals count against capacity.</p></div>" +
        '<div class="ev-box"><label for="set-hold">Seat hold after applying</label><select id="set-hold">' + [24, 36, 48, 72].map(function (h) { return "<option value=\"" + h + "\"" + (st.holdHours === h ? " selected" : "") + ">" + h + " hours</option>"; }).join("") + '</select><p class="mt-1">How long a Level 1 applicant\'s seat is held while the team checks their qualification.</p></div>' +
        '<div class="ev-box"><label for="set-exp">If the hold ends before review</label><select id="set-exp"><option value="release"' + (st.onExpiry === "release" ? " selected" : "") + '>Release the seat</option><option value="extend"' + (st.onExpiry === "extend" ? " selected" : "") + '>Keep holding until reviewed</option></select><p class="mt-1">Releasing is fairer to people waiting; extending is kinder to applicants when the team is slow.</p></div>' +
        '<div class="ev-box"><label for="set-pay">Time to pay after approval</label><select id="set-pay">' + [24, 48, 72].map(function (h) { return "<option value=\"" + h + "\"" + (st.payHours === h ? " selected" : "") + ">" + h + " hours</option>"; }).join("") + '</select><p class="mt-1">A reminder goes out 12 hours before the deadline.</p></div>' +
        "</div><p class=\"mt-1 muted\">Changes apply to new holds and approvals. " + (e.level === 2 ? "Level 2 uses a fixed " + CHECKOUT_MIN + "-minute checkout hold." : "") + "</p>";
    } else if (tab === "emails") {
      var all = S.emails.slice().sort(function (a, b) { return b.at - a.at; });
      html += '<div class="pf-panel">' + all.slice(0, 30).map(function (m) { return '<div class="mail"><b>' + esc(m.subject) + "</b><time>" + fmtDT(m.at) + "</time><p>To " + esc(m.to) + "\n" + esc(m.body) + "</p></div>"; }).join("") + "</div>";
    }
    html += "</div>";
    $("scr-admin").innerHTML = html;
  }

  /* =========================================================
     Mock-up bar, hint, and the main render
     ========================================================= */
  function hint() {
    var e = ev(), pk = S.persona, sc = S.screen;
    if (sc === "spec") return "These notes describe the states, rules and data behind the mock-up. Switch to <b>Event page</b> to click through it.";
    if (sc === "admin") {
      if (e.level === 2) return "Level 2 skips review. Use <b>Attendance</b> to confirm who came, or <b>Payments</b> to see what was collected and issue refunds.";
      var mine = queue(e.id).filter(function (r) { return r.who; })[0];
      if (mine) return "Review <b>" + esc(mine.name) + "</b>'s application: approve it, ask for more information, or decline. Then go back to <b>Event page</b> as " + esc(first(mine.name)) + ".";
      var paidMine = S.regs.filter(function (r) { return r.ev === e.id && r.who && r.status === "paid"; })[0];
      if (paidMine) return "Open <b>Attendance</b> and tick each day for " + esc(paidMine.name) + " to stand in for the back end confirming attendance.";
      return "Admin view of " + esc(e.title) + ". Register a member on the <b>Event page</b> to see their application arrive here.";
    }
    if (pk === "visitor") return "You're signed out. Choose <b>Zaid</b> (Level 0) for the Level 1 approval path, or <b>Nadia</b> (Level 1 completed) for the automatic Level 2 path.";
    var nm = esc(first(PERSONAS[pk].name)), k = cardState(e, pk).k;
    if (sc === "profile") {
      if (k === "paid") return "This is the member portal's <b>My events</b> page. Confirm attendance in <b>Admin console → Attendance</b> to see the next steps unlock.";
      if (k === "attended") return "Attendance confirmed, so the journey has moved on. Try <b>Nadia</b> on the Chicago event for the automatic Level 2 path.";
      return "The attendee profile lists every event " + nm + " has registered for, with status and full details once paid.";
    }
    var map = {
      apply: "Click <b>Reserve a seat &amp; submit qualification</b>. " + nm + " is Level 0, so the team checks their qualification before they can pay.",
      held: nm + "'s seat is held. Open the <b>Admin console</b> to review the application, or press <b>+12 h</b> to watch the hold run down.",
      info: "Answer the team's question in the registration card to put the application back in review.",
      approved: "Approved. Pay to confirm the seat. Card 4000 0000 0000 0002 shows a decline; press <b>+12 h</b> a few times to see the payment window close.",
      paid: "Registered. Open <b>Attendee profile</b> to see the event there, then confirm attendance in <b>Admin console → Attendance</b>.",
      attended: "Attendance confirmed and the journey has moved on. Try <b>Nadia</b> on the Chicago Level 2 event for the automatic path.",
      declined: "The application was declined. Press <b>Reset</b> to try again.",
      expired: "The hold ran out before review. " + nm + " can reserve again; in Settings you can choose to extend holds instead.",
      lapsed: "The payment window closed, but " + nm + "'s Level 1 approval is kept, so they can pay straight away.",
      "approved-elig": nm + " is already approved for Level 1, so there's no new application: register and pay.",
      eligible: nm + "'s record shows Level 1 completed, so registration is automatic. Click <b>Register &amp; pay</b>.",
      "need-l1": nm + " hasn't done Level 1, so Level 2 isn't open to them.",
      "not-yet": nm + " attended Level 1 but the case formulation is still in review, so Level 2 isn't open yet.",
      "done-l1": nm + " has already completed Level 1. Switch the event to Chicago · Level 2.",
      "enrolled-l1": nm + " is already enrolled in Level 1. Switch the event to Chicago · Level 2 to see why Level 2 isn't open yet.",
      withdrawn: nm + " withdrew, so the seat went back into the pool.",
      cancel_requested: "Cancellation requested. Refund it from <b>Admin console → Payments</b>.",
      refunded: "Refunded and the seat released."
    };
    return map[k] || "";
  }

  function renderBar() {
    $("demo-persona").value = S.persona;
    $("demo-event").value = S.eventId;
    var q = queue(S.eventId).length;
    document.querySelectorAll("[data-screen]").forEach(function (b) {
      var on = b.getAttribute("data-screen") === S.screen;
      b.classList.toggle("on", on); b.setAttribute("aria-selected", on ? "true" : "false");
      if (b.getAttribute("data-screen") === "admin") b.innerHTML = "Admin console" + (q && ev().level === 1 ? '<span class="n">' + q + "</span>" : "");
    });
    $("demo-hint").innerHTML = "<b>Try this:</b> " + hint();
    clock();
  }
  function clock() {
    $("demo-now").textContent = fmtDT(now()) + (S.offset ? " (+" + Math.round(S.offset / HOUR) + " h)" : "");
  }

  function render() {
    ["event", "profile", "admin", "spec"].forEach(function (k) { $("scr-" + k).hidden = S.screen !== k; });
    if (S.screen === "event") renderEvent();
    else if (S.screen === "profile") renderProfile();
    else if (S.screen === "admin") renderAdmin();
    renderBar();
    fitSticky();
  }
  function commit() { save(); render(); }

  /* Keep sticky panels clear of the header + mock-up bar, and let a tall
     registration card scroll normally instead of being cut off. */
  function fitSticky() {
    var h = document.querySelector(".site-header"), b = document.querySelector(".demo-bar");
    var top = (h ? h.offsetHeight : 0) + (b && getComputedStyle(b).position === "sticky" ? b.offsetHeight : 0) + 16;
    document.documentElement.style.setProperty("--stick", top + "px");
    var side = document.querySelector(".ev-side");
    if (side) side.classList.toggle("loose", side.offsetHeight + top > window.innerHeight - 8);
  }
  window.addEventListener("resize", fitSticky);

  function go(screen, opts) {
    S.screen = screen; ui.confirm = null;
    if (opts && opts.event) S.eventId = opts.event;
    commit();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* =========================================================
     Events
     ========================================================= */
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-act],[data-adm],[data-go],[data-event-go],[data-tz],[data-pm],[data-adtab],[data-regf],[data-screen]");
    if (!t) { if (e.target === $("x-overlay")) closeModal(); return; }
    var id = t.getAttribute("data-id");
    if (t.hasAttribute("data-screen")) { go(t.getAttribute("data-screen")); return; }
    if (t.hasAttribute("data-go")) { if ($("x-overlay").hidden === false) { ui.ck = null; $("x-overlay").hidden = true; document.body.style.overflow = ""; } go(t.getAttribute("data-go"), { event: t.getAttribute("data-event") }); return; }
    if (t.hasAttribute("data-event-go")) { S.eventId = t.getAttribute("data-event-go"); S.screen = "event"; commit(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (t.hasAttribute("data-tz")) { S.tz = t.getAttribute("data-tz"); commit(); return; }
    if (t.hasAttribute("data-adtab")) { S.adminTab = t.getAttribute("data-adtab"); commit(); return; }
    if (t.hasAttribute("data-regf")) { S.regFilter = t.getAttribute("data-regf"); commit(); return; }
    if (t.hasAttribute("data-pm")) { ui.ck.pm = t.getAttribute("data-pm"); renderCheckout(); return; }

    if (t.hasAttribute("data-adm")) {
      var act = t.getAttribute("data-adm");
      if (act === "refund") { var p = payById(id); if (p && p.status === "succeeded") { refund(p); commit(); } return; }
      var r = regById(id); if (!r) return;
      var msgEl = $("msg-" + id), msg = msgEl ? msgEl.value.trim() : "";
      if (act === "approve") approve(r);
      else if (act === "info") { if (!msg) { toast("Add a question first", "Type it in the box. It's sent to the applicant."); if (msgEl) msgEl.focus(); return; } askInfo(r, msg); }
      else if (act === "decline") { if (!msg) { toast("Add a reason first", "Type it in the box. It's sent to the applicant."); if (msgEl) msgEl.focus(); return; } decline(r, msg); }
      else if (act === "allpresent") ev(r.ev).schedule.forEach(function (d) { setAttendance(r, d.date, true); });
      delete ui.adminMsg[id];
      commit(); return;
    }

    var a = t.getAttribute("data-act"), reg = id ? regById(id) : null;
    switch (a) {
      case "signin": S.persona = "zaid"; toast("Demo", "Signed in as Zaid Mahmood (Level 0)."); commit(); break;
      case "apply": openApply(); break;
      case "view-app": if (reg) viewApplication(reg); break;
      case "ask-withdraw": case "ask-cancel": ui.confirm = id; render(); break;
      case "unconfirm": ui.confirm = null; render(); break;
      case "withdraw": if (reg) { withdraw(reg); ui.confirm = null; commit(); } break;
      case "cancel": if (reg) { requestCancel(reg); ui.confirm = null; commit(); } break;
      case "reply":
        if (reg) {
          var txt = $("reply-text").value.trim(); if (!txt) { toast("Reply is empty", "Write a short answer first."); return; }
          var f = $("reply-file"); reply(reg, txt, f && f.files[0] ? f.files[0].name : ""); commit();
        }
        break;
      case "pay": if (reg) openCheckout(reg); break;
      case "checkout": startCheckout(); break;
      case "cal": ui.cal = ui.cal ? null : (id || (latest(S.persona, S.eventId) || {}).id); render(); break;
      case "receipt": var pp = payById(id); if (pp) openReceipt(pp); break;
      case "close-modal": closeModal(); break;
      case "ck-profile": ui.ck = null; $("x-overlay").hidden = true; document.body.style.overflow = ""; go("profile"); break;
      case "ck-code":
        var code = $("ck-code").value.trim().toUpperCase();
        if (code === "DEMO10") { ui.ck.code = code; ui.ck.discount = Math.round(ckBase() * 10) / 100; ui.ck.err = ""; }
        else { ui.ck.code = ""; ui.ck.discount = 0; ui.ck.err = code ? "That code isn't valid for this event." : ""; }
        renderCheckout(); break;
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.id && e.target.id.indexOf("msg-") === 0) ui.adminMsg[e.target.id.slice(4)] = e.target.value;
  });
  document.addEventListener("change", function (e) {
    var t = e.target;
    if (t.hasAttribute && t.hasAttribute("data-att")) {
      var p = t.getAttribute("data-att").split("|"), r = regById(p[0]);
      if (r) { setAttendance(r, p[1], t.checked); commit(); }
      return;
    }
    var st = set();
    if (t.id === "set-cap") { st.capacity = Math.max(1, Math.min(500, parseInt(t.value, 10) || st.capacity)); commit(); }
    if (t.id === "set-hold") { st.holdHours = +t.value; commit(); }
    if (t.id === "set-exp") { st.onExpiry = t.value; commit(); }
    if (t.id === "set-pay") { st.payHours = +t.value; commit(); }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !$("x-overlay").hidden) closeModal(); });

  /* ---- boot ---- */
  S = load();
  try {
    var q = new URLSearchParams(location.search).get("e");
    if (q && EVENTS[q]) { S.eventId = q; S.screen = "event"; }
  } catch (x) { /* ignore */ }
  function fromHash() {
    var h = (location.hash || "").slice(1);
    if (EVENTS[h]) { S.eventId = h; S.screen = "event"; return true; }
    var map = { event: "event", profile: "profile", admin: "admin", "developer-notes": "spec" };
    if (map[h]) { S.screen = map[h]; return true; }
    return false;
  }
  fromHash();
  window.addEventListener("hashchange", function () { if (fromHash()) commit(); });

  $("demo-persona").addEventListener("change", function () { S.persona = this.value; ui.confirm = null; ui.cal = null; commit(); });
  $("demo-event").addEventListener("change", function () { S.eventId = this.value; ui.confirm = null; ui.cal = null; commit(); });
  $("demo-skip").addEventListener("click", function () { S.offset += 12 * HOUR; tick(); toast("Demo clock", "Moved forward 12 hours."); commit(); });
  $("demo-reset").addEventListener("click", function () {
    try { localStorage.removeItem(KEY); } catch (x) { /* ignore */ }
    S = seed(); ui = { confirm: null, cal: null, modal: null, ck: null, adminMsg: {} };
    $("x-overlay").hidden = true; document.body.style.overflow = "";
    toast("Demo", "Reset to the starting data."); commit();
  });

  tick(); commit();

  setInterval(function () {
    if (tick()) { save(); if ($("x-overlay").hidden) render(); else renderBar(); return; }
    document.querySelectorAll("[data-until]").forEach(function (el) {
      var left = +el.getAttribute("data-until") - now();
      el.textContent = dur(left);
      var box = el.closest(".cd"); if (box) box.classList.toggle("urgent", left < 6 * HOUR);
    });
    clock();
  }, 1000);
})();
