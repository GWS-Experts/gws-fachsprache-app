-- Probeprüfungen 2 und 3 (Fachsprache Pflege B2) für die Prüfungssimulation.
-- Gleicher Aufbau wie Probeprüfung 1 (Lesen 1–3, Sprachbausteine, Hören 1–2, Schreiben, Sprechen 1–3),
-- aber mit anderen Fällen, Texten und Hörtexten. Voraussetzung: Migration 20261120220000_fsp_exams.sql.
-- Probeprüfung 2: Innere Medizin / Kardiologie. Probeprüfung 3: Geriatrie / Neurologie.
-- Kann mehrfach ausgeführt werden.

insert into fsp.modules (id, slug, title_de, title_en, description_de, description_en, sort, published) values
('10000000-0000-4000-8000-000000000902', 'probepruefung-2', 'Probeprüfung 2 – Prüfungsteile', 'Mock exam 2 – parts',
 'Aufgaben der Probeprüfung 2. Bearbeitung über „Probeprüfungen“.', '', 901, false),
('10000000-0000-4000-8000-000000000903', 'probepruefung-3', 'Probeprüfung 3 – Prüfungsteile', 'Mock exam 3 – parts',
 'Aufgaben der Probeprüfung 3. Bearbeitung über „Probeprüfungen“.', '', 902, false)
on conflict (id) do update set title_de = excluded.title_de, description_de = excluded.description_de, published = false;

insert into fsp.exams (id, module_id, slug, title_de, title_en, description_de, description_en, pass_percent, sort, published) values
('30000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000902', 'probepruefung-2',
 'Probeprüfung 2: Fachsprache Pflege B2', 'Mock exam 2: German for nursing B2',
 'Zweiter kompletter Probedurchlauf mit neuen Aufgaben, Schwerpunkt Innere Medizin und Kardiologie: Lesen, Sprachbausteine, Hören, Schreiben und Sprechen. Jeder Teil hat ein Zeitlimit wie in der echten Prüfung. Plane etwa 2 Stunden und 20 Minuten ein.',
 'Second complete practice run with new tasks, focusing on internal medicine and cardiology: reading, language elements, listening, writing and speaking. Each part has a time limit as in the real exam. Allow about 2 hours and 20 minutes.',
 60, 2, true),
('30000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000903', 'probepruefung-3',
 'Probeprüfung 3: Fachsprache Pflege B2', 'Mock exam 3: German for nursing B2',
 'Dritter kompletter Probedurchlauf mit neuen Aufgaben, Schwerpunkt Geriatrie und Neurologie: Lesen, Sprachbausteine, Hören, Schreiben und Sprechen. Jeder Teil hat ein Zeitlimit wie in der echten Prüfung. Plane etwa 2 Stunden und 20 Minuten ein.',
 'Third complete practice run with new tasks, focusing on geriatrics and neurology: reading, language elements, listening, writing and speaking. Each part has a time limit as in the real exam. Allow about 2 hours and 20 minutes.',
 60, 3, true)
on conflict (id) do update set title_de = excluded.title_de, title_en = excluded.title_en, description_de = excluded.description_de,
  description_en = excluded.description_en, pass_percent = excluded.pass_percent, sort = excluded.sort, published = excluded.published;

insert into fsp.lessons (id, module_id, kind, title_de, title_en, sort, published, content) values

-- ===================================================================================================
-- Probeprüfung 2 – Innere Medizin / Kardiologie
-- ===================================================================================================

