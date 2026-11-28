import "server-only";
import { getTranslations } from "next-intl/server";
import { siteUrl } from "@/lib/env";
import { formatDuration } from "@/lib/data";
import { needsAttention, sortForStaff, type CustomerWeek, type Issue, type ReportWeek, type Tip } from "@/lib/weekly-report";

// Baut die Wochenbericht-E-Mails (Text + HTML) für Kunden und für GWS.

type Locale = "de" | "en";
export interface Mail {
  subject: string;
  text: string;
  html: string;
}

const COLOR = { primary: "#0b2f63", accent: "#1a7fc1", light: "#e8eef7", muted: "#5b6b82", border: "#d9e1ec", bg: "#f5f7fa", red: "#b42318", green: "#2f7d32" };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function formatRange(week: ReportWeek, locale: Locale) {
  const fmt = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "de-DE", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" });
  return fmt.formatRange(new Date(`${week.start}T12:00:00Z`), new Date(`${week.end}T12:00:00Z`));
}

// Link in der E-Mail: Seite mit Bestätigungsknopf (Linkprüfer von Mailprogrammen bestellen so nicht versehentlich ab).
export function unsubscribeUrl(token: string) {
  return `${siteUrl()}/abbestellen?t=${encodeURIComponent(token)}`;
}

// Für die Kopfzeile List-Unsubscribe: Mailprogramme (Gmail, Apple Mail …) bestellen per POST mit einem Klick ab.
export function oneClickUnsubscribeUrl(token: string) {
  return `${siteUrl()}/api/abbestellen?t=${encodeURIComponent(token)}`;
}

const fmtTime = (minutes: number) => formatDuration(minutes * 60);
const joinList = (items: string[], locale: Locale) =>
  new Intl.ListFormat(locale === "en" ? "en-GB" : "de-DE", { style: "long", type: "conjunction" }).format(items);

