// Cardiology — Block 6 of 10.
// The biggest single-subject block in MS2: all of BootCamp Cardiology (~22 hours),
// the endocarditis half of BootCamp Micro ch.32, anticoagulant and lipid pharm
// borrowed from Heme/Onc and Biochem, and two Anki-only card sets (SketchyPath, Pathoma).
// Lesson lists are pulled from the AnKing v12 tag tree, so the video list and the
// unsuspend list are the same list.

const CARD_BC = [
  {
    chapter: "Cardiology → 1. Embryology",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::01_Embryology",
    videos: [
      "Embryologic Derivatives",
      "Truncus Arteriosus",
      "Atrial Septation",
      "Aortic Arch Derivatives and Pharyngeal Arches",
      "Endocardial Looping",
    ],
    footnote:
      "Do not skip this because it feels like MS1. Atrial septation and the arch derivatives are what make the congenital defects in chapters 21 and 22 make sense instead of being a memorized list.",
  },
  {
    chapter: "Cardiology → 2. Anatomy",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::02_Anatomy",
    videos: [
      "General Anatomical Overview",
      "Cardiac Silhouette: Chest Radiography",
      "Axial Imaging CT and MRI",
      "Penetrating Cardiac Injury",
      "Cardiac Conduction Anatomy",
      "Radiofrequency Ablation Targets",
      "Coronary Artery Anatomy",
      "Coronary Sinus",
      "Cardiac Catheterization",
    ],
  },
  {
    chapter: "Cardiology → 3. Vascular System",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::03_Vascular_System",
    videos: [
      "Aorta",
      "Subclavian Steal Syndrome",
      "Venous Drainage Obstruction",
      "Coronary Bypass Grafting",
      "Femoral Access",
      "Inferior Vena Cava",
    ],
  },
  {
    chapter: "Cardiology → 4. Cardiac Parameters of Physiologic Function",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::04_Cardiac_Parameters_of_Physiologic_Function",
    videos: [
      "Stroke Volume",
      "Stroke Volume Variables",
      "Heart Rate",
      "Frank-Starling Mechanism",
      "Cardiac Output",
      "Mean Arterial Pressure",
      "Coronary Blood Flow & Autoregulation",
    ],
  },
  {
    chapter: "Cardiology → 5. Cardiac Function and Venous Return Curves",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::05_Cardiac_Function_and_Venous_Return_Curves",
    videos: [
      "Cardiac Function Curves",
      "Venous Return Curves",
      "Combined Cardiac Function & Venous Return Curves",
    ],
  },
  {
    chapter: "Cardiology → 6. Pressure-Volume Loops",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::06_Pressure-Volume_Loops",
    videos: ["Basic Principles", "Determinants", "Valvular Disease", "Advanced Pathophysiology"],
    footnote:
      "Chapters 4 through 6 are the physiology spine of the whole block. Learn the loops properly here and valvular disease, heart failure and shock stop being memorization.",
  },
  {
    chapter: "Cardiology → 7. Vasodilation and Vasoconstriction",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::07_Vasodilation_and_Vasoconstriction",
    videos: [
      "Endothelial Regulated Vasodilation",
      "Excitation-Contraction Coupling",
      "G-Protein Coupled Receptor Vasoconstriction Pathway",
      "Pharmacologic Targets",
    ],
  },
  {
    chapter: "Cardiology → 8. Pressure and Flow Physiology",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::08_Pressure_and_Flow_Physiology",
    videos: ["Vessel Compliance", "Blood Flow", "Sensory Receptors of Vasculature"],
  },
  {
    chapter: "Cardiology → 9. Cardiac Cycle",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::09_Cardiac_Cycle",
    videos: [
      "Auscultation",
      "Heart Sounds",
      "Cardiac Cycle",
      "Jugular Venous Waveform",
      "Classic Disorders",
    ],
    footnote: "This is the chapter the Boards and Beyond auscultation video pairs with.",
  },
  {
    chapter: "Cardiology → 10. Renin-Angiotensin-Aldosterone System",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::10_Renin-Angiotensin-Aldosterone_System",
    videos: ["Regulation", "Direct Pharmacologic Targets"],
    footnote: "Overlaps BootCamp Nephrology ch.4 from last block. Faster the second time.",
  },
  {
    chapter: "Cardiology → 11. Exercise Physiology",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::11_Exercise_Physiology",
    videos: [
      "Physiologic Changes of Exercise",
      "Rate of Oxygen Consumption in Exercise",
      "Cardiac Output in Athletes",
    ],
  },
  {
    chapter: "Cardiology → 12. Cardiac Conductive Physiology",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::12_Cardiac_Conductive_Physiology",
    videos: [
      "Cardiac Conduction System",
      "Pacemaker Action Potential",
      "Non-Pacemaker Action Potential",
      "Variables of Cardiac Potentials",
    ],
  },
  {
    chapter: "Cardiology → 13. Antiarrhythmics",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::13_Antiarrhythmics",
    videos: [
      "Class I Antiarrhythmics",
      "Class II Antiarrhythmics",
      "Class III Antiarrhythmics",
      "Class IV Antiarrhythmics",
      "Class V Antiarrhythmics",
      "Other Drug Properties & Adverse Effects",
    ],
    footnote:
      "Watch this straight after chapter 12 while the action potentials are fresh. The drug classes are organized around the phases — split them up and you lose the logic.",
  },
  {
    chapter: "Cardiology → 14. Atrial Arrhythmias",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::14_Atrial_Arrhythmias",
    videos: ["Atrial Fibrillation", "Atrial Flutter", "Sick Sinus Syndrome"],
  },
  {
    chapter: "Cardiology → 15. Ventricular Arrhythmias",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::15_Ventricular_Arrhythmias",
    videos: [
      "Supraventricular Tachycardia",
      "Wolff-Parkinson-White Syndrome",
      "Torsades de Pointes",
      "Monomorphic Ventricular Tachycardia / Ventricular Fibrillation",
    ],
  },
  {
    chapter: "Cardiology → 16. Conduction Blocks",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::16_Conduction_Blocks",
    videos: [
      "Atrioventricular Blocks",
      "Bundle Branch Blocks",
      "Cardiac Conduction Blood Supply",
    ],
  },
  {
    chapter: "Cardiology → 17. Heart Failure",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::17_Heart_Failure",
    videos: [
      "Pathology Heart Failure Overview",
      "Systolic Heart Failure",
      "Diastolic Heart Failure",
      "High And Low Output Heart Failure",
      "Pharmacologic Targets",
    ],
  },
  {
    chapter: "Cardiology → 18. Cardiomyopathy",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::18_Cardiomyopathy",
    videos: [
      "Cardiomyopathy - Overview",
      "Dilated Cardiomyopathy",
      "Restrictive Cardiomyopathy",
      "Hypertrophic Obstructive Cardiomyopathy",
      "Viral Myocarditis",
      "Chagas Disease",
      "Takotsubo Cardiomyopathy",
      "Amyloid Cardiomyopathy",
      "Aging of Cardiac Myocytes",
      "Other Causes of Cardiomyopathy",
    ],
  },
  {
    chapter: "Cardiology → 19. Aortic Disease",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::19_Aortic_Disease",
    videos: [
      "Anatomical Considerations",
      "Aortic Dissection",
      "Aortic Aneurysm",
      "Cardiac Considerations of Marfan Syndrome",
      "Aortic Coarctation",
    ],
  },
  {
    chapter: "Cardiology → 20. Valvular Disease",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::20_Valvular_Disease",
    videos: [
      "Valvular Disease Overview",
      "Aortic Stenosis",
      "Aortic Regurgitation",
      "Mitral Stenosis",
      "Mitral Regurgitation",
      "Mitral Valve Prolapse",
      "Tricuspid Regurgitation",
    ],
  },
  {
    chapter: "Cardiology → 21. Acyanotic Congenital Heart Defects",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::21_Acyanotic_Congenital_Heart_Defects",
    videos: [
      "Acyanotic Congenital Heart Defects Overview",
      "Ventricular Septal Defect",
      "Atrial Septal Defect",
      "Patent Foramen Ovale",
      "Patent Ductus Arteriosus",
      "Eisenmenger Syndrome",
    ],
  },
  {
    chapter: "Cardiology → 22. Cyanotic Congenital Heart Defects",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::22_Cyanotic_Congenital_Heart_Defects",
    videos: [
      "Cyanotic Congenital Heart Defects - Overview",
      "Tetralogy of Fallot",
      "Transposition of Great Vessels",
      "Persistent Truncus Arteriosus",
      "Tricuspid Atresia",
      "Total Anomalous Pulmonary Venous Return",
    ],
  },
  {
    chapter: "Cardiology → 23. Stable Angina and Atherosclerosis",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::23_Stable_Angina_and_Atherosclerosis",
    videos: [
      "Arterial Disease",
      "Atherosclerosis",
      "Plaque Stability",
      "Coronary Artery Disease",
      "Stable Angina",
      "Vasospastic Angina",
      "Anti-anginal Therapy",
    ],
  },
  {
    chapter: "Cardiology → 24. Myocardial Infarction",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::24_Myocardial_Infarction",
    videos: [
      "Acute Coronary Syndrome",
      "Myocardial Infarction",
      "Post-Myocardial Infarction Timeline",
      "ECG Localization in STEMI",
      "Cardiac Biomarkers",
      "Management",
    ],
    footnote:
      "The post-MI timeline and the ECG localization video are two of the highest-yield fifteen minutes in all of MS2. Know the timeline by hour, day and week.",
  },
  {
    chapter: "Cardiology → 25. Peripheral Venous and Arterial Disease",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::25_Peripheral_Venous_and_Arterial_Disease",
    videos: ["Peripheral Venous Disease", "Peripheral Artery Disease", "Lower Extremity Ulcers"],
  },
  {
    chapter: "Cardiology → 26. Hypertension",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::26_Hypertension",
    videos: [
      "Hypertension - Overview",
      "Essential Hypertension",
      "Hypertension Variants",
      "Hypertensive End-Organ Disease",
      "Secondary Hypertension",
      "Antihypertensives",
    ],
  },
  {
    chapter: "Cardiology → 27. Pericardial Disease",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::27_Pericardial_Disease",
    videos: [
      "Acute Pericarditis",
      "Constrictive Pericarditis",
      "Pericardial Effusion",
      "Cardiac Tamponade",
    ],
  },
  {
    chapter: "Cardiology → 28. Shock",
    tag: "#AK_Step1_v12::#Bootcamp::Cardiology::28_Shock",
    videos: [
      "Shock Overview",
      "Hypovolemic Shock",
      "Cardiogenic Shock",
      "Obstructive Shock",
      "Septic Shock",
      "Anaphylactic Shock",
      "Neurogenic Shock",
    ],
  },
];

