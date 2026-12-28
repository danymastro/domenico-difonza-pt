import {
  ScientificResearch,
  BlogPost,
  ContactMessage,
  PhysicalTransformation,
  ConferencePresentation,
  AcademicDegree,
  ProfessionalService,
  BioProfile,
  FaqItem,
} from "./types";

export const initialResearch: ScientificResearch[] = [
  {
    id: 1,
    title: "Is the plank exercise suitable for Everyone? An electromyographic comparison between trained and untrained individuals",
    slug: "plank-exercise-electromyographic-comparison-trained-untrained",
    abstract: "Studio elettromiografico comparativo volto a valutare l'attivazione della muscolatura del core (retto dell'addome, obliqui interni ed esterni, erettori spinali) durante l'esecuzione del plank isometrico, confrontando soggetti allenati e non allenati per determinare l'adeguatezza biomeccanica e la sicurezza del protocollo in diverse popolazioni.",
    fullContent: "La ricerca ha impiegato sensori wireless sEMG ad alta frequenza di campionamento. L'analisi dei dati normalizzati su contrazione isometrica massimale volontaria (MVIC) ha evidenziato come nei soggetti non allenati l'esercizio isometrico statico prolungato comporti un precoce cedimento della muscolatura lombo-pelvica con compenso a carico del tratto lombare, suggerendo l'esigenza di varianti regredite o di un attento monitoraggio del bacino in retroversione attiva.",
    authors: "Di Fonza, D., Di Claudio, G., Centorbi, M., Persichini, L., Garofalo, L., di Cagno, A., Buonsenso, A. & Fiorilli, G.",
    journal: "Journal of Electromyography and Kinesiology",
    year: 2026,
    volume: "88, 103154",
    doi: "10.1016/j.jelekin.2026.103154",
    doiUrl: "https://doi.org/10.1016/j.jelekin.2026.103154",
    category: "Biomeccanica & EMG",
    keyFindings: "Dimostrata la necessità di individualizzare la retroversione del bacino e la durata dell'isometria in funzione dell'efficienza neuromuscolare del soggetto.",
    citation: "Di Fonza, D., Di Claudio, G., Centorbi, M., Persichini, L., Garofalo, L., di Cagno, A., Buonsenso, A. & Fiorilli, G. (2026). Is the plank exercise suitable for Everyone? An electromyographic comparison between trained and untrained individuals. Journal of Electromyography and Kinesiology, 88, 103154.",
    pmid: "41967361",
    pdfUrl: "/papers/plank-exercise-electromyographic-comparison.pdf",
    imageUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-01-15"
  },
  {
    id: 2,
    title: "Electromyographic Analysis of Back Muscle Activation During Lat Pulldown Exercise: Effects of Grip Variations and Forearm Orientation",
    slug: "semg-lat-pulldown-grip-variations-forearm-orientation",
    abstract: "Analisi elettromiografica di superficie dell'attivazione dei muscoli dorsali durante l'esercizio di Lat Pulldown. Lo studio esamina gli effetti di differenti ampiezze di presa (stretta, media, larga) e dell'orientamento dell'avambraccio (prono, supino, neutro) sul reclutamento neuromuscolare del Gran Dorsale e dei sinergisti.",
    fullContent: "Lo studio dimostra come la presa frontale prona con ampiezza pari a circa 1.2-1.5 volte la distanza biacromiale garantisca il picco di reclutamento elettromiografico del fascio costale e iliaco del Latissimus Dorsi, riducendo le forze di taglio gleno-omerali rispetto alle trazioni forzate dietro la nuca e minimizzando l'intervento compensatorio del bicipite brachiale.",
    authors: "Buonsenso, A., Di Fonza, D.‡, Di Claudio, G.‡, Carangelo, M., Centorbi, M., Di Cagno, A., Fiorilli, G.",
    journal: "Journal of Functional Morphology and Kinesiology",
    year: 2025,
    volume: "10(3), 345",
    doi: "10.3390/jfmk10030345",
    doiUrl: "https://doi.org/10.3390/jfmk10030345",
    category: "Biomeccanica & EMG",
    keyFindings: "La presa prona e la corretta traiettoria di tiraggio massimizzano l'attivazione del gran dorsale riducendo lo stress da conflitto scapolo-omerale.",
    citation: "Buonsenso, A., Di Fonza, D.‡, Di Claudio, G.‡, Carangelo, M., Centorbi, M., Di Cagno, A., Fiorilli, G. (2025). Electromyographic Analysis of Back Muscle Activation During Lat Pulldown Exercise: Effects of Grip Variations and Forearm Orientation. Journal of Functional Morphology and Kinesiology, 10(3), 345.",
    pmid: "39324108",
    pdfUrl: "/papers/lat-pulldown-back-muscle-activation.pdf",
    imageUrl: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2025-07-20"
  },
  {
    id: 3,
    title: "Active Breaks Enhance Complex Processing Speed, Math Performance, and Physical Activity in Primary School Children: A Randomized Controlled Trial",
    slug: "active-breaks-enhance-processing-speed-math-performance-children",
    abstract: "Studio controllato randomizzato (RCT) che analizza l'impatto di pause attive motorie strutturate (Active Breaks) sulla velocità di elaborazione cognitiva complessa, sulle performance matematiche e sul livello complessivo di attività fisica nei bambini della scuola primaria.",
    fullContent: "I risultati dell'intervento evidenziano che brevi sessioni motorie calibrate inserite durante le ore didattiche favoriscono l'efficienza esecutiva cerebrale e contrastano la sedentarietà precoce, con miglioramenti statisticamente significativi nei test standardizzati di calcolo e nei tempi di reazione cognitiva.",
    authors: "Fiorilli, G., Di Claudio, G.‡ & Di Fonza, D.‡, Baralla, F., Aquino, G., Di Martino, G., Della Valle, C., Centorbi, M., Buonsenso, A., Di Cagno, A.",
    journal: "Journal of Functional Morphology and Kinesiology",
    year: 2025,
    volume: "10(4), 376",
    doi: "10.3390/jfmk10040376",
    doiUrl: "https://doi.org/10.3390/jfmk10040376",
    category: "Fisiologia & Performance",
    keyFindings: "+16% nella velocità di elaborazione complessa e incremento delle performance logico-matematiche grazie a protocolli motori mirati.",
    citation: "Fiorilli, G., Di Claudio, G.‡ & Di Fonza, D.‡, Baralla, F., Aquino, G., Di Martino, G., Della Valle, C., Centorbi, M., Buonsenso, A., Di Cagno, A. (2025). Active Breaks Enhance Complex Processing Speed, Math Performance, and Physical Activity in Primary School Children: A Randomized Controlled Trial. Journal of Functional Morphology and Kinesiology, 10(4), 376.",
    pmid: "39521190",
    pdfUrl: "/papers/active-breaks-enhance-processing-speed-math-performance-children.pdf",
    imageUrl: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2025-10-10"
  },
  {
    id: 4,
    title: "Acute Effects of Combining Whole-Body Electromyostimulation with Resistance Training in Active Women",
    slug: "acute-effects-whole-body-ems-resistance-training-women",
    abstract: "Valutazione degli effetti acuti della combinazione tra stimolazione elettromiostatica total-body (WB-EMS) e allenamento contro resistenze su donne fisicamente attive, esaminando la modulazione del reclutamento neuromuscolare e la risposta metabolica acuta.",
    fullContent: "L'applicazione simultanea della stimolazione a correnti calibrate durante movimenti di sovraccarico controllato induce un potenziamento nell'arruolamento delle unità motorie ad alta soglia senza richiedere carichi articolari massimali, rappresentando un'interessante applicazione nel campo della salute e della prevenzione.",
    authors: "Buonsenso, A., Centorbi, M., Di Martino, G., Della Valle, C., Di Claudio, G., Di Fonza, D., Di Zazzo, E., di Cagno, A., Fiorilli, G.",
    journal: "Journal of Functional Morphology and Kinesiology",
    year: 2024,
    volume: "9(1), 10",
    doi: "10.3390/jfmk9010010",
    doiUrl: "https://doi.org/10.3390/jfmk9010010",
    category: "Fisiologia dell'Esercizio",
    keyFindings: "Ottimizzazione del reclutamento delle fibre muscolari profonde con un impatto articolare ridotto e una stimolazione metabolica elevata.",
    citation: "Buonsenso, A., Centorbi, M., Di Martino, G., Della Valle, C., Di Claudio, G., Di Fonza, D., Di Zazzo, E., di Cagno, A., Fiorilli, G. (2024). Acute Effects of Combining Whole-Body Electromyostimulation with Resistance Training in Active Women. Journal of Functional Morphology and Kinesiology, 9(1), 10.",
    pmid: "38248911",
    pdfUrl: "/papers/acute-effects-whole-body-ems-resistance-training-women.pdf",
    imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2023-12-05"
  },
  {
    id: 5,
    title: "Electromyographic Analysis of Latissimus Dorsi Activation During Common Resistance Training Exercises: A Narrative Review",
    slug: "electromyographic-analysis-latissimus-dorsi-resistance-training-review",
    abstract: "Revisione narrativa sistematica della letteratura scientifica sull'attivazione elettromiografica del muscolo Gran Dorsale (Latissimus Dorsi) nei più comuni esercizi contro resistenza (trazioni verticali, orizzontali, pullover e varianti), fornendo una guida pratica evidence-based per la biomeccanica del tiraggio.",
    fullContent: "La review raccoglie ed elabora oltre quarant'anni di misurazioni sEMG internazionali, fornendo ai clinici e ai professionisti del movimento la corretta comprensione dei vettori di forza e dei profili di resistenza ideali per stimolare selettivamente le porzioni costale, iliaca e toracica del gran dorsale.",
    authors: "Di Fonza, D., Di Claudio, G., Colantuono, G., Persichini, L., Cerulo, N., Sangregorio, B., Buonsenso, A., Fiorilli, G., di Cagno, A.",
    journal: "Journal of Functional Morphology and Kinesiology",
    year: 2026,
    volume: "11(3), 315",
    doi: "10.3390/jfmk11030315",
    doiUrl: "https://doi.org/10.3390/jfmk11030315",
    category: "Biomeccanica & EMG",
    keyFindings: "Definizione delle traiettorie angolari ottimali per isolare i fasci muscolari del dorso preservando la salute della cuffia dei rotatori.",
    citation: "Di Fonza D, Di Claudio G, Colantuono G, Persichini L, Cerulo N, Sangregorio B, Buonsenso A, Fiorilli G, di Cagno A. (2026). Electromyographic Analysis of Latissimus Dorsi Activation During Common Resistance Training Exercises: A Narrative Review. Journal of Functional Morphology and Kinesiology, 11(3):315.",
    pmid: "39012398",
    pdfUrl: "/papers/electromyographic-analysis-latissimus-dorsi-resistance-training-review.pdf",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1200&q=80",
    createdAt: "2026-03-01"
  }
];

