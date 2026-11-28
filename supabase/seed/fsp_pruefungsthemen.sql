-- Weitere prüfungsrelevante Themen (Pflege B2), Module 9–15:
-- Pflegeprozess und Pflegeplanung, Medikamentenmanagement, Schmerzmanagement, Expertenstandards,
-- Ethik/Recht/Schweigepflicht, Beschwerden und Deeskalation, Hörtraining Umgangssprache und schnelles Sprechen.
-- Kann mehrfach ausgeführt werden (bestehende Einträge mit diesen IDs werden überschrieben).
-- Hörtexte und Dialoge haben fertige Audiodateien in public/audio (erzeugt mit scripts/generate-audio.py).

insert into fsp.modules (id, slug, title_de, title_en, description_de, description_en, sort, published) values
('10000000-0000-4000-8000-000000000009', 'pflegeprozess', 'Pflegeprozess und Pflegeplanung', 'Nursing process and care planning',
 'Die Schritte des Pflegeprozesses kennen, Probleme und Ressourcen benennen, Ziele messbar formulieren und Maßnahmen planen.',
 'Know the steps of the nursing process, name problems and resources, write measurable goals and plan interventions.', 9, true),
('10000000-0000-4000-8000-000000000010', 'medikamentenmanagement', 'Medikamentenmanagement', 'Medication management',
 'Medikamente sicher richten und verabreichen (6-R-Regel), bei Unklarheiten nachfragen und Nebenwirkungen verständlich erklären.',
 'Prepare and give medication safely (6 rights), ask when something is unclear and explain side effects in plain language.', 10, true),
('10000000-0000-4000-8000-000000000011', 'schmerzmanagement', 'Schmerzmanagement', 'Pain management',
 'Schmerzen mit Skalen einschätzen, genau beschreiben, Maßnahmen planen und den Verlauf dokumentieren.',
 'Assess pain with scales, describe it precisely, plan measures and document the course.', 11, true),
('10000000-0000-4000-8000-000000000012', 'expertenstandards', 'Expertenstandards: Sturz, Dekubitus, Ernährung, Kontinenz', 'Expert standards: falls, pressure ulcers, nutrition, continence',
 'Risiken erkennen und Prophylaxen nach den Expertenstandards des DNQP planen, erklären und dokumentieren.',
 'Recognise risks and plan, explain and document prevention according to the DNQP expert standards.', 12, true),
('10000000-0000-4000-8000-000000000013', 'ethik-recht', 'Ethik, Recht und Schweigepflicht', 'Ethics, law and confidentiality',
 'Schweigepflicht, freiheitsentziehende Maßnahmen, Patientenverfügung und Vorsorgevollmacht – sicher erklären und richtig handeln.',
 'Confidentiality, restraints, advance directives and power of attorney – explain them confidently and act correctly.', 13, true),
('10000000-0000-4000-8000-000000000014', 'schwierige-gespraeche', 'Beschwerden und schwierige Gespräche', 'Complaints and difficult conversations',
 'Ruhig bleiben, aktiv zuhören, deeskalieren und Lösungen anbieten – bei Beschwerden, Ärger und Aggression.',
 'Stay calm, listen actively, de-escalate and offer solutions – with complaints, anger and aggression.', 14, true),
('10000000-0000-4000-8000-000000000015', 'hoertraining-alltag', 'Hörtraining: Umgangssprache und schnelles Sprechen', 'Listening: colloquial and fast speech',
 'Patienten, Angehörige und Kollegen verstehen, auch wenn sie schnell, umgangssprachlich oder mit regionalen Wörtern sprechen – und gezielt nachfragen.',
 'Understand patients, relatives and colleagues even when they speak fast, colloquially or with regional words – and ask back.', 15, true)
on conflict (id) do update set slug = excluded.slug, title_de = excluded.title_de, title_en = excluded.title_en,
  description_de = excluded.description_de, description_en = excluded.description_en, sort = excluded.sort, published = excluded.published;

insert into fsp.lessons (id, module_id, kind, title_de, title_en, sort, published, content) values

