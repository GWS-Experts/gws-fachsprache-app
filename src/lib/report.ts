// Schreibtraining "Übergabe und Pflegebericht": Fallbeispiele, Typen und Grenzen (Browser und Server).
// Neue Fallbeispiele einfach unten in WRITING_TASKS ergänzen. Die "slug" darf sich später nicht
// mehr ändern, weil gespeicherte Texte darauf verweisen.

export type WritingCategory = "report" | "handover" | "event";

export interface WritingTask {
  slug: string;
  category: WritingCategory;
  icon: string;
  title: string;
  /** Welche Textsorte geschrieben wird (z. B. "Pflegebericht Nachtdienst"). */
  textType: string;
  /** Kurzbeschreibung für die Übersicht. */
  teaser: string;
  /** Ausgangslage. */
  situation: string;
  /** Notizen aus dem Dienst (Stichpunkte, so wie man sie auf einem Zettel notiert). */
  notes: string[];
  /** Arbeitsauftrag. */
  task: string;
  /** Inhaltspunkte, die im Text vorkommen müssen (werden einzeln bewertet). */
  points: string[];
  /** Hilfreiche Formulierungen als Spickzettel. */
  phrases: string[];
  minWords: number;
  maxWords: number;
  /** Zeitvorschlag in Minuten (wie in der Prüfung). */
  minutes: number;
}

export interface ReportCriterion {
  key: "content" | "terms" | "grammar" | "style" | "structure";
  score: number; // 1–5
  comment: string;
}

export interface ReportCorrection {
  wrong: string;
  right: string;
  explanation: string;
}

export interface ReportFeedback {
  summary: string;
  criteria: ReportCriterion[];
  points: { point: string; status: "yes" | "partly" | "no"; comment: string }[];
  corrections: ReportCorrection[];
  /** Überarbeitete Fassung des eigenen Textes. */
  improved: string;
  phrases: { situation: string; phrase: string }[];
  tip: string;
  level: "ready" | "almost" | "practise";
}

export type ReportStatus = "pending" | "done" | "failed";

export interface Report {
  id: string;
  user_id: string;
  task: string;
  text: string;
  word_count: number;
  status: ReportStatus;
  feedback: ReportFeedback | null;
  score: number | null;
  revision_of: string | null;
  started_at: string;
  submitted_at: string;
  queued_at: string;
  corrected_at: string | null;
}

// Grenzen, damit die KI-Kosten planbar bleiben.
export const MIN_WORDS_FOR_FEEDBACK = 40;
export const MAX_REPORT_CHARS = 6000;
export const MAX_REPORTS_PER_DAY = 10;
/** Nach dieser Zeit gilt eine Korrektur, die noch läuft, als hängengeblieben (neu starten erlaubt). */
export const PENDING_TIMEOUT_MS = 3 * 60 * 1000;

export const CRITERIA: ReportCriterion["key"][] = ["content", "terms", "grammar", "style", "structure"];
export const CATEGORY_ORDER: WritingCategory[] = ["report", "handover", "event"];

export function countWords(text: string) {
  const m = text.trim().match(/\S+/g);
  return m ? m.length : 0;
}

// Gesamtpunkte (0–100) aus den fünf Kriterien (je 1–5 Punkte).
export function totalScore(criteria: ReportCriterion[]): number {
  if (criteria.length === 0) return 0;
  const sum = criteria.reduce((a, c) => a + Math.min(5, Math.max(1, c.score)), 0);
  return Math.round(((sum - criteria.length) / (criteria.length * 4)) * 100);
}

export function getWritingTask(slug: string): WritingTask | undefined {
  return WRITING_TASKS.find((s) => s.slug === slug);
}

const REPORT_TASK =
  "Schreib anhand der Notizen den Eintrag in den Pflegebericht. Schreib in ganzen Sätzen, sachlich und mit Uhrzeiten. Beschreibe Beobachtungen, Maßnahmen und ihre Wirkung.";