function layout(body: string, footer = "") {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:${COLOR.bg};font-family:Arial,Helvetica,sans-serif;color:#1d2939;font-size:15px;line-height:1.5">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLOR.bg}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:640px;background:#fff;border:1px solid ${COLOR.border};border-radius:12px">
<tr><td style="padding:20px 24px;border-bottom:4px solid ${COLOR.primary}">
<img src="${siteUrl()}/gws-logo.png" alt="GWS" height="48" style="height:48px;display:block">
</td></tr>
<tr><td style="padding:24px">${body}</td></tr>
</table>
${footer ? `<p style="max-width:640px;margin:16px auto 0;font-size:12px;color:${COLOR.muted};text-align:center">${footer}</p>` : ""}
</td></tr></table></body></html>`;
}

const h2 = (s: string) => `<h2 style="margin:24px 0 8px;font-size:17px;color:${COLOR.primary}">${esc(s)}</h2>`;
const p = (s: string, style = "") => `<p style="margin:0 0 12px;${style}">${s}</p>`;
const button = (href: string, label: string) =>
  `<p style="margin:20px 0"><a href="${esc(href)}" style="display:inline-block;background:${COLOR.primary};color:#fff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:8px">${esc(label)}</a></p>`;
const statTable = (rows: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 0;border-bottom:1px solid ${COLOR.border};color:${COLOR.muted};width:42%;vertical-align:top">${esc(k)}</td><td style="padding:8px 0;border-bottom:1px solid ${COLOR.border};font-weight:bold">${v}</td></tr>`,
    )
    .join("")}</table>`;
const list = (items: string[]) => `<ul style="margin:0 0 12px;padding-left:20px">${items.map((i) => `<li style="margin:0 0 6px">${i}</li>`).join("")}</ul>`;

// ---------------------------------------------------------------------------------------------
// Kunden-E-Mail

export async function renderCustomerMail(c: CustomerWeek, week: ReportWeek): Promise<Mail> {
  const locale: Locale = c.profile.locale === "en" ? "en" : "de";
  const t = await getTranslations({ locale, namespace: "weekly" });
  const tk = await getTranslations({ locale, namespace: "kinds" });
  const tr = await getTranslations({ locale, namespace: "readiness" });
  const tTalk = await getTranslations({ locale, namespace: "talk.criteria" });
  const tWrite = await getTranslations({ locale, namespace: "write.criteria" });
  const range = formatRange(week, locale);
  const name = c.profile.first_name || c.profile.email;
  const title = (de: string, en: string) => (locale === "en" ? en : de);

  const issueText = (i: Issue): string => {
    switch (i.key) {
      case "noActivity":
        return t("issues.noActivity");
      case "belowGoal":
        return t("issues.belowGoal", { minutes: i.minutes, goal: i.goal });
      case "weakLesson":
        return t("issues.weakLesson", { title: title(i.title, i.titleEn), percent: i.percent });
      case "partMissing":
        return t("issues.partMissing", { count: i.parts.length, parts: joinList(i.parts.map((k) => tk(k)), locale) });
      case "weakCriterion":
        return t("issues.weakCriterion", {
          area: i.area === "talk" ? t("areaTalk") : t("areaWrite"),
          criterion: i.area === "talk" ? tTalk(i.criterion as "task") : tWrite(i.criterion as "content"),
          score: i.score.toLocaleString(locale === "en" ? "en-GB" : "de-DE"),
        });
      case "openMistakes":
        return t("issues.openMistakes", { count: i.count });
      case "examFailed":
        return t("issues.examFailed", { title: title(i.title, i.titleEn) });
    }
  };
  const tipText = (tip: Tip): string => {
    switch (tip.key) {
      case "part":
        return t("tips.part", { part: tk(tip.part) });
      case "repeat":
        return t("tips.repeat", { title: title(tip.title, tip.titleEn) });
      case "mistakes":
        return t("tips.mistakes", { count: tip.count });
      default:
        return t(`tips.${tip.key}`);
    }
  };

  // Kennzahlen der Woche: nur Zeilen zeigen, die etwas aussagen.
  const stats: [string, string][] = [];
  stats.push([t("time"), `${fmtTime(c.minutes)} <span style="font-weight:normal;color:${COLOR.muted}">(${esc(t("prev", { time: fmtTime(c.prevMinutes) }))})</span>`]);
  stats.push([
    t("days"),
    esc(t("daysValue", { days: c.activeDays })) +
      (c.goal && c.goal.plannedDays > 0
        ? `<br><span style="font-weight:normal;color:${COLOR.muted}">${esc(t("goalValue", { reached: c.goal.reachedDays, planned: c.goal.plannedDays }))}</span>`
        : ""),
  ]);
  stats.push([t("lessons"), esc(t("lessonsValue", { count: c.lessonsDone })) + (c.lessonsAvg !== null ? `, ${esc(t("lessonsAvg", { avg: c.lessonsAvg }))}` : "")]);
  if (c.cards > 0) stats.push([t("cards"), String(c.cards)]);
  if (c.talks.count > 0) stats.push([t("talks"), esc(c.talks.avg !== null ? t("countAvg", { count: c.talks.count, avg: c.talks.avg }) : String(c.talks.count))]);
  if (c.writes.count > 0) stats.push([t("writes"), esc(c.writes.avg !== null ? t("countAvg", { count: c.writes.count, avg: c.writes.avg }) : String(c.writes.count))]);
  if (c.mistakes.open > 0 || c.mistakes.mastered > 0) stats.push([t("mistakes"), esc(t("mistakesValue", { mastered: c.mistakes.mastered, open: c.mistakes.open }))]);
  for (const e of c.exams) {
    const ti = title(e.title, e.titleEn);
    const v = e.passed === null ? t("examPending", { title: ti }) : e.passed ? t("examPassed", { title: ti, percent: e.percent ?? 0 }) : t("examFailed", { title: ti, percent: e.percent ?? 0 });
    stats.push([t("exam"), esc(v)]);
  }

  const readiness = t("readinessValue", { status: tr(`status.${c.readiness.status}`), percent: c.readiness.percent });
  const issues = c.issues.map(issueText);
  const tip = tipText(c.tip);
  const tipHref = `${siteUrl()}${c.tip.href}`;
  const unsub = c.token ? unsubscribeUrl(c.token) : `${siteUrl()}/app/profile`;
  const active = !c.issues.some((i) => i.key === "noActivity");
  const subject = active ? t("subject", { time: fmtTime(c.minutes), range }) : t("subjectNone", { range });

  const plainStats = stats.map(([k, v]) => `- ${k}: ${v.replace(/<br>/g, "; ").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")}`);
  const text = [
    t("greeting", { name }),
    "",
    t("intro", { range }),
    "",
    `${t("headingWeek")}:`,
    ...plainStats,
    "",
    `${t("headingReadiness")}: ${readiness}`,
    "",
    `${t("headingIssues")}:`,
    ...(issues.length ? issues.map((i) => `- ${i}`) : [t("noIssues")]),
    "",
    `${t("headingTip")}:`,
    tip,
    tipHref,
    "",
    t("outro"),
    "",
    "--",
    `${t("footer")} ${unsub}`,
  ].join("\n");

  const html = layout(
    [
      p(esc(t("greeting", { name }))),
      p(esc(t("intro", { range }))),
      h2(t("headingWeek")),
      statTable(stats),
      h2(t("headingReadiness")),
      p(`<span style="display:inline-block;background:${COLOR.light};color:${COLOR.primary};font-weight:bold;padding:4px 10px;border-radius:999px">${esc(readiness)}</span>`),
      h2(t("headingIssues")),
      issues.length ? list(issues.map(esc)) : p(esc(t("noIssues"))),
      h2(t("headingTip")),
      p(esc(tip), `background:${COLOR.light};border-left:4px solid ${COLOR.accent};padding:12px 14px;border-radius:6px`),
      button(tipHref, t("button")),
      p(esc(t("outro")).replace(/\n/g, "<br>")),
    ].join("\n"),
    `${esc(t("footer"))} <a href="${esc(unsub)}" style="color:${COLOR.muted}">${esc(t("footerLink"))}</a>`,
  );

  return { subject, text, html };
}