('20000000-0000-4000-8000-000000009101', '10000000-0000-4000-8000-000000000902', 'reading',
 'Lesen Teil 1: Mitteilungen im Klinikum', 'Reading part 1: notices at the hospital', 1, true, $j${
  "intro_de": "Lies die fünf Mitteilungen. Welche Aussage passt zu welchem Text? Wähle jeweils die richtige Antwort.",
  "intro_en": "Read the five notices. Which statement matches which text? Choose the correct answer each time.",
  "text": "Text 1 – Aushang am Stationseingang\nWegen der aktuellen Grippewelle gelten ab sofort neue Besuchsregeln: Jeder Patient darf pro Tag höchstens einen Besucher empfangen. Besucher tragen auf dem Zimmer eine medizinische Maske. Personen mit Husten oder Fieber dürfen die Station nicht betreten.\n\nText 2 – Rundschreiben der Pflegedirektion\nAb dem 1. Februar wird auf allen Stationen die elektronische Patientenakte eingeführt. Die Papierkurve wird dann nicht mehr verwendet. Alle Pflegekräfte müssen bis Ende Januar an einer dreistündigen Schulung teilnehmen. Termine finden Sie im Intranet.\n\nText 3 – Information der Haustechnik\nAm Mittwoch zwischen 8 und 12 Uhr wird der Bettenaufzug B gewartet. Patiententransporte im Bett laufen in dieser Zeit über Aufzug A. Bitte planen Sie für Transporte zu Untersuchungen mehr Zeit ein.\n\nText 4 – Mitteilung des Zentrallabors\nAb Montag holt der Hol- und Bringdienst Laborproben nur noch bis 15 Uhr auf den Stationen ab. Proben, die später abgenommen werden, schicken Sie bitte per Rohrpost. Notfallproben kündigen Sie wie bisher telefonisch an (Durchwahl 4410).\n\nText 5 – Information der Betriebskita\nIn der Kita „Sonnenkinder“ werden ab März neue Plätze frei. Die Kita ist von 6 bis 20 Uhr geöffnet, damit die Zeiten zu den Schichtdiensten passen. Anmeldungen sind bis zum 15. Januar online möglich.",
  "time_minutes": 20,
  "questions": [
    {"type": "mc", "prompt": "Welcher Text betrifft den Transport von Patienten im Bett?", "options": ["Text 1", "Text 2", "Text 3", "Text 4"], "answer": 2},
    {"type": "mc", "prompt": "Text 1: Was gilt für Besucher?", "options": ["Besuche sind ganz verboten.", "Pro Patient ist ein Besucher am Tag erlaubt, mit Maske.", "Kinder dürfen jederzeit kommen.", "Besuche sind nur am Wochenende erlaubt."], "answer": 1},
    {"type": "mc", "prompt": "Text 2: Was müssen Pflegekräfte bis Ende Januar tun?", "options": ["An einer Schulung teilnehmen", "Alle Papierkurven abgeben", "Einen eigenen Laptop mitbringen", "Ihren Urlaub eintragen"], "answer": 0},
    {"type": "mc", "prompt": "Text 4: Was ist neu?", "options": ["Das Labor schließt um 15 Uhr.", "Notfallproben müssen nicht mehr angekündigt werden.", "Blut darf nur noch ärztliches Personal abnehmen.", "Proben nach 15 Uhr werden per Rohrpost geschickt."], "answer": 3},
    {"type": "mc", "prompt": "Text 5: Warum passt die Kita gut zu Pflegekräften?", "options": ["Sie ist kostenlos.", "Die Öffnungszeiten passen zu den Schichten.", "Sie liegt direkt auf der Station.", "Sie nimmt nur Babys auf."], "answer": 1}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009102', '10000000-0000-4000-8000-000000000902', 'reading',
 'Lesen Teil 2: Fachartikel Sturzprophylaxe', 'Reading part 2: article on fall prevention', 2, true, $j${
  "intro_de": "Lies den Artikel aus einer Fachzeitschrift und beantworte die Fragen.",
  "intro_en": "Read the article from a professional journal and answer the questions.",
  "text": "Stürze im Krankenhaus – oft vermeidbar\n\nStürze gehören zu den häufigsten Zwischenfällen im Krankenhaus. Besonders gefährdet sind ältere Menschen, Patienten mit Gangunsicherheit, Sehstörungen oder einer Demenz. Auch bestimmte Medikamente erhöhen das Risiko, zum Beispiel Schlafmittel, Beruhigungsmittel und Medikamente, die den Blutdruck senken oder die Ausscheidung fördern. Viele Stürze passieren nachts auf dem Weg zur Toilette.\n\nDie Folgen sind oft schwer: Knochenbrüche, vor allem am Oberschenkelhals, Kopfverletzungen und ein längerer Krankenhausaufenthalt. Fast ebenso wichtig ist die Angst vor einem erneuten Sturz. Viele Betroffene bewegen sich danach weniger. Dadurch werden die Muskeln schwächer, und das Sturzrisiko steigt weiter.\n\nDer Expertenstandard Sturzprophylaxe empfiehlt, das Risiko nicht mit einem einzelnen Punktwert zu bestimmen, sondern die individuellen Risikofaktoren zu erfassen. Daraus ergeben sich gezielte Maßnahmen: eine gute Beleuchtung in der Nacht, feste Schuhe, die Klingel in Reichweite und ein niedrig gestelltes Bett. Gehhilfen sollen griffbereit stehen und richtig eingestellt sein.\n\nBettgitter werden dagegen kritisch gesehen. Sie verhindern Stürze nicht zuverlässig, denn verwirrte Patienten klettern häufig darüber und fallen dann aus größerer Höhe. Außerdem ist ein Bettgitter eine freiheitsentziehende Maßnahme, für die es eine Einwilligung oder eine richterliche Genehmigung braucht.\n\nIst ein Patient gestürzt, wird er zuerst ärztlich untersucht. Danach wird der Sturz genau dokumentiert: Zeitpunkt, Ort, Umstände und Folgen. Diese Informationen helfen dem Team, die Maßnahmen anzupassen und weitere Stürze zu verhindern.",
  "time_minutes": 25,
  "questions": [
    {"type": "mc", "prompt": "Wann passieren laut Text viele Stürze?", "options": ["Beim Essen", "Nachts auf dem Weg zur Toilette", "Während der Visite", "Bei der Physiotherapie"], "answer": 1},
    {"type": "mc", "prompt": "Welche Folge eines Sturzes beschreibt der Text als fast ebenso wichtig wie Verletzungen?", "options": ["Die Kosten für das Krankenhaus", "Ärger mit den Angehörigen", "Die Angst vor einem neuen Sturz", "Schlechter Schlaf"], "answer": 2},
    {"type": "mc", "prompt": "Wie soll man das Sturzrisiko laut Expertenstandard einschätzen?", "options": ["Mit einem einzigen Punktwert", "Gar nicht, alle Patienten sind gleich gefährdet", "Nur auf Anordnung des Arztes", "Durch Erfassen der individuellen Risikofaktoren"], "answer": 3},
    {"type": "mc", "prompt": "Welche Maßnahme nennt der Text NICHT?", "options": ["Feste Schuhe", "Ein niedrig gestelltes Bett", "Beruhigungsmittel am Abend", "Die Klingel in Reichweite"], "answer": 2},
    {"type": "mc", "prompt": "Warum werden Bettgitter kritisch gesehen?", "options": ["Sie sind zu teuer.", "Verwirrte Patienten klettern darüber und fallen tiefer.", "Sie sind schwer zu reinigen.", "Ärzte dürfen sie nicht anordnen."], "answer": 1},
    {"type": "mc", "prompt": "Was passiert nach einem Sturz zuerst?", "options": ["Der Patient wird ärztlich untersucht.", "Die Angehörigen werden angerufen.", "Der Patient wird sofort entlassen.", "Das Bettgitter wird hochgestellt."], "answer": 0}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009103', '10000000-0000-4000-8000-000000000902', 'reading',
 'Lesen Teil 3: Angebote für Mitarbeitende', 'Reading part 3: services for staff', 3, true, $j${
  "intro_de": "Lies die Angebote A bis F. Welches Angebot passt zu welcher Situation?",
  "intro_en": "Read offers A to F. Which offer matches which situation?",
  "text": "A – Fachsprachkurs Deutsch: Für internationale Pflegekräfte, dienstags und donnerstags 17–19 Uhr, Schulungsraum 3. Kostenlos, Anmeldung bei der Pflegedirektion.\n\nB – Rückenschule: Richtiges Heben und Tragen, Übungen für den Alltag. Jeden Montag 15:30 Uhr in der Physiotherapie.\n\nC – Reanimationstraining: Pflichtschulung einmal pro Jahr für alle Mitarbeitenden mit Patientenkontakt. Mit Teilnahmebescheinigung. Termine im Intranet.\n\nD – Psychologische Beratung: Gespräche nach belastenden Ereignissen im Dienst, z. B. nach einem Notfall oder dem Tod eines Patienten. Vertraulich, Termin innerhalb von 48 Stunden.\n\nE – Wohnungsservice: Hilfe bei der Suche nach einem Zimmer oder einer Wohnung für neue Mitarbeitende. Personalwohnheim mit möblierten Zimmern.\n\nF – Anerkennungsberatung: Unterstützung bei der Anerkennung ausländischer Berufsabschlüsse, Hilfe bei Anträgen und Unterlagen. Sprechstunde mittwochs 10–12 Uhr.",
  "time_minutes": 15,
  "questions": [
    {"type": "mc", "prompt": "Ein Kollege kann nicht mehr gut schlafen, seit ein junger Patient in seinem Dienst gestorben ist.", "options": ["B", "C", "D", "F"], "answer": 2},
    {"type": "mc", "prompt": "Eine neue Pflegekraft kommt nächsten Monat aus Indien und hat noch keine Unterkunft.", "options": ["A", "D", "E", "F"], "answer": 2},
    {"type": "mc", "prompt": "Eine Pflegekraft hat nach dem Umlagern von Patienten oft Rückenschmerzen.", "options": ["B", "C", "D", "E"], "answer": 0},
    {"type": "mc", "prompt": "Die Stationsleitung erinnert eine Mitarbeiterin, dass ihr Nachweis für die Notfallversorgung abgelaufen ist.", "options": ["A", "B", "C", "F"], "answer": 2},
    {"type": "mc", "prompt": "Eine Pflegefachkraft aus den Philippinen weiß nicht, welche Dokumente sie für ihre Berufsanerkennung noch braucht.", "options": ["A", "C", "E", "F"], "answer": 3}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009104', '10000000-0000-4000-8000-000000000902', 'quiz',
 'Sprachbausteine: E-Mail an die Praxisanleiterin', 'Language elements: email to the practical instructor', 4, true, $j${
  "intro_de": "Lies die E-Mail. Welches Wort passt in die Lücke? Wähle für jede Lücke (1) bis (10) die richtige Lösung.",
  "intro_en": "Read the email. Which word fits the gap? Choose the correct answer for each gap (1) to (10).",
  "text": "Liebe Frau Krämer,\n\nvielen Dank für die gute Einarbeitung in den ersten zwei Wochen. Ich habe schon viel gelernt, (1) ist mir manches auf der Station noch nicht ganz klar.\n\nBesonders unsicher bin ich noch bei der Vorbereitung von Infusionen. Ich würde gern (2) Ihnen noch einmal üben, wie man Perfusoren richtig einstellt. Wäre das in der nächsten Woche (3)?\n\nAußerdem habe ich eine Frage zur Dokumentation. Ich weiß nicht genau, (4) ich die Flüssigkeitsbilanz am Ende des Dienstes eintragen muss. In meinem Heimatland haben wir das anders (5).\n\nIch möchte mich auch für meinen Fehler am Dienstag entschuldigen. Ich habe vergessen, das Gewicht von Herrn Koch zu dokumentieren. Das wird mir nicht (6) passieren.\n\nIch habe gehört, dass es im Januar eine Fortbildung zum Thema Herzinsuffizienz gibt. (7) ich daran teilnehmen dürfte, wäre ich sehr froh. Das Thema ist für unsere Station ja sehr (8).\n\nIch freue mich (9) Ihre Antwort.\n\nMit (10) Grüßen\nJoseph Thomas",
  "time_minutes": 15,
  "questions": [
    {"type": "mc", "prompt": "(1)", "options": ["aber", "denn", "deshalb"], "answer": 0},
    {"type": "mc", "prompt": "(2)", "options": ["für", "mit", "von"], "answer": 1},
    {"type": "mc", "prompt": "(3)", "options": ["möglich", "möglichst", "vermutlich"], "answer": 0},
    {"type": "mc", "prompt": "(4)", "options": ["was", "wo", "dass"], "answer": 1},
    {"type": "mc", "prompt": "(5)", "options": ["gemacht", "machen", "gemachte"], "answer": 0},
    {"type": "mc", "prompt": "(6)", "options": ["noch", "wieder", "schon"], "answer": 1},
    {"type": "mc", "prompt": "(7)", "options": ["Dass", "Ob", "Wenn"], "answer": 2},
    {"type": "mc", "prompt": "(8)", "options": ["wichtig", "wichtige", "wichtiger"], "answer": 0},
    {"type": "mc", "prompt": "(9)", "options": ["über", "auf", "an"], "answer": 1},
    {"type": "mc", "prompt": "(10)", "options": ["freundlichem", "freundliche", "freundlichen"], "answer": 2}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009105', '10000000-0000-4000-8000-000000000902', 'listening',
 'Hören Teil 1: Telefonnachrichten für die Station', 'Listening part 1: phone messages for the ward', 5, true, $j${
  "intro_de": "Du hörst drei Nachrichten auf dem Anrufbeantworter der Station. Du hörst den Text zweimal. Beantworte die Fragen.",
  "intro_en": "You will hear three messages on the ward's answering machine. You hear the text twice. Answer the questions.",
  "transcript": "Ansage: Nachricht eins.\nDr. Fuchs: Guten Tag, hier ist Doktor Fuchs, Hausarztpraxis am Marktplatz. Es geht um meine Patientin Frau Hahn, die gestern bei Ihnen aufgenommen wurde. Sie nimmt zu Hause Marcumar, das steht vielleicht nicht im Aufnahmebogen. Den aktuellen Medikamentenplan schicke ich Ihnen gleich per Fax. Bei Fragen erreichen Sie mich bis 18 Uhr.\nAnsage: Nachricht zwei.\nFrau Roth: Hallo, hier spricht Roth, die Tochter von Werner Roth, Zimmer 12. Mein Vater hat sein Hörgerät zu Hause vergessen. Ich bringe es heute gegen 17 Uhr vorbei. Und noch eine Frage: Darf ich ihm ein Stück Kuchen mitbringen? Er hat ja Diabetes. Vielen Dank.\nAnsage: Nachricht drei.\nHerr Becker: Guten Morgen, Becker vom Krankentransport Süd. Wir holen Herrn Simić morgen nicht um halb neun, sondern schon um Viertel vor acht zur Dialyse ab. Bitte sorgen Sie dafür, dass er dann fertig angezogen ist und gefrühstückt hat. Danke.",
  "time_minutes": 10,
  "max_plays": 2,
  "questions": [
    {"type": "mc", "prompt": "Nachricht 1: Warum ruft Dr. Fuchs an?", "options": ["Er möchte Frau Hahn besuchen.", "Frau Hahn nimmt ein Medikament, das vielleicht nicht bekannt ist.", "Er braucht einen Laborbefund.", "Frau Hahn soll verlegt werden."], "answer": 1},
    {"type": "mc", "prompt": "Nachricht 1: Wie bekommt die Station den Medikamentenplan?", "options": ["Per E-Mail", "Per Post", "Per Fax", "Die Patientin bringt ihn mit."], "answer": 2},
    {"type": "mc", "prompt": "Nachricht 2: Was bringt Frau Roth heute vorbei?", "options": ["Die Brille", "Das Hörgerät", "Die Zahnprothese", "Den Rollator"], "answer": 1},
    {"type": "mc", "prompt": "Nachricht 2: Was möchte Frau Roth wissen?", "options": ["Ob ihr Vater Kuchen essen darf", "Wann die Besuchszeit endet", "Wann ihr Vater entlassen wird", "Wie hoch der Blutzucker ist"], "answer": 0},
    {"type": "gap", "prompt": "Nachricht 3: Herr Simić wird morgen um ___ Uhr abgeholt.", "answer": "7:45", "alternatives": ["7.45", "07:45", "Viertel vor acht", "viertel vor 8", "7:45 Uhr"]}
  ],
  "audio_path": "/audio/pp2-hoeren-1.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000009106', '10000000-0000-4000-8000-000000000902', 'listening',
 'Hören Teil 2: Entlassungsgespräch', 'Listening part 2: discharge conversation', 6, true, $j${
  "intro_de": "Du hörst ein Entlassungsgespräch zwischen einer Pflegefachkraft, einem Patienten mit Herzinsuffizienz und seiner Ehefrau. Du hörst das Gespräch nur einmal. Lies zuerst die Fragen.",
  "intro_en": "You will hear a discharge conversation between a nurse, a patient with heart failure and his wife. You hear it only once. Read the questions first.",
  "transcript": "Pflegerin Maria: Guten Morgen, Herr Koch. Heute ist es so weit, Sie dürfen nach Hause. Ich möchte mit Ihnen und Ihrer Frau noch kurz besprechen, worauf Sie zu Hause achten müssen.\nHerr Koch: Ja, gern. Meine Frau schreibt mit, ich vergesse so viel.\nPflegerin Maria: Das Wichtigste ist das tägliche Wiegen. Bitte wiegen Sie sich jeden Morgen nach dem Toilettengang, vor dem Frühstück. Wenn Sie in drei Tagen mehr als zwei Kilo zunehmen, rufen Sie bitte Ihren Hausarzt an. Das kann bedeuten, dass sich wieder Wasser im Körper sammelt.\nFrau Koch: Zwei Kilo in drei Tagen. Und wie viel darf er trinken?\nPflegerin Maria: Die Ärztin hat anderthalb Liter am Tag festgelegt. Dazu zählen auch Suppe, Kaffee und Joghurt. Und bitte möglichst wenig Salz.\nHerr Koch: Ohne Salz schmeckt doch nichts.\nPflegerin Maria: Das verstehe ich. Probieren Sie Kräuter, daran gewöhnt man sich schnell. Dann zu den Tabletten: Das Torasemid, die Wassertablette, nehmen Sie bitte morgens. Wenn Sie sie abends nehmen, müssen Sie nachts oft zur Toilette.\nFrau Koch: Ach so, das hat er zu Hause immer abends genommen.\nPflegerin Maria: Dann ab jetzt bitte morgens. Wenn Sie Atemnot im Liegen bekommen oder die Beine stark anschwellen, gehen Sie bitte sofort zum Arzt oder rufen den Notruf an.\nHerr Koch: Und wann muss ich zum Hausarzt?\nPflegerin Maria: Ihr Termin ist am Donnerstag um 10 Uhr. Bringen Sie bitte den Arztbrief und Ihr Gewichtstagebuch mit.",
  "time_minutes": 10,
  "max_plays": 1,
  "questions": [
    {"type": "mc", "prompt": "Wann soll sich Herr Koch wiegen?", "options": ["Abends vor dem Schlafen", "Morgens vor dem Frühstück", "Nach dem Mittagessen", "Einmal pro Woche"], "answer": 1},
    {"type": "gap", "prompt": "Herr Koch soll den Hausarzt anrufen, wenn er in drei Tagen mehr als ___ Kilo zunimmt.", "answer": "2", "alternatives": ["zwei"]},
    {"type": "mc", "prompt": "Wie viel darf Herr Koch pro Tag trinken?", "options": ["Einen Liter", "Anderthalb Liter", "Zwei Liter", "So viel er möchte"], "answer": 1},
    {"type": "mc", "prompt": "Was ändert sich bei der Einnahme von Torasemid?", "options": ["Er nimmt es jetzt morgens statt abends.", "Er nimmt es nicht mehr.", "Er nimmt die doppelte Dosis.", "Er nimmt es nur noch bei Atemnot."], "answer": 0},
    {"type": "mc", "prompt": "Bei welchem Zeichen soll Herr Koch sofort einen Arzt rufen?", "options": ["Bei Durst", "Bei Müdigkeit nach dem Essen", "Bei Atemnot im Liegen", "Bei leichtem Husten"], "answer": 2},
    {"type": "mc", "prompt": "Was soll Herr Koch zum Hausarzt mitbringen?", "options": ["Seine Tabletten", "Den Arztbrief und das Gewichtstagebuch", "Seine Ehefrau", "Eine Urinprobe"], "answer": 1}
  ],
  "audio_path": "/audio/pp2-hoeren-2.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000009107', '10000000-0000-4000-8000-000000000902', 'writing',
 'Schreiben: Pflegebericht mit Sturzereignis', 'Writing: nursing report including a fall', 7, true, $j${
  "intro_de": "Du hast 30 Minuten Zeit. Schreibe mindestens 150 Wörter.",
  "intro_en": "You have 30 minutes. Write at least 150 words.",
  "task_de": "Du arbeitest im Frühdienst auf einer kardiologischen Station. Schreibe mit den Notizen unten einen Pflegebericht über Herrn Hoffmann. Gehe auf alle Punkte ein. Beschreibe den Sturz genau und sachlich (Zeit, Ort, Umstände, Folgen). Schließe mit einer kurzen Information, was du der Ärztin gemeldet hast und was der Spätdienst beachten soll.",
  "task_en": "You work the early shift on a cardiology ward. Use the notes below to write a nursing report about Mr Hoffmann. Cover all points. Describe the fall precisely and objectively (time, place, circumstances, consequences). End with a short note on what you reported to the doctor and what the late shift should watch.",
  "text": "Notizen Frühdienst, 27.11. – Herr Peter Hoffmann, 79 J., Zimmer 9, Tag 3 bei dekompensierter Herzinsuffizienz; nimmt Apixaban\n\n07:00  Gewicht 82,4 kg (gestern 83,6 kg); Beinödeme bds. rückläufig; nachts 2 Kissen, keine Atemnot in Ruhe\n08:30  Furosemid 40 mg i. v. nach Anordnung; Ausscheidung bis 11 Uhr ca. 900 ml\n09:00  Frühstück vollständig; Trinkmenge bis 12 Uhr 500 ml (Ziel max. 1,5 l/Tag)\n10:15  Pat. allein ohne Klingeln ins Bad gegangen, im Bad gestürzt, auf dem Boden sitzend gefunden; Hausschuhe nicht an\n10:15  Pat. wach, orientiert; Platzwunde Stirn re. ca. 1 cm; RR 108/64 mmHg, P 92/min, BZ 134 mg/dl\n10:25  Dr. Krüger informiert, untersucht Pat.; Wunde mit Steri-Strips versorgt; Neurocheck stündlich; Sturzprotokoll ausgefüllt\n11:30  Pat. sagt: „Ich wollte niemandem zur Last fallen.“ Klingel erklärt, Bett niedrig, Nachtlicht an",
  "hints": ["Gewicht, Ödeme und Atmung", "Medikamente und Ausscheidung", "Ernährung und Trinkmenge", "Der Sturz: Zeit, Ort, Umstände, Folgen", "Maßnahmen nach dem Sturz und Gespräch mit dem Patienten", "Information an die Ärztin und Aufgaben für den Spätdienst"],
  "min_words": 150,
  "time_minutes": 30,
  "max_points": 20
}$j$::jsonb),

('20000000-0000-4000-8000-000000009108', '10000000-0000-4000-8000-000000000902', 'speaking',
 'Sprechen Teil 1: Ausbildung und Motivation', 'Speaking part 1: training and motivation', 8, true, $j${
  "intro_de": "Stell dir vor, du sitzt vor der Prüfungskommission. Du hast etwa eine Minute Vorbereitungszeit und sprichst dann frei.",
  "intro_en": "Imagine you are in front of the examiners. You have about one minute to prepare and then speak freely.",
  "task_de": "Erzähle von deiner Pflegeausbildung und davon, warum du in Deutschland in der Pflege arbeiten möchtest. Gehe auf die Fragen unten ein.",
  "task_en": "Talk about your nursing training and why you want to work in nursing in Germany. Answer the questions below.",
  "hints": ["Wo und wie lange hast du deine Ausbildung oder dein Studium gemacht?", "Welche Fächer oder Praxiseinsätze waren dir besonders wichtig?", "Warum möchtest du in Deutschland arbeiten?", "In welchem Bereich möchtest du später arbeiten und warum?"],
  "max_seconds": 150,
  "time_minutes": 5,
  "max_points": 10
}$j$::jsonb),

('20000000-0000-4000-8000-000000009109', '10000000-0000-4000-8000-000000000902', 'speaking',
 'Sprechen Teil 2: Patientin vor einer Herzkatheteruntersuchung', 'Speaking part 2: patient before a cardiac catheterisation', 9, true, $j${
  "intro_de": "Rollenspiel: Du sprichst mit einer Patientin. Sprich so, als würde sie vor dir sitzen. Stelle Fragen und erkläre verständlich.",
  "intro_en": "Role play: you talk to a patient. Speak as if she were sitting in front of you. Ask questions and explain clearly.",
  "task_de": "Frau Jansen (64 J.) bekommt morgen früh eine Herzkatheteruntersuchung über die Leiste. Sie hat Angst und möchte wissen, was auf sie zukommt. Führe das Gespräch: Erkläre die Vorbereitung und was nach der Untersuchung wichtig ist, gehe auf ihre Angst ein und frage, ob sie alles verstanden hat.",
  "task_en": "Mrs Jansen (64) is having a cardiac catheterisation via the groin tomorrow morning. She is afraid and wants to know what to expect. Explain the preparation and what matters afterwards, respond to her fear and check that she has understood everything.",
  "text": "Informationen:\n- Nüchtern ab 24 Uhr, Wasser bis 6 Uhr erlaubt\n- Metformin heute Abend nicht mehr einnehmen (Anordnung)\n- 7:00 Uhr: Leiste rechts rasieren, OP-Hemd, Schmuck ablegen\n- Untersuchung dauert ca. 30–60 Minuten, örtliche Betäubung, Patientin ist wach\n- Danach: Druckverband, 6 Stunden Bettruhe, Bein gestreckt lassen\n- Viel trinken wegen Kontrastmittel; sofort klingeln bei Blutung, Schmerzen oder kaltem Bein",
  "hints": ["Begrüßung, nach dem Befinden und den Sorgen fragen", "Verständnis zeigen und beruhigen", "Vorbereitung am Abend und am Morgen erklären", "Verhalten nach der Untersuchung erklären und begründen, Verständnis prüfen"],
  "max_seconds": 180,
  "time_minutes": 5,
  "max_points": 10
}$j$::jsonb),

('20000000-0000-4000-8000-000000009110', '10000000-0000-4000-8000-000000000902', 'speaking',
 'Sprechen Teil 3: Ärztin informieren (SBAR)', 'Speaking part 3: informing the doctor (SBAR)', 10, true, $j${
  "intro_de": "Du rufst die Stationsärztin an. Sprich strukturiert nach dem SBAR-Schema.",
  "intro_en": "You call the ward doctor. Speak in a structured way using SBAR.",
  "task_de": "Herr Hoffmann (siehe Teil Schreiben) ist um 13:30 Uhr beim Neurocheck auffällig. Rufe Dr. Krüger an, beschreibe die Situation und bitte um eine klare Anordnung.",
  "task_en": "At 1:30 pm Mr Hoffmann (see writing part) shows abnormal findings in the neuro check. Call Dr Krüger, describe the situation and ask for a clear order.",
  "text": "13:30 Uhr:\n- Pat. schläfrig, nur auf Ansprache wach, antwortet verlangsamt\n- Klagt über zunehmende Kopfschmerzen, hat einmal erbrochen\n- Pupillen: rechts weiter als links\n- RR 168/92 mmHg, P 58/min\n- Sturz um 10:15 Uhr mit Kopfanprall, nimmt Apixaban (letzte Gabe 8 Uhr)",
  "hints": ["S: Wer, welche Station, welcher Patient, welches Problem?", "B: Sturz, Kopfverletzung, Medikamente", "A: Neurologische Zeichen, Werte und deine Einschätzung", "R: Bitte um sofortiges Kommen / Anordnung, Anordnung wiederholen"],
  "max_seconds": 150,
  "time_minutes": 5,
  "max_points": 10
}$j$::jsonb),

-- ===================================================================================================
-- Probeprüfung 3 – Geriatrie / Neurologie
-- ===================================================================================================

('20000000-0000-4000-8000-000000009201', '10000000-0000-4000-8000-000000000903', 'reading',
 'Lesen Teil 1: Mitteilungen für das Pflegeteam', 'Reading part 1: notices for the nursing team', 1, true, $j${
  "intro_de": "Lies die fünf Mitteilungen. Welche Aussage passt zu welchem Text? Wähle jeweils die richtige Antwort.",
  "intro_en": "Read the five notices. Which statement matches which text? Choose the correct answer each time.",
  "text": "Text 1 – Aushang der Sicherheitsbeauftragten\nAm Freitag um 10 Uhr findet im Haus C eine Brandschutzübung statt. Der Alarm ist dann nicht echt. Bitte informieren Sie Ihre Patienten am Vortag, damit niemand erschrickt. Patienten werden bei der Übung nicht evakuiert.\n\nText 2 – Mitteilung der Küche\nAb nächster Woche werden die Mahlzeiten für den Folgetag nur noch über das Tablet bestellt. Die Bestellung muss bis 10 Uhr abgeschlossen sein. Für Patienten mit Schluckstörungen wählen Sie bitte die Kostform „passiert“.\n\nText 3 – Information der Hygiene\nAlle Patienten, die aus einem Pflegeheim aufgenommen werden, bekommen ab sofort einen MRSA-Abstrich von Nase und Rachen. Bis zum Ergebnis werden sie, wenn möglich, im Einzelzimmer untergebracht.\n\nText 4 – Nachricht der Personalabteilung\nAb Januar gibt es die Gehaltsabrechnung nur noch digital im Mitarbeiterportal. Ihr persönliches Passwort erhalten Sie per Post an Ihre Wohnadresse. Ein Ausdruck auf Papier ist dann nicht mehr möglich.\n\nText 5 – Notiz der Stationsleitung\nDienstplanwünsche für Februar tragen Sie bitte bis zum 10. Januar in das Wunschbuch ein. Pro Person sind höchstens drei Wünsche möglich. Wünsche für Urlaub stellen Sie bitte weiterhin schriftlich.",
  "time_minutes": 20,
  "questions": [
    {"type": "mc", "prompt": "Welcher Text informiert über eine Regel bei der Aufnahme von Patienten?", "options": ["Text 1", "Text 2", "Text 3", "Text 5"], "answer": 2},
    {"type": "mc", "prompt": "Text 1: Was sollen die Pflegekräfte tun?", "options": ["Alle Patienten evakuieren", "Die Patienten vorher über die Übung informieren", "Den Alarm selbst auslösen", "Die Station am Freitag schließen"], "answer": 1},
    {"type": "mc", "prompt": "Text 2: Was ist bei der Essensbestellung neu?", "options": ["Sie erfolgt über ein Tablet bis 10 Uhr.", "Sie erfolgt telefonisch.", "Patienten bestellen selbst.", "Es gibt keine passierte Kost mehr."], "answer": 0},
    {"type": "mc", "prompt": "Text 4: Wie bekommen die Mitarbeitenden ihr Passwort?", "options": ["Per E-Mail", "Von der Stationsleitung", "Im Mitarbeiterportal", "Per Post nach Hause"], "answer": 3},
    {"type": "mc", "prompt": "Text 5: Was gilt für Dienstplanwünsche?", "options": ["Man kann beliebig viele Wünsche eintragen.", "Urlaubswünsche kommen ins Wunschbuch.", "Man kann bis zum 10. Januar höchstens drei Wünsche eintragen.", "Wünsche sind für Februar nicht möglich."], "answer": 2}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009202', '10000000-0000-4000-8000-000000000903', 'reading',
 'Lesen Teil 2: Fachartikel Delir bei älteren Menschen', 'Reading part 2: article on delirium in older people', 2, true, $j${
  "intro_de": "Lies den Artikel aus einer Fachzeitschrift und beantworte die Fragen.",
  "intro_en": "Read the article from a professional journal and answer the questions.",
  "text": "Plötzlich verwirrt – das Delir erkennen\n\nEin Delir ist eine akute Verwirrtheit, die sich innerhalb von Stunden oder wenigen Tagen entwickelt. Typisch ist, dass die Symptome im Tagesverlauf schwanken: Am Vormittag wirkt der Patient vielleicht klar, am Abend ist er unruhig, erkennt seine Umgebung nicht mehr oder sieht Dinge, die nicht da sind. Darin unterscheidet sich das Delir von einer Demenz, die sich langsam über Monate und Jahre entwickelt.\n\nBesonders häufig tritt ein Delir bei älteren Menschen nach Operationen, bei Infektionen oder bei Flüssigkeitsmangel auf. Auch Schmerzen, Schlafmangel, neue Medikamente und eine fremde Umgebung können es auslösen. Menschen mit Demenz haben ein besonders hohes Risiko.\n\nNicht jedes Delir fällt auf. Neben der unruhigen Form gibt es eine stille Form: Die Patienten sind ungewöhnlich schläfrig, ziehen sich zurück und sprechen wenig. Diese Form wird oft übersehen oder für Müdigkeit gehalten, ist aber genauso gefährlich.\n\nPflegekräfte spielen bei der Vorbeugung eine wichtige Rolle. Hilfreich sind eine Uhr und ein Kalender im Zimmer, Brille und Hörgerät, ausreichendes Trinken, Bewegung am Tag und ein ruhiger Schlaf in der Nacht. Angehörige sollten ermutigt werden, den Patienten zu besuchen und vertraute Gegenstände mitzubringen.\n\nBeruhigungsmittel sollten nur in Ausnahmefällen gegeben werden, weil sie ein Delir verstärken können. Wichtig ist, die Ursache zu finden und zu behandeln. Wird ein Delir früh erkannt, bilden sich die Symptome meist zurück. Bleibt es unbehandelt, steigt das Risiko für Stürze, Pflegebedürftigkeit und Tod.",
  "time_minutes": 25,
  "questions": [
    {"type": "mc", "prompt": "Was ist typisch für ein Delir?", "options": ["Es entwickelt sich langsam über Jahre.", "Die Symptome schwanken im Tagesverlauf.", "Es tritt nur bei jungen Menschen auf.", "Die Patienten sind immer aggressiv."], "answer": 1},
    {"type": "mc", "prompt": "Was unterscheidet ein Delir von einer Demenz?", "options": ["Ein Delir entsteht plötzlich, eine Demenz langsam.", "Eine Demenz geht immer schnell vorbei.", "Bei einem Delir gibt es keine Verwirrtheit.", "Es gibt keinen Unterschied."], "answer": 0},
    {"type": "mc", "prompt": "Welcher Auslöser wird im Text NICHT genannt?", "options": ["Flüssigkeitsmangel", "Schlafmangel", "Eine fremde Umgebung", "Zu viel Bewegung"], "answer": 3},
    {"type": "mc", "prompt": "Warum ist die stille Form des Delirs gefährlich?", "options": ["Sie ist ansteckend.", "Sie wird oft für Müdigkeit gehalten und übersehen.", "Sie führt immer zu Aggression.", "Sie kann nicht behandelt werden."], "answer": 1},
    {"type": "mc", "prompt": "Welche Maßnahme kann einem Delir vorbeugen?", "options": ["Besuche verbieten", "Den Patienten tagsüber schlafen lassen", "Uhr, Kalender, Brille und Hörgerät", "Regelmäßig Beruhigungsmittel geben"], "answer": 2},
    {"type": "mc", "prompt": "Was sagt der Text über Beruhigungsmittel?", "options": ["Sie heilen ein Delir.", "Sie sollen nur in Ausnahmefällen gegeben werden.", "Sie sollen jeden Abend gegeben werden.", "Sie verhindern Stürze."], "answer": 1}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009203', '10000000-0000-4000-8000-000000000903', 'reading',
 'Lesen Teil 3: Hilfen nach der Entlassung', 'Reading part 3: support after discharge', 3, true, $j${
  "intro_de": "Lies die Angebote A bis F. Welches Angebot passt zu welcher Situation?",
  "intro_en": "Read offers A to F. Which offer matches which situation?",
  "text": "A – Hausnotruf: Ein Knopf am Handgelenk oder als Kette. Im Notfall drücken, die Zentrale meldet sich sofort und schickt Hilfe. Rund um die Uhr.\n\nB – Essen auf Rädern: Warme Mahlzeiten werden täglich nach Hause geliefert, auch Diabetes- und passierte Kost. Bestellung wöchentlich.\n\nC – Tagespflege „Lindenhof“: Betreuung von älteren Menschen tagsüber, Mo–Fr 8–16 Uhr, mit Fahrdienst. Abends und am Wochenende sind die Gäste zu Hause.\n\nD – Selbsthilfegruppe Schlaganfall: Treffen für Betroffene und Angehörige jeden ersten Montag im Monat, 18 Uhr, im Gemeindehaus.\n\nE – Pflegeberatung der Pflegekasse: Kostenlose Beratung zu Pflegegrad, Leistungen und Hilfsmitteln, auch als Hausbesuch.\n\nF – Ambulanter Hospizdienst: Ehrenamtliche begleiten schwerkranke Menschen und ihre Familien in der letzten Lebensphase zu Hause.",
  "time_minutes": 15,
  "questions": [
    {"type": "mc", "prompt": "Ein Patient lebt allein und hat Angst, dass er nachts stürzt und niemand es merkt.", "options": ["A", "B", "C", "E"], "answer": 0},
    {"type": "mc", "prompt": "Die Tochter einer Patientin arbeitet tagsüber. Ihre Mutter soll tagsüber betreut werden, abends aber zu Hause sein.", "options": ["A", "C", "D", "F"], "answer": 1},
    {"type": "mc", "prompt": "Ein Patient kann nach dem Schlaganfall nicht mehr selbst kochen.", "options": ["B", "C", "D", "E"], "answer": 0},
    {"type": "mc", "prompt": "Die Ehefrau eines Schlaganfallpatienten möchte sich mit anderen Angehörigen austauschen.", "options": ["A", "C", "D", "E"], "answer": 2},
    {"type": "mc", "prompt": "Ein Sohn möchte wissen, ob seine Mutter einen Pflegegrad bekommen kann und welche Leistungen es gibt.", "options": ["B", "D", "E", "F"], "answer": 2}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009204', '10000000-0000-4000-8000-000000000903', 'quiz',
 'Sprachbausteine: E-Mail an das Pflegeheim', 'Language elements: email to the nursing home', 4, true, $j${
  "intro_de": "Lies die E-Mail. Welches Wort passt in die Lücke? Wähle für jede Lücke (1) bis (10) die richtige Lösung.",
  "intro_en": "Read the email. Which word fits the gap? Choose the correct answer for each gap (1) to (10).",
  "text": "Sehr geehrte Damen und Herren,\n\nIhre Bewohnerin Frau Erna Mayer wird morgen gegen 11 Uhr aus unserem Krankenhaus zu Ihnen (1) verlegt. Sie war wegen einer Lungenentzündung zehn Tage bei uns.\n\nFrau Mayer hat sich gut erholt, (2) ist sie noch sehr schwach. Sie kann mit dem Rollator kurze Strecken gehen, (3) sie braucht dabei Begleitung. Bitte achten Sie darauf, dass sie genug trinkt, (4) sie trinkt von sich aus sehr wenig.\n\nDas Antibiotikum muss sie noch drei Tage (5). Die Tabletten für diese Zeit geben wir ihr mit. Alle weiteren Informationen finden Sie im Pflegeüberleitungsbogen, (6) wir Ihnen per Fax geschickt haben.\n\nAm Steißbein hat Frau Mayer eine leichte Rötung. Sie lässt sich noch wegdrücken, sollte aber regelmäßig (7) werden.\n\nFrau Mayers Sohn ist über die Verlegung informiert. Er möchte, (8) Sie ihn nach der Ankunft kurz anrufen.\n\nFalls Sie noch Fragen haben, erreichen Sie mich (9) Station 4B unter der Durchwahl 2318.\n\nMit freundlichen Grüßen\nPriya Nair, Pflegefachkraft\n\nPS: Die Brille von Frau Mayer ist leider noch nicht wieder (10). Wir schicken sie nach, sobald wir sie gefunden haben.",
  "time_minutes": 15,
  "questions": [
    {"type": "mc", "prompt": "(1)", "options": ["zurück", "zuvor", "nach"], "answer": 0},
    {"type": "mc", "prompt": "(2)", "options": ["denn", "trotzdem", "weil"], "answer": 1},
    {"type": "mc", "prompt": "(3)", "options": ["aber", "oder", "sondern"], "answer": 0},
    {"type": "mc", "prompt": "(4)", "options": ["deshalb", "obwohl", "denn"], "answer": 2},
    {"type": "mc", "prompt": "(5)", "options": ["nehmen", "einnehmen", "genommen"], "answer": 1},
    {"type": "mc", "prompt": "(6)", "options": ["der", "den", "dem"], "answer": 1},
    {"type": "mc", "prompt": "(7)", "options": ["kontrolliert", "kontrollieren", "kontrolliere"], "answer": 0},
    {"type": "mc", "prompt": "(8)", "options": ["ob", "dass", "wenn"], "answer": 1},
    {"type": "mc", "prompt": "(9)", "options": ["auf", "in", "bei"], "answer": 0},
    {"type": "mc", "prompt": "(10)", "options": ["aufgetaucht", "aufgetaucht ist", "auftauchen"], "answer": 0}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000009205', '10000000-0000-4000-8000-000000000903', 'listening',
 'Hören Teil 1: Anrufe auf der Station', 'Listening part 1: calls to the ward', 5, true, $j${
  "intro_de": "Du hörst drei Nachrichten auf dem Anrufbeantworter der Station. Du hörst den Text zweimal. Beantworte die Fragen.",
  "intro_en": "You will hear three messages on the ward's answering machine. You hear the text twice. Answer the questions.",
  "transcript": "Ansage: Nachricht eins.\nFrau Petersen: Guten Tag, hier ist Petersen, Pflegeheim Sonnenhof. Unser Bewohner Herr Albert Mayer soll morgen zu uns zurückkommen. Wir müssen wissen, um wie viel Uhr er ankommt und ob er neue Medikamente bekommt. Bitte rufen Sie mich bis 16 Uhr zurück, unter 08161 4455.\nAnsage: Nachricht zwei.\nFrau Lehmann: Hallo, Lehmann, Logopädie. Die Schluckuntersuchung bei Frau Krause, Zimmer 3, mache ich morgen um 10 Uhr. Bis dahin bitte nur angedickte Getränke und passierte Kost. Und bitte die Zahnprothese bereitlegen, die brauche ich für die Untersuchung.\nAnsage: Nachricht drei.\nPfleger Jan: Hi, hier ist Jan. Mein Sohn hat hohes Fieber, ich kann heute Nacht leider nicht zum Nachtdienst kommen. Ich habe schon Svenja gefragt, sie würde für mich einspringen. Ich übernehme dafür ihren Frühdienst am Samstag. Bitte gebt der Stationsleitung Bescheid.",
  "time_minutes": 10,
  "max_plays": 2,
  "questions": [
    {"type": "mc", "prompt": "Nachricht 1: Was möchte das Pflegeheim wissen?", "options": ["Die Ankunftszeit und neue Medikamente", "Die Diagnose und den Arztbrief", "Ob Herr Mayer noch länger bleibt", "Wer den Transport bezahlt"], "answer": 0},
    {"type": "gap", "prompt": "Nachricht 1: Frau Petersen möchte bis ___ Uhr einen Rückruf.", "answer": "16", "alternatives": ["16:00", "sechzehn", "16 Uhr"]},
    {"type": "mc", "prompt": "Nachricht 2: Was darf Frau Krause bis zur Untersuchung trinken?", "options": ["Nichts", "Nur Wasser", "Nur angedickte Getränke", "Alles, was sie möchte"], "answer": 2},
    {"type": "mc", "prompt": "Nachricht 2: Was soll für die Untersuchung bereitliegen?", "options": ["Die Brille", "Die Zahnprothese", "Das Hörgerät", "Der Medikamentenplan"], "answer": 1},
    {"type": "mc", "prompt": "Nachricht 3: Was schlägt Jan vor?", "options": ["Er kommt später zum Dienst.", "Der Nachtdienst fällt aus.", "Svenja übernimmt seinen Nachtdienst, er ihren Frühdienst.", "Die Stationsleitung soll den Dienst übernehmen."], "answer": 2}
  ],
  "audio_path": "/audio/pp3-hoeren-1.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000009206', '10000000-0000-4000-8000-000000000903', 'listening',
 'Hören Teil 2: Aufnahmegespräch mit einer Angehörigen', 'Listening part 2: admission talk with a relative', 6, true, $j${
  "intro_de": "Du hörst ein Gespräch zwischen einer Pflegefachkraft und der Tochter einer Patientin mit Demenz bei der Aufnahme. Du hörst das Gespräch nur einmal. Lies zuerst die Fragen.",
  "intro_en": "You will hear a conversation between a nurse and the daughter of a patient with dementia at admission. You hear it only once. Read the questions first.",
  "transcript": "Pflegerin Lena: Guten Tag, Frau Schuster. Ich bin Lena, ich betreue heute Ihre Mutter. Ich habe ein paar Fragen, damit wir Ihre Mutter gut kennenlernen. Haben Sie kurz Zeit?\nFrau Schuster: Ja, natürlich. Meine Mutter ist ja seit drei Jahren dement, sie kann vieles nicht mehr selbst erzählen.\nPflegerin Lena: Wie sieht ein normaler Tag bei Ihrer Mutter aus?\nFrau Schuster: Sie lebt bei mir. Morgens ist sie meistens gut gelaunt. Aber am späten Nachmittag wird sie oft unruhig und will nach Hause, obwohl sie zu Hause ist. Dann hilft es, wenn man alte Schlager spielt. Die singt sie mit.\nPflegerin Lena: Das ist ein guter Hinweis. Und wie ist es mit Essen und Trinken?\nFrau Schuster: Essen geht gut, sie isst gern süß. Aber sie trinkt viel zu wenig. Wasser mag sie nicht. Warmen Tee mit Honig trinkt sie, wenn man ihr die Tasse direkt in die Hand gibt.\nPflegerin Lena: Hat Ihre Mutter Hilfsmittel?\nFrau Schuster: Eine Brille und ein Hörgerät, nur links. Das Hörgerät habe ich dabei. Ohne das versteht sie fast nichts, und dann wird sie ängstlich.\nPflegerin Lena: Gut, dass Sie es mitgebracht haben. Gibt es eine Vorsorgevollmacht?\nFrau Schuster: Ja, ich habe eine Vorsorgevollmacht. Ich bringe Ihnen morgen eine Kopie mit.\nPflegerin Lena: Prima. Und wie möchte Ihre Mutter angesprochen werden?\nFrau Schuster: Mit Frau Schuster. Sie mag es nicht, wenn Fremde sie duzen.",
  "time_minutes": 10,
  "max_plays": 1,
  "questions": [
    {"type": "mc", "prompt": "Wann wird die Mutter oft unruhig?", "options": ["Am frühen Morgen", "Mittags nach dem Essen", "Am späten Nachmittag", "Mitten in der Nacht"], "answer": 2},
    {"type": "mc", "prompt": "Was hilft, wenn die Mutter unruhig ist?", "options": ["Fernsehen", "Alte Schlager", "Ein Spaziergang", "Ein Beruhigungsmittel"], "answer": 1},
    {"type": "mc", "prompt": "Was trinkt die Mutter gern?", "options": ["Wasser", "Kaffee", "Saft", "Warmen Tee mit Honig"], "answer": 3},
    {"type": "gap", "prompt": "Die Mutter trägt ein Hörgerät nur auf der ___ Seite.", "answer": "linken", "alternatives": ["links", "linke"]},
    {"type": "mc", "prompt": "Was bringt die Tochter morgen mit?", "options": ["Eine Kopie der Vorsorgevollmacht", "Die Brille", "Fotos von der Familie", "Den Medikamentenplan"], "answer": 0},
    {"type": "mc", "prompt": "Wie möchte die Mutter angesprochen werden?", "options": ["Mit dem Vornamen", "Mit „Oma“", "Mit „Frau Schuster“", "Das ist ihr egal"], "answer": 2}
  ],
  "audio_path": "/audio/pp3-hoeren-2.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000009207', '10000000-0000-4000-8000-000000000903', 'writing',
 'Schreiben: Pflegebericht Nachtdienst nach Schlaganfall', 'Writing: night shift report after a stroke', 7, true, $j${
  "intro_de": "Du hast 30 Minuten Zeit. Schreibe mindestens 150 Wörter.",
  "intro_en": "You have 30 minutes. Write at least 150 words.",
  "task_de": "Du arbeitest im Nachtdienst auf einer geriatrischen Station. Schreibe mit den Notizen unten einen Pflegebericht über Frau Wolf. Gehe auf alle Punkte ein. Schreibe sachlich und in ganzen Sätzen. Schließe mit einer kurzen Information, was du dem Dienstarzt gemeldet hast und was der Frühdienst beachten soll.",
  "task_en": "You work the night shift on a geriatric ward. Use the notes below to write a nursing report about Mrs Wolf. Cover all points. Write objectively in full sentences. End with a short note on what you reported to the doctor on duty and what the early shift should watch.",
  "text": "Notizen Nachtdienst, 25./26.11. – Frau Hildegard Wolf, 86 J., Zimmer 6, Tag 5 nach Schlaganfall, Hemiparese links, Schluckstörung (nur angedickte Getränke)\n\n22:00  Pat. unruhig, ruft nach ihrem Mann (verstorben), will nach Hause; Gespräch, Licht gedimmt, Foto der Familie gezeigt → ruhiger\n23:30  RR 148/82 mmHg, P 84/min, SpO2 96 %, Temp. 37,2 °C\n01:00  Lagerung 30° rechts; Haut intakt\n02:15  Pat. hustet stark beim Trinken: Wasserflasche auf dem Nachttisch (vom Besuch), nicht angedickt; SpO2 91 % → Oberkörper hoch, abgesaugt → nach 10 Min. 95 %\n02:20  Wasserflasche entfernt; Dienstarzt Dr. Yıldız informiert → Kontrolle Vitalzeichen 2-stündlich\n03:30  Einnässen, Intimpflege; Gesäß gerötet, Rötung wegdrückbar\n05:00  Temp. 37,9 °C, Atmung leicht rasselnd, AF 22/min",
  "hints": ["Unruhe und Orientierung", "Vitalzeichen im Verlauf", "Lagerung und Hautzustand", "Hustenanfall beim Trinken: Ursache, Maßnahmen, Ergebnis", "Ausscheidung", "Information an den Arzt und Aufgaben für den Frühdienst (z. B. Angehörige informieren)"],
  "min_words": 150,
  "time_minutes": 30,
  "max_points": 20
}$j$::jsonb),

('20000000-0000-4000-8000-000000009208', '10000000-0000-4000-8000-000000000903', 'speaking',
 'Sprechen Teil 1: Teamarbeit und schwierige Situationen', 'Speaking part 1: teamwork and difficult situations', 8, true, $j${
  "intro_de": "Stell dir vor, du sitzt vor der Prüfungskommission. Du hast etwa eine Minute Vorbereitungszeit und sprichst dann frei.",
  "intro_en": "Imagine you are in front of the examiners. You have about one minute to prepare and then speak freely.",
  "task_de": "Erzähle von einer schwierigen Situation in deinem Berufsalltag und wie du im Team damit umgegangen bist. Gehe auf die Fragen unten ein.",
  "task_en": "Talk about a difficult situation in your working life and how you dealt with it as a team. Answer the questions below.",
  "hints": ["Was ist passiert? Beschreibe die Situation kurz.", "Was hast du getan, und wer hat dir geholfen?", "Was hast du aus der Situation gelernt?", "Was ist für dich gute Zusammenarbeit im Team?"],
  "max_seconds": 150,
  "time_minutes": 5,
  "max_points": 10
}$j$::jsonb),

('20000000-0000-4000-8000-000000009209', '10000000-0000-4000-8000-000000000903', 'speaking',
 'Sprechen Teil 2: Gespräch mit einem besorgten Angehörigen', 'Speaking part 2: conversation with a worried relative', 9, true, $j${
  "intro_de": "Rollenspiel: Du sprichst mit einem Angehörigen. Sprich so, als würde er vor dir stehen. Bleib freundlich, höre zu und erkläre verständlich.",
  "intro_en": "Role play: you talk to a relative. Speak as if he were standing in front of you. Stay friendly, listen and explain clearly.",
  "task_de": "Herr Wolf, der Sohn von Frau Wolf (siehe Teil Schreiben), ist verärgert. Er sagt: „Meine Mutter hat Durst, und Sie geben ihr nur diesen Pudding zu trinken! Ich habe ihr gestern Wasser mitgebracht, und das haben Sie weggenommen.“ Führe das Gespräch: Gehe auf seinen Ärger ein, erkläre die Schluckstörung und warum die Getränke angedickt werden, und sage, wie er seine Mutter unterstützen kann.",
  "task_en": "Mr Wolf, Mrs Wolf's son (see writing part), is upset. He says: “My mother is thirsty and you only give her this pudding to drink! I brought her water yesterday and you took it away.” Respond to his anger, explain the swallowing disorder and why drinks are thickened, and tell him how he can support his mother.",
  "text": "Informationen:\n- Schluckstörung nach Schlaganfall: Flüssigkeit kann in die Lunge gelangen (Aspiration) → Gefahr einer Lungenentzündung\n- Heute Nacht: starker Hustenanfall nach Wasser, Sauerstoffsättigung gesunken\n- Angedickte Getränke: gleiche Menge Flüssigkeit, nur langsamer im Mund\n- Logopädie übt täglich mit der Patientin, Kontrolle in einigen Tagen\n- Angehörige können helfen: aufrecht sitzen lassen, langsam reichen, Mundpflege, Lieblingsgetränke mitbringen (werden angedickt)",
  "hints": ["Ärger ernst nehmen, ruhig bleiben", "Schluckstörung und Gefahr einfach erklären", "Von der Nacht berichten, ohne Vorwürfe", "Konkrete Möglichkeiten zur Unterstützung nennen, nach Fragen fragen"],
  "max_seconds": 180,
  "time_minutes": 5,
  "max_points": 10
}$j$::jsonb),

('20000000-0000-4000-8000-000000009210', '10000000-0000-4000-8000-000000000903', 'speaking',
 'Sprechen Teil 3: Dienstarzt informieren (SBAR)', 'Speaking part 3: informing the doctor on duty (SBAR)', 10, true, $j${
  "intro_de": "Du rufst den Dienstarzt an. Sprich strukturiert nach dem SBAR-Schema.",
  "intro_en": "You call the doctor on duty. Speak in a structured way using SBAR.",
  "task_de": "Bei Frau Wolf (siehe Teil Schreiben) hat sich der Zustand um 6 Uhr verschlechtert. Rufe Dr. Yıldız an, beschreibe die Situation und bitte um eine klare Anordnung.",
  "task_en": "At 6 am Mrs Wolf's condition (see writing part) has worsened. Call Dr Yıldız, describe the situation and ask for a clear order.",
  "text": "06:00 Uhr:\n- Temp. 38,6 °C, AF 26/min, Atmung rasselnd\n- SpO2 89 % ohne Sauerstoff\n- RR 132/74 mmHg, P 104/min\n- Pat. schläfrig, aber erweckbar\n- Hustenanfall nach Wasser um 2:15 Uhr (Verdacht auf Aspiration)",
  "hints": ["S: Wer, welche Station, welche Patientin, welches Problem?", "B: Schlaganfall, Schluckstörung, Ereignis in der Nacht", "A: Werte und deine Einschätzung (Verdacht auf Aspirationspneumonie)", "R: Bitte um Kommen / Anordnung (z. B. Sauerstoff, Labor, Röntgen), Anordnung wiederholen"],
  "max_seconds": 150,
  "time_minutes": 5,
  "max_points": 10
}$j$::jsonb)

on conflict (id) do update set module_id = excluded.module_id, kind = excluded.kind, title_de = excluded.title_de,
  title_en = excluded.title_en, sort = excluded.sort, published = excluded.published, content = excluded.content;