export const WRITING_TASKS: WritingTask[] = [
  // Pflegebericht ---------------------------------------------------------------
  {
    slug: "nachtdienst-unruhe",
    category: "report",
    icon: "🌙",
    title: "Unruhiger Patient im Nachtdienst",
    textType: "Pflegebericht Nachtdienst",
    teaser: "Ein älterer Patient mit Lungenentzündung wird nachts unruhig und bekommt Fieber.",
    situation:
      "Internistische Station, Nachtdienst vom 27. auf den 28.11. Herr Brandt, 82 Jahre, liegt seit drei Tagen mit einer Pneumonie (Lungenentzündung) auf Station. Er bekommt ein Antibiotikum i. v. und 2 l Sauerstoff über die Nasenbrille. Du hast dir während der Nacht Notizen gemacht.",
    notes: [
      "22:00 Rundgang: schläft, SpO2 94 % mit 2 l O2",
      "23:10 klingelt nicht, ruft laut „Hilfe“, will aufstehen, weiß nicht, wo er ist, zieht an Nasenbrille",
      "23:15 Temp. 38,6 °C, RR 145/85, Puls 104, SpO2 90 %, BZ 118",
      "23:20 Dienstarzt Dr. Krüger angerufen → Paracetamol 1 g i. v., O2 auf 3 l erhöhen, Kontrolle in 1 h",
      "23:30 Paracetamol gegeben, O2 3 l, Bett tief, Klingel in Reichweite, beruhigendes Gespräch",
      "00:30 Temp. 37,8 °C, SpO2 94 %, ruhiger, orientiert zur Person, schläft ein",
      "03:00 nestelt an Venenverweilkanüle, Kanüle liegt gut, Verband neu fixiert",
      "05:30 Urin dunkel, wenig getrunken (ca. 300 ml seit 20 Uhr), Getränk angeboten → 150 ml Tee",
    ],
    task: REPORT_TASK,
    points: [
      "Unruhe und Desorientierung zu Beginn sachlich beschreiben",
      "Vitalwerte von 23:15 Uhr nennen",
      "Information an den Dienstarzt und die Anordnungen",
      "Durchgeführte Maßnahmen (Medikament, Sauerstoff, Sturzprophylaxe, Gespräch)",
      "Wirkung der Maßnahmen um 00:30 Uhr",
      "Vorfall mit der Venenverweilkanüle",
      "Geringe Trinkmenge und dunkler Urin als Hinweis für den Frühdienst",
    ],
    phrases: [
      "Um 23:10 Uhr war der Patient unruhig und zeitlich und örtlich desorientiert.",
      "Der Dienstarzt wurde informiert und ordnete … an.",
      "Nach Gabe von … sank die Temperatur auf …",
      "Der Patient wirkte danach ruhiger und schlief ein.",
      "Zur Sturzprophylaxe wurde das Bett tief gestellt.",
      "Bitte im Frühdienst auf die Trinkmenge achten.",
    ],
    minWords: 120,
    maxWords: 280,
    minutes: 20,
  },
  {
    slug: "postop-knie-tep",
    category: "report",
    icon: "🦵",
    title: "Erster Tag nach Knie-OP",
    textType: "Pflegebericht Frühdienst",
    teaser: "Eine Patientin wird am ersten Tag nach der Knie-TEP mobilisiert und hat Schmerzen.",
    situation:
      "Unfallchirurgie, Frühdienst am 28.11. Frau Maier, 71 Jahre, hat gestern ein künstliches Kniegelenk links bekommen (Knie-TEP links). Heute ist der 1. postoperative Tag. Du schreibst am Ende des Frühdienstes den Pflegebericht.",
    notes: [
      "06:30 Schmerzen Knie li. NRS 4 in Ruhe, Redon 80 ml seit OP, Verband trocken",
      "07:00 Körperpflege am Waschbecken mit Unterstützung beim Unterkörper",
      "08:00 Enoxaparin 40 mg s. c. nach Plan, Metamizol 1 g p. o. nach Plan",
      "09:30 Mobilisation mit Physio an Unterarmgehstützen bis zur Tür, danach schwindelig, blass, RR 100/60, Puls 92 → sofort ins Bett, Beine hoch",
      "09:45 RR 120/70, Schwindel weg",
      "10:00 Schmerzen bei Bewegung NRS 7 → Bedarf: Piritramid 7,5 mg s. c. nach Anordnung",
      "10:45 NRS 3",
      "12:00 Mittagessen ganz gegessen, Trinkmenge bis 13 Uhr ca. 900 ml",
      "Urin spontan, kein Stuhlgang seit OP",
      "13:00 Kühlung Knie, Bein auf Schiene gelagert, Pat. sagt: „Ich habe Angst vor dem nächsten Aufstehen.“",
    ],
    task: REPORT_TASK,
    points: [
      "Wundsituation (Verband, Redon-Drainage)",
      "Schmerzen mit NRS und Schmerzmedikation mit Wirkung",
      "Thromboseprophylaxe",
      "Mobilisation und Kreislaufreaktion mit Werten und Maßnahmen",
      "Ernährung, Trinkmenge und Ausscheidung",
      "Angst der Patientin wörtlich oder sachlich wiedergeben",
    ],
    phrases: [
      "Die Patientin klagte bei Bewegung über Schmerzen (NRS 7).",
      "Nach Gabe der Bedarfsmedikation gab sie eine Schmerzstärke von 3 an.",
      "Bei der Erstmobilisation trat Schwindel auf.",
      "Die Redon-Drainage hat seit der OP 80 ml gefördert.",
      "Der Verband ist trocken und intakt.",
      "Seit der OP hatte die Patientin keinen Stuhlgang.",
    ],
    minWords: 120,
    maxWords: 280,
    minutes: 20,
  },
  {
    slug: "hypoglykaemie",
    category: "report",
    icon: "🍬",
    title: "Unterzuckerung im Pflegeheim",
    textType: "Pflegebericht",
    teaser: "Eine Bewohnerin ist am Vormittag zittrig und verwirrt – der Blutzucker ist sehr niedrig.",
    situation:
      "Pflegeheim, Wohnbereich 2, Frühdienst am 28.11. Frau Schulz, 79 Jahre, hat Diabetes mellitus Typ 2 und spritzt morgens Insulin (Mischinsulin 18 IE). Normalerweise ist sie orientiert und läuft mit dem Rollator.",
    notes: [
      "07:30 BZ 142 mg/dl, 18 IE Mischinsulin s. c. nach Plan",
      "08:00 Frühstück: nur ½ Scheibe Brot gegessen, sagt „keinen Hunger“",
      "10:15 sitzt im Aufenthaltsraum, schwitzt stark, zittert, verwirrt (weiß den Wochentag nicht), spricht langsam",
      "10:17 BZ 48 mg/dl, RR 135/80, Puls 98",
      "10:20 2 Plättchen Traubenzucker + 200 ml Orangensaft",
      "10:35 BZ 96 mg/dl, nicht mehr verschwitzt, wieder orientiert",
      "10:45 1 Scheibe Brot mit Käse gegessen",
      "11:00 Hausärztin Dr. Lenz informiert → BZ-Kontrolle vor dem Mittagessen, Insulindosis morgen bei Visite besprechen",
      "11:45 BZ 128 mg/dl",
      "Tochter telefonisch informiert (Wunsch der Bewohnerin)",
    ],
    task: REPORT_TASK,
    points: [
      "Insulingabe und geringe Nahrungsaufnahme am Morgen",
      "Symptome der Unterzuckerung sachlich beschreiben",
      "Blutzuckerwerte mit Uhrzeit",
      "Sofortmaßnahmen (Traubenzucker, Saft, Essen)",
      "Information der Hausärztin und Anordnungen",
      "Verlauf nach den Maßnahmen und Information der Tochter",
    ],
    phrases: [
      "Um 10:15 Uhr wirkte die Bewohnerin verwirrt und schwitzte stark.",
      "Der Blutzucker betrug 48 mg/dl.",
      "Es wurden zwei Plättchen Traubenzucker und 200 ml Orangensaft verabreicht.",
      "15 Minuten später lag der Blutzucker bei 96 mg/dl.",
      "Die Hausärztin wurde informiert. Sie ordnete an, dass …",
      "Die Tochter wurde auf Wunsch der Bewohnerin telefonisch informiert.",
    ],
    minWords: 120,
    maxWords: 280,
    minutes: 20,
  },
  {
    slug: "dekubitus",
    category: "report",
    icon: "🩹",
    title: "Hautrötung am Steißbein entdeckt",
    textType: "Pflegebericht und Wundbeobachtung",
    teaser: "Bei der Körperpflege fällt eine Rötung am Kreuzbein auf. Dokumentiere Befund und Maßnahmen.",
    situation:
      "Geriatrische Station, Spätdienst am 28.11. Herr Novak, 88 Jahre, ist nach einem Schlaganfall weitgehend bettlägerig und kann sich im Bett kaum selbst drehen. Er isst wenig. Bei der Abendpflege bemerkst du eine Hautveränderung.",
    notes: [
      "18:30 Körperpflege im Bett: Rötung am Kreuzbein (Sakralbereich), ca. 3 × 4 cm",
      "Fingertest: Rötung nicht wegdrückbar, Haut intakt, keine Blase, warm",
      "→ Dekubitus Kategorie 1",
      "Pat. sagt bei Rückenlage: „Da brennt es.“ NRS 3",
      "Braden-Skala neu: 11 Punkte (hohes Risiko)",
      "Foto und Wunddokumentation angelegt",
      "Lagerung: 30°-Seitenlage rechts, Lagerungsplan alle 2 Std., nächste Lagerung 20:30",
      "Wechseldruckmatratze bei Haustechnik bestellt (kommt morgen früh)",
      "Trinkmenge heute nur ca. 700 ml, Abendessen ¼ Portion",
      "Stationsärztin Dr. Aydin und Wundexpertin per Nachricht informiert",
    ],
    task: REPORT_TASK,
    points: [
      "Befund genau beschreiben (Ort, Größe, Fingertest, Haut intakt)",
      "Einordnung als Dekubitus Kategorie 1",
      "Schmerzäußerung des Patienten",
      "Risikoeinschätzung (Braden-Skala)",
      "Maßnahmen: Lagerung mit Plan, Matratze, Dokumentation",
      "Ernährung und Trinkmenge als Risikofaktor",
      "Information von Ärztin und Wundexpertin",
    ],
    phrases: [
      "Bei der Körperpflege wurde am Kreuzbein eine Rötung von ca. 3 × 4 cm festgestellt.",
      "Die Rötung ist nicht wegdrückbar, die Haut ist intakt.",
      "Es handelt sich um einen Dekubitus der Kategorie 1.",
      "Der Patient wurde in 30°-Seitenlage rechts gelagert.",
      "Eine Wechseldruckmatratze wurde angefordert.",
      "Die Trinkmenge war mit ca. 700 ml zu gering.",
    ],
    minWords: 120,
    maxWords: 280,
    minutes: 20,
  },

  // Übergabe --------------------------------------------------------------------
  {
    slug: "uebergabe-spaetdienst",
    category: "handover",
    icon: "🔄",
    title: "Schriftliche Übergabe an den Spätdienst",
    textType: "Übergabeprotokoll",
    teaser: "Zwei Patienten, eine OP am Nachmittag und ein auffälliger Laborwert – übergib schriftlich.",
    situation:
      "Allgemeinchirurgie, 28.11., 13:30 Uhr. Du musst heute früher gehen und schreibst deshalb eine schriftliche Übergabe für deine Kollegin im Spätdienst. Du betreust Zimmer 12 und Zimmer 14.",
    notes: [
      "Zi. 12 – Herr Ahmadi, 34 J., V. a. Appendizitis, seit heute 6 Uhr nüchtern",
      "OP geplant ca. 16 Uhr, Einverständniserklärung unterschrieben, Prämedikation noch nicht gegeben (kommt aus der Anästhesie)",
      "Ringer 1000 ml i. v. läuft mit 100 ml/h seit 9 Uhr",
      "Temp. 38,1 °C (12 Uhr), Schmerzen re. Unterbauch NRS 5 → Metamizol 1 g i. v. 12:15, danach NRS 3",
      "OP-Hemd liegt bereit, Schmuck abgelegt, Zahnprothese: keine",
      "Zi. 14 – Frau Kowalski, 67 J., dekompensierte Herzinsuffizienz, Tag 3",
      "Gewicht heute 74,2 kg (gestern 75,0), Bilanz gestern −600 ml, Beinödeme rückläufig",
      "Furosemid 40 mg i. v. 8 Uhr, 2. Gabe 16 Uhr laut Plan",
      "Kalium 3,3 mmol/l → Stationsarzt informiert, Kalinor-Brausetablette 1× tgl. angeordnet, 1. Gabe 12 Uhr gegeben",
      "Trinkmenge begrenzt auf 1,5 l/Tag, bis 13 Uhr 600 ml",
    ],
    task: "Schreib eine schriftliche Übergabe für den Spätdienst. Ordne sie nach Patienten (Zimmer, Name, Alter, Diagnose) und nenne für jeden Patienten den aktuellen Zustand, die wichtigsten Werte und vor allem die offenen Aufgaben.",
    points: [
      "Klare Gliederung nach Patienten mit Zimmer, Name, Alter, Diagnose",
      "Herr Ahmadi: Nüchternheit seit 6 Uhr und geplante OP-Zeit",
      "Herr Ahmadi: Temperatur, Schmerzen, Schmerzmittel mit Wirkung, Infusion",
      "Herr Ahmadi: offene Aufgabe Prämedikation und OP-Vorbereitung",
      "Frau Kowalski: Gewicht, Bilanz und Ödeme",
      "Frau Kowalski: niedriges Kalium und Anordnung",
      "Frau Kowalski: offene Aufgaben (Furosemid 16 Uhr, Trinkmengenbegrenzung)",
    ],
    phrases: [
      "In Zimmer 12 liegt Herr Ahmadi, 34 Jahre, mit Verdacht auf Appendizitis.",
      "Er ist seit 6 Uhr nüchtern.",
      "Offen ist noch: …",
      "Um 16 Uhr muss noch … gegeben werden.",
      "Der Kaliumwert war mit 3,3 mmol/l zu niedrig.",
      "Bitte auf die Trinkmengenbegrenzung von 1,5 l achten.",
    ],
    minWords: 140,
    maxWords: 320,
    minutes: 25,
  },
  {
    slug: "uebergabe-nachtdienst",
    category: "handover",
    icon: "🌆",
    title: "Übergabe an den Nachtdienst: Patientin vor OP",
    textType: "Übergabeprotokoll",
    teaser: "Eine Patientin mit Demenz und Oberschenkelhalsbruch wird morgen operiert. Was muss die Nacht wissen?",
    situation:
      "Unfallchirurgie, 28.11., Spätdienst, 21:15 Uhr. Frau Becker, 90 Jahre, ist heute nach einem Sturz zu Hause mit einer Schenkelhalsfraktur rechts aufgenommen worden. Sie soll morgen früh operiert werden. Schreib die Übergabe für den Nachtdienst.",
    notes: [
      "Diagnose: mediale Schenkelhalsfraktur re., OP morgen ca. 8 Uhr (1. Saal)",
      "Vorerkrankungen: Demenz (mittelgradig), Vorhofflimmern, nimmt Phenprocoumon (Marcumar)",
      "INR heute 2,8 → Vitamin K 10 mg i. v. um 18 Uhr nach Anordnung, INR-Kontrolle Blutentnahme 5 Uhr",
      "nüchtern ab 0 Uhr, klare Flüssigkeit bis 6 Uhr erlaubt",
      "Schmerzen: Metamizol 1 g i. v. 20 Uhr, danach ruhig, mimisch entspannt (BESD 2)",
      "Bein in Schaumstoffschiene, Durchblutung, Motorik, Sensibilität re. Fuß o. B. (20 Uhr)",
      "Dauerkatheter seit Aufnahme, Urin klar, 450 ml seit 15 Uhr",
      "zeitlich und örtlich desorientiert, ruft nachts oft nach ihrem Mann (verstorben)",
      "Tochter (Frau Hahn) möchte bei Verschlechterung angerufen werden, Nummer in der Akte",
      "OP-Vorbereitung offen: OP-Hemd, Schmuck (Ehering lässt sich nicht abziehen → mit Pflaster abkleben)",
    ],
    task: "Schreib eine schriftliche Übergabe für den Nachtdienst. Fasse Diagnose, Zustand und Werte zusammen und nenne klar, was in der Nacht zu tun und zu beachten ist.",
    points: [
      "Patientin, Diagnose und OP-Termin",
      "Marcumar, INR-Wert, Vitamin-K-Gabe und INR-Kontrolle um 5 Uhr",
      "Nüchternheit (ab 0 Uhr, klare Flüssigkeit bis 6 Uhr)",
      "Schmerzsituation mit Medikament und Einschätzung",
      "Kontrolle von Durchblutung, Motorik und Sensibilität; Dauerkatheter",
      "Demenz und mögliche nächtliche Unruhe",
      "Offene Aufgaben: OP-Vorbereitung, Ehering, Anruf der Tochter bei Verschlechterung",
    ],
    phrases: [
      "Frau Becker, 90 Jahre, wurde heute mit einer Schenkelhalsfraktur rechts aufgenommen.",
      "Die OP ist morgen um ca. 8 Uhr geplant.",
      "Sie ist ab 0 Uhr nüchtern.",
      "Um 5 Uhr muss Blut für die INR-Kontrolle abgenommen werden.",
      "Bitte nachts DMS am rechten Fuß kontrollieren.",
      "Bei Verschlechterung möchte die Tochter angerufen werden.",
    ],
    minWords: 140,
    maxWords: 320,
    minutes: 25,
  },

  // Besondere Ereignisse und Verlegung -----------------------------------------
  {
    slug: "sturz",
    category: "event",
    icon: "⚠️",
    title: "Sturz im Patientenbad",
    textType: "Sturzbericht",
    teaser: "Ein Patient wird im Bad am Boden gefunden. Dokumentiere den Sturz vollständig.",
    situation:
      "Innere Medizin, 28.11., Frühdienst. Herr Lang, 76 Jahre, ist wegen einer Exsikkose (Flüssigkeitsmangel) auf Station. Er geht normalerweise mit Rollator und soll vor dem Aufstehen klingeln. Er nimmt ASS 100 mg.",
    notes: [
      "14:20 Pat. im Bad vor der Toilette auf dem Boden gefunden, liegt auf rechter Seite",
      "sagt: „Ich bin ausgerutscht, ich wollte niemanden stören.“ Ohne Rollator, nur Socken an",
      "wach, orientiert zu Zeit, Ort und Person",
      "Platzwunde Stirn li. ca. 2 cm, blutet leicht → Kompresse",
      "Schmerzen re. Hüfte NRS 4, Bein nicht verkürzt, nicht außenrotiert",
      "RR 150/90, Puls 96, BZ 128 mg/dl",
      "mit 2 Pflegekräften in den Rollstuhl, dann ins Bett",
      "14:35 Dienstarzt Dr. Krüger: Wunde mit Steri-Strips versorgt, Röntgen Hüfte re. angeordnet, neurologische Kontrolle stündlich für 4 Std.",
      "16:00 Röntgen: keine Fraktur",
      "15:00 Sohn telefonisch informiert",
      "Sturzrisiko neu eingeschätzt, rutschfeste Socken, Klingel erklärt, Bett niedrig, Nachtlicht",
    ],
    task: "Schreib einen Sturzbericht für die Pflegedokumentation. Beschreibe, was du vorgefunden hast, was der Patient gesagt hat, welche Verletzungen und Werte du festgestellt hast, wer informiert wurde und welche Maßnahmen getroffen wurden.",
    points: [
      "Zeitpunkt, Ort und Auffindesituation",
      "Aussage des Patienten zum Hergang (ohne Rollator, mit Socken)",
      "Bewusstsein, Verletzungen und Vitalwerte",
      "Antikoagulation mit ASS als Risiko",
      "Ärztliche Information, Untersuchung und Anordnungen mit Ergebnis",
      "Information des Sohnes",
      "Maßnahmen zur Sturzprophylaxe",
    ],
    phrases: [
      "Um 14:20 Uhr wurde der Patient im Bad auf dem Boden liegend aufgefunden.",
      "Nach eigener Aussage ist er ausgerutscht.",
      "Der Patient war wach und zu allen Qualitäten orientiert.",
      "An der Stirn links zeigte sich eine ca. 2 cm lange Platzwunde.",
      "Der Dienstarzt wurde sofort informiert.",
      "Zur Sturzprophylaxe wurden folgende Maßnahmen getroffen: …",
    ],
    minWords: 140,
    maxWords: 320,
    minutes: 25,
  },
  {
    slug: "verlegung-pflegeheim",
    category: "event",
    icon: "🏠",
    title: "Verlegungsbericht ins Pflegeheim",
    textType: "Pflegerischer Verlegungsbericht (Pflegeüberleitung)",
    teaser: "Eine Bewohnerin geht nach der Lungenentzündung zurück ins Heim. Was muss das Heim wissen?",
    situation:
      "Geriatrie, 28.11. Frau Hoffmann, 84 Jahre, wurde wegen einer Pneumonie behandelt und wird morgen zurück in ihr Pflegeheim „Haus am Park“ verlegt. Der Arztbrief geht mit. Du schreibst den pflegerischen Verlegungsbericht für die Kolleginnen im Heim.",
    notes: [
      "Mobilität: geht mit Rollator und Begleitung ca. 20 m, erhöhtes Sturzrisiko (im KH kein Sturz)",
      "Transfer Bett–Stuhl mit leichter Hilfe einer Person",
      "Körperpflege: Oberkörper selbst, Unterkörper und Rücken mit Hilfe",
      "Ernährung: Diabetes-Kost, isst gut; trinkt zu wenig → Trinkprotokoll, Ziel 1,5 l/Tag (heute 1,1 l)",
      "Ausscheidung: Harninkontinenz, Einlagen Größe M, Stuhl zuletzt gestern, geformt",
      "Haut: Rötung Sakrum wegdrückbar, Haut intakt → Lagerung nachts 2× (Seitenlage)",
      "Kommunikation: schwerhörig, Hörgerät rechts (Batterie heute neu), Brille",
      "Kognition: leichte Demenz, nachts manchmal unruhig, tagsüber orientiert",
      "Medikamente: siehe Arztbrief; Amoxicillin 1 g 3× tgl. bis einschließlich 02.12., letzte Gabe bei uns morgen um 6 Uhr",
      "Kontakt: Sohn Thomas Hoffmann (gesetzlicher Betreuer), informiert über Verlegung",
    ],
    task: "Schreib den pflegerischen Verlegungsbericht für das Pflegeheim. Gliedere ihn sinnvoll (z. B. Mobilität, Körperpflege, Ernährung, Ausscheidung, Haut, Kommunikation, Medikamente, Kontakte) und nenne, worauf das Heim besonders achten soll.",
    points: [
      "Anlass der Verlegung und kurzer Verlauf",
      "Mobilität, Transfer und Sturzrisiko",
      "Körperpflege und Unterstützungsbedarf",
      "Ernährung, zu geringe Trinkmenge und Trinkprotokoll",
      "Ausscheidung und Hautzustand mit Lagerung",
      "Kommunikation und Kognition (Hörgerät, Brille, Demenz)",
      "Antibiotikum bis 02.12. mit letzter Gabe; Kontaktperson Sohn als Betreuer",
    ],
    phrases: [
      "Frau Hoffmann wurde bei uns wegen einer Pneumonie behandelt und wird am 29.11. zurückverlegt.",
      "Sie geht mit Rollator und Begleitung ca. 20 Meter.",
      "Beim Waschen des Unterkörpers benötigt sie Unterstützung.",
      "Bitte achten Sie besonders auf eine ausreichende Trinkmenge.",
      "Die Antibiotikatherapie läuft bis einschließlich 02.12.",
      "Gesetzlicher Betreuer ist ihr Sohn, Herr Thomas Hoffmann.",
    ],
    minWords: 150,
    maxWords: 350,
    minutes: 30,
  },
];