// ---------------------------------------------------------------------------------------------
// GWS-Übersicht

export async function renderStaffMail(rows: CustomerWeek[], week: ReportWeek, locale: Locale = "de"): Promise<Mail> {
  const t = await getTranslations({ locale, namespace: "weeklyStaff" });
  const tk = await getTranslations({ locale, namespace: "kinds" });
  const tr = await getTranslations({ locale, namespace: "readiness" });
  const tw = await getTranslations({ locale, namespace: "weekly" });
  const tTalk = await getTranslations({ locale, namespace: "talk.criteria" });
  const tWrite = await getTranslations({ locale, namespace: "write.criteria" });
  const range = formatRange(week, locale);
  const sorted = sortForStaff(rows);
  const active = rows.filter((r) => !r.issues.some((i) => i.key === "noActivity")).length;
  const attention = sorted.filter(needsAttention);
  const totalMinutes = rows.reduce((s, r) => s + r.minutes, 0);
  const todo = {
    submissions: rows.reduce((s, r) => s + r.openSubmissions, 0),
    messages: rows.reduce((s, r) => s + r.unreadMessages, 0),
    exams: rows.reduce((s, r) => s + r.pendingExamReviews, 0),
  };
  const nameOf = (r: CustomerWeek) => `${r.profile.first_name} ${r.profile.last_name}`.trim() || r.profile.email;
  const customerUrl = (r: CustomerWeek) => `${siteUrl()}/admin/customers/${r.profile.id}`;

  const issueText = (i: Issue): string => {
    switch (i.key) {
      case "noActivity":
        return t("issues.noActivity");
      case "belowGoal":
        return t("issues.belowGoal", { minutes: i.minutes, goal: i.goal });
      case "weakLesson":
        return t("issues.weakLesson", { title: i.title, percent: i.percent });
      case "partMissing":
        return t("issues.partMissing", { parts: joinList(i.parts.map((k) => tk(k)), locale) });
      case "weakCriterion":
        return t("issues.weakCriterion", {
          area: i.area === "talk" ? tw("areaTalk") : tw("areaWrite"),
          criterion: i.area === "talk" ? tTalk(i.criterion as "task") : tWrite(i.criterion as "content"),
          score: i.score.toLocaleString(locale === "en" ? "en-GB" : "de-DE"),
        });
      case "openMistakes":
        return t("issues.openMistakes", { count: i.count });
      case "examFailed":
        return t("issues.examFailed");
    }
  };
  const issuesOf = (r: CustomerWeek) => (r.mail === "neverStarted" ? t("mailState.neverStarted") : r.issues.map(issueText).join(", "));
  const todos = [
    todo.submissions ? t("todoSubmissions", { count: todo.submissions }) : null,
    todo.messages ? t("todoMessages", { count: todo.messages }) : null,
    todo.exams ? t("todoExams", { count: todo.exams }) : null,
  ].filter((x): x is string => x !== null);

  const subject = attention.length
    ? t("subjectAttention", { range, active, total: rows.length, attention: attention.length })
    : t("subject", { range, active, total: rows.length });

  const text = [
    t("hello"),
    "",
    t("intro2", { range }),
    "",
    `${t("headingOverview")}:`,
    `- ${t("customers")}: ${rows.length}`,
    `- ${t("active")}: ${active}`,
    `- ${t("totalTime")}: ${fmtTime(totalMinutes)}`,
    "",
    `${t("headingTodo")}:`,
    ...(todos.length ? todos.map((x) => `- ${x}`) : [t("todoNone")]),
    "",
    `${t("headingAttention")}:`,
    ...(attention.length
      ? attention.map((r) => `- ${nameOf(r)} (${tr(`status.${r.readiness.status}`)}): ${issuesOf(r) || "–"}\n  ${customerUrl(r)}`)
      : [t("attentionNone")]),
    "",
    `${t("headingAll")}:`,
    ...sorted.map(
      (r) =>
        `- ${nameOf(r)}: ${tr(`status.${r.readiness.status}`)}, ${fmtTime(r.minutes)} (${fmtTime(r.prevMinutes)}), ${t("colLessons")} ${r.lessonsDone}, ${t("colTraining")} ${r.talks.count}/${r.writes.count}, ${t("colMail")}: ${t(`mailState.${r.mail}`)}`,
    ),
    "",
    `${t("openApp")}: ${siteUrl()}/admin`,
  ].join("\n");

  const statusColor = (r: CustomerWeek) =>
    r.readiness.status === "ready" ? COLOR.green : r.readiness.status === "behind" ? COLOR.red : r.readiness.status === "inactive" ? COLOR.muted : COLOR.accent;
  const th = (s: string) => `<th align="left" style="padding:6px 8px;border-bottom:2px solid ${COLOR.primary};font-size:12px;color:${COLOR.muted}">${esc(s)}</th>`;
  const td = (s: string) => `<td style="padding:6px 8px;border-bottom:1px solid ${COLOR.border};vertical-align:top;font-size:13px">${s}</td>`;
  const table = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse">
<tr>${[t("colName"), t("colStatus"), t("colTime"), t("colLessons"), t("colTraining"), t("colIssues"), t("colMail")].map(th).join("")}</tr>
${sorted
  .map(
    (r) =>
      `<tr>${[
        `<a href="${esc(customerUrl(r))}" style="color:${COLOR.primary};font-weight:bold">${esc(nameOf(r))}</a>`,
        `<span style="color:${statusColor(r)};font-weight:bold">${esc(tr(`status.${r.readiness.status}`))}</span>`,
        `${esc(fmtTime(r.minutes))}<br><span style="color:${COLOR.muted}">(${esc(fmtTime(r.prevMinutes))})</span>`,
        `${r.lessonsDone}${r.lessonsAvg !== null ? `<br><span style="color:${COLOR.muted}">Ø ${r.lessonsAvg} %</span>` : ""}`,
        `${r.talks.count} / ${r.writes.count}`,
        esc(issuesOf(r) || "–"),
        `<span style="color:${COLOR.muted}">${esc(t(`mailState.${r.mail}`))}</span>`,
      ]
        .map(td)
        .join("")}</tr>`,
  )
  .join("\n")}
</table>`;

  const html = layout(
    [
      p(esc(t("hello"))),
      p(esc(t("intro2", { range }))),
      h2(t("headingOverview")),
      statTable([
        [t("customers"), String(rows.length)],
        [t("active"), String(active)],
        [t("totalTime"), esc(fmtTime(totalMinutes))],
      ]),
      h2(t("headingTodo")),
      todos.length ? list(todos.map(esc)) : p(esc(t("todoNone"))),
      h2(t("headingAttention")),
      attention.length
        ? list(
            attention.map(
              (r) =>
                `<a href="${esc(customerUrl(r))}" style="color:${COLOR.primary};font-weight:bold">${esc(nameOf(r))}</a> <span style="color:${statusColor(r)}">(${esc(tr(`status.${r.readiness.status}`))})</span>: ${esc(issuesOf(r) || "–")}`,
            ),
          )
        : p(esc(t("attentionNone"))),
      h2(t("headingAll")),
      rows.length ? table : p(esc(t("noCustomers"))),
      button(`${siteUrl()}/admin`, t("openApp")),
    ].join("\n"),
  );

  return { subject, text, html };
}