export const initialConferences: ConferencePresentation[] = [
  {
    id: 1,
    title: "The Role of Active Breaks in Enhancing Complex Processing Speed, Math Performance, and Physical Activity",
    event: "30° Congresso Europeo ECSS (European College of Sport Science)",
    edition: "Rimini (Italia) • 1-4 Luglio 2025",
    date: "Luglio 2025",
    location: "Rimini, Italia",
    type: "Presentazione Orale",
    topic: "Fisiologia dell'Esercizio & Performance Cognitiva",
    authors: "Di Fonza D., Centorbi M., Buonsenso A., Melis A., Di Claudio G., Carangelo M., Baralla F., di Cagno A., Fiorilli G.",
    badge: "ECSS 2025 • International Oral",
    international: true,
    logoUrl: "/logos/ecss-logo.png"
  },
  {
    id: 2,
    title: "Effetti del riscaldamento coordinativo sulla performance tecnica e sui livelli di cortisolo nei calciatori dilettantistici",
    event: "XVI Congresso Nazionale SISMES (Società Italiana delle Scienze Motorie ed Esercizio Fisico)",
    edition: "Parma (Italia) • 6-8 Novembre 2025",
    date: "Novembre 2025",
    location: "Parma, Italia",
    type: "Presentazione Orale",
    topic: "Performance Motoria, Riscaldamento & Biomarcatori Ormonali",
    authors: "D. Di Fonza, G. Di Claudio, M. Centorbi, A. Buonsenso, A. di Cagno, G. Fiorilli",
    badge: "SISMES 2025 • Oral",
    international: false,
    logoUrl: "/logos/sismes-logo.png"
  },
  {
    id: 3,
    title: "Electromyographic Analysis of Back Muscle Activation During Lat Pull-Down Exercise: Effects of Grip Variations and Forearm Orientation",
    event: "XVI Congresso Nazionale SISMES (Società Italiana delle Scienze Motorie ed Esercizio Fisico)",
    edition: "Parma (Italia) • 6-8 Novembre 2025",
    date: "Novembre 2025",
    location: "Parma, Italia",
    type: "Presentazione Poster",
    topic: "Elettromiografia di Superficie (sEMG) & Esercizi di Tiraggio",
    authors: "Di Fonza D., Centorbi M., Buonsenso A., Della Valle C., Di Claudio G., Carangelo M., di Cagno A., Fiorilli G.",
    badge: "SISMES 2025 • Poster",
    international: false,
    logoUrl: "/logos/sismes-logo.png"
  },
  {
    id: 4,
    title: "Il ruolo dell'allenamento e dell'alimentazione nel benessere dello studente universitario",
    event: "Convegno PRO.BEN 2026 (Progetto Finanziato dal Ministero dell'Università e della Ricerca - MUR)",
    edition: "Università degli Studi del Molise • 14 Aprile 2026",
    date: "Aprile 2026",
    location: "Campobasso, Italia",
    type: "Invited Speaker",
    topic: "Nutrizione, Esercizio Adattato & Salute Psico-Fisica",
    authors: "D. Di Fonza, P. Albino, L. D'Aversa",
    badge: "MUR PRO.BEN • Invited Speaker",
    international: false,
    logoUrl: "/logos/proben.jpg"
  }
];