const CARD_MICRO = [
  "Principles of Infective Endocarditis",
  "Infective Endocarditis Diagnostics",
  "Typical Endocarditis Pathogens",
  "Complications and Non-Infectious Endocarditis",
  "Acute Rheumatic Fever Pathophysiology",
  "Acute Rheumatic Fever Diagnostics and Management",
];

const CARD_PHARM_COAG = [
  {
    label: "Heme/Onc → 6. Platelets",
    lesson: "Video 5",
    tag: "#AK_Step1_v12::#Bootcamp::Hematology_and_Oncology::06_Platelets::05_Antiplatelet_Medications",
    videos: ["Antiplatelet Medications"],
  },
  {
    label: "Heme/Onc → 7. Coagulation and Fibrinolysis",
    lesson: "Video 10",
    tag: "#AK_Step1_v12::#Bootcamp::Hematology_and_Oncology::07_Coagulation_and_Fibrinolysis::10_Anticoagulation",
    videos: ["Anticoagulation"],
  },
];

const CARD_PHARM_LIPID = [
  {
    label: "Biochemistry → 9. Lipid Metabolism",
    lesson: "Video 9",
    tag: "#AK_Step1_v12::#Bootcamp::Biochemistry::09_Lipid_Metabolism::09_Hyperlipidemia_Pharmacology",
    videos: ["Hyperlipidemia Pharmacology"],
  },
];

