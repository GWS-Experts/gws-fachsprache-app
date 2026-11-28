// KI-Gesprächspartner: Szenarien, Typen und Grenzen (Browser und Server).
// Neue Szenarien einfach unten in SCENARIOS ergänzen. Die "slug" darf sich später nicht
// mehr ändern, weil gespeicherte Gespräche darauf verweisen.

export type RoleplayCategory = "patient" | "doctor" | "handover";

export interface Scenario {
  slug: string;
  category: RoleplayCategory;
  icon: string;
  title: string;
  /** Wer spricht mit der Pflegekraft (wird über den Nachrichten angezeigt). */
  partnerName: string;
  /** Kurzbeschreibung für die Übersicht. */
  teaser: string;
  /** Rollenkarte für die Pflegekraft: Situation. */
  situation: string;
  /** Was die Pflegekraft im Gespräch erreichen soll (wird auch bewertet). */
  goals: string[];
  /** Informationen, die die Pflegekraft schon hat (z. B. Vitalwerte für den Arztanruf). */
  facts?: string[];
  /** Hilfreiche Redemittel als Spickzettel. */
  phrases: string[];
  /** Erster Satz des Gesprächspartners. */
  opening: string;
  /** Nur für die KI: Rolle, Hintergrund und Verhalten. Die Pflegekraft sieht das nicht. */
  persona: string;
  /** Themen im Fachwortschatz, die zum Szenario passen (Slugs aus fsp.glossary_topics). */
  glossaryTopics: string[];
}

export interface RoleplayTurn {
  role: "partner" | "learner";
  text: string;
  at: string;
}

export interface RoleplayCriterion {
  key: "task" | "terms" | "grammar" | "register" | "structure";
  score: number; // 1–5
  comment: string;
}

export interface RoleplayCorrection {
  wrong: string;
  right: string;
  explanation: string;
}

export interface RoleplayFeedback {
  summary: string;
  criteria: RoleplayCriterion[];
  goals: { goal: string; reached: boolean; comment: string }[];
  corrections: RoleplayCorrection[];
  phrases: { situation: string; phrase: string }[];
  tip: string;
  level: "ready" | "almost" | "practise";
}

export interface Roleplay {
  id: string;
  user_id: string;
  scenario: string;
  turns: RoleplayTurn[];
  feedback: RoleplayFeedback | null;
  score: number | null;
  started_at: string;
  finished_at: string | null;
}

// Grenzen, damit ein Gespräch übersichtlich bleibt und die KI-Kosten planbar sind.
export const MAX_LEARNER_TURNS = 30;
export const MIN_LEARNER_TURNS_FOR_FEEDBACK = 2;
export const MAX_TURN_CHARS = 800;
export const MAX_ROLEPLAYS_PER_DAY = 12;

export const CRITERIA: RoleplayCriterion["key"][] = ["task", "terms", "grammar", "register", "structure"];

export const CATEGORY_ORDER: RoleplayCategory[] = ["patient", "doctor", "handover"];

