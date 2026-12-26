/* Gemeinsamer Inhalt für alle Aufbau- und Stil-Varianten.
   Texte hier ändern – sie erscheinen automatisch in jeder Kombination. */
window.C = {
  name: 'Josef Engl',
  sub: 'Energiekostenoptimierung',
  firma: 'Handelsagentur – Josef Engl',
  contact: {
    tel: '08544 9746100', telHref: '+4985449746100',
    mobil: '0176 70352680', mobilHref: '+4917670352680',
    mail: 'energiekostenoptimierungengl@gmail.com',
    adresse: 'Neusessing 17, 94529 Aicha vorm Wald'
  },
  sectors: ['Handwerk', 'Gewerbe', 'Dienstleistung', 'Industrie', 'Logistik'],

  // Einstiegstext – passend zum jeweiligen Stil (Ton der Ansprache)
  heroes: {
    1: { kicker: 'Unabhängige Energieberatung für Unternehmen', h1: 'Energiekosten senken – <strong>mit dem ganzen Markt im Blick.</strong>', lead: 'Ich finde die Kostenverursacher in Ihrem Energieverbrauch, vergleiche unabhängige Angebote und Technologien und bringe die Lösung, die wirklich zu Ihrem Betrieb passt, in die Umsetzung.' },
    2: { kicker: 'Energieberatung aus Niederbayern', h1: 'Energiekosten senken – mit einem Ansprechpartner, der sich kümmert.', lead: 'Seit 2015 helfe ich Betrieben in Bayern und darüber hinaus, ihre Energiekosten nachhaltig zu senken: unabhängig, mit einem starken Netzwerk und mit dem Blick für das, was in der Praxis funktioniert.' },
    3: { kicker: 'Unabhängige Energieberatung für Unternehmen', h1: 'Energie kostet. <strong>Aber nicht mehr als nötig.</strong>', lead: 'Ich finde die Kostenverursacher in Ihrem Energieverbrauch, vergleiche unabhängige Angebote und Technologien und bringe die Lösung, die zu Ihrem Betrieb passt, in die Umsetzung.' },
    4: { kicker: 'Unabhängige Energieberatung für Unternehmen', h1: 'Energie sparen, wo es sich <strong>wirklich lohnt.</strong>', lead: 'Ich finde die Kostenverursacher in Ihrem Energieverbrauch, vergleiche unabhängige Angebote und Technologien und bringe die Lösung, die zu Ihrem Betrieb passt, in die Umsetzung – wirtschaftlich und nachhaltig.' },
    5: { kicker: 'Energieberatung für Unternehmen', h1: 'Energiekosten senken – <strong>ganz ohne Kopfzerbrechen.</strong>', lead: 'Sie kümmern sich um Ihr Geschäft, ich mich um Ihre Energiekosten: unabhängig, verständlich erklärt und mit einem Netzwerk, das die passenden Lösungen auch umsetzt.' }
  },

  cats: {
    k: { name: 'Kaufmännisch', h: 'Günstiger einkaufen', p: 'Strom- und Gasbeschaffung, Verträge, Netzentgelte, Steuern und Abgaben – oft der schnellste Hebel.' },
    t: { name: 'Technisch', h: 'Weniger verbrauchen', p: 'Erzeugung, Speicherung, effiziente Anlagen und Abwärme – passend zu Ihren Prozessen.' },
    f: { name: 'Förderung & Nachweise', h: 'Klüger finanzieren', p: 'Förderprogramme und Energieaudit so nutzen, dass sich Investitionen schneller rechnen.' }
  },

  intro: {
    h: 'Kennen Sie alle Kostenverursacher in Ihrem Energieverbrauch?',
    p: 'Die meisten Betriebe kennen ihre Energierechnung – aber nicht jede Stelle, an der Geld verloren geht. Ich schaue auf das Ganze: Einkauf, Technik, Förderung. Und ich bleibe dran, bis die Einsparung umgesetzt ist.'
  },
  steps: [
    ['Bestandsaufnahme', 'Verbräuche, Lastgänge, Verträge und Anlagen: Wir verschaffen uns ein klares Bild, wo Ihre Energie und Ihr Geld hingehen.'],
    ['Probleme und Chancen erkennen', 'Mit dem Blick von außen und dem Wissen aus meinem Netzwerk werden auch die Einsparpotenziale sichtbar, die im Alltag untergehen.'],
    ['Unabhängig vergleichen', 'Ich hole verschiedene, voneinander unabhängige Angebote und Lösungswege ein – kein Anbieter gibt die Richtung vor.'],
    ['Maßgeschneidert entscheiden', 'Sie bekommen eine nachvollziehbare Empfehlung mit Kosten, Einsparung, Förderung und Amortisation.'],
    ['Umsetzen und begleiten', 'Ich koordiniere die passenden Fachleute und begleite die Umsetzung – ein Ansprechpartner für das gesamte Projekt.']
  ],

  // c = Kategorie, i = Icon, k = Stichworte für den Energie-Check
  solutions: [
    { c: 'k', i: 'euro', h: 'Energieeinkauf Strom & Gas', k: ['preise', 'vertrag', 'gross'], p: 'Marktgerechte Preise durch professionelles Einkaufsmanagement: passende Beschaffungsstrategie vom Festpreis bis zum Portfoliomanagement, transparente Abrechnung – auch für Ökostrom und Ökogas.' },
    { c: 'k', i: 'doc', h: 'Rechnungs- und Vertragsprüfung', k: ['preise', 'vertrag'], p: 'Abrechnungen, Tarifeinstufung, Messstellen und Vertragskonditionen auf Fehler und verschenktes Geld prüfen.' },
    { c: 'k', i: 'peak', h: 'Netzentgelte & Lastspitzen', k: ['preise', 'gross'], p: 'Lastgang analysieren, teure Leistungsspitzen erkennen und Möglichkeiten für reduzierte Netzentgelte prüfen.' },
    { c: 'k', i: 'grid', h: 'Netzoptimierung', k: ['gross', 'anlagen'], p: 'Ab etwa 150.000 kWh Jahresverbrauch prüfen wir, ob eine Optimierung der Netzqualität in Ihrem Betrieb eine nachhaltige, wirtschaftlich attraktive Einsparung bringt.' },
    { c: 'k', i: 'tax', h: 'Steuern & Abgaben', k: ['preise', 'gross'], p: 'Prüfen, welche Entlastungen bei Strom- und Energiesteuer oder Umlagen für Ihr Unternehmen in Frage kommen.' },
    { c: 't', i: 'sun', h: 'Photovoltaik & Eigenverbrauch', k: ['pv', 'eigentum'], p: 'Von der Dachanlage bis zum Solarpark: geplant auf Ihren Verbrauch, inklusive Genehmigungen und Anträgen. Auch Direktvermarktung von Überschussstrom.' },
    { c: 't', i: 'bat', h: 'Batteriespeicher & Lastmanagement', k: ['pv', 'gross'], p: 'Strom zwischenspeichern, Spitzen kappen und Verbraucher intelligent steuern.' },
    { c: 't', i: 'heat', h: 'Wärmepumpe & moderne Heiztechnik', k: ['waerme', 'eigentum'], p: 'Effiziente Wärmeerzeugung mit dem passenden Energieträger und Wärmerückgewinnung aus Druckluft, Kälte- und Produktionsprozessen.' },
    { c: 't', i: 'flame', h: 'BHKW & Kraft-Wärme-Kopplung', k: ['waerme', 'gross'], p: 'Blockheizkraftwerke von klein bis groß – mit Erdgas, Öl, Hackschnitzeln, Methanol oder Wasserstoff –, wenn Strom- und Wärmebedarf zusammenpassen.' },
    { c: 't', i: 'snow', h: 'Kälte- & Klimatechnik', k: ['kaelte', 'anlagen'], p: 'Für Bäckereien, Metzgereien, Büros und Produktion – mit moderner Wärmerückgewinnung, damit die Abwärme nicht verloren geht.' },
    { c: 't', i: 'bulb', h: 'Beleuchtung', k: ['anlagen'], p: 'Moderne LED-Beleuchtung mit Lichtsteuerung oder als Retrofit, Lichtplanung nach Arbeitsstättenrichtlinien – inklusive Montage.' },
    { c: 't', i: 'gear', h: 'Druckluft, Antriebe & Pumpen', k: ['anlagen', 'gross'], p: 'Leckagen finden, Motoren und Pumpen modernisieren, Drehzahlregelung einsetzen.' },
    { c: 't', i: 'drop', h: 'Umwelttechnik & Trocknung', k: ['spezial'], p: 'Anlagen zur Schlammtrocknung für Kommunen, Kläranlagen und Biogasanlagenbetreiber – Planung und Bau mit einem spezialisierten Hersteller.' },
    { c: 't', i: 'car', h: 'E-Mobilität & Ladeinfrastruktur', k: ['mobil', 'pv'], p: 'Ladepunkte für Fuhrpark, Mitarbeitende und Kunden – abgestimmt auf Netzanschluss und Eigenerzeugung.' },
    { c: 'f', i: 'audit', h: 'Energieaudit nach DIN EN 16247', k: ['audit', 'gross'], p: 'Durchgeführt von zertifizierten, BAFA-zugelassenen Energieberatern – inklusive Koordination und Förderantrag. Dazu Managementsysteme nach ISO 50001, 14001 und 9001.' },
    { c: 'f', i: 'gift', h: 'Fördermittelberatung', k: ['foerder', 'waerme', 'pv', 'anlagen'], p: 'Über 900 Förderprogramme bundesweit: Ich finde die passenden für Modernisierung und Neuanschaffung und begleite Antrag, Abwicklung mit Förderbank und Mittelverwendung.' },
    { c: 'f', i: 'brief', h: 'Unternehmensberatung', k: ['foerder'], p: 'Gemeinsam mit erfahrenen Beratern: Existenzgründung, Unternehmensfinanzierung, Vertrieb und Marketing, Sanierung.' },
    { c: 'f', i: 'map', h: 'Energiekonzept', k: ['konzept'], p: 'Ein Fahrplan, der alle Maßnahmen sinnvoll aufeinander abstimmt und priorisiert – statt Einzellösungen nach dem Zufallsprinzip.' }
  ],
  open: { i: 'search', h: 'Ihre Aufgabe passt in keine Schublade?', p: 'Dann suche ich gezielt weiter: nach anderen Technologien, neuen Anbietern und Lösungen, die erst seit kurzem am Markt sind – und prüfe sie auf Praxistauglichkeit.' },

  innovation: {
    h: 'Marktneuheiten mit Augenmaß',
    p: [
      'Der Energiemarkt verändert sich ständig: neue Speichertechnik, neue Tarifmodelle, neue Förderprogramme. Ich halte dauerhaft Ausschau nach dem, was neu ist – und prüfe nüchtern, ob es in der Praxis hält, was es verspricht.',
      'Passt keine Standardlösung, suche ich gezielt weiter. Sie bekommen nur auf den Tisch, was technisch ausgereift, wirtschaftlich sinnvoll und für Ihren Betrieb machbar ist.'
    ],
    funnel: [
      ['Beobachten', 'Markt, Messen, Hersteller', 'Neuheiten und Ideen', 100],
      ['Technisch prüfen', 'Reife, Normen, Referenzen', 'Was funktioniert?', 80],
      ['Wirtschaftlich rechnen', 'Kosten, Förderung, Amortisation', 'Was rechnet sich?', 60],
      ['Praxis-Check', 'Ihr Betrieb, Ihre Abläufe', 'Was passt?', 42],
      ['Empfehlung', '', 'Ihre Lösung', 30]
    ],
    checks: ['Hersteller- und anbieterunabhängig', 'Machbarkeit vor Mode', 'Offen für neue Wege, wenn es Standardlösungen nicht tun', 'Erfahrungswerte aus dem Netzwerk statt Prospektversprechen']
  },

  network: {
    h: 'Ein gewachsenes Netzwerk – ein Ansprechpartner',
    p: 'Seit 2015 ist ein Netzwerk aus erfahrenen Fachleuten entstanden. Für jedes Projekt stelle ich das passende Team zusammen – unabhängig und ohne feste Bindung an einen einzelnen Anbieter. Meine Partner bringen langjährige Erfahrung und nachweisbar erfolgreiche Referenzen mit. Sie müssen nicht selbst suchen, vergleichen und koordinieren.',
    items: [
      ['Energiemanagement & Einkauf', 'für Beschaffung, Portfolio und Abrechnung'],
      ['Ingenieurbüros für Energieberatung', 'mit BAFA-Zulassung und ISO-Zertifizierungen'],
      ['Förder- & Unternehmensberater', 'mit bundesweiter Zulassung'],
      ['Photovoltaik & Heizungsbau', 'für Planung und saubere Umsetzung vor Ort'],
      ['Kälte- & Klimatechnik', 'für Handwerk, Handel, Büro und Produktion'],
      ['Lichtplanung & Montage', 'für Gewerbe- und Industriebeleuchtung'],
      ['Anlagenbau', 'für Planung und Bau von Trocknungsanlagen'],
      ['Empfehlungen aus dem Kundenkreis', 'Erfahrungen von Betrieben, die schon umgesetzt haben']
    ],
    note: '<b>Wer konkret zu Ihrem Projekt passt,</b> besprechen wir im persönlichen Gespräch. Die Auswahl richtet sich allein nach Ihrer Aufgabe – nicht nach Provisionen oder festen Partnerschaften.'
  },

  about: {
    lead: 'Gelernter Elektriker, über 35 Jahre Erfahrung in Verkauf und Vertrieb – und seit 2015 unabhängiger Berater, der Gewerbekunden aus den verschiedensten Branchen in Bayern und darüber hinaus hilft, ihre Energiekosten nachhaltig zu senken.',
    p: [
      'Ich bewerte Ihren Betrieb energetisch neutral, finde Einsparmöglichkeiten und setze sie mit Ihnen um. Für Energieaudits und geförderte Beratungen arbeite ich mit zertifizierten, BAFA-zugelassenen Sachverständigen zusammen, für die Umsetzung mit fachkompetenten Partnern aus meinem Netzwerk.',
      'Ihr Vorteil: Sie haben einen Ansprechpartner, der sich um Ihre unterschiedlichen Themen kümmert, den Markt im Blick behält und dafür sorgt, dass Sie die bestmögliche Lösung bekommen.'
    ],
    facts: [['Seit 2015', 'Handelsagentur mit Schwerpunkt Energieeffizienz'], ['35+ Jahre', 'Erfahrung in Verkauf und Vertrieb'], ['Elektriker', 'technisches Fundament aus der Ausbildung']],
    cv: [
      ['Ausbildung', 'Abgeschlossene Berufsausbildung als Elektriker'],
      ['Vertrieb', 'Über 35 Jahre Verkauf und Vertrieb in unterschiedlichen Branchen, u. a. Außendienst im Großhandel und Vertrieb von Spannungsreglern'],
      ['2015', 'Gründung der Handelsagentur mit Schwerpunkt Vertriebsunterstützung und Energieeffizienz'],
      ['Seit 2015', 'Energieberatung für den Mittelstand in Kooperation mit zertifizierten, BAFA-zugelassenen Sachverständigen und Umsetzung mit fachkompetenten Partnern'],
      ['Weiterbildung', 'Kybernetische Gesprächsführung']
    ]
  },

  kontakt: {
    h: 'Lassen Sie uns über Ihre Energiekosten sprechen',
    p: 'Das Erstgespräch ist unverbindlich. Erzählen Sie mir kurz, worum es geht – ich melde mich zeitnah bei Ihnen.'
  },

  energieCheck: {
    h: 'Der Energie-Check',
    lead: 'Vier kurze Fragen, etwa eine Minute. Danach sehen Sie, welche Hebel für Ihren Betrieb in Frage kommen – und können das Ergebnis direkt an mich schicken.',
    teaserH: 'Welche Hebel passen zu Ihrem Betrieb?',
    teaserP: 'Beantworten Sie vier kurze Fragen und erhalten Sie in etwa einer Minute einen ersten Überblick. Unverbindlich, ohne Anmeldung.'
  },

  // Fragen für den Energie-Check
  check: [
    { id: 'branche', label: 'Branche', q: 'In welcher Branche ist Ihr Betrieb tätig?', multi: false,
      o: [['Handwerk', ''], ['Gewerbe & Handel', ''], ['Dienstleistung & Büro', ''], ['Industrie & Produktion', 'anlagen'], ['Logistik', 'mobil'], ['Kommune / Sonstiges', 'spezial']] },
    { id: 'verbrauch', label: 'Stromverbrauch', q: 'Wie hoch ist Ihr Stromverbrauch ungefähr im Jahr?', hint: 'Steht auf Ihrer Jahresabrechnung. Eine Schätzung reicht.', multi: false,
      o: [['unter 50.000 kWh', 'klein'], ['50.000 – 150.000 kWh', ''], ['150.000 – 1 Mio. kWh', 'gross'], ['über 1 Mio. kWh', 'gross audit'], ['weiß ich nicht', '']] },
    { id: 'gebaeude', label: 'Gebäude', q: 'Sind die Gebäude in Ihrem Eigentum?', multi: false,
      o: [['Ja, Eigentum', 'eigentum'], ['Teilweise', 'eigentum'], ['Nein, gemietet', '']] },
    { id: 'themen', label: 'Themen', q: 'Was beschäftigt Sie gerade?', hint: 'Mehrfachauswahl möglich.', multi: true,
      o: [['Hohe Strom- und Gaspreise', 'preise'], ['Verträge laufen bald aus', 'vertrag'], ['Heizung oder Wärme erneuern', 'waerme'], ['Photovoltaik / Speicher interessant', 'pv'], ['Alte Beleuchtung oder Anlagen', 'anlagen'], ['Kühlung und Klima', 'kaelte'], ['Fuhrpark / E-Mobilität', 'mobil'], ['Fördermittel nutzen', 'foerder'], ['Energieaudit ist Pflicht', 'audit'], ['Ich will einfach wissen, wo ich stehe', 'konzept']] }
  ]
};