const CARD_SKETCHYPATH = [
  { section: "1. Ischemic Heart Disease", count: 3 },
  { section: "2. Heart Failure", count: 2 },
  { section: "3. Myocardial & Pericardial Disorders", count: 4 },
  { section: "4. Valvular Disorders", count: 3 },
  { section: "5. Congenital Heart Disease", count: 2 },
];

const CARD_SKETCHY_VASC = [
  { section: "1. Atherosclerosis", count: 2 },
  { section: "2. Hypertension (incl. aneurysm, dissection)", count: 3 },
  { section: "3. Vasculitides", count: 2 },
];

const CARD_PATHOMA = [
  "Ischemic Heart Disease",
  "Congestive Heart Failure",
  "Congenital Defects",
  "Valvular Disorders",
  "Endocarditis",
  "Cardiomyopathy",
  "Cardiac Tumors",
];

const BNB_VIDEOS = [
  "Cardiac Auscultation",
  "Heart Sounds",
  "EKG Basics",
  "High-Yield EKG",
];

const CARD_AMBOSS_FILTERS = [
  { label: "Study objective", value: "USMLE Step 1" },
  { label: "Exams", value: "USMLE Step 1 + Supplemental Step 1 + Basic Science Exams — check all 11" },
  { label: "Systems", value: "Cardiovascular System" },
  { label: "Articles / Disciplines / Symptoms", value: "All — leave them alone" },
  { label: "Difficulty", value: "All" },
  { label: "Status", value: "Not yet answered" },
  { label: "Session type", value: "Study mode" },
];