export const academicBioData: AcademicDegree[] = [
  {
    id: "triennale",
    title: "Laurea Triennale in Scienze Motorie e Sportive [L-22]",
    institution: "Università degli Studi del Molise – Dipartimento di Medicina e Scienze della Salute",
    grade: "110/110 CON LODE",
    period: "Sett. 2017 – Apr. 2021",
    badge: "Laurea Triennale L-22",
    description: "Formazione fondamentale in biomeccanica del movimento umano, anatomia dell'apparato locomotore, fisiologia dell'esercizio e metodologia dell'allenamento della forza e della resistenza."
  },
  {
    id: "varsavia",
    title: "Periodo di Studio all'Estero presso AWF Varsavia",
    institution: "Akademia Wychowania Fizycznego (AWF) – Varsavia, Polonia",
    period: "4 Mesi · Esperienza Internazionale",
    badge: "Varsavia • Studio all'Estero",
    logoUrl: "/logos/awf-warsaw.png",
    description: "Periodo di studio internazionale di 4 mesi presso l'Università di Educazione Fisica di Varsavia (AWF), focalizzato su metodologia dell'allenamento, scienze motorie applicate e preparazione fisica in contesto accademico europeo."
  },
  {
    id: "magistrale",
    title: "Laurea Magistrale in Scienze e Tecniche delle Attività Motorie Preventive e Adattate [LM-67]",
    institution: "Università degli Studi del Molise – Dipartimento di Medicina e Scienze della Salute",
    grade: "110/110 CON LODE & ENCOMIO ACCADEMICO",
    period: "A.A. 2023/2024 – 2024/2025",
    badge: "Laurea Magistrale LM-67",
    description: "Specializzazione accademica nella progettazione e conduzione di programmi di attività motoria preventiva e adattata, rieducazione funzionale posturale, biomeccanica clinica e fisiologia dell'esercizio per la salute."
  },
  {
    id: "columbia",
    title: "Periodo di Ricerca all'Estero presso Columbia University",
    institution: "Columbia University (New York City, USA)",
    period: "Esperienza Internazionale di Ricerca",
    badge: "New York • Ricerca Internazionale",
    highlight: true,
    description: "Partecipazione attiva a protocolli di ricerca nel campo della neuroriabilitazione pediatrica e della gestione oggettiva della fatica motoria tramite approccio bimanuale intensivo (HABIT-ILE). Raccolta ed elaborazione di dati di elettromiografia di superficie (sEMG) per misurare l'efficienza neuromuscolare e valutare il recupero funzionale dei pazienti."
  },
  {
    id: "dottorato",
    title: "Dottorato di Ricerca in Medicina Traslazionale e Clinica",
    institution: "Università degli Studi del Molise – Dipartimento di Medicina e Scienze della Salute",
    period: "A.A. 2024/2025 – In corso",
    badge: "Dottorato di Ricerca",
    highlight: true,
    description: "Attività di ricerca clinica avanzata incentrata sull'impatto della stimolazione elettromiostatica total body, dell'allenamento reattivo e della supplementazione nutraceutica sulla prevenzione dell'osteoporosi, del deterioramento neurocognitivo e della sarcopenia nella popolazione anziana."
  }
];