-- Modul 9: Pflegeprozess und Pflegeplanung --------------------------------------
('20000000-0000-4000-8000-000000000901', '10000000-0000-4000-8000-000000000009', 'vocabulary',
 'Wortschatz: Pflegeprozess', 'Vocabulary: nursing process', 1, true, $j${
  "intro_de": "Diese Begriffe brauchst du, wenn du eine Pflegeplanung liest, schreibst oder im Team besprichst.",
  "intro_en": "You need these terms to read, write or discuss a care plan in the team.",
  "items": [
    {"article": "der", "term": "Pflegeprozess", "plural": "die Pflegeprozesse", "en": "nursing process", "example": "Der Pflegeprozess ist ein Regelkreis: Nach der Evaluation beginnt er von vorn."},
    {"article": "die", "term": "Informationssammlung", "plural": "die Informationssammlungen", "en": "data collection / assessment", "example": "Die Informationssammlung beginnt mit dem Aufnahmegespräch."},
    {"article": "die", "term": "Strukturierte Informationssammlung (SIS)", "plural": "", "en": "structured information collection (SIS)", "example": "In der Altenpflege wird die SIS bei der Aufnahme ausgefüllt."},
    {"article": "das", "term": "Pflegeproblem", "plural": "die Pflegeprobleme", "en": "nursing problem", "example": "Pflegeproblem: Frau Abel kann sich wegen Schmerzen nicht selbst waschen."},
    {"article": "die", "term": "Pflegediagnose", "plural": "die Pflegediagnosen", "en": "nursing diagnosis", "example": "Die Pflegediagnose lautet: Sturzgefahr."},
    {"article": "die", "term": "Ressource", "plural": "die Ressourcen", "en": "resource / ability", "example": "Ressource: Sie kann Gesicht und Oberkörper selbst waschen."},
    {"article": "das", "term": "Pflegeziel", "plural": "die Pflegeziele", "en": "care goal", "example": "Das Pflegeziel muss realistisch und überprüfbar sein."},
    {"article": "das", "term": "Nahziel", "plural": "die Nahziele", "en": "short-term goal", "example": "Nahziel: Herr Kraus geht in drei Tagen mit dem Rollator bis zum Bad."},
    {"article": "das", "term": "Fernziel", "plural": "die Fernziele", "en": "long-term goal", "example": "Fernziel: Herr Kraus kann nach Hause entlassen werden."},
    {"article": "die", "term": "Pflegemaßnahme", "plural": "die Pflegemaßnahmen", "en": "nursing intervention", "example": "Jede Pflegemaßnahme beschreibt: Wer macht was, wann, wie oft?"},
    {"article": "die", "term": "Evaluation", "plural": "die Evaluationen", "en": "evaluation", "example": "Bei der Evaluation prüfen wir, ob das Ziel erreicht wurde."},
    {"article": "die", "term": "aktivierende Pflege", "plural": "", "en": "activating care", "example": "Bei der aktivierenden Pflege macht die Patientin so viel wie möglich selbst."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000000902', '10000000-0000-4000-8000-000000000009', 'reading',
 'Lesen: Der Pflegeprozess in sechs Schritten', 'Reading: the six steps of the nursing process', 2, true, $j${
  "intro_de": "Lies den Text aus einem Lehrbuch und beantworte die Fragen.",
  "intro_en": "Read the textbook text and answer the questions.",
  "text": "Der Pflegeprozess\n\nPflege soll geplant, nachvollziehbar und überprüfbar sein. Deshalb arbeiten Pflegefachkräfte mit dem Pflegeprozess. In Deutschland wird oft das Modell mit sechs Schritten nach Fiechter und Meier verwendet.\n\n1. Informationssammlung: Die Pflegekraft sammelt Informationen über den Menschen – im Gespräch mit ihm und den Angehörigen, durch Beobachtung, aus Arztbriefen und mit Einschätzungsinstrumenten.\n\n2. Probleme und Ressourcen erkennen: Was kann der Mensch nicht mehr allein? Was kann er noch selbst? Ressourcen sind wichtig, denn die Pflege soll Fähigkeiten erhalten und fördern.\n\n3. Pflegeziele festlegen: Ziele werden aus Sicht des Patienten formuliert, zum Beispiel: „Frau Abel trinkt täglich mindestens 1,5 Liter.“ Gute Ziele sind konkret, messbar, erreichbar und haben einen Termin. Man unterscheidet Nahziele und Fernziele.\n\n4. Pflegemaßnahmen planen: Die Maßnahmen beschreiben genau, was gemacht wird, wie oft, wann und von wem. Beispiel: „Getränke nach Wunsch anbieten, mindestens stündlich von 8 bis 20 Uhr, Trinkprotokoll führen.“\n\n5. Durchführung: Die geplanten Maßnahmen werden umgesetzt und im Pflegebericht dokumentiert.\n\n6. Evaluation: Zum festgelegten Termin prüft die Pflegekraft, ob das Ziel erreicht wurde. Wenn nicht, werden Ziele oder Maßnahmen angepasst. Damit beginnt der Kreislauf von vorn.\n\nIn der stationären Langzeitpflege wird heute häufig das Strukturmodell mit der Strukturierten Informationssammlung (SIS) genutzt. Es hat nur vier Schritte, folgt aber derselben Logik.",
  "questions": [
    {"type": "mc", "prompt": "Warum ist es wichtig, Ressourcen zu erkennen?", "options": ["Damit die Pflege schneller geht.", "Damit Fähigkeiten erhalten und gefördert werden.", "Weil die Krankenkasse das verlangt.", "Damit die Angehörigen weniger helfen müssen."], "answer": 1},
    {"type": "mc", "prompt": "Welches Ziel ist richtig formuliert?", "options": ["„Die Pflegekraft bietet Getränke an.“", "„Frau Abel soll mehr trinken.“", "„Frau Abel trinkt täglich mindestens 1,5 Liter.“", "„Trinkprotokoll führen.“"], "answer": 2, "explanation": "Ziele werden aus Sicht des Patienten formuliert und sind messbar. „Getränke anbieten“ und „Trinkprotokoll führen“ sind Maßnahmen."},
    {"type": "gap", "prompt": "Im sechsten Schritt, der ___, prüft man, ob das Ziel erreicht wurde.", "answer": "Evaluation", "alternatives": ["Auswertung"]},
    {"type": "mc", "prompt": "Was passiert, wenn ein Ziel nicht erreicht wurde?", "options": ["Die Pflegeplanung wird beendet.", "Ziele oder Maßnahmen werden angepasst.", "Der Arzt schreibt ein neues Ziel.", "Nichts, man wartet weiter."], "answer": 1},
    {"type": "gap", "prompt": "In der Langzeitpflege nutzt man oft das Strukturmodell mit der ___ (Abkürzung).", "answer": "SIS"},
    {"type": "mc", "prompt": "Was gehört NICHT zur Informationssammlung?", "options": ["Gespräch mit Angehörigen", "Arztbriefe lesen", "Beobachtung", "Maßnahmen durchführen"], "answer": 3}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000000903', '10000000-0000-4000-8000-000000000009', 'dialogue',
 'Dialog: Pflegeplanung im Team besprechen', 'Dialogue: discussing a care plan in the team', 3, true, $j${
  "intro_de": "Praxisanleiterin Frau Roth bespricht mit Pflegefachmann Ahmed die Pflegeplanung für einen neuen Patienten.",
  "intro_en": "Practice instructor Ms Roth discusses the care plan for a new patient with nurse Ahmed.",
  "lines": [
    {"speaker": "Frau Roth", "text": "Ahmed, du hast Herrn Kraus gestern aufgenommen. Welche Pflegeprobleme hast du festgestellt?"},
    {"speaker": "Ahmed", "text": "Herr Kraus ist 79 Jahre alt und hatte vor einer Woche eine Hüft-OP. Er kann nur mit Hilfe aufstehen und ist dabei unsicher. Deshalb besteht eine erhöhte Sturzgefahr."},
    {"speaker": "Frau Roth", "text": "Gut. Und welche Ressourcen hat er?"},
    {"speaker": "Ahmed", "text": "Er ist orientiert, sehr motiviert und kann den Oberkörper selbst waschen. Mit dem Rollator schafft er schon ein paar Schritte."},
    {"speaker": "Frau Roth", "text": "Wie lautet dein Nahziel?"},
    {"speaker": "Ahmed", "text": "Herr Kraus geht bis Freitag mit dem Rollator und einer Pflegekraft sicher bis zum Bad."},
    {"speaker": "Frau Roth", "text": "Das ist konkret und hat einen Termin. Sehr gut. Welche Maßnahmen planst du?"},
    {"speaker": "Ahmed", "text": "Dreimal täglich Gehtraining mit dem Rollator, in Absprache mit der Physiotherapie. Feste Schuhe, die Klingel in Reichweite und nachts ein Nachtlicht."},
    {"speaker": "Frau Roth", "text": "Und wann evaluierst du?"},
    {"speaker": "Ahmed", "text": "Am Freitag im Frühdienst. Wenn er das Ziel erreicht hat, plane ich als nächstes Ziel den Weg über den Flur."}
  ],
  "questions": [
    {"type": "mc", "prompt": "Welches Pflegeproblem hat Herr Kraus?", "options": ["Schluckstörung", "Erhöhte Sturzgefahr", "Dekubitus", "Verwirrtheit"], "answer": 1},
    {"type": "mc", "prompt": "Was ist eine Ressource von Herrn Kraus?", "options": ["Er hatte eine Hüft-OP.", "Er ist unsicher beim Aufstehen.", "Er ist motiviert und orientiert.", "Er braucht nachts Licht."], "answer": 2},
    {"type": "gap", "prompt": "Das Nahziel soll bis ___ erreicht sein.", "answer": "Freitag"},
    {"type": "mc", "prompt": "Mit wem spricht Ahmed das Gehtraining ab?", "options": ["Mit dem Sozialdienst", "Mit der Physiotherapie", "Mit der Ehefrau", "Mit dem Hausarzt"], "answer": 1},
    {"type": "gap", "prompt": "Am Freitag im Frühdienst will Ahmed das Ziel ___.", "answer": "evaluieren", "alternatives": ["überprüfen", "prüfen"]}
  ],
  "audio_path": "/audio/m9-pflegeplanung-team.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000000904', '10000000-0000-4000-8000-000000000009', 'quiz',
 'Quiz: Problem, Ressource, Ziel oder Maßnahme?', 'Quiz: problem, resource, goal or intervention?', 4, true, $j${
  "intro_de": "Ordne die Sätze aus einer Pflegeplanung richtig zu.",
  "intro_en": "Classify the sentences from a care plan correctly.",
  "questions": [
    {"type": "mc", "prompt": "„Frau Yilmaz kann ihr Essen selbst schneiden, wenn es vorbereitet ist.“ – Das ist …", "options": ["ein Problem", "eine Ressource", "ein Ziel", "eine Maßnahme"], "answer": 1},
    {"type": "mc", "prompt": "„Herr Lang hat seit drei Tagen keinen Stuhlgang.“ – Das ist …", "options": ["ein Problem", "eine Ressource", "ein Ziel", "eine Maßnahme"], "answer": 0},
    {"type": "mc", "prompt": "„Herr Lang hat spätestens am 12.03. weichen Stuhlgang.“ – Das ist …", "options": ["ein Problem", "eine Ressource", "ein Ziel", "eine Maßnahme"], "answer": 2},
    {"type": "mc", "prompt": "„Täglich um 10 Uhr Bauchmassage im Uhrzeigersinn, 1,5 l Trinkmenge anbieten.“ – Das ist …", "options": ["ein Problem", "eine Ressource", "ein Ziel", "eine Maßnahme"], "answer": 3},
    {"type": "mc", "prompt": "Welches Ziel ist am besten formuliert?", "options": ["„Schmerzen lindern.“", "„Frau Ott gibt bis morgen Abend in Ruhe Schmerzen von höchstens 3 auf der NRS an.“", "„Frau Ott soll sich wohlfühlen.“", "„Schmerzmittel nach Plan geben.“"], "answer": 1, "explanation": "Das Ziel ist aus Sicht der Patientin formuliert, messbar (NRS 3) und hat einen Termin."},
    {"type": "gap", "prompt": "Bei der ___ Pflege übernimmt die Pflegekraft nur das, was der Patient nicht selbst kann.", "answer": "aktivierenden"}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000000905', '10000000-0000-4000-8000-000000000009', 'writing',
 'Schreiben: Eine Pflegeplanung erstellen', 'Writing: create a care plan', 5, true, $j${
  "intro_de": "In der Prüfung sollst du oft aus Stichpunkten einen Teil einer Pflegeplanung formulieren.",
  "intro_en": "In the exam you often have to write part of a care plan from notes.",
  "task_de": "Erstelle für Frau Abel eine Pflegeplanung zum Thema Flüssigkeit. Formuliere das Pflegeproblem, eine Ressource, ein Nahziel (mit Termin) und mindestens drei konkrete Maßnahmen. Schreibe in ganzen Sätzen.",
  "task_en": "Write a care plan for Mrs Abel on fluid intake. State the problem, one resource, a short-term goal (with a date) and at least three concrete interventions. Write full sentences.",
  "text": "Material:\n- Frau Erika Abel, 86 J., Pflegeheim, leichte Demenz\n- trinkt laut Protokoll nur ca. 800 ml/Tag\n- Haut trocken, Urin dunkel, heute morgens leicht verwirrter als sonst\n- vergisst zu trinken, mag Tee mit Zucker und Apfelschorle\n- kann den Becher selbst halten, wenn er vor ihr steht\n- Hausarzt: Trinkmenge mind. 1500 ml/Tag, keine Einschränkung",
  "hints": ["Pflegeproblem: Frau Abel trinkt zu wenig, weil …", "Ressource: Sie kann …", "Nahziel: Frau Abel trinkt bis … täglich …", "Maßnahmen: Wer? Was? Wann? Wie oft?", "Evaluation: Wann prüfst du das Ziel?"],
  "min_words": 120
}$j$::jsonb),

('20000000-0000-4000-8000-000000000906', '10000000-0000-4000-8000-000000000009', 'speaking',
 'Sprechen: Pflegeplanung in der Fallbesprechung vorstellen', 'Speaking: present a care plan in a case review', 6, true, $j${
  "intro_de": "In der Fallbesprechung stellst du die Pflegeplanung für einen Patienten kurz vor.",
  "intro_en": "In the case review you briefly present the care plan for a patient.",
  "task_de": "Stelle dem Team die Pflegeplanung für Herrn Weiß vor. Sprich etwa zwei Minuten: Situation, Problem, Ressourcen, Ziel, Maßnahmen und Termin der Evaluation.",
  "task_en": "Present the care plan for Mr Weiß to the team. Speak for about two minutes: situation, problem, resources, goal, interventions and evaluation date.",
  "text": "Herr Peter Weiß, 68 J., Z. n. Schlaganfall vor 10 Tagen\nHemiparese links, kann allein sitzen\nProblem: kann sich nicht selbst anziehen\nRessourcen: rechte Hand kräftig, sehr motiviert, Ehefrau hilft gern\nZiel: zieht in 2 Wochen das Oberteil selbst an\nMaßnahmen: tägl. Anziehtraining im Sitzen, zuerst links anziehen, Ergotherapie einbeziehen\nEvaluation: in einer Woche",
  "hints": ["Ich stelle euch heute Herrn Weiß vor …", "Sein größtes Problem ist, dass …", "Er hat aber auch Ressourcen: …", "Unser Ziel ist, dass er …", "Deshalb planen wir folgende Maßnahmen: …"],
  "max_seconds": 180
}$j$::jsonb),

-- Modul 10: Medikamentenmanagement ----------------------------------------------
('20000000-0000-4000-8000-000000001001', '10000000-0000-4000-8000-000000000010', 'vocabulary',
 'Wortschatz: Medikamente', 'Vocabulary: medication', 1, true, $j${
  "intro_de": "Wichtige Wörter rund um das Richten, Verabreichen und Erklären von Medikamenten.",
  "intro_en": "Important words for preparing, giving and explaining medication.",
  "items": [
    {"article": "die", "term": "Darreichungsform", "plural": "die Darreichungsformen", "en": "dosage form", "example": "Darreichungsformen sind zum Beispiel Tablette, Tropfen, Zäpfchen oder Pflaster."},
    {"article": "die", "term": "Applikation", "plural": "die Applikationen", "en": "administration route", "example": "Die Applikation erfolgt oral, subkutan oder intravenös."},
    {"article": "", "term": "subkutan (s. c.)", "plural": "", "en": "subcutaneous", "example": "Heparin wird subkutan in den Bauch gespritzt."},
    {"article": "die", "term": "Retardtablette", "plural": "die Retardtabletten", "en": "prolonged-release tablet", "example": "Eine Retardtablette darf man nicht teilen oder mörsern."},
    {"article": "die", "term": "Dosierung", "plural": "die Dosierungen", "en": "dosage", "example": "Die Dosierung steht im Medikamentenplan: 1-0-1."},
    {"article": "die", "term": "Nebenwirkung", "plural": "die Nebenwirkungen", "en": "side effect", "example": "Eine häufige Nebenwirkung ist Übelkeit."},
    {"article": "die", "term": "Wechselwirkung", "plural": "die Wechselwirkungen", "en": "interaction", "example": "Bitte fragen Sie wegen möglicher Wechselwirkungen in der Apotheke nach."},
    {"article": "die", "term": "Kontraindikation", "plural": "die Kontraindikationen", "en": "contraindication", "example": "Eine Allergie gegen Penicillin ist eine Kontraindikation."},
    {"article": "das", "term": "Betäubungsmittel (BtM)", "plural": "die Betäubungsmittel", "en": "controlled drug (narcotic)", "example": "Jede Entnahme eines Betäubungsmittels wird im BtM-Buch dokumentiert."},
    {"article": "das", "term": "Vier-Augen-Prinzip", "plural": "", "en": "four-eyes principle (double check)", "example": "Die gerichteten Medikamente werden nach dem Vier-Augen-Prinzip kontrolliert."},
    {"article": "", "term": "richten / stellen", "plural": "", "en": "to prepare (medication)", "example": "Der Nachtdienst richtet die Tabletten für den nächsten Tag."},
    {"article": "", "term": "absetzen", "plural": "", "en": "to discontinue", "example": "Der Arzt hat das Antibiotikum heute abgesetzt."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001002', '10000000-0000-4000-8000-000000000010', 'reading',
 'Lesen: Die 6-R-Regel', 'Reading: the six rights', 2, true, $j${
  "intro_de": "Lies den Auszug aus einer Stationsrichtlinie und beantworte die Fragen.",
  "intro_en": "Read the extract from a ward guideline and answer the questions.",
  "text": "Richtlinie: Sicherer Umgang mit Arzneimitteln\n\nVor jeder Verabreichung kontrolliert die Pflegefachkraft die 6-R-Regel:\n\n1. Richtiger Patient – Name und Geburtsdatum mit dem Patientenarmband vergleichen. Den Patienten nach seinem Namen fragen, nicht: „Sind Sie Herr Müller?“\n2. Richtiges Medikament – Name und Wirkstoff mit der ärztlichen Anordnung vergleichen. Achtung bei ähnlich klingenden Namen.\n3. Richtige Dosierung – Stärke (z. B. 5 mg oder 10 mg) und Menge prüfen.\n4. Richtige Applikationsart – oral, sublingual, subkutan, intravenös usw.\n5. Richtiger Zeitpunkt – z. B. nüchtern, zum Essen, abends.\n6. Richtige Dokumentation – direkt nach der Gabe mit Uhrzeit und Handzeichen.\n\nWeitere Regeln:\n- Medikamente werden nur nach schriftlicher ärztlicher Anordnung gegeben. Mündliche Anordnungen im Notfall werden wiederholt und so schnell wie möglich schriftlich bestätigt.\n- Gerichtete Medikamente werden nach dem Vier-Augen-Prinzip kontrolliert.\n- Retardtabletten und magensaftresistente Tabletten werden nicht geteilt oder gemörsert. Bei Schluckstörungen wird mit Arzt oder Apotheke eine andere Darreichungsform besprochen.\n- Tropfen und Säfte bekommen nach dem Öffnen ein Anbruchdatum.\n- Kühlpflichtige Medikamente (z. B. Insulin-Vorrat) werden bei 2–8 °C gelagert.\n- Betäubungsmittel werden verschlossen aufbewahrt. Jede Entnahme wird im BtM-Buch dokumentiert.\n- Lehnt ein Patient ein Medikament ab, wird das dokumentiert und der Arzt informiert.",
  "questions": [
    {"type": "mc", "prompt": "Wie prüft man am besten, ob es der richtige Patient ist?", "options": ["„Sind Sie Herr Müller?“", "Man fragt nach Name und Geburtsdatum und vergleicht mit dem Armband.", "Man schaut auf das Türschild.", "Man fragt die Zimmernachbarin."], "answer": 1, "explanation": "Bei einer Ja-Nein-Frage sagen verwirrte oder schwerhörige Patienten oft einfach „Ja“."},
    {"type": "gap", "prompt": "Das sechste R steht für die richtige ___.", "answer": "Dokumentation"},
    {"type": "mc", "prompt": "Eine Patientin mit Schluckstörung bekommt eine Retardtablette. Was tust du?", "options": ["Die Tablette mörsern.", "Die Tablette halbieren.", "Mit Arzt oder Apotheke eine andere Darreichungsform besprechen.", "Die Tablette weglassen und nichts sagen."], "answer": 2},
    {"type": "gap", "prompt": "Insulin-Vorräte lagert man im Kühlschrank bei 2 bis ___ °C.", "answer": "8"},
    {"type": "mc", "prompt": "Wo wird die Entnahme von Betäubungsmitteln dokumentiert?", "options": ["Im Pflegebericht", "Im BtM-Buch", "Auf dem Rezept", "Gar nicht"], "answer": 1},
    {"type": "mc", "prompt": "Ein Patient lehnt seine Tablette ab. Was ist richtig?", "options": ["Die Tablette ins Essen mischen.", "Dokumentieren und den Arzt informieren.", "Die Tablette später heimlich geben.", "Die Tablette wegwerfen, ohne etwas zu notieren."], "answer": 1}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001003', '10000000-0000-4000-8000-000000000010', 'listening',
 'Hören: Ein neues Medikament erklären', 'Listening: explaining a new medicine', 3, true, $j${
  "intro_de": "Pflegefachfrau Lea erklärt Herrn Brenner sein neues Medikament gegen Wassereinlagerungen. Du hörst den Text höchstens zweimal.",
  "intro_en": "Nurse Lea explains Mr Brenner's new medicine for fluid retention. Listen at most twice.",
  "transcript": "Lea: Guten Morgen, Herr Brenner. Die Ärztin hat Ihnen ein neues Medikament verordnet, Furosemid. Darf ich Ihnen kurz erklären, wofür es ist?\nHerr Brenner: Ja, bitte. Schon wieder eine Tablette?\nLea: Ich verstehe, das sind viele. Furosemid ist eine Wassertablette. Ihr Herz ist schwach, deshalb sammelt sich Wasser in Ihren Beinen. Die Tablette hilft dem Körper, das Wasser über den Urin auszuscheiden.\nHerr Brenner: Muss ich dann ständig auf die Toilette?\nLea: In den ersten Stunden nach der Einnahme ja, Sie müssen öfter Wasser lassen. Deshalb nehmen Sie die Tablette morgens. Dann können Sie nachts gut schlafen.\nHerr Brenner: Gibt es noch andere Nebenwirkungen?\nLea: Manche Menschen haben am Anfang Schwindel, vor allem beim Aufstehen. Bitte stehen Sie langsam auf und setzen Sie sich zuerst kurz an die Bettkante. Wenn Ihnen schwindelig wird, klingeln Sie bitte.\nHerr Brenner: Und muss ich weniger trinken?\nLea: Die Ärztin möchte, dass Sie nicht mehr als anderthalb Liter am Tag trinken. Wir wiegen Sie außerdem jeden Morgen vor dem Frühstück. So sehen wir, ob das Medikament wirkt.\nHerr Brenner: Gut. Und wenn ich Wadenkrämpfe bekomme? Das hatte mein Nachbar.\nLea: Das kann passieren, weil der Körper auch Kalium verliert. Deshalb kontrolliert die Ärztin regelmäßig Ihr Blut. Sagen Sie uns bitte sofort, wenn Sie Krämpfe haben.",
  "max_plays": 2,
  "questions": [
    {"type": "mc", "prompt": "Wofür bekommt Herr Brenner Furosemid?", "options": ["Gegen Schmerzen", "Gegen Wassereinlagerungen in den Beinen", "Gegen hohen Blutzucker", "Gegen Schlafstörungen"], "answer": 1},
    {"type": "mc", "prompt": "Warum soll er die Tablette morgens nehmen?", "options": ["Weil sie nüchtern wirken muss", "Damit er nachts nicht so oft zur Toilette muss", "Weil sie müde macht", "Weil das Frühstück wichtig ist"], "answer": 1},
    {"type": "mc", "prompt": "Was soll er gegen den Schwindel tun?", "options": ["Mehr trinken", "Langsam aufstehen und zuerst an der Bettkante sitzen", "Die Tablette halbieren", "Im Bett bleiben"], "answer": 1},
    {"type": "gap", "prompt": "Herr Brenner soll höchstens ___ Liter am Tag trinken.", "answer": "anderthalb", "alternatives": ["1,5", "eineinhalb"]},
    {"type": "gap", "prompt": "Wadenkrämpfe können auftreten, weil der Körper ___ verliert.", "answer": "Kalium"},
    {"type": "mc", "prompt": "Wie prüft das Team, ob das Medikament wirkt?", "options": ["Mit einer Urinprobe", "Durch tägliches Wiegen am Morgen", "Mit einem Röntgenbild", "Durch Fiebermessen"], "answer": 1}
  ],
  "audio_path": "/audio/m10-medikament-erklaeren.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001004', '10000000-0000-4000-8000-000000000010', 'dialogue',
 'Dialog: Nachfragen statt mörsern', 'Dialogue: ask instead of crushing', 4, true, $j${
  "intro_de": "Eine Kollegin will eine Tablette mörsern. Pflegefachmann Jonas hat Bedenken. Achte darauf, wie er höflich, aber klar widerspricht.",
  "intro_en": "A colleague wants to crush a tablet. Nurse Jonas has concerns. Notice how he disagrees politely but clearly.",
  "lines": [
    {"speaker": "Kollegin", "text": "Jonas, Frau Haas kann die große Tablette nicht schlucken. Ich mörsere sie schnell und gebe sie in den Joghurt."},
    {"speaker": "Jonas", "text": "Moment, welche Tablette ist das denn?"},
    {"speaker": "Kollegin", "text": "Das Schmerzmittel, Oxycodon retard, zehn Milligramm."},
    {"speaker": "Jonas", "text": "Bei einer Retardtablette dürfen wir das nicht machen. Der Wirkstoff wird dann auf einmal frei und nicht langsam über zwölf Stunden. Das kann zu einer Überdosierung führen."},
    {"speaker": "Kollegin", "text": "Oh, das wusste ich nicht. Was machen wir jetzt? Sie hat Schmerzen."},
    {"speaker": "Jonas", "text": "Ich rufe sofort die Stationsärztin an. Es gibt das Schmerzmittel auch in anderen Darreichungsformen, zum Beispiel als Pflaster oder Lösung. Das entscheidet aber die Ärztin, eventuell mit der Apotheke."},
    {"speaker": "Kollegin", "text": "Gut. Soll ich so lange bei Frau Haas bleiben?"},
    {"speaker": "Jonas", "text": "Ja, bitte frag sie nach ihrer Schmerzstärke auf der Skala von null bis zehn. Dann kann ich der Ärztin den Wert gleich mitteilen. Und wir dokumentieren die Schluckstörung, damit der Nachtdienst Bescheid weiß."}
  ],
  "questions": [
    {"type": "mc", "prompt": "Warum darf die Tablette nicht gemörsert werden?", "options": ["Sie schmeckt dann bitter.", "Es ist eine Retardtablette, der Wirkstoff würde auf einmal frei.", "Sie passt nicht in den Joghurt.", "Mörsern ist im Krankenhaus generell verboten."], "answer": 1},
    {"type": "gap", "prompt": "Wenn der ganze Wirkstoff auf einmal frei wird, droht eine ___.", "answer": "Überdosierung"},
    {"type": "mc", "prompt": "Wer entscheidet über eine andere Darreichungsform?", "options": ["Die Kollegin", "Die Angehörigen", "Die Ärztin, eventuell mit der Apotheke", "Frau Haas selbst"], "answer": 2},
    {"type": "mc", "prompt": "Welchen Satz benutzt Jonas, um die Kollegin zu stoppen?", "options": ["„Das ist mir egal.“", "„Moment, welche Tablette ist das denn?“", "„Mach doch, was du willst.“", "„Frag jemand anderen.“"], "answer": 1},
    {"type": "gap", "prompt": "Die ___ wird dokumentiert, damit der Nachtdienst Bescheid weiß.", "answer": "Schluckstörung"}
  ],
  "audio_path": "/audio/m10-nicht-moersern.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001005', '10000000-0000-4000-8000-000000000010', 'quiz',
 'Quiz: Fachsprache und Patientensprache', 'Quiz: technical and plain language', 5, true, $j${
  "intro_de": "Patienten verstehen viele Fachwörter nicht. Wie erklärst du es einfach?",
  "intro_en": "Patients don't understand many technical terms. How do you explain them simply?",
  "questions": [
    {"type": "mc", "prompt": "„Obstipation“ erklärst du einem Patienten als …", "options": ["Durchfall", "Verstopfung", "Übelkeit", "Sodbrennen"], "answer": 1},
    {"type": "mc", "prompt": "„Das Medikament wird sublingual verabreicht“ heißt für den Patienten:", "options": ["„Sie schlucken die Tablette mit Wasser.“", "„Sie legen die Tablette unter die Zunge und lassen sie zergehen.“", "„Wir spritzen es in den Bauch.“", "„Sie nehmen es als Zäpfchen.“"], "answer": 1},
    {"type": "mc", "prompt": "„Hypotonie als Nebenwirkung“ erklärst du so:", "options": ["„Ihr Blutdruck kann zu niedrig werden.“", "„Ihr Blutzucker steigt.“", "„Sie bekommen Fieber.“", "„Ihr Puls wird schneller.“"], "answer": 0},
    {"type": "gap", "prompt": "„Nehmen Sie die Tablette bitte ___ (nüchtern), also eine halbe Stunde vor dem Frühstück.“", "answer": "nüchtern"},
    {"type": "mc", "prompt": "Welcher Satz ist für Patienten am verständlichsten?", "options": ["„Das Präparat hat eine antikoagulatorische Wirkung.“", "„Das Medikament verdünnt das Blut. Deshalb können Sie leichter blaue Flecken bekommen.“", "„Das ist ein NOAK, Sie kennen das ja.“", "„Lesen Sie den Beipackzettel.“"], "answer": 1},
    {"type": "mc", "prompt": "Ein Patient fragt nach einer Nebenwirkung, die du nicht kennst. Was sagst du?", "options": ["„Das gibt es nicht.“", "„Das ist eine gute Frage. Ich kläre das mit der Ärztin und sage Ihnen Bescheid.“", "„Googeln Sie das.“", "„Keine Sorge, das ist sicher harmlos.“"], "answer": 1}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001006', '10000000-0000-4000-8000-000000000010', 'speaking',
 'Sprechen: Einer Patientin ein Medikament erklären', 'Speaking: explain a medicine to a patient', 6, true, $j${
  "intro_de": "In der Prüfung sollst du einem Patienten etwas verständlich erklären – ohne zu viele Fachwörter.",
  "intro_en": "In the exam you have to explain something to a patient clearly – without too many technical words.",
  "task_de": "Frau Sommer bekommt ab heute einen Betablocker. Erkläre ihr in einfachen Worten, wofür das Medikament ist, wie sie es nimmt und worauf sie achten soll. Beantworte am Ende ihre Frage: „Kann ich die Tablette weglassen, wenn es mir gut geht?“",
  "task_en": "Mrs Sommer starts a beta blocker today. Explain in simple words what it is for, how to take it and what to watch out for. Finally answer her question: “Can I skip the tablet when I feel fine?”",
  "text": "Frau Gisela Sommer, 71 J., Bluthochdruck, schneller Puls\nNeu: Metoprolol 47,5 mg retard, 1-0-0\nWirkung: senkt Puls und Blutdruck, entlastet das Herz\nMögliche Nebenwirkungen: Müdigkeit, Schwindel, kalte Hände und Füße, langsamer Puls\nWichtig: unzerkaut mit Wasser schlucken; nicht plötzlich absetzen, nur nach Rücksprache mit der Ärztin\nPuls und Blutdruck werden täglich gemessen",
  "hints": ["Die Ärztin hat Ihnen ein neues Medikament verordnet …", "Es sorgt dafür, dass …", "Bitte nehmen Sie die Tablette …", "Am Anfang können Sie sich vielleicht … fühlen.", "Bitte setzen Sie das Medikament nicht selbst ab, weil …"],
  "max_seconds": 150
}$j$::jsonb),

-- Modul 11: Schmerzmanagement ---------------------------------------------------
('20000000-0000-4000-8000-000000001101', '10000000-0000-4000-8000-000000000011', 'vocabulary',
 'Wortschatz: Schmerzen beschreiben', 'Vocabulary: describing pain', 1, true, $j${
  "intro_de": "Mit diesen Wörtern fragst du nach Schmerzen und dokumentierst sie genau.",
  "intro_en": "Use these words to ask about pain and document it precisely.",
  "items": [
    {"article": "die", "term": "Schmerzskala", "plural": "die Schmerzskalen", "en": "pain scale", "example": "Auf der Schmerzskala gibt sie eine 6 an."},
    {"article": "die", "term": "Numerische Rating-Skala (NRS)", "plural": "", "en": "numeric rating scale", "example": "Bei der NRS bedeutet 0 kein Schmerz und 10 der stärkste vorstellbare Schmerz."},
    {"article": "die", "term": "Gesichterskala", "plural": "die Gesichterskalen", "en": "faces pain scale", "example": "Bei Kindern und Menschen mit Sprachproblemen hilft eine Gesichterskala."},
    {"article": "die", "term": "Lokalisation", "plural": "die Lokalisationen", "en": "location", "example": "Lokalisation: rechter Unterbauch, Ausstrahlung in den Rücken."},
    {"article": "die", "term": "Ausstrahlung", "plural": "die Ausstrahlungen", "en": "radiation (of pain)", "example": "Der Brustschmerz strahlt in den linken Arm aus."},
    {"article": "der", "term": "Ruheschmerz", "plural": "die Ruheschmerzen", "en": "pain at rest", "example": "Der Ruheschmerz liegt bei 2, beim Gehen bei 5."},
    {"article": "der", "term": "Belastungsschmerz", "plural": "die Belastungsschmerzen", "en": "pain on movement / exertion", "example": "Vor der Mobilisation bekommt er wegen Belastungsschmerzen ein Schmerzmittel."},
    {"article": "das", "term": "Analgetikum", "plural": "die Analgetika", "en": "painkiller", "example": "Das Analgetikum wirkt nach etwa 30 Minuten."},
    {"article": "das", "term": "Opioid", "plural": "die Opioide", "en": "opioid", "example": "Bei Opioiden ist Verstopfung eine häufige Nebenwirkung."},
    {"article": "", "term": "stechend / brennend / dumpf", "plural": "", "en": "stabbing / burning / dull", "example": "Der Schmerz ist nicht stechend, eher dumpf und drückend."},
    {"article": "", "term": "ziehend / pochend / krampfartig", "plural": "", "en": "pulling / throbbing / cramping", "example": "Sie beschreibt einen pochenden Schmerz im Knie."},
    {"article": "", "term": "BESD", "plural": "", "en": "pain assessment in advanced dementia", "example": "Bei Herrn Roth mit Demenz schätzen wir die Schmerzen mit der BESD ein."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001102', '10000000-0000-4000-8000-000000000011', 'reading',
 'Lesen: Schmerzen einschätzen und behandeln', 'Reading: assessing and treating pain', 2, true, $j${
  "intro_de": "Lies den Text aus einer Fortbildung zum Schmerzmanagement und beantworte die Fragen.",
  "intro_en": "Read the text from a training session on pain management and answer the questions.",
  "text": "Schmerzmanagement in der Pflege\n\nSchmerz ist das, was der Patient als Schmerz beschreibt. Pflegekräfte sollen Schmerzen deshalb nicht selbst bewerten, sondern systematisch erfragen. Der Expertenstandard „Schmerzmanagement in der Pflege“ des DNQP fordert eine Ersteinschätzung bei der Aufnahme und regelmäßige Wiedereinschätzungen.\n\nSo wird eingeschätzt: Bei Menschen, die Auskunft geben können, nutzt man Selbsteinschätzungsskalen, zum Beispiel die Numerische Rating-Skala (NRS) von 0 bis 10. Gefragt wird nach Stärke in Ruhe und bei Belastung, Lokalisation, Art des Schmerzes, Beginn und Dauer sowie nach dem, was hilft oder den Schmerz verstärkt. Bei Menschen mit fortgeschrittener Demenz beobachtet die Pflegekraft Verhalten wie Atmung, Gesichtsausdruck, Körpersprache, Stöhnen oder Abwehr. Dafür gibt es Fremdeinschätzungsinstrumente wie die BESD.\n\nWann handeln? Viele Einrichtungen arbeiten mit einer Interventionsgrenze, oft NRS über 3 in Ruhe oder über 5 bei Belastung. Wird sie überschritten, informiert die Pflegekraft den Arzt oder gibt die angeordnete Bedarfsmedikation. Etwa 30 bis 60 Minuten nach der Gabe wird die Wirkung erneut überprüft und dokumentiert.\n\nNicht-medikamentöse Maßnahmen ergänzen die Therapie: bequeme Lagerung, Wärme oder Kälte nach Anordnung, Entspannung, Ablenkung und Gespräche.\n\nNebenwirkungen beachten: Opioide verursachen fast immer Verstopfung. Deshalb wird meistens von Anfang an ein Abführmittel mitverordnet. Weitere Nebenwirkungen sind Übelkeit, Müdigkeit und – selten, aber gefährlich – eine Atemdepression.",
  "questions": [
    {"type": "mc", "prompt": "Wer bestimmt, wie stark ein Schmerz ist?", "options": ["Die Pflegekraft", "Der Arzt", "Der Patient selbst", "Die Angehörigen"], "answer": 2},
    {"type": "mc", "prompt": "Wie schätzt man Schmerzen bei fortgeschrittener Demenz ein?", "options": ["Mit der NRS", "Durch Beobachtung des Verhaltens, z. B. mit der BESD", "Gar nicht", "Nur durch Blutwerte"], "answer": 1},
    {"type": "gap", "prompt": "Nach der Gabe eines Schmerzmittels wird die Wirkung nach 30 bis ___ Minuten überprüft.", "answer": "60"},
    {"type": "mc", "prompt": "Welche Nebenwirkung haben Opioide fast immer?", "options": ["Durchfall", "Verstopfung", "Fieber", "Hautausschlag"], "answer": 1},
    {"type": "mc", "prompt": "Welche Maßnahme ist nicht-medikamentös?", "options": ["Bedarfsmedikation geben", "Bequeme Lagerung", "Abführmittel geben", "Morphin spritzen"], "answer": 1},
    {"type": "gap", "prompt": "Eine seltene, aber gefährliche Nebenwirkung von Opioiden ist die ___.", "answer": "Atemdepression"}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001103', '10000000-0000-4000-8000-000000000011', 'listening',
 'Hören: Schmerzeinschätzung nach der Knie-OP', 'Listening: pain assessment after knee surgery', 3, true, $j${
  "intro_de": "Pflegefachmann Daniel fragt Frau Lorenz nach ihren Schmerzen. Notiere die wichtigsten Angaben. Du hörst den Text höchstens zweimal.",
  "intro_en": "Nurse Daniel asks Mrs Lorenz about her pain. Note the key details. Listen at most twice.",
  "transcript": "Daniel: Frau Lorenz, Sie haben geklingelt. Haben Sie Schmerzen?\nFrau Lorenz: Ja, das Knie tut wieder richtig weh.\nDaniel: Auf einer Skala von null bis zehn – null heißt keine Schmerzen, zehn die schlimmsten Schmerzen, die Sie sich vorstellen können. Wie stark sind die Schmerzen jetzt, wenn Sie ruhig liegen?\nFrau Lorenz: Im Liegen so eine fünf. Aber wenn ich das Bein bewege, eine acht.\nDaniel: Wo genau tut es weh? Können Sie es mir zeigen?\nFrau Lorenz: Hier, vorne am Knie und es zieht bis in den Unterschenkel.\nDaniel: Wie fühlt sich der Schmerz an? Eher stechend, brennend oder pochend?\nFrau Lorenz: Pochend. Und es ist ganz warm.\nDaniel: Seit wann ist es so stark?\nFrau Lorenz: Seit ungefähr einer Stunde. Heute Morgen nach der Tablette war es besser.\nDaniel: Sie haben um acht Uhr Ibuprofen bekommen. Jetzt ist es halb eins. Laut Anordnung darf ich Ihnen zusätzlich Metamizol geben. Ich schaue mir auch kurz das Knie an, weil es warm ist. Und ich bringe Ihnen ein Kühlpack.\nFrau Lorenz: Danke. Das Kühlen hat gestern gut geholfen.\nDaniel: Gut. In einer halben Stunde komme ich wieder und frage Sie noch einmal nach dem Wert.",
  "max_plays": 2,
  "questions": [
    {"type": "gap", "prompt": "In Ruhe gibt Frau Lorenz einen Schmerzwert von ___ an.", "answer": "5", "alternatives": ["fünf"]},
    {"type": "gap", "prompt": "Bei Bewegung liegt der Wert bei ___.", "answer": "8", "alternatives": ["acht"]},
    {"type": "mc", "prompt": "Wie beschreibt sie den Schmerz?", "options": ["Stechend", "Brennend", "Pochend", "Dumpf"], "answer": 2},
    {"type": "mc", "prompt": "Wohin strahlt der Schmerz aus?", "options": ["In den Oberschenkel", "In den Unterschenkel", "In die Hüfte", "In den Rücken"], "answer": 1},
    {"type": "mc", "prompt": "Warum will Daniel sich das Knie anschauen?", "options": ["Weil es blutet", "Weil es warm ist", "Weil der Verband fehlt", "Weil die Patientin es wünscht"], "answer": 1},
    {"type": "mc", "prompt": "Was macht Daniel nach einer halben Stunde?", "options": ["Er ruft den Arzt an.", "Er fragt erneut nach dem Schmerzwert.", "Er gibt noch eine Tablette.", "Er misst Fieber."], "answer": 1}
  ],
  "audio_path": "/audio/m11-schmerzeinschaetzung.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001104', '10000000-0000-4000-8000-000000000011', 'quiz',
 'Quiz: Richtig nach Schmerzen fragen', 'Quiz: asking about pain correctly', 4, true, $j${
  "intro_de": "Welche Frage oder Formulierung passt in der Situation?",
  "intro_en": "Which question or phrase fits the situation?",
  "questions": [
    {"type": "mc", "prompt": "Mit welcher Frage erfragst du die Schmerzstärke?", "options": ["„Ist es schlimm?“", "„Wie stark sind Ihre Schmerzen von 0 bis 10?“", "„So schlimm kann es doch nicht sein, oder?“", "„Wollen Sie eine Tablette?“"], "answer": 1},
    {"type": "mc", "prompt": "Mit welcher Frage erfragst du die Schmerzart?", "options": ["„Wie fühlt sich der Schmerz an – stechend, brennend, dumpf?“", "„Wo tut es weh?“", "„Seit wann haben Sie das?“", "„Haben Sie Hunger?“"], "answer": 0},
    {"type": "gap", "prompt": "„Strahlt der Schmerz irgendwohin ___?“", "answer": "aus"},
    {"type": "mc", "prompt": "Herr Roth (fortgeschrittene Demenz) stöhnt beim Lagern und verzieht das Gesicht. Was tust du?", "options": ["Nichts, er kann ja nicht sagen, dass er Schmerzen hat.", "Schmerzen mit einem Beobachtungsinstrument wie der BESD einschätzen und dokumentieren.", "Ihn fragen, welchen Wert er auf der NRS hat.", "Ihn schneller lagern."], "answer": 1},
    {"type": "mc", "prompt": "Welcher Eintrag im Pflegebericht ist richtig?", "options": ["„Pat. jammert viel.“", "„12:30 Uhr Schmerzen re. Knie NRS 5 in Ruhe / 8 bei Bewegung, pochend. 12:35 Uhr Metamizol 1 g p. o. lt. AO, Kühlung. 13:05 Uhr NRS 3.“", "„Schmerzen, Tablette gegeben.“", "„Pat. übertreibt wahrscheinlich.“"], "answer": 1},
    {"type": "gap", "prompt": "Zusammen mit einem Opioid wird meist ein ___ verordnet, damit keine Verstopfung entsteht.", "answer": "Abführmittel", "alternatives": ["Laxans", "Laxativum"]}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001105', '10000000-0000-4000-8000-000000000011', 'writing',
 'Schreiben: Schmerzverlauf dokumentieren', 'Writing: documenting the course of pain', 5, true, $j${
  "intro_de": "Schmerzen und die Wirkung von Maßnahmen müssen nachvollziehbar dokumentiert werden.",
  "intro_en": "Pain and the effect of measures must be documented in a traceable way.",
  "task_de": "Schreibe einen Eintrag in den Pflegebericht über die Schmerzsituation von Herrn Demir im Spätdienst. Nutze die Notizen. Schreibe sachlich, mit Uhrzeiten und Werten, in ganzen Sätzen.",
  "task_en": "Write an entry in the nursing report about Mr Demir's pain during the late shift. Use the notes. Write objectively, with times and values, in full sentences.",
  "text": "Notizen Spätdienst:\n- Herr Ali Demir, 58 J., Tag 2 nach Bauch-OP\n- 15:00 Schmerzen Wundbereich, NRS 6 in Ruhe, 8 beim Husten, brennend\n- Pat. schwitzt, schont sich, will nicht aufstehen\n- 15:10 Piritramid 7,5 mg s. c. lt. Bedarfsanordnung\n- Lagerung mit Knierolle, Kissen zum Abstützen beim Husten gezeigt\n- 15:45 NRS 2 in Ruhe, 4 beim Husten, Pat. entspannt\n- 16:30 mit Unterstützung bis zum Bad mobilisiert\n- seit OP kein Stuhlgang, Ärztin informiert → Abführmittel angeordnet",
  "hints": ["Um 15:00 Uhr gab Herr Demir … an.", "Daraufhin wurde ihm laut Anordnung … verabreicht.", "Zusätzlich wurde er …", "Bei der Kontrolle um 15:45 Uhr …", "Die Ärztin wurde informiert, weil …"],
  "min_words": 100
}$j$::jsonb),

('20000000-0000-4000-8000-000000001106', '10000000-0000-4000-8000-000000000011', 'speaking',
 'Sprechen: Eine Schmerzanamnese führen', 'Speaking: taking a pain history', 6, true, $j${
  "intro_de": "Jetzt fragst du selbst nach. Stell dir vor, der Patient sitzt vor dir. Sprich deine Fragen laut und reagiere auf die Antworten im Material.",
  "intro_en": "Now you ask the questions. Imagine the patient is sitting in front of you. Say your questions aloud and react to the answers in the material.",
  "task_de": "Herr Fischer klingelt wegen Rückenschmerzen. Führe eine kurze Schmerzanamnese: Stärke in Ruhe und bei Bewegung, Lokalisation, Ausstrahlung, Art, Beginn, was hilft. Sag ihm am Ende, was du jetzt tust.",
  "task_en": "Mr Fischer rings because of back pain. Take a short pain history: intensity at rest and on movement, location, radiation, type, onset, what helps. Finally tell him what you will do now.",
  "text": "Antworten von Herrn Fischer (66 J., Bandscheibenvorfall LWS):\n- Ruhe: 4, beim Aufstehen: 7\n- unterer Rücken, zieht ins linke Bein\n- ziehend, manchmal wie ein Stromschlag\n- seit heute Morgen stärker\n- Wärme hat zu Hause geholfen\n- Bedarfsmedikation laut Plan: Ibuprofen 400 mg, frühestens wieder ab 14 Uhr (jetzt 14:30 Uhr)",
  "hints": ["Wie stark sind die Schmerzen von 0 bis 10 …?", "Können Sie mir zeigen, wo …?", "Strahlt der Schmerz …?", "Wie fühlt sich der Schmerz an?", "Ich bringe Ihnen jetzt … und komme in 30 Minuten wieder."],
  "max_seconds": 150
}$j$::jsonb),

-- Modul 12: Expertenstandards ---------------------------------------------------
('20000000-0000-4000-8000-000000001201', '10000000-0000-4000-8000-000000000012', 'vocabulary',
 'Wortschatz: Prophylaxen und Risiken', 'Vocabulary: prevention and risks', 1, true, $j${
  "intro_de": "Begriffe aus den Expertenstandards zu Sturz, Dekubitus, Ernährung und Kontinenz.",
  "intro_en": "Terms from the expert standards on falls, pressure ulcers, nutrition and continence.",
  "items": [
    {"article": "der", "term": "Expertenstandard", "plural": "die Expertenstandards", "en": "expert standard (national nursing guideline)", "example": "Die Expertenstandards werden vom DNQP entwickelt."},
    {"article": "die", "term": "Risikoeinschätzung", "plural": "die Risikoeinschätzungen", "en": "risk assessment", "example": "Bei der Aufnahme machen wir eine Risikoeinschätzung für Sturz und Dekubitus."},
    {"article": "die", "term": "Prophylaxe", "plural": "die Prophylaxen", "en": "prevention", "example": "Zur Dekubitusprophylaxe gehört regelmäßige Druckentlastung."},
    {"article": "der", "term": "Fingertest", "plural": "die Fingertests", "en": "blanching test", "example": "Beim Fingertest bleibt die Rötung bestehen – das ist ein Dekubitus Kategorie 1."},
    {"article": "die", "term": "Druckentlastung", "plural": "", "en": "pressure relief", "example": "Zur Druckentlastung lagern wir die Fersen frei."},
    {"article": "die", "term": "30-Grad-Schräglage", "plural": "", "en": "30-degree tilted position", "example": "Die 30-Grad-Schräglage entlastet Kreuzbein und Hüfte."},
    {"article": "der", "term": "Hüftprotektor", "plural": "die Hüftprotektoren", "en": "hip protector", "example": "Ein Hüftprotektor kann bei einem Sturz einen Oberschenkelhalsbruch verhindern."},
    {"article": "die", "term": "Sensormatte", "plural": "die Sensormatten", "en": "sensor mat (bed exit alarm)", "example": "Die Sensormatte meldet, wenn Frau Bauer nachts aufsteht."},
    {"article": "die", "term": "Mangelernährung", "plural": "", "en": "malnutrition", "example": "Ungewollter Gewichtsverlust ist ein Zeichen für Mangelernährung."},
    {"article": "das", "term": "Trinkprotokoll", "plural": "die Trinkprotokolle", "en": "fluid intake chart", "example": "Im Trinkprotokoll steht jede Tasse mit Uhrzeit und Menge."},
    {"article": "die", "term": "Dranginkontinenz", "plural": "", "en": "urge incontinence", "example": "Bei Dranginkontinenz kommt der Harndrang plötzlich und sehr stark."},
    {"article": "die", "term": "Belastungsinkontinenz", "plural": "", "en": "stress incontinence", "example": "Bei Belastungsinkontinenz verliert sie beim Husten oder Niesen Urin."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001202', '10000000-0000-4000-8000-000000000012', 'reading',
 'Lesen: Vier Expertenstandards im Überblick', 'Reading: four expert standards at a glance', 2, true, $j${
  "intro_de": "Lies die Informationen aus der Einarbeitungsmappe eines Pflegeheims und beantworte die Fragen.",
  "intro_en": "Read the information from a care home's induction folder and answer the questions.",
  "text": "Einarbeitungsmappe – Expertenstandards in unserer Einrichtung\n\nDie Expertenstandards des Deutschen Netzwerks für Qualitätsentwicklung in der Pflege (DNQP) beschreiben den aktuellen Wissensstand in wichtigen Bereichen der Pflege. Auch bei Qualitätsprüfungen wird geprüft, ob wir danach arbeiten.\n\nDekubitusprophylaxe: Bei jedem neuen Bewohner schätzen wir das Dekubitusrisiko ein, und zwar erneut, wenn sich der Zustand ändert. Instrumente wie die Braden-Skala können helfen, ersetzen aber nicht die fachliche Einschätzung. Wichtig sind Bewegungsförderung und Druckentlastung nach einem individuellen Bewegungsplan, z. B. 30-Grad-Schräglage und Fersen frei lagern. Gerötete Haut wird nicht massiert. Mit dem Fingertest prüfen wir, ob eine Rötung wegdrückbar ist.\n\nSturzprophylaxe: Risikofaktoren sind z. B. frühere Stürze, Gangunsicherheit, Sehstörungen, Demenz, häufiger nächtlicher Harndrang und bestimmte Medikamente wie Schlafmittel. Maßnahmen: Kraft- und Balancetraining, gute Beleuchtung, keine Stolperfallen, feste Schuhe, Hilfsmittel in Reichweite, bei Bedarf Hüftprotektor oder Niederflurbett. Jeder Sturz wird in einem Sturzprotokoll dokumentiert.\n\nErnährungsmanagement: Bei der Aufnahme und danach regelmäßig führen wir ein Screening durch, zum Beispiel mit dem MNA. Warnzeichen sind ungewollter Gewichtsverlust, wenig Appetit, Kau- oder Schluckprobleme. Maßnahmen: Wunschkost, Zwischenmahlzeiten, Fingerfood bei Demenz, Ess- und Trinkprotokoll, Hilfe beim Essen in ruhiger Atmosphäre.\n\nKontinenzförderung: Wir fragen aktiv nach Harninkontinenz, denn viele Menschen schämen sich. Ein Miktionsprotokoll über einige Tage zeigt, wann und wie oft Urin verloren geht. Maßnahmen sind z. B. regelmäßig angebotene Toilettengänge, Beckenbodentraining, gut erreichbare Toilette und passende Hilfsmittel. Ziel ist, so viel Kontinenz wie möglich zu erreichen.",
  "questions": [
    {"type": "mc", "prompt": "Wann wird das Dekubitusrisiko erneut eingeschätzt?", "options": ["Nur einmal bei der Aufnahme", "Wenn sich der Zustand des Bewohners ändert", "Nur, wenn ein Dekubitus da ist", "Einmal im Jahr"], "answer": 1},
    {"type": "mc", "prompt": "Was ist bei geröteter Haut FALSCH?", "options": ["Fingertest durchführen", "Die Stelle massieren", "Die Stelle entlasten", "Die Rötung dokumentieren"], "answer": 1, "explanation": "Massage schädigt das Gewebe zusätzlich. Gerötete Stellen werden entlastet, nicht massiert."},
    {"type": "gap", "prompt": "Jeder Sturz wird in einem ___ dokumentiert.", "answer": "Sturzprotokoll"},
    {"type": "mc", "prompt": "Welcher Punkt ist ein Sturzrisikofaktor?", "options": ["Feste Schuhe", "Gute Beleuchtung", "Häufiger nächtlicher Harndrang", "Kraft- und Balancetraining"], "answer": 2},
    {"type": "mc", "prompt": "Was hilft Menschen mit Demenz oft beim Essen?", "options": ["Fingerfood", "Schnell essen", "Laute Musik", "Keine Zwischenmahlzeiten"], "answer": 0},
    {"type": "gap", "prompt": "Ein ___ über einige Tage zeigt, wann und wie oft Urin verloren geht.", "answer": "Miktionsprotokoll"}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001203', '10000000-0000-4000-8000-000000000012', 'listening',
 'Hören: Fallbesprechung im Pflegeheim', 'Listening: case review in the care home', 3, true, $j${
  "intro_de": "Wohnbereichsleiterin Frau Becker und Pflegefachkraft Mariam sprechen über eine Bewohnerin. Notiere Risiken und Maßnahmen. Du hörst den Text höchstens zweimal.",
  "intro_en": "Unit manager Ms Becker and nurse Mariam discuss a resident. Note risks and measures. Listen at most twice.",
  "transcript": "Frau Becker: Mariam, lass uns kurz über Frau Kühn sprechen. Was hat sich seit letzter Woche verändert?\nMariam: Leider einiges. Frau Kühn hat in vier Wochen drei Kilo abgenommen. Sie wiegt jetzt nur noch 49 Kilo. Sie isst meistens nur ein Viertel von ihrem Teller.\nFrau Becker: Weißt du, warum?\nMariam: Sie sagt, ihre Zahnprothese drückt. Ich habe schon einen Termin beim Zahnarzt für Donnerstag gemacht. Bis dahin bekommt sie weiche Kost und nachmittags eine Trinknahrung.\nFrau Becker: Gut. Wie sieht die Haut aus?\nMariam: Am Steiß hat sie eine Rötung, etwa zwei mal zwei Zentimeter. Beim Fingertest ist sie weggedrückt worden, also noch kein Dekubitus. Aber sie liegt mittags lange im Bett und bewegt sich wenig.\nFrau Becker: Dann müssen wir den Bewegungsplan anpassen. Was schlägst du vor?\nMariam: Mittags maximal eine Stunde liegen, im Wechsel 30 Grad rechts und links. Und eine Weichlagerungsmatratze. Die habe ich schon bestellt.\nFrau Becker: Und das Sturzrisiko? Sie war doch letzten Monat gestürzt.\nMariam: Ja, nachts auf dem Weg zur Toilette. Sie muss nachts zwei- bis dreimal. Wir haben jetzt ein Nachtlicht und eine Sensormatte. Der Nachtdienst bietet ihr um 23 und um 3 Uhr die Toilette an.\nFrau Becker: Sehr gut. Bitte alles in der Pflegeplanung anpassen. Wir besprechen Frau Kühn in zwei Wochen wieder.",
  "max_plays": 2,
  "questions": [
    {"type": "gap", "prompt": "Frau Kühn hat in vier Wochen ___ Kilo abgenommen.", "answer": "3", "alternatives": ["drei"]},
    {"type": "mc", "prompt": "Warum isst Frau Kühn so wenig?", "options": ["Sie hat keinen Hunger wegen Medikamenten.", "Ihre Zahnprothese drückt.", "Sie mag das Essen nicht.", "Sie hat Bauchschmerzen."], "answer": 1},
    {"type": "mc", "prompt": "Was hat der Fingertest am Steiß gezeigt?", "options": ["Die Rötung ist nicht wegdrückbar – Dekubitus Kategorie 1.", "Die Rötung ist wegdrückbar – noch kein Dekubitus.", "Es gibt eine offene Wunde.", "Es gibt keine Rötung."], "answer": 1},
    {"type": "mc", "prompt": "Welche Maßnahme zur Dekubitusprophylaxe nennt Mariam?", "options": ["Die Rötung massieren", "30-Grad-Schräglage im Wechsel und Weichlagerungsmatratze", "Den ganzen Tag im Bett lassen", "Eine Salbe auftragen und nichts weiter"], "answer": 1},
    {"type": "mc", "prompt": "Wann ist Frau Kühn gestürzt?", "options": ["Beim Essen", "Nachts auf dem Weg zur Toilette", "Beim Duschen", "Im Garten"], "answer": 1},
    {"type": "gap", "prompt": "Der Nachtdienst bietet ihr um 23 und um ___ Uhr die Toilette an.", "answer": "3", "alternatives": ["drei"]}
  ],
  "audio_path": "/audio/m12-fallbesprechung.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001204', '10000000-0000-4000-8000-000000000012', 'quiz',
 'Quiz: Welche Maßnahme passt?', 'Quiz: which measure fits?', 4, true, $j${
  "intro_de": "Ordne Risiken und Maßnahmen richtig zu.",
  "intro_en": "Match risks and measures correctly.",
  "questions": [
    {"type": "mc", "prompt": "Herr Ernst verliert beim Husten und Niesen Urin. Welche Form der Inkontinenz ist das wahrscheinlich?", "options": ["Dranginkontinenz", "Belastungsinkontinenz", "Stuhlinkontinenz", "Keine Inkontinenz"], "answer": 1},
    {"type": "mc", "prompt": "Welche Maßnahme passt zur Sturzprophylaxe?", "options": ["Bettgitter bei jedem Bewohner", "Stolperfallen entfernen und feste Schuhe", "Möglichst viel liegen", "Schlafmittel für eine ruhige Nacht"], "answer": 1, "explanation": "Bettgitter erhöhen oft sogar die Verletzungsgefahr (Übersteigen) und sind freiheitsentziehend. Schlafmittel sind ein Sturzrisikofaktor."},
    {"type": "gap", "prompt": "Bei Dekubitusgefahr lagern wir die ___ frei, weil dort schnell Druckstellen entstehen.", "answer": "Fersen"},
    {"type": "mc", "prompt": "Was ist ein Warnzeichen für Mangelernährung?", "options": ["Ungewollter Gewichtsverlust", "Guter Appetit", "Stabiles Gewicht", "Regelmäßige Zwischenmahlzeiten"], "answer": 0},
    {"type": "mc", "prompt": "Eine Rötung am Kreuzbein ist beim Fingertest nicht wegdrückbar. Was bedeutet das?", "options": ["Alles in Ordnung", "Dekubitus Kategorie 1", "Dekubitus Kategorie 4", "Eine Allergie"], "answer": 1},
    {"type": "gap", "prompt": "Frau Kühn trägt beim Gehen einen ___, damit sie sich bei einem Sturz nicht die Hüfte bricht.", "answer": "Hüftprotektor"}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001205', '10000000-0000-4000-8000-000000000012', 'writing',
 'Schreiben: Risiken einschätzen und Maßnahmen planen', 'Writing: assess risks and plan measures', 5, true, $j${
  "intro_de": "Nach der Aufnahme dokumentierst du die Risikoeinschätzung und die geplanten Prophylaxen.",
  "intro_en": "After admission you document the risk assessment and the planned prevention measures.",
  "task_de": "Herr Lindner ist heute ins Pflegeheim eingezogen. Schreibe einen Bericht zur Risikoeinschätzung: Welche Risiken bestehen (Sturz, Dekubitus, Ernährung, Kontinenz)? Begründe sie mit den Beobachtungen und nenne zu jedem Risiko mindestens eine Maßnahme.",
  "task_en": "Mr Lindner moved into the care home today. Write a risk assessment report: which risks exist (falls, pressure ulcers, nutrition, continence)? Justify them with your observations and name at least one measure for each risk.",
  "text": "Aufnahme Herr Walter Lindner, 84 J.\n- Parkinson, kleinschrittiger, unsicherer Gang, Rollator\n- 2 Stürze in den letzten 6 Monaten zu Hause\n- nachts 3x Harndrang, schafft es manchmal nicht rechtzeitig\n- isst langsam, Hände zittern, Gewicht 58 kg bei 1,78 m (vor 3 Monaten 63 kg)\n- Haut am Steiß intakt, Fersen leicht gerötet, wegdrückbar\n- bewegt sich im Bett selbst, aber wenig\n- kognitiv orientiert, möchte selbstständig bleiben",
  "hints": ["Bei Herrn Lindner besteht ein erhöhtes Sturzrisiko, weil …", "Ein Risiko für Mangelernährung zeigt sich durch …", "Zur Kontinenzförderung …", "Folgende Maßnahmen sind geplant: …", "Die Einschätzung wird überprüft am …"],
  "min_words": 130
}$j$::jsonb),

('20000000-0000-4000-8000-000000001206', '10000000-0000-4000-8000-000000000012', 'speaking',
 'Sprechen: Sturzprophylaxe erklären', 'Speaking: explaining fall prevention', 6, true, $j${
  "intro_de": "Viele Bewohner wollen keine Hilfsmittel. Erkläre freundlich und überzeugend, warum sie wichtig sind.",
  "intro_en": "Many residents don't want aids. Explain kindly and convincingly why they matter.",
  "task_de": "Frau Bauer (82 J.) ist zweimal gestürzt. Sie will keinen Hüftprotektor tragen („Das sieht ja aus wie eine Windel!“) und nachts nicht klingeln („Ich will niemanden stören“). Erkläre ihr die Maßnahmen und geht auf ihre Einwände ein.",
  "task_en": "Mrs Bauer (82) has fallen twice. She doesn't want to wear a hip protector (“It looks like a nappy!”) and won't ring at night (“I don't want to disturb anyone”). Explain the measures and respond to her objections.",
  "text": "Geplante Maßnahmen:\n- Hüftprotektor tagsüber beim Gehen\n- nachts Nachtlicht, Klingel am Bett, Rollator in Reichweite\n- feste Hausschuhe statt Pantoffeln\n- Teilnahme an der Gymnastikgruppe (Kraft und Balance) 2x pro Woche",
  "hints": ["Ich verstehe gut, dass Sie …", "Der Hüftprotektor schützt Ihre Hüfte, falls …", "Sie stören uns nicht – dafür sind wir da.", "Was halten Sie davon, wenn wir es eine Woche ausprobieren?"],
  "max_seconds": 150
}$j$::jsonb),

-- Modul 13: Ethik, Recht und Schweigepflicht -----------------------------------
('20000000-0000-4000-8000-000000001301', '10000000-0000-4000-8000-000000000013', 'vocabulary',
 'Wortschatz: Recht in der Pflege', 'Vocabulary: law in nursing', 1, true, $j${
  "intro_de": "Wichtige rechtliche Begriffe, die in der Prüfung und im Alltag oft vorkommen.",
  "intro_en": "Important legal terms that often come up in the exam and at work.",
  "items": [
    {"article": "die", "term": "Schweigepflicht", "plural": "", "en": "duty of confidentiality", "example": "Die Schweigepflicht gilt auch nach dem Tod des Patienten."},
    {"article": "die", "term": "freiheitsentziehende Maßnahme (FEM)", "plural": "die freiheitsentziehenden Maßnahmen", "en": "restraint / deprivation of liberty", "example": "Ein Bettgitter ist eine freiheitsentziehende Maßnahme, wenn die Bewohnerin aufstehen möchte."},
    {"article": "die", "term": "Fixierung", "plural": "die Fixierungen", "en": "physical restraint", "example": "Eine Fixierung ist nur im Ausnahmefall und mit Genehmigung erlaubt."},
    {"article": "das", "term": "Betreuungsgericht", "plural": "die Betreuungsgerichte", "en": "guardianship court", "example": "Das Betreuungsgericht muss die Maßnahme genehmigen."},
    {"article": "die", "term": "Einwilligung", "plural": "die Einwilligungen", "en": "consent", "example": "Für jede Behandlung braucht man die Einwilligung des Patienten."},
    {"article": "", "term": "einwilligungsfähig", "plural": "", "en": "capable of giving consent", "example": "Herr Haas ist einwilligungsfähig und entscheidet selbst."},
    {"article": "die", "term": "Patientenverfügung", "plural": "die Patientenverfügungen", "en": "advance directive / living will", "example": "In ihrer Patientenverfügung lehnt sie eine künstliche Beatmung ab."},
    {"article": "die", "term": "Vorsorgevollmacht", "plural": "die Vorsorgevollmachten", "en": "lasting power of attorney", "example": "Mit der Vorsorgevollmacht darf der Sohn für seine Mutter entscheiden."},
    {"article": "der", "term": "mutmaßliche Wille", "plural": "", "en": "presumed wishes", "example": "Ohne Patientenverfügung zählt der mutmaßliche Wille des Patienten."},
    {"article": "die", "term": "Durchführungsverantwortung", "plural": "", "en": "responsibility for carrying out a task", "example": "Bei einer ärztlichen Anordnung trägt die Pflegekraft die Durchführungsverantwortung."},
    {"article": "die", "term": "Sensormatte", "plural": "die Sensormatten", "en": "sensor mat", "example": "Statt eines Bettgitters nutzen wir eine Sensormatte."},
    {"article": "das", "term": "Niederflurbett", "plural": "die Niederflurbetten", "en": "low bed", "example": "Ein Niederflurbett verringert die Verletzungsgefahr bei einem Sturz aus dem Bett."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001302', '10000000-0000-4000-8000-000000000013', 'reading',
 'Lesen: FEM, Patientenverfügung und Vorsorgevollmacht', 'Reading: restraints, advance directive and power of attorney', 2, true, $j${
  "intro_de": "Lies das Informationsblatt für neue Mitarbeitende und beantworte die Fragen.",
  "intro_en": "Read the information sheet for new staff and answer the questions.",
  "text": "Informationsblatt: Rechtliche Grundlagen im Pflegealltag\n\n1. Schweigepflicht\nPflegefachpersonen unterliegen der Schweigepflicht (§ 203 Strafgesetzbuch). Informationen über Patienten dürfen nur an Personen weitergegeben werden, die an der Behandlung beteiligt sind, oder wenn der Patient eingewilligt hat. Am Telefon geben wir keine Auskünfte, wenn wir nicht sicher wissen, wer anruft.\n\n2. Freiheitsentziehende Maßnahmen (FEM)\nFEM sind zum Beispiel Bettgitter, Bauchgurte, Stecktische am Rollstuhl, abgeschlossene Türen oder Medikamente, die gegeben werden, um einen Menschen ruhigzustellen. Sie greifen stark in die Grundrechte ein.\n- Ist der Mensch einwilligungsfähig und stimmt zu (z. B. wünscht er selbst ein Bettgitter), liegt keine Freiheitsentziehung vor. Die Zustimmung wird dokumentiert.\n- Ist er nicht einwilligungsfähig, muss die rechtliche Betreuerin oder der Bevollmächtigte zustimmen. Soll die Maßnahme über längere Zeit oder regelmäßig erfolgen, muss zusätzlich das Betreuungsgericht sie genehmigen.\n- Nur in einer akuten Notsituation darf kurzfristig ohne Genehmigung gehandelt werden, um eine Gefahr abzuwenden. Der Arzt wird sofort informiert, die Situation genau dokumentiert.\nVorher prüfen wir immer Alternativen: Niederflurbett, Sensormatte, Hüftprotektor, Begleitung, Beschäftigung. Viele Gerichte arbeiten nach dem „Werdenfelser Weg“: Ein Verfahrenspfleger mit Pflegewissen prüft mit dem Team, ob es mildere Mittel gibt.\n\n3. Patientenverfügung\nIn einer Patientenverfügung legt ein volljähriger Mensch schriftlich fest, welche Behandlungen er in bestimmten Situationen wünscht oder ablehnt, zum Beispiel künstliche Ernährung oder Wiederbelebung. Passt die Verfügung zur aktuellen Situation, ist sie verbindlich.\n\n4. Vorsorgevollmacht und Betreuung\nMit einer Vorsorgevollmacht bestimmt ein Mensch, wer für ihn entscheiden darf, wenn er es selbst nicht mehr kann. Gibt es keine Vollmacht, bestellt das Betreuungsgericht bei Bedarf eine rechtliche Betreuerin oder einen Betreuer. Erwachsene Kinder dürfen ohne Vollmacht nicht automatisch entscheiden. Ehepartner haben seit 2023 in Notfällen ein zeitlich begrenztes Vertretungsrecht für Gesundheitsfragen (höchstens sechs Monate).",
  "questions": [
    {"type": "mc", "prompt": "Wann darf eine Pflegekraft Informationen über einen Patienten weitergeben?", "options": ["An jeden Angehörigen, der anruft", "An Beteiligte der Behandlung oder mit Einwilligung des Patienten", "An Nachbarn, wenn sie freundlich fragen", "Nie, auch nicht an die Ärztin"], "answer": 1},
    {"type": "mc", "prompt": "Welche Maßnahme ist eine FEM, wenn der Bewohner sie nicht will?", "options": ["Ein Nachtlicht", "Ein Stecktisch am Rollstuhl, damit er nicht aufstehen kann", "Ein Hüftprotektor", "Eine Sensormatte"], "answer": 1},
    {"type": "gap", "prompt": "Soll eine FEM über längere Zeit erfolgen, muss das ___ sie genehmigen.", "answer": "Betreuungsgericht"},
    {"type": "mc", "prompt": "Ein einwilligungsfähiger Patient wünscht selbst nachts ein Bettgitter. Was gilt?", "options": ["Man braucht eine Genehmigung des Gerichts.", "Es ist keine Freiheitsentziehung; die Zustimmung wird dokumentiert.", "Es ist verboten.", "Der Arzt muss es anordnen, sonst nichts."], "answer": 1},
    {"type": "mc", "prompt": "Die Tochter einer Patientin hat keine Vollmacht. Darf sie über die Behandlung entscheiden?", "options": ["Ja, Kinder dürfen immer entscheiden.", "Nein, nicht automatisch.", "Ja, wenn sie Ärztin ist.", "Ja, aber nur am Wochenende."], "answer": 1},
    {"type": "gap", "prompt": "Bevor man eine FEM einsetzt, prüft man immer mildere ___.", "answer": "Alternativen", "alternatives": ["Mittel"]}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001303', '10000000-0000-4000-8000-000000000013', 'dialogue',
 'Dialog: Der Sohn möchte ein Bettgitter', 'Dialogue: the son wants a bed rail', 3, true, $j${
  "intro_de": "Herr Vogel möchte, dass seine Mutter nachts ein Bettgitter bekommt. Pflegefachfrau Elif erklärt, warum das nicht so einfach geht.",
  "intro_en": "Mr Vogel wants his mother to have a bed rail at night. Nurse Elif explains why it's not that simple.",
  "lines": [
    {"speaker": "Herr Vogel", "text": "Frau Elif, meine Mutter ist schon wieder nachts aufgestanden. Ich möchte, dass Sie das Bettgitter hochmachen. Dann kann nichts passieren."},
    {"speaker": "Elif", "text": "Ich verstehe Ihre Sorge sehr gut, Herr Vogel. Wir wollen auch nicht, dass Ihre Mutter stürzt."},
    {"speaker": "Herr Vogel", "text": "Na also. Dann ist es doch kein Problem."},
    {"speaker": "Elif", "text": "Leider schon. Ihre Mutter möchte nachts aufstehen. Wenn wir das Bettgitter gegen ihren Willen hochmachen, ist das eine freiheitsentziehende Maßnahme. Dafür braucht es die Zustimmung ihrer Betreuerin und eine Genehmigung vom Betreuungsgericht."},
    {"speaker": "Herr Vogel", "text": "Das ist ja kompliziert. Aber ein Gitter ist doch sicherer."},
    {"speaker": "Elif", "text": "Das denken viele. Aber Menschen mit Demenz klettern oft über das Gitter. Dann fallen sie aus größerer Höhe, und die Verletzungen sind schlimmer."},
    {"speaker": "Herr Vogel", "text": "Was machen Sie denn stattdessen?"},
    {"speaker": "Elif", "text": "Wir haben ein Niederflurbett bestellt. Das ist ganz niedrig. Vor das Bett legen wir eine Sensormatte. Wenn Ihre Mutter aufsteht, bekommen wir sofort ein Signal und können sie begleiten."},
    {"speaker": "Herr Vogel", "text": "Und wenn sie trotzdem fällt?"},
    {"speaker": "Elif", "text": "Ganz ausschließen können wir einen Sturz nie. Aber so ist das Risiko kleiner und Ihre Mutter behält ihre Freiheit. Möchten Sie, dass wir das gemeinsam mit der Betreuerin besprechen?"}
  ],
  "questions": [
    {"type": "mc", "prompt": "Warum darf Elif das Bettgitter nicht einfach hochmachen?", "options": ["Das Bett hat kein Gitter.", "Es wäre eine freiheitsentziehende Maßnahme gegen den Willen der Mutter.", "Der Sohn darf das nicht wünschen.", "Es ist zu laut."], "answer": 1},
    {"type": "mc", "prompt": "Welche Gefahr nennt Elif bei Bettgittern?", "options": ["Die Bewohnerin friert.", "Die Bewohnerin klettert darüber und fällt aus größerer Höhe.", "Das Gitter ist zu teuer.", "Die Bewohnerin kann nicht schlafen."], "answer": 1},
    {"type": "gap", "prompt": "Statt des Gitters bekommt die Mutter ein ___.", "answer": "Niederflurbett"},
    {"type": "mc", "prompt": "Wofür ist die Sensormatte?", "options": ["Sie misst den Blutdruck.", "Sie meldet, wenn die Bewohnerin aufsteht.", "Sie wärmt das Bett.", "Sie verhindert das Aufstehen."], "answer": 1},
    {"type": "mc", "prompt": "Mit welchem Satz zeigt Elif Verständnis?", "options": ["„Das ist nicht mein Problem.“", "„Ich verstehe Ihre Sorge sehr gut.“", "„Das geht Sie nichts an.“", "„Fragen Sie die Ärztin.“"], "answer": 1}
  ],
  "audio_path": "/audio/m13-bettgitter.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001304', '10000000-0000-4000-8000-000000000013', 'quiz',
 'Quiz: Was ist erlaubt?', 'Quiz: what is allowed?', 4, true, $j${
  "intro_de": "Entscheide in typischen Situationen aus dem Pflegealltag.",
  "intro_en": "Decide in typical everyday nursing situations.",
  "questions": [
    {"type": "mc", "prompt": "Eine Frau ruft an: „Ich bin die Nachbarin von Herrn Klein. Hat er Krebs?“ Was antwortest du?", "options": ["„Ja, leider.“", "„Am Telefon darf ich keine Auskunft geben. Bitte wenden Sie sich an Herrn Klein selbst.“", "„Ich frage schnell die Ärztin und rufe Sie zurück.“", "„Sagen Sie mir Ihr Geburtsdatum, dann darf ich es sagen.“"], "answer": 1},
    {"type": "mc", "prompt": "Du sprichst im Aufzug mit einer Kollegin über die Diagnose eines Patienten. Besucher hören zu. Ist das in Ordnung?", "options": ["Ja, unter Kollegen ist das immer erlaubt.", "Nein, Besucher dürfen das nicht mithören. Das verletzt die Schweigepflicht.", "Ja, wenn man den Namen leise sagt.", "Ja, wenn der Patient schläft."], "answer": 1},
    {"type": "mc", "prompt": "Eine Bewohnerin mit Demenz bekommt abends ein Beruhigungsmittel, nur damit sie nachts nicht herumläuft. Was ist das?", "options": ["Normale Schlafhygiene", "Eine mögliche freiheitsentziehende Maßnahme", "Sturzprophylaxe ohne Bedenken", "Eine Pflegediagnose"], "answer": 1, "explanation": "Medikamente, die gezielt zur Ruhigstellung eingesetzt werden, können freiheitsentziehend sein und brauchen dann eine Genehmigung."},
    {"type": "gap", "prompt": "In seiner ___ hat Herr Haas schriftlich festgelegt, dass er keine Wiederbelebung möchte.", "answer": "Patientenverfügung"},
    {"type": "mc", "prompt": "Ein Patient ist einwilligungsfähig und lehnt eine Infusion ab. Was tust du?", "options": ["Die Infusion trotzdem anhängen.", "Seine Entscheidung respektieren, ihn informieren, den Arzt verständigen und dokumentieren.", "Die Angehörigen entscheiden lassen.", "Ihn fixieren."], "answer": 1},
    {"type": "gap", "prompt": "Mit einer ___ bestimmt man, wer später für einen entscheiden darf.", "answer": "Vorsorgevollmacht"}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001305', '10000000-0000-4000-8000-000000000013', 'writing',
 'Schreiben: Eine Notsituation dokumentieren', 'Writing: documenting an emergency situation', 5, true, $j${
  "intro_de": "Wenn im Notfall eine Maßnahme ohne Genehmigung nötig war, muss die Dokumentation besonders genau sein.",
  "intro_en": "If a measure without authorisation was necessary in an emergency, documentation must be especially precise.",
  "task_de": "Schreibe einen Eintrag in den Pflegebericht über die Situation mit Herrn Seidel in der Nacht. Beschreibe sachlich: Was ist passiert? Welche Alternativen wurden versucht? Was wurde wie lange getan? Wen hast du informiert?",
  "task_en": "Write a nursing report entry about the situation with Mr Seidel during the night. Describe objectively: what happened? Which alternatives were tried? What was done and for how long? Whom did you inform?",
  "text": "Notizen Nachtdienst:\n- Herr Bernd Seidel, 77 J., Delir nach Hüft-OP (Tag 1)\n- 02:10 sehr unruhig, versucht, den Blasenkatheter und den Venenzugang herauszuziehen, erkennt die Pflegekraft nicht\n- Ansprache, Licht an, Getränk angeboten, Sitzwache durch Kollegin 02:10–02:40 → ohne Erfolg\n- Gefahr: Verletzung durch Herausreißen des Katheters\n- 02:45 Dienstarzt Dr. Brandt informiert, kommt 02:55, ordnet Medikament an\n- bis zur Wirkung (ca. 03:20) Hände gehalten, Kollegin bleibt am Bett\n- 03:30 Herr Seidel schläft, Katheter und Zugang liegen\n- Betreuer (Sohn) soll morgen früh informiert werden",
  "hints": ["Um 02:10 Uhr war Herr Seidel …", "Folgende Maßnahmen wurden zuerst versucht: …", "Da eine Verletzungsgefahr bestand, …", "Der Dienstarzt wurde um … informiert und …", "Für den Frühdienst: Bitte …"],
  "min_words": 120
}$j$::jsonb),

('20000000-0000-4000-8000-000000001306', '10000000-0000-4000-8000-000000000013', 'speaking',
 'Sprechen: Eine Patientenverfügung erklären', 'Speaking: explaining an advance directive', 6, true, $j${
  "intro_de": "Patienten und Angehörige fragen oft nach Patientenverfügung und Vorsorgevollmacht. Erkläre es einfach und richtig.",
  "intro_en": "Patients and relatives often ask about advance directives and powers of attorney. Explain simply and correctly.",
  "task_de": "Frau Engel (74 J.) fragt dich: „Meine Freundin hat eine Patientenverfügung. Brauche ich so etwas auch? Und reicht es nicht, wenn meine Kinder entscheiden?“ Erkläre ihr den Unterschied zwischen Patientenverfügung und Vorsorgevollmacht und sag ihr, wo sie Hilfe bekommt.",
  "task_en": "Mrs Engel (74) asks: “My friend has an advance directive. Do I need one too? Isn't it enough if my children decide?” Explain the difference between an advance directive and a power of attorney and tell her where she can get help.",
  "text": "Stichpunkte:\n- Patientenverfügung: schriftlich, legt fest, welche Behandlungen man in bestimmten Situationen will oder nicht will\n- Vorsorgevollmacht: bestimmt eine Person, die entscheiden darf\n- Kinder dürfen ohne Vollmacht nicht automatisch entscheiden\n- Hilfe: Hausarzt, Sozialdienst, Betreuungsverein; Vorlagen z. B. vom Bundesjustizministerium\n- Pflegekräfte beraten nicht rechtlich, aber sie informieren und vermitteln",
  "hints": ["Das ist eine wichtige Frage …", "Eine Patientenverfügung ist …", "Eine Vorsorgevollmacht dagegen …", "Viele denken, dass Kinder automatisch …", "Wenn Sie möchten, kann Sie unser Sozialdienst …"],
  "max_seconds": 150
}$j$::jsonb),

-- Modul 14: Beschwerden und schwierige Gespräche -------------------------------
('20000000-0000-4000-8000-000000001401', '10000000-0000-4000-8000-000000000014', 'vocabulary',
 'Wortschatz: Konflikte und Deeskalation', 'Vocabulary: conflict and de-escalation', 1, true, $j${
  "intro_de": "Wörter und Wendungen für schwierige Gespräche.",
  "intro_en": "Words and phrases for difficult conversations.",
  "items": [
    {"article": "die", "term": "Deeskalation", "plural": "", "en": "de-escalation", "example": "Ziel der Deeskalation ist, dass sich die Situation beruhigt."},
    {"article": "das", "term": "Beschwerdemanagement", "plural": "", "en": "complaint management", "example": "Schriftliche Beschwerden gehen an das Beschwerdemanagement."},
    {"article": "das", "term": "aktive Zuhören", "plural": "", "en": "active listening", "example": "Beim aktiven Zuhören fasse ich zusammen, was der andere gesagt hat."},
    {"article": "die", "term": "Ich-Botschaft", "plural": "die Ich-Botschaften", "en": "I-statement", "example": "Eine Ich-Botschaft: „Ich fühle mich unwohl, wenn Sie so laut werden.“"},
    {"article": "der", "term": "Sicherheitsabstand", "plural": "die Sicherheitsabstände", "en": "safety distance", "example": "Halten Sie bei aggressiven Personen mindestens eine Armlänge Sicherheitsabstand."},
    {"article": "die", "term": "Grenze", "plural": "die Grenzen", "en": "limit / boundary", "example": "Ich setze eine klare Grenze: Beleidigungen akzeptiere ich nicht."},
    {"article": "der", "term": "Vorwurf", "plural": "die Vorwürfe", "en": "reproach / accusation", "example": "Auf Vorwürfe reagiere ich ruhig und sachlich."},
    {"article": "die", "term": "Validation", "plural": "", "en": "validation (dementia communication)", "example": "Mit Validation nehme ich die Gefühle eines Menschen mit Demenz ernst."},
    {"article": "", "term": "sich beschweren über", "plural": "", "en": "to complain about", "example": "Herr Graf beschwert sich über die lange Wartezeit."},
    {"article": "", "term": "nachvollziehen", "plural": "", "en": "to understand / follow", "example": "Ich kann gut nachvollziehen, dass Sie verärgert sind."},
    {"article": "", "term": "sich entschuldigen", "plural": "", "en": "to apologise", "example": "Ich entschuldige mich, dass Sie so lange warten mussten."},
    {"article": "", "term": "beleidigen", "plural": "", "en": "to insult", "example": "Bitte beleidigen Sie meine Kollegin nicht."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001402', '10000000-0000-4000-8000-000000000014', 'reading',
 'Lesen: Leitfaden für schwierige Situationen', 'Reading: guide for difficult situations', 2, true, $j${
  "intro_de": "Lies den Leitfaden aus dem Qualitätshandbuch eines Krankenhauses und beantworte die Fragen.",
  "intro_en": "Read the guide from a hospital's quality manual and answer the questions.",
  "text": "Leitfaden: Umgang mit Beschwerden und aggressivem Verhalten\n\nBeschwerden sind eine Chance. Sie zeigen uns, wo wir besser werden können. Die meisten Menschen beschweren sich, weil sie Angst haben, Schmerzen haben oder sich nicht ernst genommen fühlen.\n\nBeschwerdegespräch in fünf Schritten:\n1. Zuhören: Lassen Sie die Person ausreden. Unterbrechen Sie nicht und rechtfertigen Sie sich nicht sofort.\n2. Verständnis zeigen: „Ich kann verstehen, dass Sie verärgert sind.“ Verständnis heißt nicht, dass Sie in allem zustimmen.\n3. Sachverhalt klären: Stellen Sie offene Fragen und fassen Sie zusammen: „Habe ich Sie richtig verstanden, dass …?“\n4. Lösung anbieten: Sagen Sie, was Sie tun können – und was nicht. Versprechen Sie nichts, was Sie nicht halten können.\n5. Nachfassen: Informieren Sie die Person, was passiert ist. Dokumentieren Sie die Beschwerde und informieren Sie die Stationsleitung.\n\nWenn jemand aggressiv wird:\n- Bleiben Sie ruhig, sprechen Sie langsam und leise, nennen Sie die Person beim Namen.\n- Halten Sie Abstand (mindestens eine Armlänge) und achten Sie darauf, dass Sie den Raum verlassen können.\n- Vermeiden Sie Drohungen, Ironie und Diskussionen darüber, wer recht hat.\n- Setzen Sie klare Grenzen mit Ich-Botschaften: „Ich möchte Ihnen helfen. Aber ich lasse mich nicht anschreien.“\n- Holen Sie Hilfe, wenn Sie sich bedroht fühlen. Ihre Sicherheit geht vor.\n- Nach dem Vorfall: Dokumentieren Sie und sprechen Sie im Team darüber.\n\nBei Menschen mit Demenz ist Aggression oft ein Zeichen für Angst, Schmerzen oder Überforderung. Hier helfen Validation, Ablenkung und eine ruhige Umgebung.",
  "questions": [
    {"type": "mc", "prompt": "Warum beschweren sich viele Menschen laut Leitfaden?", "options": ["Weil sie gern streiten", "Aus Angst, wegen Schmerzen oder weil sie sich nicht ernst genommen fühlen", "Weil sie Geld wollen", "Weil das Personal unfreundlich ist"], "answer": 1},
    {"type": "mc", "prompt": "Was ist der erste Schritt im Beschwerdegespräch?", "options": ["Sich rechtfertigen", "Zuhören und ausreden lassen", "Die Stationsleitung rufen", "Eine Lösung anbieten"], "answer": 1},
    {"type": "gap", "prompt": "„Habe ich Sie richtig ___, dass Sie seit einer Stunde warten?“", "answer": "verstanden"},
    {"type": "mc", "prompt": "Was soll man bei aggressivem Verhalten vermeiden?", "options": ["Langsam sprechen", "Abstand halten", "Ironie und Drohungen", "Die Person beim Namen nennen"], "answer": 2},
    {"type": "mc", "prompt": "Welcher Satz ist eine Ich-Botschaft?", "options": ["„Sie sind unmöglich!“", "„Ich lasse mich nicht anschreien.“", "„Hören Sie sofort auf!“", "„Alle beschweren sich über Sie.“"], "answer": 1},
    {"type": "gap", "prompt": "Bei Menschen mit Demenz hilft oft die ___, also die Gefühle ernst nehmen.", "answer": "Validation"}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001403', '10000000-0000-4000-8000-000000000014', 'listening',
 'Hören: Ein Patient ist wütend', 'Listening: an angry patient', 3, true, $j${
  "intro_de": "Herr Graf hat lange auf sein Schmerzmittel gewartet und ist sehr verärgert. Pflegefachfrau Ana reagiert. Du hörst den Text höchstens zweimal.",
  "intro_en": "Mr Graf has waited a long time for his painkiller and is very annoyed. Nurse Ana responds. Listen at most twice.",
  "transcript": "Herr Graf: Na endlich! Ich klingele seit einer Dreiviertelstunde! Das ist doch kein Krankenhaus hier, das ist eine Zumutung!\nAna: Herr Graf, ich höre, dass Sie sehr verärgert sind. Erzählen Sie mir bitte, was los ist.\nHerr Graf: Ich habe Schmerzen, und keiner kommt! Sie trinken wahrscheinlich Kaffee im Stationszimmer!\nAna: Sie haben Schmerzen und mussten lange warten. Das tut mir wirklich leid. Wir hatten gerade einen Notfall im Nachbarzimmer, deshalb hat es so lange gedauert. Wie stark sind Ihre Schmerzen jetzt, von null bis zehn?\nHerr Graf: Mindestens eine sieben. Am Rücken, da, wo die Narbe ist.\nAna: Danke. Ich habe Ihr Schmerzmittel schon mitgebracht. Das darf ich Ihnen jetzt geben. Danach lagere ich Sie etwas bequemer.\nHerr Graf: Und was ist, wenn es heute Nacht wieder so lange dauert?\nAna: Das verstehe ich. Ich spreche mit der Ärztin, ob Sie ein Schmerzmittel bekommen können, das länger wirkt. Und ich sage dem Nachtdienst, dass er um zehn Uhr bei Ihnen vorbeischaut, bevor die Schmerzen stark werden.\nHerr Graf: Na gut. Entschuldigen Sie, dass ich so laut geworden bin.\nAna: Schon in Ordnung. Ich komme in einer halben Stunde wieder und frage, ob das Mittel wirkt.",
  "max_plays": 2,
  "questions": [
    {"type": "gap", "prompt": "Herr Graf hat nach eigener Aussage eine ___ lang geklingelt.", "answer": "Dreiviertelstunde", "alternatives": ["dreiviertel Stunde"]},
    {"type": "mc", "prompt": "Wie reagiert Ana zuerst?", "options": ["Sie verteidigt sich.", "Sie benennt sein Gefühl und bittet ihn zu erzählen.", "Sie geht wieder hinaus.", "Sie ruft die Stationsleitung."], "answer": 1},
    {"type": "mc", "prompt": "Warum hat es so lange gedauert?", "options": ["Kaffeepause", "Ein Notfall im Nachbarzimmer", "Schichtwechsel", "Das Medikament war nicht da."], "answer": 1},
    {"type": "gap", "prompt": "Seine Schmerzstärke liegt bei mindestens ___.", "answer": "7", "alternatives": ["sieben"]},
    {"type": "mc", "prompt": "Welche Lösung bietet Ana für die Nacht an?", "options": ["Sie bleibt die ganze Nacht bei ihm.", "Sie fragt die Ärztin nach einem länger wirkenden Mittel und der Nachtdienst schaut um 22 Uhr vorbei.", "Er soll nicht mehr klingeln.", "Er wird verlegt."], "answer": 1},
    {"type": "mc", "prompt": "Was tut Ana nicht?", "options": ["Sich entschuldigen", "Den Vorwurf mit dem Kaffee diskutieren", "Nach der Schmerzstärke fragen", "Eine Kontrolle ankündigen"], "answer": 1}
  ],
  "audio_path": "/audio/m14-wuetender-patient.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001404', '10000000-0000-4000-8000-000000000014', 'quiz',
 'Quiz: Deeskalierend reagieren', 'Quiz: responding in a de-escalating way', 4, true, $j${
  "intro_de": "Welche Reaktion beruhigt die Situation am ehesten?",
  "intro_en": "Which response is most likely to calm the situation?",
  "questions": [
    {"type": "mc", "prompt": "Eine Angehörige ruft: „Meine Mutter liegt seit Stunden in ihrem Urin!“", "options": ["„Das stimmt nicht, ich war vor zehn Minuten da.“", "„Das tut mir leid. Ich schaue sofort nach Ihrer Mutter und dann sprechen wir in Ruhe.“", "„Beschweren Sie sich bei der Leitung.“", "„Wir haben eben zu wenig Personal.“"], "answer": 1},
    {"type": "mc", "prompt": "Ein Patient schreit dich an und beleidigt dich. Was sagst du?", "options": ["„Sie sind selbst schuld.“", "„Ich möchte Ihnen helfen. Aber ich lasse mich nicht beleidigen. Wenn Sie ruhiger sind, komme ich gern wieder.“", "Nichts, du schreist zurück.", "„Dann bekommen Sie heute kein Essen.“"], "answer": 1},
    {"type": "gap", "prompt": "„Ich kann gut ___, dass Sie enttäuscht sind.“", "answer": "nachvollziehen", "alternatives": ["verstehen"]},
    {"type": "mc", "prompt": "Ein Bewohner mit Demenz will „nach Hause zu den Kindern“ und wird laut. Was hilft eher?", "options": ["„Sie haben kein Zuhause mehr, Sie wohnen hier.“", "„Sie vermissen Ihre Kinder. Erzählen Sie mir von ihnen?“", "„Wenn Sie nicht ruhig sind, rufe ich den Arzt.“", "Ihn ignorieren."], "answer": 1, "explanation": "Validation: Man nimmt das Gefühl ernst, statt mit Fakten zu widersprechen."},
    {"type": "mc", "prompt": "Wo stellst du dich bei einem aggressiven Patienten hin?", "options": ["Ganz nah an ihn heran", "Zwischen ihn und die Tür, mit Abstand", "Hinter ihn", "In die Zimmerecke"], "answer": 1, "explanation": "So kannst du den Raum verlassen, wenn es nötig ist."},
    {"type": "mc", "prompt": "Was gehört nach einem Konflikt dazu?", "options": ["Den Vorfall vergessen", "Dokumentieren und im Team besprechen", "Den Patienten meiden", "Den Angehörigen Vorwürfe machen"], "answer": 1}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001405', '10000000-0000-4000-8000-000000000014', 'writing',
 'Schreiben: Eine Beschwerde dokumentieren', 'Writing: documenting a complaint', 5, true, $j${
  "intro_de": "Beschwerden werden sachlich dokumentiert und an die Leitung weitergegeben.",
  "intro_en": "Complaints are documented objectively and passed on to management.",
  "task_de": "Schreibe eine kurze Gesprächsnotiz für die Stationsleitung über das Gespräch mit Herrn Graf. Was war der Anlass? Was hat er gesagt? Wie hast du reagiert? Welche Lösungen wurden vereinbart? Bleibe sachlich und vermeide Wertungen.",
  "task_en": "Write a short note for the ward manager about the conversation with Mr Graf. What was the reason? What did he say? How did you react? Which solutions were agreed? Stay objective and avoid judgements.",
  "text": "Notizen:\n- Herr Graf, 61 J., Zimmer 9, Tag 3 nach Wirbelsäulen-OP\n- heute 16:15 Klingel, Pflegekraft erst 17:00 bei ihm (Notfall Zimmer 10)\n- Pat. laut, verärgert: „Zumutung“, Vorwurf Kaffeepause\n- Schmerzen NRS 7, Rücken/Narbe → 17:05 Bedarfsmedikation lt. AO, Lagerung\n- 17:35 NRS 3, Pat. ruhig, hat sich entschuldigt\n- vereinbart: Ärztin wegen Dauermedikation fragen; Nachtdienst schaut 22 Uhr vorbei\n- Pat. möchte morgen mit der Stationsleitung sprechen",
  "hints": ["Am … um … Uhr hat sich Herr Graf beschwert, weil …", "Er äußerte, dass …", "Ich habe …", "Folgendes wurde vereinbart: …", "Herr Graf wünscht ein Gespräch mit …"],
  "min_words": 100
}$j$::jsonb),

('20000000-0000-4000-8000-000000001406', '10000000-0000-4000-8000-000000000014', 'speaking',
 'Sprechen: Auf eine Beschwerde reagieren', 'Speaking: responding to a complaint', 6, true, $j${
  "intro_de": "In der Prüfung kommt oft ein Gespräch mit einer verärgerten Person vor. Nutze die fünf Schritte aus dem Leitfaden.",
  "intro_en": "The exam often includes a conversation with an annoyed person. Use the five steps from the guide.",
  "task_de": "Der Sohn von Frau Peters beschwert sich bei dir: „Meine Mutter hat heute wieder nicht geduscht und ihre Haare sind fettig. Ich zahle hier jeden Monat viel Geld!“ Reagiere: zuhören, Verständnis zeigen, nachfragen, eine Lösung anbieten, das weitere Vorgehen erklären.",
  "task_en": "Mrs Peters' son complains to you: “My mother wasn't showered again today and her hair is greasy. I pay a lot of money here every month!” Respond: listen, show understanding, ask questions, offer a solution, explain next steps.",
  "text": "Hintergrund (nur für dich):\n- Frau Peters, 88 J., Demenz\n- Duschen ist für Dienstag und Freitag geplant\n- heute Morgen hat sie das Duschen abgelehnt, war ängstlich; Waschen am Waschbecken war möglich\n- Ablehnung ist dokumentiert\n- Idee: Duschen am Nachmittag, wenn sie entspannter ist, oder Haarwäsche im Bett mit Waschhaube\n- Gespräch mit der Wohnbereichsleitung ist möglich",
  "hints": ["Ich verstehe, dass Sie sich Sorgen machen …", "Darf ich Ihnen erklären, was heute Morgen passiert ist?", "Wir müssen den Willen Ihrer Mutter respektieren, aber …", "Ich schlage vor, dass …", "Wenn Sie möchten, vereinbare ich einen Termin mit …"],
  "max_seconds": 180
}$j$::jsonb),

-- Modul 15: Hörtraining Umgangssprache und schnelles Sprechen ------------------
('20000000-0000-4000-8000-000000001501', '10000000-0000-4000-8000-000000000015', 'vocabulary',
 'Wortschatz: So sprechen Patienten wirklich', 'Vocabulary: how patients really talk', 1, true, $j${
  "intro_de": "Patienten benutzen selten Fachwörter. Viele sprechen umgangssprachlich oder mit regionalen Wörtern. Hier lernst du typische Ausdrücke und was sie bedeuten.",
  "intro_en": "Patients rarely use technical terms. Many speak colloquially or with regional words. Learn typical expressions and what they mean.",
  "items": [
    {"article": "", "term": "Mir ist schwummrig.", "plural": "", "en": "I feel dizzy / faint (= Schwindel)", "example": "„Mir ist so schwummrig, wenn ich aufstehe.“ – Bitte Blutdruck messen."},
    {"article": "", "term": "Ich muss mal.", "plural": "", "en": "I need the toilet", "example": "„Schwester, ich muss mal, aber schnell!“"},
    {"article": "", "term": "Es zwickt.", "plural": "", "en": "it pinches / slight pain", "example": "„Am Bauch zwickt es ein bisschen.“"},
    {"article": "", "term": "Ich habe Wasser in den Beinen.", "plural": "", "en": "my legs are swollen (= Ödeme)", "example": "„Seit gestern hab ich wieder Wasser in den Beinen.“"},
    {"article": "", "term": "Zucker haben", "plural": "", "en": "to have diabetes", "example": "„Ich hab Zucker, ich darf keinen Kuchen.“"},
    {"article": "", "term": "einen Schlag haben", "plural": "", "en": "to have had a stroke (colloquial)", "example": "„Mein Mann hatte letztes Jahr einen Schlag.“"},
    {"article": "", "term": "Ich bin ganz kaputt.", "plural": "", "en": "I am exhausted", "example": "„Nach der Physio bin ich ganz kaputt.“"},
    {"article": "", "term": "Es läuft.", "plural": "", "en": "(here) diarrhoea / leaking", "example": "„Seit heute früh läuft's bei mir nur so.“ – Gemeint ist Durchfall."},
    {"article": "", "term": "ein bisserl / a bissl", "plural": "", "en": "a little (southern German)", "example": "„Ein bisserl Hunger hab ich schon.“"},
    {"article": "", "term": "heuer", "plural": "", "en": "this year (southern German / Austrian)", "example": "„Heuer war ich schon zweimal im Krankenhaus.“"},
    {"article": "", "term": "Sonnabend", "plural": "", "en": "Saturday (northern German)", "example": "„Meine Tochter kommt am Sonnabend.“"},
    {"article": "", "term": "viertel acht", "plural": "", "en": "7:15 (regional: quarter of the way to eight)", "example": "„Ich nehm meine Tabletten immer um viertel acht.“ – Das ist 7:15 Uhr."}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001502', '10000000-0000-4000-8000-000000000015', 'listening',
 'Hören: Herr Huber erzählt schnell', 'Listening: Mr Huber talks fast', 2, true, $j${
  "intro_de": "Herr Huber aus Bayern spricht schnell und benutzt viele umgangssprachliche Wörter. Der Text ist absichtlich schneller als normal. Du hörst ihn höchstens zweimal.",
  "intro_en": "Mr Huber from Bavaria speaks fast and uses many colloquial words. The recording is deliberately faster than normal. Listen at most twice.",
  "transcript": "Pflegekraft: Guten Morgen, Herr Huber. Wie geht es Ihnen heute?\nHerr Huber: Grüß Gott! Ach, wissen Sie, heut Nacht hab ich kaum geschlafen. Mir war so schwummrig, wie ich aufs Klo bin, da hab ich mich gleich wieder hinsetzen müssen. Und das Bein, das linke, das zwickt halt immer noch, grad wenn ich's abbieg. Ein bisserl Hunger hätt ich schon, aber die Semmel gestern war so hart, die krieg ich mit meinen Zähnen nicht runter. Ach ja, und mein Zucker, der war heut früh bei zweihundertzwanzig, hat die Schwester gesagt. Meine Frau kommt übrigens um viertel elf, die bringt mir frische Wäsche.\nPflegekraft: Danke, Herr Huber. Ich messe gleich Ihren Blutdruck und schaue mir das Bein an. Und ich bestelle Ihnen weiches Brot.",
  "max_plays": 2,
  "questions": [
    {"type": "mc", "prompt": "Was ist Herrn Huber nachts passiert?", "options": ["Er ist gestürzt.", "Ihm war schwindelig auf dem Weg zur Toilette.", "Er hatte Fieber.", "Er hatte Atemnot."], "answer": 1},
    {"type": "mc", "prompt": "Wann hat er Schmerzen im linken Bein?", "options": ["Nur nachts", "Wenn er das Bein beugt", "Beim Essen", "Gar nicht mehr"], "answer": 1},
    {"type": "mc", "prompt": "Warum hat er die Semmel nicht gegessen?", "options": ["Er hatte keinen Hunger.", "Sie war zu hart für seine Zähne.", "Er mag kein Brot.", "Er musste nüchtern bleiben."], "answer": 1},
    {"type": "gap", "prompt": "Sein Blutzucker war heute früh bei ___ (Zahl).", "answer": "220", "alternatives": ["zweihundertzwanzig"]},
    {"type": "mc", "prompt": "Wann kommt seine Frau? („viertel elf“)", "options": ["10:15 Uhr", "10:45 Uhr", "11:15 Uhr", "11:45 Uhr"], "answer": 0},
    {"type": "mc", "prompt": "Was bedeutet „Semmel“?", "options": ["Suppe", "Brötchen", "Kuchen", "Wurst"], "answer": 1}
  ],
  "audio_path": "/audio/m15-herr-huber.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001503', '10000000-0000-4000-8000-000000000015', 'listening',
 'Hören: Schnelle Übergabe im Stationsjargon', 'Listening: fast handover in ward jargon', 3, true, $j${
  "intro_de": "Im Stress sprechen Kolleginnen schnell und mit vielen Abkürzungen. Notiere die wichtigsten Punkte. Die Aufnahme ist absichtlich schnell. Du hörst sie höchstens zweimal.",
  "intro_en": "Under stress colleagues speak fast and use many abbreviations. Note the key points. The recording is deliberately fast. Listen at most twice.",
  "transcript": "Kollegin: Okay, ganz schnell, ich muss gleich los. Die Fünf am Fenster, Frau Schulte, Z. n. TEP rechts, Tag zwei, läuft mit Rollator, Drainage ist raus, Schmerzen okay, NRS zwei. Die Fünf an der Tür, Frau Albers, die ist neu, Pneumonie, kriegt Antibiotikum i. v., nächste Gabe um sechzehn Uhr, sättigt schlecht, zweiundneunzig unter zwei Litern Sauerstoff, bitte im Auge behalten. Die Sieben, Herr Krüger, Zucker, der war mittags bei vierzig, hat Saft gekriegt, danach hundertzehn, Doc weiß Bescheid, Insulin heut Abend nur nach Rücksprache. Und die Acht ist leer, da kommt gleich ein Zugang aus der Notaufnahme, angeblich Synkope. So, das war's, schönen Dienst!",
  "max_plays": 2,
  "questions": [
    {"type": "mc", "prompt": "Was bedeutet „die Fünf am Fenster“?", "options": ["Fünf Patienten am Fenster", "Die Patientin im Zimmer 5 im Bett am Fenster", "Das fünfte Fenster", "Fünf Uhr"], "answer": 1},
    {"type": "mc", "prompt": "Was ist bei Frau Albers wichtig?", "options": ["Sie hat Schmerzen NRS 8.", "Ihre Sauerstoffsättigung ist niedrig, Antibiotikum um 16 Uhr.", "Sie wird entlassen.", "Sie muss nüchtern bleiben."], "answer": 1},
    {"type": "gap", "prompt": "Herr Krüger hatte mittags einen Blutzucker von ___.", "answer": "40", "alternatives": ["vierzig"]},
    {"type": "mc", "prompt": "Was gilt für Herrn Krügers Insulin am Abend?", "options": ["Doppelte Dosis", "Nur nach Rücksprache mit dem Arzt", "Kein Insulin mehr", "Wie immer"], "answer": 1},
    {"type": "mc", "prompt": "Was ist ein „Zugang“ in diesem Text?", "options": ["Ein Venenzugang", "Ein neuer Patient", "Eine Tür", "Ein Computerpasswort"], "answer": 1, "explanation": "Im Stationsjargon ist ein „Zugang“ ein neu aufgenommener Patient. Es kann aber auch einen Venenzugang meinen – der Kontext entscheidet."},
    {"type": "gap", "prompt": "Der neue Patient kommt angeblich mit einer ___ (kurze Bewusstlosigkeit).", "answer": "Synkope"}
  ],
  "audio_path": "/audio/m15-schnelle-uebergabe.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001504', '10000000-0000-4000-8000-000000000015', 'listening',
 'Hören: Nachricht auf dem Anrufbeantworter', 'Listening: answering machine message', 4, true, $j${
  "intro_de": "Eine Angehörige aus Norddeutschland spricht schnell auf den Anrufbeantworter der Station. Notiere Name, Anliegen und Rückrufnummer.",
  "intro_en": "A relative from northern Germany leaves a fast message on the ward's answering machine. Note name, request and call-back number.",
  "transcript": "Frau Hansen: Ja, moin, hier ist Hansen, Ute Hansen, ich bin die Tochter von Gerd Petersen, Zimmer zwölf. Ich wollt nur kurz Bescheid sagen, ich schaff das heute doch nicht mehr, ich komm erst Sonnabend so gegen halb drei. Mein Vater braucht dringend neue Hörgerätebatterien, die liegen in seiner Nachttischschublade, ganz hinten, in so 'ner kleinen blauen Dose. Und können Sie ihm bitte sagen, dass der Hund gut versorgt ist, da macht er sich immer Sorgen. Wenn was ist, rufen Sie mich gern an, null eins sieben zwei, vier fünf drei, acht acht neun eins. Danke, tschüss!",
  "max_plays": 2,
  "questions": [
    {"type": "gap", "prompt": "Die Anruferin heißt Ute ___.", "answer": "Hansen"},
    {"type": "mc", "prompt": "Wann kommt sie zu Besuch?", "options": ["Heute um 14:30 Uhr", "Samstag gegen 14:30 Uhr", "Sonntag gegen 15:30 Uhr", "Morgen früh"], "answer": 1},
    {"type": "mc", "prompt": "Was braucht Herr Petersen?", "options": ["Neue Brille", "Hörgerätebatterien", "Frische Wäsche", "Seine Medikamente"], "answer": 1},
    {"type": "mc", "prompt": "Wo sind die Batterien?", "options": ["Im Schrank", "In der Nachttischschublade in einer blauen Dose", "Im Bad", "In seiner Jacke"], "answer": 1},
    {"type": "mc", "prompt": "Was soll man Herrn Petersen ausrichten?", "options": ["Dass die Tochter krank ist", "Dass der Hund gut versorgt ist", "Dass er bald entlassen wird", "Dass er anrufen soll"], "answer": 1},
    {"type": "gap", "prompt": "Rückrufnummer: 0172 ___ (sieben Ziffern ohne Leerzeichen).", "answer": "4538891", "alternatives": ["453 8891", "453-8891"]}
  ],
  "audio_path": "/audio/m15-anrufbeantworter.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001505', '10000000-0000-4000-8000-000000000015', 'dialogue',
 'Dialog: Richtig nachfragen, wenn man nicht versteht', 'Dialogue: asking back when you don''t understand', 5, true, $j${
  "intro_de": "Niemand versteht alles. Wichtig ist, höflich nachzufragen und das Verstandene zu wiederholen. Achte auf die Strategien von Pflegefachkraft Mariam.",
  "intro_en": "Nobody understands everything. What matters is asking politely and repeating what you understood. Notice nurse Mariam's strategies.",
  "lines": [
    {"speaker": "Herr Brandt", "text": "Schwester, mir is' heut so blümerant, und mein Ticker spinnt auch wieder."},
    {"speaker": "Mariam", "text": "Entschuldigung, Herr Brandt, das Wort „blümerant“ kenne ich nicht. Können Sie mir erklären, wie Sie sich fühlen?"},
    {"speaker": "Herr Brandt", "text": "Na, so flau, so komisch im Kopf, als ob ich gleich umkippe."},
    {"speaker": "Mariam", "text": "Ihnen ist also schwindelig, und Sie haben das Gefühl, Sie könnten ohnmächtig werden. Habe ich das richtig verstanden?"},
    {"speaker": "Herr Brandt", "text": "Genau. Und der Ticker, also das Herz, das klopft so schnell."},
    {"speaker": "Mariam", "text": "Seit wann haben Sie das Herzklopfen?"},
    {"speaker": "Herr Brandt", "text": "Seit dem Frühstück, so seit 'ner guten Stunde."},
    {"speaker": "Mariam", "text": "Könnten Sie das bitte noch einmal langsamer sagen? Seit wann genau?"},
    {"speaker": "Herr Brandt", "text": "Seit etwas mehr als einer Stunde."},
    {"speaker": "Mariam", "text": "Danke. Ich messe jetzt sofort Ihren Puls und Blutdruck. Bleiben Sie bitte liegen, und ich informiere gleich die Ärztin."}
  ],
  "questions": [
    {"type": "mc", "prompt": "Was bedeutet „blümerant“ hier?", "options": ["Fröhlich", "Schwindelig, unwohl", "Hungrig", "Müde"], "answer": 1},
    {"type": "mc", "prompt": "Was meint Herr Brandt mit „Ticker“?", "options": ["Die Uhr", "Das Herz", "Den Blutdruck", "Das Telefon"], "answer": 1},
    {"type": "mc", "prompt": "Mit welcher Strategie sichert Mariam ihr Verständnis?", "options": ["Sie nickt nur.", "Sie fasst zusammen und fragt: „Habe ich das richtig verstanden?“", "Sie ignoriert das Wort.", "Sie ruft eine Kollegin."], "answer": 1},
    {"type": "gap", "prompt": "„Könnten Sie das bitte noch einmal ___ sagen?“", "answer": "langsamer"},
    {"type": "gap", "prompt": "Das Herzklopfen besteht seit etwas mehr als einer ___.", "answer": "Stunde"}
  ],
  "audio_path": "/audio/m15-nachfragen.mp3"
}$j$::jsonb),

('20000000-0000-4000-8000-000000001506', '10000000-0000-4000-8000-000000000015', 'quiz',
 'Quiz: Von der Umgangssprache zur Fachsprache', 'Quiz: from colloquial to technical language', 6, true, $j${
  "intro_de": "Was meint der Patient? Übersetze in die Fachsprache für die Dokumentation.",
  "intro_en": "What does the patient mean? Translate into technical language for documentation.",
  "questions": [
    {"type": "mc", "prompt": "„Ich krieg so schlecht Luft.“", "options": ["Dyspnoe (Atemnot)", "Diarrhö", "Dysphagie", "Hypertonie"], "answer": 0},
    {"type": "mc", "prompt": "„Ich hab Wasser in den Beinen.“", "options": ["Fieber", "Ödeme", "Exsikkose", "Obstipation"], "answer": 1},
    {"type": "mc", "prompt": "„Ich kann seit drei Tagen nicht.“ (auf der Toilette, Stuhlgang)", "options": ["Harnverhalt", "Obstipation", "Inkontinenz", "Erbrechen"], "answer": 1},
    {"type": "gap", "prompt": "„Mir ist kotzübel.“ → Der Patient klagt über starke ___.", "answer": "Übelkeit", "alternatives": ["Nausea"]},
    {"type": "mc", "prompt": "„Das Essen bleibt mir im Hals stecken.“", "options": ["Dysphagie (Schluckstörung)", "Dyspnoe", "Dysurie", "Dysarthrie"], "answer": 0},
    {"type": "mc", "prompt": "Du verstehst einen Ausdruck nicht. Was ist die beste Reaktion?", "options": ["So tun, als hättest du verstanden.", "„Entschuldigung, das Wort kenne ich nicht. Können Sie es anders sagen?“", "Das Thema wechseln.", "Die Angehörigen später fragen."], "answer": 1}
  ]
}$j$::jsonb),

('20000000-0000-4000-8000-000000001507', '10000000-0000-4000-8000-000000000015', 'speaking',
 'Sprechen: Nachfragen und zusammenfassen', 'Speaking: asking back and summarising', 7, true, $j${
  "intro_de": "Trainiere die Strategien aus dem Dialog. Stell dir vor, Frau Wimmer hat dir das im Material schnell und umgangssprachlich erzählt.",
  "intro_en": "Practise the strategies from the dialogue. Imagine Mrs Wimmer told you what is in the material quickly and colloquially.",
  "task_de": "Reagiere auf Frau Wimmer: Frage bei zwei Ausdrücken nach, die du nicht sicher verstehst. Fasse danach in deinen Worten zusammen, was sie gesagt hat („Habe ich Sie richtig verstanden …?“). Sag ihr am Ende, was du jetzt tust.",
  "task_en": "Respond to Mrs Wimmer: ask about two expressions you're not sure about. Then summarise what she said in your own words (“Did I understand correctly …?”). Finally tell her what you will do now.",
  "text": "Frau Wimmer (schnell, umgangssprachlich):\n„Ach, heut ist mir gar nicht gut. Mir ist ganz damisch im Kopf, und das Herz, das rast wie verrückt. Gegessen hab ich nix, nur einen Schluck Kaffee. Und meine Wassertablette hab ich heut früh auch vergessen, glaub ich. Die Beine sind ganz dick.“\n\nHinweis: „damisch“ (bairisch) = benommen, schwindelig",
  "hints": ["Entschuldigung, was meinen Sie mit …?", "Können Sie das bitte noch einmal langsamer sagen?", "Habe ich Sie richtig verstanden, dass …?", "Ich messe jetzt … und informiere …"],
  "max_seconds": 120
}$j$::jsonb)

on conflict (id) do update set module_id = excluded.module_id, kind = excluded.kind, title_de = excluded.title_de,
  title_en = excluded.title_en, sort = excluded.sort, published = excluded.published, content = excluded.content;