const CARD_TAG_INDEX = [
  { label: "BootCamp Cardiology (all 28 chapters)", tag: "#AK_Step1_v12::#Bootcamp::Cardiology::*" },
  {
    label: "BootCamp Micro — Cardiorespiratory Infections",
    tag: "#AK_Step1_v12::#Bootcamp::Microbiology::32_Cardiorespiratory_Infections",
    warn: "Videos 06-11 only. Videos 01-05 (pneumonia) were already done in Pulm + Renal.",
  },
  {
    label: "BootCamp Heme/Onc — Antiplatelet Medications",
    tag: "#AK_Step1_v12::#Bootcamp::Hematology_and_Oncology::06_Platelets::05_Antiplatelet_Medications",
    warn: "Lesson tag, not the chapter tag. The rest of ch.6 is Heme/Onc.",
  },
  {
    label: "BootCamp Heme/Onc — Anticoagulation",
    tag: "#AK_Step1_v12::#Bootcamp::Hematology_and_Oncology::07_Coagulation_and_Fibrinolysis::10_Anticoagulation",
    warn: "Lesson tag, not the chapter tag. The rest of ch.7 is Heme/Onc.",
  },
  {
    label: "BootCamp Biochem — Hyperlipidemia Pharmacology",
    tag: "#AK_Step1_v12::#Bootcamp::Biochemistry::09_Lipid_Metabolism::09_Hyperlipidemia_Pharmacology",
    warn: "Lesson tag, not the chapter tag. The rest of ch.9 is Biochemistry.",
  },
  { label: "SketchyPath — Cardiac", tag: "#AK_Step1_v12::#SketchyPath::01_Cardiac" },
  { label: "SketchyPath — Vascular", tag: "#AK_Step1_v12::#SketchyPath::02_Vascular" },
  { label: "Pathoma — Cardiac", tag: "#AK_Step1_v12::#Pathoma::08_Cardiac" },
];

const CARD_CHECKLIST_ITEMS = [
  { id: "bc-cardio", text: "BootCamp Cardiology — all 28 chapters, ~153 videos, ~22 hours. Embryology and physiology included." },
  { id: "bc-micro", text: "BootCamp Micro ch.32 — videos 6-11 only (endocarditis + rheumatic fever)" },
  { id: "pharm-coag", text: "Anticoagulants + antiplatelets — 2 videos only: Heme/Onc ch.6 video 5 and ch.7 video 10" },
  { id: "pharm-lipid", text: "Lipid drugs — 1 video only: Biochem ch.9 video 9, Hyperlipidemia Pharmacology" },
  { id: "bnb", text: "Boards and Beyond — 4 videos: Cardiac Auscultation, Heart Sounds, EKG Basics, High-Yield EKG (optional but recommended)" },
  { id: "sketchy-cards", text: "Unsuspend SketchyPath Cardiac + Vascular cards. Cards only — do not watch the videos." },
  { id: "pathoma-cards", text: "Unsuspend Pathoma ch.8 Cardiac cards. Cards only — do not watch the videos." },
  { id: "anki-unsuspend", text: "Unsuspend each BootCamp chapter's tag the day you finish it — never in one batch" },
  { id: "custom-cards", text: "Import the Cardiology custom deck and run it alongside AnKing" },
  { id: "daily-anki", text: "Daily Anki reviews — no exceptions, no pile-up" },
  { id: "day-9", text: "DAY 9 BEFORE THE EXAM: all content watched, all cards caught up, then suspend the entire block" },
  { id: "q-phase", text: "Days 9 to 0: questions only. AMBOSS + UWorld + Rx, complete. No block-wide Anki reviews." },
  { id: "q-cards", text: "During the question phase, the only cards you do are the ones you unsuspend off a question's tag" },
  { id: "mehlman", text: "Final 1-2 days: Mehlman cardio PDF and its matching Anki cards" },
];