export const initialBioProfile: BioProfile = {
  headline: "Dott. Domenico Di Fonza",
  shortBio:
    "Kinesiologo Clinico, Dottorando di Ricerca in Medicina Traslazionale e Clinica e Personal Trainer",
  extendedBio: "",
  updatedAt: "2026-12-12",
};

export const initialFaqs: FaqItem[] = [
  {
    id: 1,
    question: "Ogni quanto viene aggiornato il programma e fissato l'appuntamento?",
    answer:
      "Il programma viene aggiornato ogni 4–6 settimane, in base ai progressi e ai feedback ricevuti.",
    sortOrder: 1,
  },
  {
    id: 2,
    question: "Allenamento e dieta vengono aggiornati?",
    answer:
      "Sì, ad ogni controllo (ogni 4–6 settimane) entrambi i programmi vengono sempre aggiornati in base ai progressi.",
    sortOrder: 2,
  },
  {
    id: 3,
    question: "Posso iniziare il percorso se sono minorenne?",
    answer:
      "Sì, è possibile partecipare anche se sei minorenne.\nÈ però necessario che uno dei genitori o il tutore legale firmi un consenso informato, indispensabile per avviare il servizio.\nIl percorso sarà strutturato in modo sicuro, graduale e adeguato all'età, rispettando lo sviluppo fisico e le esigenze individuali.",
    sortOrder: 3,
  },
  {
    id: 4,
    question: "I servizi sono disponibili sia online che in presenza?",
    answer:
      "Sì, tutti i nostri servizi sono disponibili sia online che in presenza.\nOnline: le metriche (come circonferenze e peso) vengono rilevate direttamente da te, con metro da sarta e bilancia, permettendoci di monitorare l'andamento dei progressi nel tempo.\nIn presenza: oltre a peso e circonferenze, è inclusa anche la valutazione della composizione corporea, per avere un quadro più completo dei tuoi risultati.\nIn ogni caso, il percorso resta personalizzato e costantemente monitorato, indipendentemente dalla modalità scelta.",
    sortOrder: 4,
  },
];

