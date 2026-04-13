export type Language = "de" | "en";

export const translations = {
  // Home
  home: {
    title: {
      de: "Wenn dein Gehirn lacht,\ngeht es dir gut.",
      en: "When your brain laughs,\nyou feel good.",
    },
    subtitle: {
      de: "Aktiviere dein Belohnungssystem\nund forme neue innere Bilder.",
      en: "Activate your reward system\nand shape new inner images.",
    },
    cta: { de: "Start", en: "Begin" },
  },

  // Welcome
  welcome: {
    title: { de: "Willkommen zu:\nWenn das Gehirn lacht", en: "Welcome to:\nWhen the Brain Laughs" },
    intro: {
      de: "Entdecke einen neuen Weg, dein Belohnungssystem gezielt zu mobilisieren. Mit der Kraft modularer Bilder aktivieren wir jene Zentren, die dein Gehirn \u201Ezum Lachen\u201C bringen.",
      en: "Discover a new way to purposefully activate your reward system. With the power of modular images, we activate the centres that make your brain 'laugh'.",
    },
    motto: {
      de: "Denn: Geht es deinem Gehirn gut, geht es auch dir gut.",
      en: "Because: When your brain feels good, you feel good too.",
    },
    greeting: { de: "Herzliche Grüße,\nKurt Bauer", en: "Warm regards,\nKurt Bauer" },
    cta: { de: "Meinen Prozess starten", en: "Start my process" },
  },

  // Onboarding
  onboarding: {
    title: { de: "Dein Weg in 5 Schritten", en: "Your path in 5 steps" },
    subtitle: { de: "Das erwartet dich", en: "What awaits you" },
    cta: { de: "Verstanden – Los geht's!", en: "Got it – Let's go!" },
    steps: [
      {
        title: { de: "Befindlichkeit", en: "Well-being" },
        description: { de: "Beschreibe dein aktuelles Empfinden mit Reglern.", en: "Describe your current feelings with sliders." },
      },
      {
        title: { de: "Stimmungsbild", en: "Mood image" },
        description: { de: "Dein inneres Bild entsteht.", en: "Your inner image emerges." },
      },
      {
        title: { de: "Die Mühle", en: "The Mill" },
        description: { de: "Blockaden werden verarbeitet.", en: "Blockages are processed." },
      },
      {
        title: { de: "Kraftbild", en: "Power image" },
        description: { de: "Ein neues Bild stärkt dein Gehirn.", en: "A new image strengthens your brain." },
      },
      {
        title: { de: "Galerie", en: "Gallery" },
        description: { de: "Deine Kraftbilder bleiben gespeichert.", en: "Your power images remain saved." },
      },
    ],
  },

  // Process nav
  process: {
    steps: {
      befindlichkeit: { de: "Befindlichkeit", en: "Well-being" },
      stimmungsbild: { de: "Stimmungsbild", en: "Mood image" },
      muehle: { de: "Mühle", en: "Mill" },
      wiese: { de: "Wiese", en: "Meadow" },
    },
  },

  // BefindlichkeitStep
  befindlichkeit: {
    title: { de: "Wie geht es dir gerade?", en: "How are you feeling right now?" },
    pageTitle: { de: "Deine\nBefindlichkeit", en: "Your\nWell-being" },
    subtitle: { de: "Bewege die Regler intuitiv.", en: "Move the sliders intuitively." },
    cta: { de: "Weiter zum Stimmungsbild", en: "Continue to mood image" },
    poles: {
      enge_weite: { left: { de: "Gelassenheit", en: "Serenity" }, right: { de: "Stress", en: "Stress" } },
      naehe_distanz: { left: { de: "Nähe", en: "Closeness" }, right: { de: "Distanz", en: "Distance" } },
      druck_freiheit: { left: { de: "Druck", en: "Pressure" }, right: { de: "Freiheit", en: "Freedom" } },
      starre_bewegung: { left: { de: "Starre", en: "Rigidity" }, right: { de: "Bewegung", en: "Movement" } },
      dunkel_licht: { left: { de: "Dunkel", en: "Dark" }, right: { de: "Licht", en: "Light" } },
    },
  },

  // MomentbildStep
  momentbild: {
    title: { de: "Dein Stimmungsbild", en: "Your mood image" },
    subtitle: { de: "Drücke den Button und dein Bild entsteht.", en: "Press the button and your image is created." },
    weaving: { de: "Dein Stimmungsbild wird gewebt…", en: "Your mood image is being woven…" },
    errorTitle: { de: "Bildgenerierung fehlgeschlagen", en: "Image generation failed" },
    errorDesc: { de: "Bitte versuche es erneut.", en: "Please try again." },
    noImage: { de: "Kein Bild erhalten", en: "No image received" },
    reward: { de: "Dein Gehirn lacht!", en: "Your brain is laughing!" },
    reflective: {
      de: "Lass das Stimmungsbild auf dich wirken!\nWenn du bereit bist, dann geben wir das Bild\nin die Mühle und zermahlen es.",
      en: "Let the mood image sink in!\nWhen you're ready, we'll put the image\ninto the mill and grind it.",
    },
    generate: { de: "Stimmungsbild erzeugen", en: "Generate mood image" },
    ready: { de: "Ich bin bereit", en: "I'm ready" },
    regenerate: { de: "Stimmungsbild neu erzeugen", en: "Regenerate mood image" },
    back: { de: "Empfinden verfeinern", en: "Refine feeling" },
  },

  // MuehlenIntroStep
  muehlenIntro: {
    title: {
      de: "Die Mühle",
      en: "The Mill",
    },
    description: {
      de: "Dein Stimmungsbild zeigt, wie es dir gerade geht.\nJetzt legen wir es in die Mühle – und zermahlen es.\n\nDas Alte wird losgelassen.\nSo entsteht Raum für Neues.",
      en: "Your mood image shows how you're feeling right now.\nNow we place it in the mill – and grind it.\n\nThe old is released.\nThis creates space for something new.",
    },
    hint: {
      de: "Fahre gleich mit dem Finger im Kreis\num die Mühle, um den Mahlvorgang zu starten.",
      en: "Trace your finger in a circle\naround the mill to start the grinding process.",
    },
    cta: { de: "Zur Mühle", en: "To the mill" },
  },

  // MuehlenStep
  muehle: {
    title: { de: "Ich zerreibe meine", en: "I grind my" },
    titleBold: { de: "BLOCKADEN", en: "BLOCKAGES" },
    done: { de: "Das Alte ist zermahlen.", en: "The old has been ground." },
    tracing: { de: "Spüre den Widerstand…", en: "Feel the resistance…" },
    instruction: {
      de: "Fahre mit deinem Finger im Kreis um die Mühle.\nSo wird dein Bild zermahlen.",
      en: "Trace your finger in a circle around the mill.\nThis grinds your image.",
    },
    skip: { de: "Überspringen", en: "Skip" },
    cta: { de: "Ich bin bereit – weiter zur Wiese", en: "I'm ready – on to the meadow" },
  },

  // KraftortStep
  kraftort: {
    title: { de: "Dein Kraftbild. Raum zum Leben.", en: "Your power image. Space to live." },
    subtitle: { de: "Nimm dieses Bild in dir auf.", en: "Absorb this image." },
    generating: { de: "Dein Kraftbild entsteht…", en: "Your power image is forming…" },
    errorTitle: { de: "Kraftbild-Generierung fehlgeschlagen", en: "Power image generation failed" },
    errorDesc: { de: "Bitte versuche es erneut.", en: "Please try again." },
    affirmation: { de: "Mein Gehirn formt neue Wege – jetzt.", en: "My brain is forging new paths – now." },
    download: { de: "Bild speichern", en: "Save image" },
    print: { de: "Als Kraftbild drucken", en: "Print as power image" },
    breathing: { de: "Atme tief ein … und aus. Spüre, wie sich dieser Ort in dir verankert.", en: "Breathe deeply in … and out. Feel this place anchoring within you." },
    save: { de: "In Galerie speichern", en: "Save to gallery" },
    saving: { de: "Wird gespeichert…", en: "Saving…" },
    saveSuccess: { de: "In Galerie gespeichert ✨", en: "Saved to gallery ✨" },
    saveError: { de: "Fehler beim Speichern", en: "Error saving" },
    printTitle: { de: "Kraftbild drucken", en: "Print power image" },
  },

  // Gallery
  gallery: {
    title: { de: "Meine Galerie", en: "My Gallery" },
    banner: { de: "Hier kannst du dir dein Kraftbild mehrere Tage ansehen.", en: "You can view your power image here for several days." },
    sessions: { de: "Sitzungen", en: "Sessions" },
    session: { de: "Sitzung", en: "Session" },
    newSession: { de: "Neue Sitzung", en: "New session" },
    empty: { de: "Noch keine Kraftbilder vorhanden.", en: "No power images yet." },
    firstProcess: { de: "Ersten Prozess starten", en: "Start first process" },
    noImage: { de: "Kein Bild", en: "No image" },
    deleted: { de: "Bild gelöscht", en: "Image deleted" },
    hint: {
      de: "Tippe auf ein Kraftbild, um auch dein Stimmungsbild zu sehen – und die Veränderung zu erleben.",
      en: "Tap a power image to also see your mood image – and experience the transformation.",
    },
    infoLink: { de: "Informationen für Neugierige", en: "Information for the curious" },
    deleteTitle: { de: "Bild dauerhaft löschen?", en: "Permanently delete image?" },
    deleteDesc: { de: "Dieser Vorgang kann nicht rückgängig gemacht werden.", en: "This action cannot be undone." },
    cancel: { de: "Abbrechen", en: "Cancel" },
    delete: { de: "Löschen", en: "Delete" },
    copyToast: { de: "Affirmation kopiert ✨", en: "Affirmation copied ✨" },
    tapToCopy: { de: "antippen zum kopieren", en: "tap to copy" },
    copied: { de: "kopiert ✓", en: "copied ✓" },
    error: { de: "Fehler", en: "Error" },
  },

  // SessionDetailModal
  sessionDetail: {
    stimmungsbild: { de: "Stimmungsbild", en: "Mood image" },
    kraftort: { de: "Kraftort", en: "Power place" },
    befindlichkeit: { de: "Befindlichkeit", en: "Well-being" },
    affirmation: { de: "Affirmation", en: "Affirmation" },
    notiz: { de: "Notiz", en: "Note" },
    sliders: {
      dunkel_licht: { left: { de: "Dunkel", en: "Dark" }, right: { de: "Licht", en: "Light" } },
      starre_bewegung: { left: { de: "Starre", en: "Rigidity" }, right: { de: "Bewegung", en: "Movement" } },
      druck_freiheit: { left: { de: "Druck", en: "Pressure" }, right: { de: "Freiheit", en: "Freedom" } },
    },
  },

  // Info
  info: {
    title: { de: "Die Kraft der Bilder", en: "The Power of Images" },
    section1Title: { de: "Visuelle Kommunikation", en: "Visual Communication" },
    section1: {
      de: "Bilder sind die Muttersprache deines Gehirns. Während Worte oft gefiltert werden, erreichen visuelle Impulse unmittelbar dein Belohnungszentrum. Ein Stimmungsbild oder ein Kraftbild wirkt in dem Moment, in dem es auf dem Bildschirm erscheint – die Information kommt sofort dort an, wo sie Veränderung bewirken kann.",
      en: "Images are your brain's native language. While words are often filtered, visual impulses reach your reward centre directly. A mood image or power image works the moment it appears on screen – the information arrives instantly where it can create change.",
    },
    section2Title: { de: "Individuelle Resonanz", en: "Individual Resonance" },
    section2: {
      de: "Hinter jedem Bild steht eine enorme Vielfalt: Aus 10⁵ Verbindungen ergeben sich Milliarden von Permutationen. Mithilfe der KI wird so ein Bild erschaffen, das exakt auf dich und deine momentanen Eingaben abgestimmt ist. Es ist kein Zufallsprodukt, sondern dein persönlicher visueller Schlüssel.",
      en: "Behind every image lies enormous diversity: 10⁵ connections yield billions of permutations. With the help of AI, an image is created that is precisely tuned to you and your current input. It's not random – it's your personal visual key.",
    },
    section3Title: { de: "Dein Prozess der Wandlung", en: "Your Process of Transformation" },
    section3a: {
      de: "Du kannst Dinge des Alltags, Probleme oder was auch immer dich blockiert, mit den Slidern im Stimmungsbild ausdrücken. In der Mühle wird diese Blockade aktiv verarbeitet und zerstört. Das daraus entstehende Kraftbild setzt du dir immer wieder gegenwärtig, um die Neuorientierung zu festigen.",
      en: "You can express everyday things, problems, or whatever blocks you using the sliders in the mood image. In the mill, this blockage is actively processed and destroyed. The resulting power image helps you anchor your new orientation.",
    },
    section3b: { de: "Probiere es einfach aus. Vergiss nicht:", en: "Simply give it a try. Don't forget:" },
    section3motto: {
      de: "Geht es deinem Gehirn gut,\ndann geht es dir gut.",
      en: "When your brain feels good,\nyou feel good.",
    },
    disclaimer: {
      de: "Diese Anwendung dient der mentalen Selbsterfahrung und ersetzt keine medizinische Diagnose oder Therapie.",
      en: "This application is for mental self-exploration and does not replace medical diagnosis or therapy.",
    },
    back: { de: "Zurück", en: "Back" },
  },

  // Intro page
  intro_page: {
    title: {
      de: "Was du mit der\nApp machen kannst.",
      en: "What you can do\nwith this app.",
    },
    check1: { de: "Belastet dich etwas im Alltag?", en: "Is something weighing you down in daily life?" },
    check2: { de: "Verfällst du in negative Gedankenschleifen?", en: "Do you fall into negative thought loops?" },
    check3: { de: "Fühlst du dich manchmal gestresst?", en: "Do you sometimes feel stressed?" },
    perfect: {
      de: "Dann ist diese App genau das Richtige für dich!",
      en: "Then this app is exactly right for you!",
    },
    capabilities: { de: "Mit dieser App kannst du:", en: "With this app you can:" },
    card1: { de: "innere Bilder\nerschaffen", en: "create inner\nimages" },
    card2: { de: "deine Stimmung\nverbessern", en: "improve your\nmood" },
    card3: { de: "Stress in\nSelbstvertrauen\nverwandeln", en: "transform stress\ninto confidence" },
    closing: {
      de: "Verwandle deine inneren Bilder und Gefühle\nin neue Motivation und Lebensfreude.",
      en: "Transform your inner images and feelings\ninto new motivation and joy of life.",
    },
    cta: { de: "Das klingt gut, weiter", en: "Sounds good, continue" },
  },

  // Slider Intro
  sliderIntro: {
    title: {
      de: "Deine\nBefindlichkeit",
      en: "Your\nWell-being",
    },
    subtitle: {
      de: "Mit fünf Reglern beschreibst du, wie es dir gerade geht. Daraus entsteht ein Bild, das dein Gehirn direkt erreicht.",
      en: "With five sliders you describe how you're feeling right now. From this, an image emerges that reaches your brain directly.",
    },
    point1: {
      de: "Jeder Regler steht für ein Gegensatzpaar – zum Beispiel Gelassenheit vs. Stress oder Dunkel vs. Licht.",
      en: "Each slider represents a pair of opposites – for example Serenity vs. Stress or Dark vs. Light.",
    },
    point2: {
      de: "Schiebe die Regler dorthin, wo du dich gerade fühlst. Es gibt kein Richtig oder Falsch – nur dein Empfinden zählt.",
      en: "Move the sliders to where you feel right now. There's no right or wrong – only your feeling matters.",
    },
    point3: {
      de: "Aus deinen Einstellungen erzeugt die KI ein persönliches Stimmungsbild – einzigartig wie du selbst.",
      en: "From your settings, AI generates a personal mood image – as unique as you are.",
    },
    howTitle: {
      de: "Warum funktioniert das?",
      en: "Why does this work?",
    },
    howText: {
      de: "Bilder sind die Muttersprache deines Gehirns. Sie erreichen dein Belohnungszentrum schneller als Worte – und können Blockaden lösen, bevor du sie bewusst erkennst.",
      en: "Images are your brain's native language. They reach your reward centre faster than words – and can release blockages before you consciously recognise them.",
    },
    millTitle: {
      de: "Die Mühle!",
      en: "The Mill!",
    },
    millText: {
      de: "Um Blockaden im Gehirn zu lösen, kannst du dein Stimmungsbild jetzt in die Mühle geben und das Bild zermahlen. Das Mahlgut kommt auf die Wiese. Daraus entsteht dein Kraftbild.",
      en: "To release blockages in your brain, you can now put your mood image into the mill and grind it. The ground material goes to the meadow. From this, your power image is created.",
    },
    cta: {
      de: "Verstanden – Regler starten",
      en: "Got it – Start sliders",
    },
  },

  // Imagination
  imagination: {
    title: { de: "Die Kraft deiner\nVorstellung", en: "The Power of Your\nImagination" },
    p1: { de: "Diese App arbeitet mit deiner inneren Vorstellung.", en: "This app works with your inner imagination." },
    p2: { de: "Die Bilder, die hier entstehen, wirken in deinem Gehirn.", en: "The images created here have an effect in your brain." },
    p3: { de: "Du lernst einen einfachen Ablauf:", en: "You learn a simple process:" },
    steps: [
      { de: "Zustand wahrnehmen", en: "Perceive your state" },
      { de: "Bild entstehen lassen", en: "Let an image emerge" },
      { de: "Bild in die Mühle geben", en: "Put the image into the mill" },
      { de: "Transformation", en: "Transformation" },
      { de: "Kraftbild auf der Wiese", en: "Power image on the meadow" },
    ],
    p4: { de: "Mit der Zeit kann dein Gehirn diesen Ablauf mit der Kraft deiner Vorstellung auch ohne App ausführen.", en: "Over time, your brain can perform this process with the power of your imagination without the app." },
    p5: { de: "Dann genügt deine Vorstellung:\nDu rufst die Mühle, die Wiese oder dein Kraftbild innerlich auf.", en: "Then your imagination is enough:\nYou call up the mill, the meadow or your power image internally." },
    p6: { de: "Diese App ist ein Trainingsraum.", en: "This app is a training space." },
    p7: { de: "Das Ziel ist, dass du den Prozess jederzeit selbst anwenden kannst.", en: "The goal is for you to be able to apply the process yourself at any time." },
    cta: { de: "Weiter", en: "Continue" },
  },

  // Install
  install: {
    title: { de: "App installieren", en: "Install App" },
    intro: {
      de: "Installiere die App auf deinem Handy – sie öffnet sich dann im Vollbild, genau wie eine richtige App.",
      en: "Install the app on your phone – it will open in fullscreen, just like a real app.",
    },
    iphoneTitle: { de: "🍎 iPhone / iPad", en: "🍎 iPhone / iPad" },
    iphoneSteps: [
      { de: "Öffne die App in Safari und tippe auf das Teilen-Symbol", en: "Open the app in Safari and tap the Share icon" },
      { de: "Wähle \u201EZum Home-Bildschirm\u201C aus", en: "Select \u201CAdd to Home Screen\u201D" },
      { de: "Tippe auf \u201EHinzufügen\u201C \u2013 fertig!", en: "Tap \u201CAdd\u201D \u2013 done!" },
    ],
    iphoneNote: {
      de: "Wichtig: Funktioniert nur in Safari, nicht in Chrome oder Firefox.",
      en: "Important: Only works in Safari, not Chrome or Firefox.",
    },
    androidTitle: { de: "🤖 Android", en: "🤖 Android" },
    androidSteps: [
      { de: "Öffne die App in Chrome und tippe auf das Drei-Punkte-Menü", en: "Open the app in Chrome and tap the three-dot menu" },
      { de: "Wähle \u201EApp installieren\u201C oder \u201EZum Startbildschirm hinzufügen\u201C", en: "Select \u201CInstall app\u201D or \u201CAdd to Home screen\u201D" },
      { de: "Bestätige mit \u201EInstallieren\u201C \u2013 fertig!", en: "Confirm with \u201CInstall\u201D \u2013 done!" },
    ],
    backHome: { de: "Zurück zur Startseite", en: "Back to home" },
  },
} as const;

export type TranslationKey = keyof typeof translations;

/** Helper to get a translated value */
export function t(obj: { de: string; en: string }, lang: Language): string {
  return obj[lang];
}