function CardChapterList({ groups }) {
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.chapter}>
          <h4 className="font-semibold text-navy-800">{group.chapter}</h4>
          <p className="text-xs text-slate-500 mb-1.5">{group.videos.length} videos</p>
          <ul className="space-y-1 text-sm text-slate-600">
            {group.videos.map((v) => (
              <li key={v} className="text-navy-900 font-medium">
                {v}
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-slate-400 mt-1.5 break-all">
            <code className="bg-slate-100 px-1 py-0.5 rounded">{group.tag}</code>
          </p>
          {group.footnote ? (
            <p className="text-xs text-slate-500 mt-1.5 italic">{group.footnote}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Cardiology() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm font-semibold text-teal-600 uppercase tracking-wide">Block 6 of 10</p>
        <h1 className="text-3xl font-bold text-navy-900 mt-1">Cardiology</h1>
        <p className="mt-3 text-slate-600 leading-relaxed">
          The biggest single-subject block in MS2. BootCamp Cardiology alone is{" "}
          <span className="font-semibold text-navy-900">28 chapters and about 22 hours of video</span>, and you are
          doing all of it. Then a small amount of borrowed content: the endocarditis half of a micro chapter, and
          the anticoagulant and lipid drugs, which BootCamp files under other subjects.
        </p>
        <p className="mt-3 text-slate-600 leading-relaxed">
          <span className="font-semibold text-navy-900">The structure is unusually forgiving.</span> BootCamp
          Cardiology is thorough enough that Pathoma and Sketchy are not required viewing this block — you just
          unsuspend their cards for the extra coverage. That is the trade: more video hours in one resource, fewer
          resources to juggle.
        </p>
        <p className="mt-3 text-slate-600 leading-relaxed">
          <span className="font-semibold text-navy-900">Step 1 connection:</span> cardiology is one of the two or
          three most heavily tested systems on the exam, and it is relentlessly integrated — a single stem will ask
          you to move from a murmur to a pressure-volume loop to a drug mechanism. The only way that becomes
          automatic is doing the physiology properly the first time.
        </p>

        <div className="mt-4 rounded-lg bg-teal-50 border border-teal-200 p-4">
          <h3 className="font-semibold text-navy-900 mb-1 text-sm">
            Embryology, anatomy and physiology are in scope. On this exam.
          </h3>
          <p className="text-sm text-slate-700">
            Chapters 1 through 12 — embryology, anatomy, the vascular system, cardiac output, function curves,
            pressure-volume loops, the cardiac cycle, conduction physiology —{" "}
            <span className="font-semibold text-navy-900">are tested on the block exam</span>. They are not a warm-up
            you skim on the way to MI and heart failure. In cardiology more than anywhere else, the pathology is
            unlearnable without them: a pressure-volume loop question and a valvular disease question are the same
            question.
          </p>
          <p className="text-sm text-slate-700 mt-2">
            And the same Dedicated argument as every block:{" "}
            <span className="font-semibold text-navy-900">
              you do not want to be relearning the embryology, anatomy and physiology of all ten systems during
              Dedicated.
            </span>{" "}
            Learn each system&apos;s foundation once, in the block where it belongs, with the pathology sitting
            right on top of it. Then Dedicated is review, not starting over.
          </p>
        </div>
      </div>

      {/* Whole block */}
      <Collapsible
        title="The Whole Block, In One Place"
        subtitle="One BootCamp subject, six borrowed micro videos, two pharm detours, two Anki-only card sets"
        defaultOpen
        tone="navy"
      >
        <ul className="list-disc pl-5 space-y-2 text-sm text-slate-600">
          <li>
            <span className="font-semibold text-navy-900">BootCamp Cardiology</span> — all 28 chapters, ~153 videos,
            ~22 hours. Embryology, anatomy and physiology included, not optional.
          </li>
          <li>
            <span className="font-semibold text-navy-900">BootCamp Microbiology ch.32</span> — videos 6-11 only. The
            endocarditis and rheumatic fever half. You did videos 1-5 last block.
          </li>
          <li>
            <span className="font-semibold text-navy-900">Anticoagulants and antiplatelets</span> — two videos,
            filed under Hematology/Oncology. Just the drugs, not the chapters.
          </li>
          <li>
            <span className="font-semibold text-navy-900">Lipid-lowering drugs</span> — one video, filed under
            Biochemistry. Just the drugs.
          </li>
          <li>
            <span className="font-semibold text-navy-900">SketchyPath + Pathoma cardiac cards</span> — unsuspend
            them. Do not watch the videos.
          </li>
          <li>
            <span className="font-semibold text-navy-900">Boards and Beyond</span> — four videos: auscultation,
            heart sounds, and the two EKG ones. Optional, but good.
          </li>
        </ul>
      </Collapsible>

      {/* BootCamp */}
      <Collapsible
        title="BootCamp — Cardiology"
        subtitle="28 chapters · ~153 videos · ~22 hours · all of it"
        defaultOpen
        tone="navy"
      >
        <p className="text-sm text-slate-600 mb-4">
          The tag under each chapter is the AnKing tag for that chapter. Unsuspend it the day you finish the
          chapter. At 22 hours of video this block punishes batching harder than any other — if you let three
          chapters of cards stack up you will not dig out.
        </p>
        <CardChapterList groups={CARD_BC} />
      </Collapsible>

      {/* Micro */}
      <Collapsible
        title="BootCamp Microbiology — Endocarditis + Rheumatic Fever"
        subtitle="Chapter 32, videos 6-11 only"
        defaultOpen
        tone="teal"
      >
        <p className="text-sm text-slate-600 mb-3">
          This is the other half of the chapter you started in Pulm + Renal. Same chapter, cardiac end.
        </p>
        <ul className="space-y-1 text-sm text-slate-600 mb-3">
          {CARD_MICRO.map((v, i) => (
            <li key={v} className="text-navy-900 font-medium">
              {i + 6}. {v}
            </li>
          ))}
        </ul>
        <p className="text-[11px] text-slate-400 break-all">
          <code className="bg-slate-100 px-1 py-0.5 rounded">
            #AK_Step1_v12::#Bootcamp::Microbiology::32_Cardiorespiratory_Infections
          </code>
        </p>
      </Collapsible>

      {/* Pharm */}
      <Collapsible
        title="Pharmacology — Anticoagulants and Lipid Drugs"
        subtitle="BootCamp files these outside Cardiology. Find them and do them anyway."
        defaultOpen
        tone="teal"
      >
        <p className="text-sm text-slate-600 mb-4">
          Two drug families belong to this block clinically but live in other BootCamp subjects. You want{" "}
          <span className="font-semibold text-navy-900">three videos total</span> — just the drugs. The chapters
          they sit in are full of hematology and biochemistry that belongs to those blocks, not this one. Do not
          get pulled into the rest of the chapter.
        </p>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">
          Anticoagulants + antiplatelets — Hematology/Oncology
        </h4>
        <div className="space-y-4 mb-5">
          {CARD_PHARM_COAG.map((g) => (
            <div key={g.tag}>
              <p className="text-sm font-semibold text-navy-900">
                {g.label} <span className="font-normal text-slate-400">— {g.lesson} only</span>
              </p>
              <ul className="space-y-1 text-sm text-slate-600 mt-1">
                {g.videos.map((v) => (
                  <li key={v} className="text-navy-900 font-medium">
                    {v}
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-400 mt-1 break-all">
                <code className="bg-slate-100 px-1 py-0.5 rounded">{g.tag}</code>
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 italic mb-5">
          The rest of those two chapters — the coagulation cascade, PT/INR/PTT, von Willebrand, hemophilia, DIC,
          the thrombophilias, platelet disorders — is Heme/Onc. You will do all of it in that block. Unsuspend only
          these two lesson tags, not the chapter tags.
        </p>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">
          Lipid drugs — Biochemistry ch.9, Lipid Metabolism
        </h4>
        <div className="space-y-4 mb-2">
          {CARD_PHARM_LIPID.map((g) => (
            <div key={g.tag}>
              <p className="text-sm font-semibold text-navy-900">
                {g.label} <span className="font-normal text-slate-400">— {g.lesson} only</span>
              </p>
              <ul className="space-y-1 text-sm text-slate-600 mt-1">
                {g.videos.map((v) => (
                  <li key={v} className="text-navy-900 font-medium">
                    {v}
                  </li>
                ))}
              </ul>
              <p className="text-[11px] text-slate-400 mt-1 break-all">
                <code className="bg-slate-100 px-1 py-0.5 rounded">{g.tag}</code>
              </p>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 italic mb-4">
          Statins, fibrates, ezetimibe, bile acid resins and PCSK9 inhibitors are all in this one video. The
          lipoprotein transport videos around it are biochemistry — leave them.
        </p>

        <div className="rounded-lg bg-slate-100 p-3">
          <p className="text-sm text-slate-700">
            <span className="font-semibold text-navy-900">On Sketchy Pharm for these:</span> it exists and you can
            watch it, but these particular sets are weaker than Sketchy&apos;s usual and they are long. BootCamp
            covers it better in less time. Not recommended.
          </p>
        </div>
      </Collapsible>

      {/* Anki-only resources */}
      <Collapsible
        title="Cards Without the Videos — SketchyPath and Pathoma"
        subtitle="Unsuspend the tags. Do not watch anything."
        defaultOpen
        tone="navy"
      >
        <p className="text-sm text-slate-600 mb-4">
          This is the one place in the guide where the instruction is{" "}
          <span className="font-semibold text-navy-900">cards only</span>. BootCamp Cardiology already covers this
          pathology thoroughly and at 22 hours there is no room for a second and third pass through the same
          material on video. But both decks carry cards BootCamp&apos;s does not, and the cards stand on their own
          without the context. Unsuspend them, study them with everything else, move on.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-navy-800 mb-1 text-sm">SketchyPath — Cardiac (14 lessons)</h4>
            <ul className="space-y-1 text-sm text-slate-600 mb-2">
              {CARD_SKETCHYPATH.map((s) => (
                <li key={s.section}>
                  <span className="text-navy-900 font-medium">{s.section}</span>{" "}
                  <span className="text-slate-400">— {s.count}</span>
                </li>
              ))}
            </ul>
            <code className="text-[11px] bg-slate-100 px-1 py-0.5 rounded break-all">
              #AK_Step1_v12::#SketchyPath::01_Cardiac
            </code>

            <h4 className="font-semibold text-navy-800 mb-1 text-sm mt-4">
              SketchyPath — Vascular (7 lessons)
            </h4>
            <ul className="space-y-1 text-sm text-slate-600 mb-2">
              {CARD_SKETCHY_VASC.map((s) => (
                <li key={s.section}>
                  <span className="text-navy-900 font-medium">{s.section}</span>{" "}
                  <span className="text-slate-400">— {s.count}</span>
                </li>
              ))}
            </ul>
            <code className="text-[11px] bg-slate-100 px-1 py-0.5 rounded break-all">
              #AK_Step1_v12::#SketchyPath::02_Vascular
            </code>
          </div>
          <div>
            <h4 className="font-semibold text-navy-800 mb-1 text-sm">Pathoma ch.8 — Cardiac (7 sections)</h4>
            <ul className="space-y-1 text-sm text-slate-600 mb-2">
              {CARD_PATHOMA.map((s, i) => (
                <li key={s} className="text-navy-900 font-medium">
                  8.{i + 1} {s}
                </li>
              ))}
            </ul>
            <code className="text-[11px] bg-slate-100 px-1 py-0.5 rounded break-all">
              #AK_Step1_v12::#Pathoma::08_Cardiac
            </code>
            <p className="text-xs text-slate-500 italic mt-2">
              Pathoma 8.5 Endocarditis and 8.7 Cardiac Tumors are the two that BootCamp Cardiology does not cover on
              its own — endocarditis comes from the micro chapter, and tumors come from here.
            </p>
          </div>
        </div>
      </Collapsible>

      {/* BnB */}
      <Collapsible
        title="Boards and Beyond — Four Videos"
        subtitle="Optional. Recommended anyway."
        defaultOpen
        tone="teal"
      >
        <p className="text-sm text-slate-600 mb-3">
          Four Boards and Beyond videos that are genuinely better than the BootCamp equivalents. BootCamp covers
          all of this ground, so none of it is a gap — this is a second explanation of the two hardest-to-picture
          topics in the block, from someone who explains them better.
        </p>
        <ul className="space-y-1 text-sm text-slate-600 mb-3">
          {BNB_VIDEOS.map((v) => (
            <li key={v} className="text-navy-900 font-medium">
              {v}
            </li>
          ))}
        </ul>
        <p className="text-sm text-slate-600 mb-2">
          Pair the first two with BootCamp ch.9 (Auscultation, Heart Sounds) and the EKG pair with ch.12, 16 and
          24. Murmurs and EKG are the two things in cardiology you cannot reason your way through on exam day —
          you either recognize the pattern or you do not, and seeing it explained twice is how recognition gets
          built.
        </p>
        <p className="text-xs text-slate-500 italic">
          Optional in the sense that you will pass without them. Not optional in the sense that they are cheap and
          they work.
        </p>
      </Collapsible>

      {/* AnKing tags */}
      <Collapsible
        title="AnKing Tags — The Short Version"
        subtitle="Paste these into the Anki browser search bar"
        defaultOpen
        tone="teal"
      >
        <p className="text-sm text-slate-600 mb-3">
          Chapter-level tags are listed with each chapter above. These are the top-level searches. Prefix each with{" "}
          <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">tag:</code> in the browser.
        </p>
        <ul className="space-y-2 text-sm text-slate-600">
          {CARD_TAG_INDEX.map((t) => (
            <li key={t.label}>
              <span className="font-semibold text-navy-900">{t.label}</span>
              <br />
              <code className="text-[11px] bg-slate-100 px-1 py-0.5 rounded break-all">{t.tag}</code>
              {t.warn ? <span className="block text-xs text-amber-700 mt-0.5">{t.warn}</span> : null}
            </li>
          ))}
        </ul>
      </Collapsible>

      {/* Custom cards */}
      <Collapsible
        title="Custom High-Yield Cards"
        subtitle="Enrique's additional cards for this block"
        tone="teal"
      >
        <p className="text-sm text-slate-600 mb-3">
          The extra layer on top of AnKing. Import it; it lands under{" "}
          <code className="text-xs bg-slate-100 px-1 py-0.5 rounded break-all">
            MS2::HY Enrique&apos;s Custom Cards::Cardio
          </code>
          . Study these alongside your AnKing reviews, not as a separate pile.
        </p>
        <a
          href="https://drive.google.com/drive/folders/16l4n6MligOMj0WyHwh-9m65hFLJjNaFy?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="text-teal-600 underline hover:text-teal-700 text-sm font-semibold"
        >
          Download the Cardiology custom deck (.apkg)
        </a>
        <p className="text-xs text-slate-500 mt-2">
          Hosted on Drive rather than in the repo — the deck ships with its images and is too large for GitHub.
        </p>
      </Collapsible>

      {/* Mehlman */}
      <Collapsible
        title="Final-Days Resources — Mehlman High-Yield"
        subtitle="1-2 days before the exam: read + do the matching Anki cards"
        tone="navy"
      >
        <p className="text-sm text-slate-600 mb-3">
          Read this in the last 48 hours and do Mehlman&apos;s matching Anki cards alongside it — on top of the
          question phase, not instead of it.
        </p>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 mb-3">
          <li>
            <a
              href="https://drive.google.com/file/d/1egfkOtZrjaG8AiVMKtN1QSiKup-91C7B/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              className="text-teal-600 underline hover:text-teal-700"
            >
              Mehlman — High Yield Cardiology (PDF)
            </a>
          </li>
          <li>
            <a
              href="./Mehlman-PDFs-Anki.apkg"
              target="_blank"
              rel="noreferrer"
              className="text-teal-600 underline hover:text-teal-700"
            >
              Mehlman PDFs Anki deck (.apkg)
            </a>{" "}
            <span className="text-xs text-slate-500">— covers every block, import once</span>
          </li>
        </ul>
        <p className="text-xs text-slate-500">
          The PDF and the custom deck both live in the{" "}
          <a
            href="https://drive.google.com/drive/folders/16l4n6MligOMj0WyHwh-9m65hFLJjNaFy?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="text-teal-600 underline hover:text-teal-700"
          >
            Cardiology Drive folder
          </a>
          .
        </p>
      </Collapsible>

      {/* Qbank */}
      <Collapsible
        title="Qbank — AMBOSS, UWorld, Rx"
        subtitle="All three, complete, cardiovascular system"
        defaultOpen
        tone="teal"
      >
        <p className="text-sm text-slate-600 mb-4">
          One system this block, so there is no splitting decision to make. Do the whole cardiovascular pool in all
          three banks.
        </p>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">AMBOSS</h4>
        <ul className="space-y-1 text-sm text-slate-600 mb-2">
          {CARD_AMBOSS_FILTERS.map((f) => (
            <li key={f.label}>
              <span className="font-semibold text-navy-900">{f.label}:</span> {f.value}
            </li>
          ))}
        </ul>
        <p className="text-xs text-slate-500 italic mb-5">
          Leave Articles, Disciplines and Symptoms on All. The system filter already drags in the embryology,
          anatomy, physiology and pharm that belong to the heart — that integration is the point.
        </p>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">UWorld</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 mb-5">
          <li>
            Upper section (subjects) — select <span className="font-semibold text-navy-900">all</span> of them.
          </li>
          <li>
            Lower section (systems) — select every{" "}
            <span className="font-semibold text-navy-900">Cardiovascular</span> tag.
          </li>
          <li>Tutor mode. Unused questions. Finish the pool.</li>
        </ul>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">Rx</h4>
        <p className="text-sm text-slate-600">
          Cardiovascular, complete, no special filters. Fastest of the three — use it to confirm the facts are
          actually in there.
        </p>
      </Collapsible>

      {/* The 9-day switch */}
      <Collapsible
        title="The 9-Day Switch — Read This Twice"
        subtitle="Where most people waste a week"
        defaultOpen
        tone="navy"
      >
        <p className="text-sm text-slate-600 mb-3">
          Nine days before the exam, the block changes mode. Not gradually —{" "}
          <span className="font-semibold text-navy-900">on a specific day, completely</span>. This matters more in
          cardiology than anywhere else, because 22 hours of video generates a review queue that will happily eat
          every hour you have left.
        </p>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">Day 9: the cutoff</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 mb-4">
          <li>Every video watched. All 28 chapters, plus the pharm and micro detours.</li>
          <li>Every AnKing card for this block unsuspended and the review queue at zero.</li>
          <li>
            Then <span className="font-semibold text-navy-900">suspend the whole block</span> — AnKing, Sketchy,
            Pathoma, custom cards, all of it.
          </li>
        </ul>

        <h4 className="font-semibold text-navy-800 mb-1 text-sm">Days 9 through 0: questions only</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 mb-4">
          <li>AMBOSS, UWorld and Rx. That is the whole study plan.</li>
          <li>
            Every question you miss or guess on — open its AnKing tag, unsuspend{" "}
            <span className="font-semibold text-navy-900">only those cards</span>, and do only those cards.
          </li>
          <li>Your Anki queue during these nine days is built entirely out of questions you got wrong.</li>
        </ul>

        <div className="rounded-lg bg-rose-50 border border-rose-200 p-4">
          <h4 className="font-semibold text-rose-800 mb-1 text-sm">The mistake people actually make</h4>
          <p className="text-sm text-rose-900">
            They start the question phase but{" "}
            <span className="font-semibold">keep doing their full block reviews on top of it</span>. A thousand
            cards a day plus two question blocks, days before the test — of course there are no hours left. That is
            not discipline, it is the single biggest time sink in the last week.
          </p>
          <p className="text-sm text-rose-900 mt-2">
            <span className="font-semibold">Suspend means suspend.</span> Once you hit day 9 you do not touch the
            block-wide review queue again before the exam. The only cards you see are the ones a question sent you
            to.
          </p>
        </div>

        <p className="text-sm text-slate-600 mt-3">
          Nothing is lost. The cards come back out of suspension after the exam and fold into your long-run Step 1
          reviews.
        </p>
      </Collapsible>

      {/* Checklist */}
      <Checklist storageKey="cardio" title="Cardiology Execution Checklist" items={CARD_CHECKLIST_ITEMS} />
    </div>
  );
}