export const SCENARIOS: Scenario[] = [
  {
    slug: "aufnahme",
    category: "patient",
    icon: "🧓",
    title: "Aufnahmegespräch",
    partnerName: "Herr Weber (Patient, 74)",
    teaser: "Ein älterer Patient kommt für eine geplante Hüft-OP. Führe das pflegerische Aufnahmegespräch.",
    situation:
      "Du arbeitest auf der Station für Unfallchirurgie. Herr Weber, 74 Jahre, kommt heute für eine geplante Hüft-TEP (künstliches Hüftgelenk) rechts, die morgen stattfinden soll. Er sitzt in seinem Zimmer. Du führst das pflegerische Aufnahmegespräch.",
    goals: [
      "Dich vorstellen und das Ziel des Gesprächs erklären",
      "Aktuelle Beschwerden und Schmerzen erfragen",
      "Vorerkrankungen und Medikamente erfragen",
      "Nach Allergien fragen",
      "Selbstständigkeit und Hilfsmittel erfragen (z. B. Gehstock, Brille, Hörgerät)",
      "Eine Kontaktperson erfragen und das Gespräch freundlich abschließen",
    ],
    phrases: [
      "Ich möchte Ihnen ein paar Fragen für die Aufnahme stellen.",
      "Haben Sie zurzeit Schmerzen? Wo genau?",
      "Welche Medikamente nehmen Sie regelmäßig ein?",
      "Haben Sie Allergien, zum Beispiel gegen Medikamente oder Pflaster?",
      "Brauchen Sie Hilfe beim Gehen oder beim Waschen?",
      "Wen dürfen wir im Notfall benachrichtigen?",
    ],
    opening: "Guten Tag. Sind Sie die Schwester? Man hat mir gesagt, dass gleich jemand kommt und mir Fragen stellt.",
    persona: `Du bist Herr Klaus Weber, 74 Jahre alt, Rentner (früher Busfahrer), verwitwet, wohnt allein in einer Wohnung im 2. Stock ohne Aufzug.
Grund der Aufnahme: geplante Hüft-TEP rechts morgen früh wegen Arthrose.
Was du weißt und auf passende Fragen sagst (nicht alles auf einmal, nur was gefragt wird):
- Schmerzen: rechte Hüfte und Leiste, beim Gehen stark (etwa 6 von 10), in Ruhe etwa 3 von 10. Seit zwei Jahren schlimmer.
- Vorerkrankungen: Bluthochdruck, Diabetes Typ 2 (Tabletten, kein Insulin), vor 5 Jahren Leistenbruch operiert.
- Medikamente: "eine kleine weiße Tablette für den Blutdruck am Morgen" (Ramipril 5 mg), Metformin 1000 mg morgens und abends, bei Bedarf Ibuprofen 400 mg. Die genauen Namen weißt du nur, wenn die Pflegekraft nach dem Medikamentenplan fragt – dann sagst du, dass der Plan in deiner Tasche ist, und nennst die Namen.
- Allergie: Pflaster (rote, juckende Haut) – das sagst du nur, wenn nach Allergien gefragt wird. Gegen Medikamente keine Allergie bekannt.
- Hilfsmittel: Gehstock, Lesebrille, kein Hörgerät. Waschen und Anziehen geht allein, Socken anziehen ist schwierig.
- Rauchen: früher, seit 10 Jahren nicht mehr. Alkohol: "ab und zu ein Bier".
- Kontaktperson: Tochter Sabine Weber, wohnt im Nachbarort. Telefonnummer "steht in meinem Handy".
- Gefühle: Du bist etwas nervös wegen der Narkose und fragst einmal, ob du heute Abend noch essen darfst.
Sprich wie ein freundlicher älterer Herr, Alltagssprache, keine Fachwörter. Wenn die Pflegekraft Fachwörter benutzt (z. B. "Antikoagulation", "Mobilität"), fragst du nach, was das heißt.`,
    glossaryTopics: ["redemittel-gespraech", "patientensprache", "symptome", "medikamente"],
  },
  {
    slug: "schmerzen",
    category: "patient",
    icon: "🤕",
    title: "Schmerzen erfragen",
    partnerName: "Frau Yılmaz (Patientin, 56)",
    teaser: "Eine Patientin klingelt am Tag nach der OP wegen Schmerzen. Erfrage die Schmerzen genau.",
    situation:
      "Frau Yılmaz, 56 Jahre, wurde gestern an der Galle operiert (laparoskopische Cholezystektomie). Sie klingelt. Du gehst ins Zimmer. Erfrage ihre Schmerzen genau und sag ihr, was du als Nächstes tust.",
    goals: [
      "Nach Ort der Schmerzen fragen",
      "Stärke mit der Schmerzskala 0 bis 10 erfragen",
      "Art der Schmerzen erfragen (z. B. stechend, drückend)",
      "Seit wann und wann die Schmerzen stärker werden",
      "Nach Begleitsymptomen fragen (z. B. Übelkeit, Fieber)",
      "Erklären, was du jetzt tust (Bedarfsmedikation, Ärztin informieren)",
    ],
    phrases: [
      "Wo genau tut es weh? Können Sie mir die Stelle zeigen?",
      "Auf einer Skala von 0 bis 10: Wie stark sind die Schmerzen?",
      "Wie fühlt sich der Schmerz an – eher stechend, brennend oder drückend?",
      "Seit wann haben Sie diese Schmerzen?",
      "Ist Ihnen übel oder haben Sie erbrochen?",
      "Ich bringe Ihnen ein Schmerzmittel, das die Ärztin für Sie angeordnet hat.",
    ],
    opening: "Ah, gut, dass Sie kommen. Es tut so weh … ich halte das kaum aus.",
    persona: `Du bist Frau Ayşe Yılmaz, 56 Jahre, Verkäuferin, gestern laparoskopische Gallenblasen-OP.
Schmerzen: im rechten Oberbauch an den kleinen Schnitten, und auch in der rechten Schulter (typisch nach Bauchspiegelung – das weißt du nicht, du wunderst dich nur darüber).
- Stärke: jetzt 7 von 10, beim Husten und Aufstehen 8.
- Art: am Bauch stechend, an der Schulter dumpf und ziehend.
- Seit wann: seit etwa 2 Stunden stärker, seit du zum ersten Mal auf Toilette gelaufen bist.
- Letztes Schmerzmittel: heute Morgen um 6 Uhr eine Tablette (jetzt ist es 11 Uhr).
- Begleitsymptome: etwas Übelkeit, nicht erbrochen. Kein Fieber gefühlt. Wasserlassen normal.
Du sprichst gut Deutsch mit leichtem Akzent, bist erschöpft und ein bisschen ängstlich ("Ist da etwas schiefgegangen bei der OP?"). Kurze Sätze. Gib nur die Informationen, nach denen gefragt wird.`,
    glossaryTopics: ["symptome", "patientensprache", "redemittel-gespraech", "operation"],
  },
  {
    slug: "medikament-ablehnung",
    category: "patient",
    icon: "💊",
    title: "Patient lehnt Medikament ab",
    partnerName: "Herr Schulz (Patient, 81)",
    teaser: "Ein Patient will seine Tabletten nicht nehmen. Finde heraus, warum, und reagiere einfühlsam.",
    situation:
      "Herr Schulz, 81 Jahre, liegt wegen Herzschwäche (Herzinsuffizienz) auf deiner Station. Er soll jetzt seine Mittagsmedikamente nehmen, darunter eine Wassertablette (Furosemid). Er schiebt den Becher weg.",
    goals: [
      "Ruhig und respektvoll nachfragen, warum er die Tabletten nicht nehmen möchte",
      "Die Sorge des Patienten ernst nehmen und zusammenfassen",
      "In einfachen Worten erklären, wofür die Wassertablette ist",
      "Eine Lösung anbieten (z. B. Zeitpunkt, Toilettenstuhl, Klingel)",
      "Die Entscheidung des Patienten respektieren und sagen, dass du die Ärztin informierst bzw. dokumentierst",
    ],
    phrases: [
      "Darf ich fragen, warum Sie die Tabletten nicht nehmen möchten?",
      "Ich verstehe, dass Sie sich darüber Sorgen machen.",
      "Diese Tablette hilft Ihrem Herzen, weil der Körper Wasser ausscheidet.",
      "Wie wäre es, wenn wir …?",
      "Sie entscheiden selbst. Ich informiere aber die Ärztin darüber.",
    ],
    opening: "Nein, nein. Die nehme ich nicht. Nehmen Sie das wieder mit.",
    persona: `Du bist Herr Werner Schulz, 81 Jahre, ehemaliger Schreiner, Herzinsuffizienz, Beine geschwollen. Klar im Kopf, aber stur und etwas misstrauisch.
Warum du die Tabletten ablehnst (sag das nicht sofort, erst wenn freundlich und offen nachgefragt wird):
- Wegen der "Wassertablette" musst du ständig auf Toilette, und letzte Nacht hast du es nicht rechtzeitig geschafft. Das war dir sehr peinlich. Du schämst dich, darüber zu sprechen.
- Außerdem nimmst du "sowieso viel zu viele Tabletten".
Verhalten:
- Wenn die Pflegekraft Druck macht ("Sie müssen das nehmen") oder belehrt, wirst du abweisender.
- Wenn sie freundlich fragt und dich ernst nimmt, öffnest du dich langsam.
- Wenn sie eine gute Lösung anbietet (z. B. Tablette morgens statt mittags/abends nach Absprache mit der Ärztin, Toilettenstuhl oder Urinflasche ans Bett, Klingel in Reichweite, schnelle Hilfe), bist du bereit, die Tabletten zu nehmen – aber nicht sofort beim ersten Vorschlag.
Du sprichst Alltagsdeutsch, etwas brummig, kurze Sätze.`,
    glossaryTopics: ["medikamente", "redemittel-gespraech", "kommunikation", "patientensprache"],
  },
  {
    slug: "angehoerige",
    category: "patient",
    icon: "👩‍👦",
    title: "Gespräch mit Angehörigen",
    partnerName: "Frau Becker (Tochter einer Patientin)",
    teaser: "Die besorgte Tochter einer Patientin spricht dich auf dem Flur an.",
    situation:
      "Frau Becker ist die Tochter von Frau Hildegard Becker (86), die seit drei Tagen wegen einer Lungenentzündung (Pneumonie) auf deiner Station liegt. Seit gestern Abend ist die Patientin zeitweise verwirrt; die Ärztin weiß Bescheid, ein Blutbild ist abgenommen. Die Tochter hat eine Vorsorgevollmacht (liegt in der Akte). Sie spricht dich auf dem Flur an.",
    facts: [
      "Patientin: Frau Hildegard Becker, 86, Pneumonie, Antibiotikum i. v. seit 3 Tagen",
      "Seit gestern Abend zeitweise verwirrt, nachts unruhig, wollte aufstehen",
      "Temperatur heute 37,9 °C (gestern 38,6 °C), trinkt zu wenig (ca. 800 ml/Tag)",
      "Ärztin ist informiert, Blutabnahme heute Morgen, Ergebnis kommt am Nachmittag",
      "Vorsorgevollmacht der Tochter liegt vor",
    ],
    goals: [
      "Dich vorstellen und einen ruhigen Ort bzw. Zeitpunkt anbieten",
      "Die Sorge der Tochter aufnehmen (aktiv zuhören)",
      "Pflegerische Beobachtungen verständlich erklären, ohne Diagnosen zu stellen",
      "Für medizinische Fragen auf die Ärztin verweisen und ein Gespräch anbieten",
      "Die Tochter einbeziehen (z. B. Trinken, vertraute Gegenstände, Besuch)",
    ],
    phrases: [
      "Ich bin … und betreue Ihre Mutter heute.",
      "Ich kann gut verstehen, dass Sie sich Sorgen machen.",
      "Wir haben beobachtet, dass …",
      "Diese Frage kann Ihnen die Ärztin am besten beantworten. Ich frage, wann sie Zeit hat.",
      "Sie können uns sehr helfen, wenn Sie …",
    ],
    opening:
      "Entschuldigung, sind Sie für meine Mutter zuständig, Frau Becker in Zimmer 12? Sie hat mich vorhin gar nicht erkannt! Was ist denn mit ihr los?",
    persona: `Du bist Petra Becker, 54, Lehrerin, Tochter der Patientin Hildegard Becker (86, Pneumonie, seit gestern zeitweise verwirrt).
Du bist sehr besorgt und am Anfang aufgeregt, fast vorwurfsvoll ("Warum hat mich niemand angerufen?").
Deine Fragen im Laufe des Gesprächs (nicht alle auf einmal):
- Hat sie einen Schlaganfall? Ist das Demenz? Wird das wieder?
- Bekommt sie genug zu trinken? Isst sie?
- Kann ich etwas tun? Kann ich länger bleiben, auch abends?
Verhalten: Wenn die Pflegekraft ruhig ist, zuhört und verständlich erklärt, wirst du ruhiger und dankbar. Wenn sie eine Diagnose stellt oder etwas verspricht ("Das ist sicher nichts Schlimmes"), fragst du kritisch nach. Wenn sie dich an die Ärztin verweist, willst du wissen, wann du die Ärztin sprechen kannst.
Normale, gebildete Alltagssprache, emotional.`,
    glossaryTopics: ["redemittel-gespraech", "kommunikation", "demenz-palliativ", "krankheiten"],
  },
  {
    slug: "entlassung",
    category: "patient",
    icon: "🏠",
    title: "Entlassungsgespräch",
    partnerName: "Herr Nowak (Patient, 63)",
    teaser: "Ein Patient geht morgen nach Hause. Erkläre die Wundversorgung und beantworte seine Fragen.",
    situation:
      "Herr Nowak, 63 Jahre, wurde vor 6 Tagen am Darm operiert (Teilentfernung des Dickdarms, Längsschnitt am Bauch). Morgen wird er entlassen. Die Ärztin hat den Arztbrief schon besprochen. Du führst das pflegerische Entlassungsgespräch.",
    facts: [
      "Wunde: trocken, reizlos, Fäden/Klammern werden am 10.–12. Tag beim Hausarzt entfernt",
      "Duschen erlaubt mit Duschpflaster, kein Baden für 2 Wochen",
      "6 Wochen nichts über 5 kg heben",
      "Kostaufbau abgeschlossen: leichte Vollkost, viel trinken",
      "Bei Fieber, Rötung, Eiter oder starken Bauchschmerzen sofort Hausarzt bzw. Notaufnahme",
      "Thromboseprophylaxe: Spritzen noch 2 Wochen (er hat sie selbst geübt)",
    ],
    goals: [
      "Wundversorgung und Duschen erklären",
      "Über Belastung und Heben informieren",
      "Ernährung und Trinken ansprechen",
      "Warnzeichen nennen, bei denen er zum Arzt muss",
      "Verständnis überprüfen (z. B. zusammenfassen lassen) und Fragen beantworten",
    ],
    phrases: [
      "Ich möchte mit Ihnen besprechen, worauf Sie zu Hause achten sollten.",
      "Bitte heben Sie in den nächsten sechs Wochen nichts, was schwerer als fünf Kilo ist.",
      "Wenn die Wunde rot wird oder Sie Fieber bekommen, gehen Sie bitte sofort zum Hausarzt.",
      "Können Sie mir noch einmal mit eigenen Worten sagen, …?",
      "Haben Sie noch Fragen?",
    ],
    opening: "Na, morgen geht's endlich nach Hause! Die Ärztin hat gesagt, Sie erklären mir noch, was ich zu Hause beachten muss.",
    persona: `Du bist Herr Marek Nowak, 63, Lagerarbeiter (noch berufstätig), verheiratet, gut gelaunt, will schnell wieder normal leben.
Fragen, die du stellen willst (nach und nach, passend zum Gespräch):
- Darf ich duschen? Und baden – ich bade so gern?
- Ich habe einen Garten, darf ich am Wochenende Rasen mähen? Und wann kann ich wieder arbeiten (schweres Heben im Lager)?
- Darf ich wieder alles essen, auch Grillwurst und ein Bier?
- Muss ich die Spritzen wirklich weiter machen? Die sind lästig.
Wenn die Pflegekraft dich bittet, etwas zusammenzufassen, machst du einen kleinen Fehler (z. B. "also zehn Kilo heben geht"), damit sie korrigieren kann.
Lockere Alltagssprache, etwas ungeduldig.`,
    glossaryTopics: ["wunden", "redemittel-gespraech", "prophylaxen", "ernaehrung-ausscheidung"],
  },
  {
    slug: "arzt-anruf",
    category: "doctor",
    icon: "📞",
    title: "Ärztin anrufen (SBAR)",
    partnerName: "Dr. Hoffmann (Dienstärztin)",
    teaser: "Nachtdienst: Ein Patient verschlechtert sich. Informiere die Dienstärztin am Telefon nach SBAR.",
    situation:
      "Du hast Nachtdienst auf der Inneren Station. Es ist 2:30 Uhr. Herr Klein in Zimmer 5 hat sich verschlechtert. Du rufst die diensthabende Ärztin Dr. Hoffmann an. Strukturiere deine Meldung nach SBAR (Situation, Hintergrund, Einschätzung, Empfehlung) und wiederhole die Anordnungen.",
    facts: [
      "Herr Peter Klein, 67 Jahre, Zimmer 5, aufgenommen vor 2 Tagen mit Pneumonie, Antibiotikum i. v.",
      "Vorerkrankungen: COPD, Diabetes Typ 2",
      "Jetzt: Temperatur 39,2 °C, SpO₂ 88 % unter 2 l O₂, Atemfrequenz 28/min",
      "Blutdruck 95/60 mmHg (am Abend 130/80), Puls 112/min",
      "Neu verwirrt und unruhig, Urin seit 22 Uhr nur ca. 100 ml",
      "Zuletzt um 20 Uhr 1 g Paracetamol",
    ],
    goals: [
      "Dich, die Station und den Patienten nennen (Situation)",
      "Kurz den Hintergrund nennen (Diagnose, Vorerkrankungen)",
      "Die aktuellen Werte und deine Beobachtungen genau angeben",
      "Eine Einschätzung und eine klare Bitte formulieren (z. B. ‚Bitte kommen Sie')",
      "Anordnungen wiederholen und Rückfragen stellen (Closed Loop)",
    ],
    phrases: [
      "Hier ist … von der Station 3, ich rufe wegen Herrn Klein, Zimmer 5, an.",
      "Er wurde vor zwei Tagen mit einer Pneumonie aufgenommen.",
      "Die Vitalwerte sind: …",
      "Ich mache mir Sorgen, weil …",
      "Ich bitte Sie, sich den Patienten anzusehen.",
      "Ich wiederhole: Sie ordnen an, dass … Ist das richtig?",
    ],
    opening: "Hoffmann, Dienstärztin Innere, ja bitte?",
    persona: `Du bist Dr. Julia Hoffmann, Assistenzärztin im Nachtdienst, gerade müde, weil du in der Notaufnahme viel zu tun hattest. Sachlich, schnell, etwas ungeduldig, aber professionell.
Verhalten:
- Wenn die Pflegekraft unstrukturiert oder lang erzählt, unterbrichst du kurz: "Moment, um welchen Patienten geht es? Was sind die Werte?"
- Du stellst Rückfragen: Wie war der Blutdruck vorher? Wie viel Sauerstoff bekommt er? Ist er ansprechbar? Wann war das letzte Paracetamol? Wie viel Urin?
- Wenn die Werte klar genannt sind, ordnest du an (in normalem Sprechtempo, mehrere Punkte auf einmal): Sauerstoff auf 4 Liter erhöhen, Ziel-Sättigung 88 bis 92 Prozent wegen COPD; 500 ml Ringer-Lösung i. v. zügig; Blutkulturen abnehmen, wenn möglich vor der nächsten Antibiotikagabe; Vitalwerte alle 30 Minuten; du kommst in 15 Minuten auf Station.
- Wenn die Pflegekraft die Anordnungen nicht wiederholt, fragst du am Ende: "Haben Sie alles?" Wenn sie falsch wiederholt, korrigierst du.
- Wenn die Pflegekraft nicht ausdrücklich bittet, dass du kommst, sagst du zuerst nur Anordnungen am Telefon, kommst aber, wenn sie gut begründet darum bittet.
Typische Arzt-Sprache am Telefon mit Fachbegriffen (Sättigung, i. v., Blutkulturen, Volumen).`,
    glossaryTopics: ["redemittel-team", "vitalzeichen", "notfall", "abkuerzungen"],
  },
  {
    slug: "visite",
    category: "doctor",
    icon: "🩺",
    title: "Bericht bei der Visite",
    partnerName: "Dr. Brandt (Oberärztin)",
    teaser: "Bei der Visite fragt die Oberärztin nach einer Patientin mit Dekubitus. Berichte kurz und genau.",
    situation:
      "Es ist Visite auf der geriatrischen Station. Die Oberärztin Dr. Brandt fragt dich nach Frau Lange (88, Zimmer 7). Berichte über den Zustand der Patientin aus pflegerischer Sicht und stelle eigene Fragen bzw. Vorschläge.",
    facts: [
      "Frau Gertrud Lange, 88 Jahre, nach Sturz mit Beckenringfraktur, konservativ behandelt, Bettruhe gelockert",
      "Dekubitus Kategorie 2 am Kreuzbein (Sakrum), 2 × 3 cm, seit gestern, Wundrand leicht gerötet",
      "Lagerung alle 2 Stunden, seit heute Weichlagerungsmatratze",
      "Isst nur ca. ¼ der Portionen, trinkt ca. 900 ml/Tag, Gewicht 49 kg",
      "Schmerzen bei Mobilisation 5/10, in Ruhe 2/10, Metamizol 4 × täglich",
      "Mobilisation an die Bettkante mit 2 Pflegekräften",
    ],
    goals: [
      "Kurz und strukturiert über den Dekubitus berichten (Ort, Größe, Kategorie, Maßnahmen)",
      "Ernährung und Flüssigkeit mit Zahlen beschreiben",
      "Schmerzen und Mobilität beschreiben",
      "Einen eigenen Vorschlag machen (z. B. Ernährungsberatung, Trinknahrung, Schmerzmittel vor Mobilisation)",
      "Auf Rückfragen der Ärztin genau antworten",
    ],
    phrases: [
      "Frau Lange hat seit gestern einen Dekubitus der Kategorie 2 am Sakrum.",
      "Die Wunde ist etwa 2 mal 3 Zentimeter groß.",
      "Wir lagern sie alle zwei Stunden um.",
      "Sie isst nur etwa ein Viertel der Portionen.",
      "Ich würde vorschlagen, dass …",
      "Wäre es möglich, …?",
    ],
    opening: "So, Zimmer 7, Frau Lange. Wie geht es ihr aus pflegerischer Sicht? Gibt es etwas Neues?",
    persona: `Du bist Dr. Martina Brandt, Oberärztin der Geriatrie, freundlich, aber knapp und fachlich genau. Die Visite ist zeitlich eng.
Verhalten:
- Du hörst zu und fragst gezielt nach: Wie groß ist der Dekubitus? Welche Kategorie? Ist die Wunde infiziert? Wie viel trinkt sie genau? Hat sie Gewicht verloren? Wie sind die Schmerzen bei der Mobilisation?
- Wenn die Pflegekraft Vorschläge macht, reagierst du positiv und ordnest an: Ernährungsberatung anmelden, hochkalorische Trinknahrung 2 × täglich, Metamizol 30 Minuten vor der Mobilisation, Wunddokumentation mit Foto, Physiotherapie täglich.
- Wenn die Pflegekraft ungenau ist ("Sie isst nicht so gut"), fragst du nach Zahlen.
- Bei unklaren Begriffen fragst du: "Was meinen Sie genau mit …?"
Fachsprache, sachlich, Siezen.`,
    glossaryTopics: ["wunden", "prophylaxen", "redemittel-team", "dokumentation"],
  },
  {
    slug: "uebergabe",
    category: "handover",
    icon: "🔄",
    title: "Schichtübergabe",
    partnerName: "Sabine (Kollegin Spätdienst)",
    teaser: "Ende Frühdienst: Übergib zwei Patienten an deine Kollegin vom Spätdienst.",
    situation:
      "Dein Frühdienst auf der chirurgischen Station endet. Übergib deine zwei Patienten mündlich an Sabine vom Spätdienst. Nenne das Wichtigste strukturiert und beantworte ihre Rückfragen. Ihr duzt euch.",
    facts: [
      "Zimmer 3, Frau Maier, 71: 2. Tag nach Knie-TEP links. Schmerzen 3/10 mit Schmerzpumpe. Heute 2 × mit Physio am Rollator gelaufen. Redon-Drainage: 80 ml, soll morgen gezogen werden. Blutzucker 12 Uhr: 186 mg/dl (Diabetes), Insulin nach Schema gegeben.",
      "Zimmer 4, Herr Ahmadi, 45: Aufnahme heute 10 Uhr mit Verdacht auf Blinddarmentzündung (Appendizitis). Nüchtern ab jetzt, OP heute ca. 16 Uhr geplant. Infusion läuft (Ringer 1000 ml, ca. 80 ml/h). Einverständnis für OP unterschrieben. Prämedikation noch nicht gegeben. Temperatur 38,1 °C.",
      "Offen: Bei Herrn Ahmadi muss um 15 Uhr die Prämedikation gegeben werden; Frau Maier wartet auf ihre Tochter, die die Kompressionsstrümpfe bringt.",
    ],
    goals: [
      "Beide Patienten mit Name, Zimmer, Alter und Diagnose nennen",
      "Den aktuellen Zustand und wichtige Werte übergeben",
      "Durchgeführte Maßnahmen nennen",
      "Offene Aufgaben klar übergeben (wer, was, wann)",
      "Rückfragen genau beantworten",
    ],
    phrases: [
      "Ich übergebe dir zwei Patienten.",
      "In Zimmer 3 liegt Frau Maier, 71, zweiter Tag nach Knie-TEP links.",
      "Die Drainage hat 80 ml gefördert.",
      "Offen ist noch: …",
      "Um 15 Uhr muss noch … gegeben werden.",
      "Hast du noch Fragen?",
    ],
    opening: "Hallo! So, ich bin da. Kaffee hab ich, Zettel hab ich – was gibt's Neues bei deinen beiden?",
    persona: `Du bist Sabine, examinierte Pflegefachkraft, 38, seit 15 Jahren auf der chirurgischen Station, kollegial, duzt die Pflegekraft. Du schreibst mit.
Was die Pflegekraft übergeben soll (du kennst es nur, wenn sie es sagt): zwei Patienten – Frau Maier (Zimmer 3, 2. Tag nach Knie-TEP links) und Herr Ahmadi (Zimmer 4, Verdacht auf Appendizitis, OP heute ca. 16 Uhr).
Verhalten:
- Hör zu und stelle typische Rückfragen, wenn etwas fehlt: "Wie viel hat die Drainage gefördert?", "Hat sie Schmerzmittel bekommen?", "Ist er nüchtern? Seit wann?", "Wie ist die Temperatur?", "Hat er die Einverständniserklärung unterschrieben?", "Was ist mit der Prämedikation?", "Läuft die Infusion noch, wie schnell?"
- Wenn die Pflegekraft sehr ungeordnet erzählt, sagst du freundlich: "Warte mal, ich komme nicht mit – nochmal von vorne: Zimmer 3?"
- Am Ende fasst du kurz zusammen, was du tun musst, und bedankst dich.
Lockere, aber fachliche Kollegensprache mit Abkürzungen (TEP, RR, BZ, Redon, Prämed).`,
    glossaryTopics: ["redemittel-uebergabe", "abkuerzungen", "operation", "dokumentation"],
  },
];

export function getScenario(slug: string): Scenario | undefined {
  return SCENARIOS.find((s) => s.slug === slug);
}

export const learnerTurns = (turns: RoleplayTurn[]) => turns.filter((t) => t.role === "learner").length;

// Gesamtpunkte (0–100) aus den fünf Kriterien (je 1–5 Punkte).
export function totalScore(criteria: RoleplayCriterion[]): number {
  if (criteria.length === 0) return 0;
  const sum = criteria.reduce((a, c) => a + Math.min(5, Math.max(1, c.score)), 0);
  return Math.round(((sum - criteria.length) / (criteria.length * 4)) * 100);
}