export const professionalServicesData: ProfessionalService[] = [
  {
    id: "valutazione-biomeccanica",
    title: "Valutazione Biomeccanica & Posturale in Studio",
    subtitle: "Screening clinico dei movimenti, analisi articolare e curve di mobilità a Campobasso",
    type: "In Studio (Campobasso)",
    badge: "Studio Privato",
    iconName: "Activity",
    description: "Prima seduta approfondita per analizzare asimmetrie motorie, deficit di mobilità articolare e schemi di attivazione muscolare. L'obiettivo è costruire una mappa funzionale esatta del tuo corpo per azzerare i rischi di infortunio ed eliminare rigidità o dolori articolari.",
    features: [
      "Test articolari e screening della mobilità su anche, caviglie e cingolo scapolare",
      "Analisi biomeccanica degli schemi di spinta e trazione",
      "Individuazione di asimmetrie o compensi della colonna vertebrale",
      "Referto personalizzato e pianificazione delle priorità motorie"
    ]
  },
  {
    id: "ricomposizione-ipertrofia",
    title: "Consulenza Ricomposizione Corporea & Ipertrofia",
    subtitle: "Programmazione scientifica del volume per massimizzare la massa magra e ridurre il grasso viscerale",
    type: "Consulenza Specialistica",
    badge: "Evidence-Based",
    iconName: "Flame",
    description: "Protocolli studiati per ottimizzare la composizione corporea attraverso la corretta modulazione della tensione meccanica, dell'intensità di sforzo reale (RIR) e del bilancio energetico. Nessun metodo empirico o diete estreme, ma sola fisiologia applicata.",
    features: [
      "Calcolo del volume allenante personalizzato (MEV, MAV, MRV)",
      "Pianificazione dei macronutrienti e linee guida nutrizionali mirate",
      "Monitoraggio oggettivo con trend su media mobile e circonferenze corporee",
      "Rimodellamento muscolare preservando il metabolismo basale"
    ]
  },
  {
    id: "coaching-ibrido",
    title: "Coaching Personale Ibrido & Digitale",
    subtitle: "Spazio digitale riservato su App dedicata, video esecutivi in HD e revisione continua del coach",
    type: "Online & Ibrido",
    badge: "Continuativo",
    iconName: "Smartphone",
    description: "Un percorso di affiancamento costante dove ogni seduta viene guidata passo dopo passo. Accedi alla tua area personale su smartphone per visualizzare la scheda interattiva, consultare i video dimostrativi e ricevere feedback puntuali sulle tue alzate.",
    features: [
      "Applicazione dedicata su iOS e Android per log dei carichi e timer di riposo",
      "Video tutorial completi registrati dal coach con focus sull'assetto articolare",
      "Check-in settimanali con revisione di fatica, sonno e aderenza al piano",
      "Filo diretto per correzione tecnica video delle alzate e supporto costante"
    ]
  }
];

export const initialBlogPosts: BlogPost[] = [];

export const initialContacts: ContactMessage[] = [
  {
    id: 1,
    name: "Marco Valente",
    email: "m.valente@example.com",
    phone: "+39 349 9876543",
    goal: "Ipertrofia e risoluzione dolore spalla sinistra",
    message: "Vorrei iniziare un percorso personalizzato in studio a Campobasso. Ho visto le ricerche sull'EMG e cerco un approccio scientifico.",
    status: "nuovo",
    createdAt: "2024-09-18 10:30"
  },
  {
    id: 2,
    name: "Chiara Moretti",
    email: "chiara.m@example.com",
    phone: "+39 338 1122334",
    goal: "Ricomposizione corporea & preparazione atletica",
    message: "Cerco consulenza online o presenza per migliorare la composizione corporea e le prestazioni nella corsa.",
    status: "contattato",
    createdAt: "2024-09-16 16:45"
  }
];

export const initialTransformations: PhysicalTransformation[] = [
  {
    id: 1,
    title: "Ricomposizione Corporea & Riduzione Addominale",
    client: "Percorso Personalizzato • Uomo",
    duration: "Protocollo Personalizzato",
    details: "Riduzione marcata del tessuto adiposo sottocutaneo e viscerale nella regione addominale e sui fianchi, con preservazione dei volumi muscolari di spalle e torace tramite modulazione scientifica del volume (MEV/MRV) e deficit calorico ciclico.",
    beforeImg: "/transformations/case-1-before.jpeg",
    afterImg: "/transformations/case-1-after.jpeg",
    stats: [
      { label: "Circonferenza Vita", value: "-9.5 cm", positive: true },
      { label: "Massa Grassa (BF)", value: "-7.8%", positive: true },
      { label: "Forza Multiarticolari", value: "+32%", positive: true },
    ],
    createdAt: "2026-09-28"
  },
  {
    id: 3,
    title: "Ricomposizione Metabolica & Tonificazione Core",
    client: "Percorso Personalizzato • Uomo",
    duration: "Coaching Scientifico",
    details: "Ottimizzazione del rapporto massa magra/massa grassa attraverso progressione lineare del carico meccanico ad alto reclutamento motorio (RIR 1-2) e ripartizione calorica on/off calibrata sui giorni di allenamento.",
    beforeImg: "/transformations/case-3-before.jpeg",
    afterImg: "/transformations/case-3-after.jpeg",
    stats: [
      { label: "Circonferenza Vita", value: "-6.8 cm", positive: true },
      { label: "Massa Grassa (BF)", value: "-5.1%", positive: true },
      { label: "Efficienza Core", value: "+40%", positive: true },
    ],
    createdAt: "2026-09-28"
  },
  {
    id: 5,
    title: "Ricomposizione Corporea Femminile & Rimodellamento",
    client: "Percorso Personalizzato • Donna",
    duration: "Protocollo Adattato",
    details: "Riduzione armonica delle circonferenze di punto vita e fianchi con tonificazione della parete addominale e degli arti inferiori, senza restrizioni alimentari estreme ma attraverso il potenziamento metabolico contro resistenze.",
    beforeImg: "/transformations/case-5-before.jpeg",
    afterImg: "/transformations/case-5-after.jpeg",
    stats: [
      { label: "Punto Vita", value: "-8.0 cm", positive: true },
      { label: "Massa Grassa (BF)", value: "-6.9%", positive: true },
      { label: "Tono & Forza Lower", value: "+55%", positive: true },
    ],
    createdAt: "2026-09-28"
  },
  {
    id: 6,
    title: "Dimagrimento Sostenibile & Riduzione Grasso Viscerale",
    client: "Percorso Personalizzato • Uomo",
    duration: "Intervento Integrato",
    details: "Importante calo ponderale a carico esclusivo della massa grassa con drastica riduzione della circonferenza addominale e miglioramento dei parametri metabolici, preservando la massa contrattile tramite allenamento della forza.",
    beforeImg: "/transformations/case-6-before.jpeg",
    afterImg: "/transformations/case-6-after.jpeg",
    stats: [
      { label: "Circonferenza Vita", value: "-12.4 cm", positive: true },
      { label: "Peso Corporeo", value: "-10.5 kg", positive: true },
      { label: "Massa Grassa (BF)", value: "-9.4%", positive: true },
    ],
    createdAt: "2026-09-28"
  },
  {
    id: 7,
    title: "Definizione Atletica Femminile & Core Sculpting",
    client: "Percorso Personalizzato • Donna",
    duration: "Programmazione Avanzata",
    details: "Ricerca della massima qualità muscolare su addome, deltoidi e arti inferiori tramite periodizzazione del volume allenante e gestione millimetrica dei macronutrienti, esaltando le linee anatomiche naturali.",
    beforeImg: "/transformations/case-7-before.jpeg",
    afterImg: "/transformations/case-7-after.jpeg",
    stats: [
      { label: "Punto Vita", value: "-6.5 cm", positive: true },
      { label: "Massa Grassa (BF)", value: "-5.8%", positive: true },
      { label: "Forza Relativa", value: "+42%", positive: true },
    ],
    createdAt: "2026-09-28"
  }
];
