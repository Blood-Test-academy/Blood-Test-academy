import { SkillTrack } from '../types/certification';
import heroMedlabImg from '../assets/images/hero_medlab_academy_1796972412330.jpg';
import trackPhlebotomyImg from '../assets/images/track_phlebotomy_1796972412734.jpg';
import trackHematologyImg from '../assets/images/track_hematology_1796972413108.jpg';
import trackBiochemistryImg from '../assets/images/track_biochemistry_1796972412836.jpg';

export const HERO_LAB_IMAGE = heroMedlabImg;

export const SKILL_TRACKS: SkillTrack[] = [
  {
    id: 'mlt-fundamentals',
    code: 'MLT',
    domainSlug: 'medical-lab-technology',
    domainLabel: 'Medical Lab Technology',
    skillSlug: 'Medical_Laboratory_Technology_Fundamentals',
    title: 'Medical Laboratory Technology Fundamentals',
    shortSummary:
      'Basic diagnostic lab skills covering blood tubes, centrifuge use, microscope basics, sugar testing, and lab safety.',
    durationMinutes: 10,
    passPercentage: 70,
    questionCount: 10,
    targetAudience: 'DMLT / BMLT Students, Beginners & Diagnostic Trainees',
    imagePath: heroMedlabImg,
    syllabus: [
      'Common blood test tubes and their cap colors',
      'Using a centrifuge to separate serum and plasma',
      'Microscope basics for viewing blood cells',
      'Common blood tests: CBC, Blood Sugar & HbA1c',
      'Basic lab hygiene and safe needle disposal',
    ],
    questions: [
      {
        id: 'mlt-q1',
        topic: 'Lab Equipment',
        prompt: 'Which instrument is used in a lab to see tiny blood cells clearly?',
        options: ['Centrifuge', 'Microscope', 'Thermometer', 'BP Machine'],
        correctIndex: 1,
        explanation:
          'A microscope magnifies tiny red blood cells, white blood cells, and platelets so technicians can examine them.',
      },
      {
        id: 'mlt-q2',
        topic: 'Blood Tubes',
        prompt: 'Which color cap blood tube is used for a CBC (Complete Blood Count) test?',
        options: ['Purple / Lavender (EDTA)', 'Yellow / Gold', 'Grey', 'Light Blue'],
        correctIndex: 0,
        explanation:
          'Purple/Lavender top tubes contain EDTA, which keeps blood from clotting and preserves cells for CBC testing.',
      },
      {
        id: 'mlt-q3',
        topic: 'Lab Machines',
        prompt: 'What does a Centrifuge machine do to a blood sample?',
        options: [
          'Heats the blood up',
          'Spins the tube fast to separate liquid serum/plasma from cells',
          'Freezes the blood',
          'Counts blood sugar automatically',
        ],
        correctIndex: 1,
        explanation:
          'A centrifuge spins tubes at high speed so heavier blood cells settle at the bottom and clear serum or plasma stays on top.',
      },
      {
        id: 'mlt-q4',
        topic: 'Blood Components',
        prompt: 'What is the clear yellow liquid seen on top after clotted blood is spun in a centrifuge?',
        options: ['Hemoglobin', 'Serum', 'Platelets', 'Bone Marrow'],
        correctIndex: 1,
        explanation:
          'Serum is the clear pale-yellow liquid separated from clotted blood, used for most biochemistry tests.',
      },
      {
        id: 'mlt-q5',
        topic: 'Blood Sugar',
        prompt: 'Which tube is commonly used to collect blood for a Blood Sugar (Glucose) test?',
        options: ['Grey-top tube', 'Purple-top tube', 'Blue-top tube', 'Black-top tube'],
        correctIndex: 0,
        explanation:
          'Grey-top tubes contain sodium fluoride, which stops blood cells from using up sugar before testing.',
      },
      {
        id: 'mlt-q6',
        topic: 'Common Tests',
        prompt: 'What does a Fasting Blood Sugar (FBS) test require from the patient?',
        options: [
          'Eating a heavy meal right before the test',
          'Not eating or drinking anything except water for 8–12 hours',
          'Running for 30 minutes before the test',
          'Drinking fruit juice before blood draw',
        ],
        correctIndex: 1,
        explanation:
          'Fasting for 8–12 hours gives an accurate baseline blood glucose level without recent food intake.',
      },
      {
        id: 'mlt-q7',
        topic: 'Lab Safety',
        prompt: 'Where should a used syringe needle be thrown after taking a blood sample?',
        options: [
          'Regular paper dustbin',
          'Puncture-proof Sharps Container',
          'Yellow plastic bag',
          'Washbasin',
        ],
        correctIndex: 1,
        explanation:
          'Used needles must always go directly into a hard, puncture-proof sharps box to prevent accidental needle pricks.',
      },
      {
        id: 'mlt-q8',
        topic: 'Blood Components',
        prompt: 'What gives human blood its bright red color?',
        options: ['White Blood Cells', 'Hemoglobin inside Red Blood Cells', 'Water in plasma', 'Urea'],
        correctIndex: 1,
        explanation:
          'Hemoglobin is the iron-rich protein inside red blood cells that carries oxygen and gives blood its red color.',
      },
      {
        id: 'mlt-q9',
        topic: 'Diabetes Testing',
        prompt: 'Which blood test shows a person’s average blood sugar over the last 2 to 3 months?',
        options: ['HbA1c', 'ESR', 'Hemoglobin', 'Creatinine'],
        correctIndex: 0,
        explanation:
          'HbA1c measures glucose attached to hemoglobin, showing average sugar control over the past 2–3 months.',
      },
      {
        id: 'mlt-q10',
        topic: 'Lab Hygiene',
        prompt: 'What should a lab technician always wear on their hands before touching any blood sample?',
        options: ['Cotton cloth', 'Disposable medical gloves', 'Nothing is needed', 'Woolen mittens'],
        correctIndex: 1,
        explanation:
          'Wearing clean disposable gloves protects both the technician and the sample from contamination and infection.',
      },
    ],
  },
  {
    id: 'phlebotomy-mastery',
    code: 'PHL',
    domainSlug: 'phlebotomy',
    domainLabel: 'Phlebotomy & Collection',
    skillSlug: 'Phlebotomy_and_Venipuncture_Mastery',
    title: 'Phlebotomy & Venipuncture Mastery',
    shortSummary:
      'Simple, practical blood collection basics: choosing the arm vein, cleaning skin, tourniquet use, and patient care.',
    durationMinutes: 10,
    passPercentage: 70,
    questionCount: 10,
    targetAudience: 'Phlebotomists, Home-Collection Staff & Beginners',
    imagePath: trackPhlebotomyImg,
    syllabus: [
      'Checking patient name and test slip before drawing blood',
      'Finding the right arm vein and using a tourniquet safely',
      'Cleaning the skin with alcohol swab',
      'Mixing blood tubes gently without shaking',
      'After-care with cotton swab and bandage',
    ],
    questions: [
      {
        id: 'phl-q1',
        topic: 'Patient Check',
        prompt: 'What is the very first thing you should check before taking a patient’s blood sample?',
        options: [
          'Patient’s full name and test form details',
          'Patient’s shoe size',
          'What car the patient drives',
          'Only the room temperature',
        ],
        correctIndex: 0,
        explanation:
          'Confirming the patient’s full name and matching it with the test slip ensures blood is never mixed up between patients.',
      },
      {
        id: 'phl-q2',
        topic: 'Collection Site',
        prompt: 'Which part of the body is most commonly used for a routine blood draw?',
        options: [
          'The inside bend of the elbow (arm vein)',
          'The back of the leg',
          'The neck',
          'The palm of the hand',
        ],
        correctIndex: 0,
        explanation:
          'The veins on the inner bend of the elbow (especially the median cubital vein) are large, easy to feel, and safest to draw from.',
      },
      {
        id: 'phl-q3',
        topic: 'Equipment',
        prompt: 'What is the elastic band tied gently around the upper arm to make veins visible called?',
        options: ['Stethoscope', 'Tourniquet', 'Dropper', 'Pipette'],
        correctIndex: 1,
        explanation:
          'A tourniquet gently slows blood return in the arm veins so they fill slightly and become easier to locate.',
      },
      {
        id: 'phl-q4',
        topic: 'Skin Cleaning',
        prompt: 'What is used to clean the patient’s skin before inserting the needle?',
        options: ['Plain tap water', '70% Alcohol swab', 'Hand soap only', 'Cooking oil'],
        correctIndex: 1,
        explanation:
          'A 70% alcohol swab removes surface germs so bacteria do not enter the needle puncture site.',
      },
      {
        id: 'phl-q5',
        topic: 'Tourniquet Time',
        prompt: 'Should you keep the tourniquet tied tightly for a long time (5+ minutes)?',
        options: [
          'Yes, the longer the better',
          'No, remove it within 1 minute as blood starts flowing',
          'Keep it tied until the patient goes home',
          'Tie two tourniquets together',
        ],
        correctIndex: 1,
        explanation:
          'Leaving a tourniquet on for more than 1 minute causes discomfort and can change certain blood test values.',
      },
      {
        id: 'phl-q6',
        topic: 'Needle Direction',
        prompt: 'When inserting the needle into the vein, which way should the slanted tip (bevel) face?',
        options: ['Facing UP', 'Facing DOWN', 'Sideways', 'Does not matter'],
        correctIndex: 0,
        explanation:
          'Inserting the needle with the bevel facing up allows smooth entry into the vein and steady blood flow.',
      },
      {
        id: 'phl-q7',
        topic: 'Tube Mixing',
        prompt: 'How should you mix an EDTA (purple-top) blood tube right after collection?',
        options: [
          'Shake it very hard up and down',
          'Gently turn it upside down and back 8–10 times',
          'Tap it on the table',
          'Heat it in your hands',
        ],
        correctIndex: 1,
        explanation:
          'Gentle inversions mix the anticoagulant smoothly without breaking red blood cells.',
      },
      {
        id: 'phl-q8',
        topic: 'After Care',
        prompt: 'What should you do immediately after removing the needle from the patient’s arm?',
        options: [
          'Leave the spot open and walk away',
          'Place clean cotton/gauze and apply gentle pressure',
          'Rub the skin hard with dry tissue',
          'Ask the patient to lift heavy weights',
        ],
        correctIndex: 1,
        explanation:
          'Gentle direct pressure with clean gauze stops bleeding quickly and prevents bruising.',
      },
      {
        id: 'phl-q9',
        topic: 'Finger Prick',
        prompt: 'For a quick finger-prick blood sugar or hemoglobin check, which part of the fingertip is punctured?',
        options: [
          'Slightly to the side of the fleshy fingertip',
          'Right on the fingernail',
          'On the knuckle joint',
          'On the wrist',
        ],
        correctIndex: 0,
        explanation:
          'The side of the fleshy pad of the ring or middle finger hurts less and gives a clean blood drop.',
      },
      {
        id: 'phl-q10',
        topic: 'Safety Rule',
        prompt: 'Should you put the plastic cap back onto a used needle using both hands?',
        options: [
          'Yes, always cap needles tightly with both hands',
          'No, never recap used needles — put them straight in the sharps box',
          'Only if you are wearing a coat',
          'Bend the needle with your fingers first',
        ],
        correctIndex: 1,
        explanation:
          'Recapping used needles with both hands is the #1 cause of accidental needle-stick injuries in clinics.',
      },
    ],
  },
  {
    id: 'clinical-hematology',
    code: 'HEM',
    domainSlug: 'hematology',
    domainLabel: 'Hematology & Microscopy',
    skillSlug: 'Clinical_Hematology_and_CBC_Analysis',
    title: 'Clinical Hematology & CBC Analysis',
    shortSummary:
      'Easy guide to RBC, WBC, Platelets, Hemoglobin, Anemia, ESR, and basic blood smear understanding.',
    durationMinutes: 10,
    passPercentage: 70,
    questionCount: 10,
    targetAudience: 'Hematology Trainees, MLT Students & Lab Assistants',
    imagePath: trackHematologyImg,
    syllabus: [
      'What RBC, WBC, and Platelets do in the body',
      'Hemoglobin normal values and Anemia basics',
      'Understanding CBC report highlights',
      'ESR test basics',
      'Preparing a simple glass blood smear slide',
    ],
    questions: [
      {
        id: 'hem-q1',
        topic: 'Blood Cells',
        prompt: 'What does RBC stand for in a CBC blood report?',
        options: [
          'Rapid Blood Check',
          'Red Blood Cells',
          'Regular Body Count',
          'Red Bone Calcium',
        ],
        correctIndex: 1,
        explanation:
          'RBC stands for Red Blood Cells, which carry oxygen from the lungs to the entire body.',
      },
      {
        id: 'hem-q2',
        topic: 'Immunity',
        prompt: 'Which blood cells protect the body by fighting germs and infections?',
        options: ['Platelets', 'White Blood Cells (WBC)', 'Red Blood Cells (RBC)', 'Serum'],
        correctIndex: 1,
        explanation:
          'White Blood Cells (leukocytes) are the immune system’s defenders that fight bacteria, viruses, and infections.',
      },
      {
        id: 'hem-q3',
        topic: 'Clotting',
        prompt: 'Which component in blood helps stop bleeding by forming a clot when you get a cut?',
        options: ['Platelets', 'Hemoglobin', 'Bilirubin', 'Glucose'],
        correctIndex: 0,
        explanation:
          'Platelets (thrombocytes) clump together at an injury site to plug the leak and stop bleeding.',
      },
      {
        id: 'hem-q4',
        topic: 'Low Hemoglobin',
        prompt: 'When a person has low hemoglobin or low red blood cells, what is the condition commonly called?',
        options: ['Diabetes', 'Anemia', 'Jaundice', 'Hypertension'],
        correctIndex: 1,
        explanation:
          'Anemia means the blood has lower-than-normal hemoglobin or red blood cells, often causing tiredness or weakness.',
      },
      {
        id: 'hem-q5',
        topic: 'Reference Range',
        prompt: 'What is the approximate normal hemoglobin range for a healthy adult male?',
        options: ['4 to 6 g/dL', '13 to 17 g/dL', '25 to 30 g/dL', '1 to 2 g/dL'],
        correctIndex: 1,
        explanation:
          'Healthy adult men generally have hemoglobin between 13 and 17 g/dL (and adult women roughly 12 to 15 g/dL).',
      },
      {
        id: 'hem-q6',
        topic: 'High WBC',
        prompt: 'A high White Blood Cell (WBC) count on a CBC report most commonly indicates:',
        options: [
          'An infection or inflammation in the body',
          'Low blood sugar',
          'Dehydration only',
          'Broken glasses',
        ],
        correctIndex: 0,
        explanation:
          'The body produces extra white blood cells to fight off bacterial or other infections.',
      },
      {
        id: 'hem-q7',
        topic: 'Dengue & Platelets',
        prompt: 'During fevers like Dengue, doctors closely watch which CBC value because it can drop sharply?',
        options: ['Platelet count', 'Hair count', 'Blood group', 'Height'],
        correctIndex: 0,
        explanation:
          'Dengue fever often causes a significant drop in platelet count, so regular CBC monitoring is important.',
      },
      {
        id: 'hem-q8',
        topic: 'ESR Test',
        prompt: 'How long is blood kept standing upright in an ESR (Erythrocyte Sedimentation Rate) tube?',
        options: ['1 minute', '1 hour (60 minutes)', '24 hours', '5 seconds'],
        correctIndex: 1,
        explanation:
          'The ESR test measures how many millimeters red blood cells settle down in 1 full hour.',
      },
      {
        id: 'hem-q9',
        topic: 'Blood Smear',
        prompt: 'On what is a drop of blood spread thinly to examine blood cells under a microscope?',
        options: ['A clean glass slide', 'A plastic cup', 'A paper towel', 'A metal spoon'],
        correctIndex: 0,
        explanation:
          'A thin blood smear is spread on a clean glass microscope slide, dried, and stained before viewing.',
      },
      {
        id: 'hem-q10',
        topic: 'Sample Tube',
        prompt: 'If a blood sample for CBC is collected in a plain red tube without anticoagulant, what will happen?',
        options: [
          'It will clot and cannot be used for CBC cell counting',
          'It will give faster results',
          'It will turn bright blue',
          'WBC count will become double',
        ],
        correctIndex: 0,
        explanation:
          'CBC requires unclotted whole blood from an EDTA (purple-top) tube; clotted blood cannot be counted.',
      },
    ],
  },
  {
    id: 'clinical-biochemistry',
    code: 'BIO',
    domainSlug: 'biochemistry',
    domainLabel: 'Clinical Biochemistry',
    skillSlug: 'Clinical_Biochemistry_and_Organ_Panels',
    title: 'Clinical Biochemistry & Organ Panels',
    shortSummary:
      'Easy fundamentals of LFT (Liver), KFT (Kidney), Lipid Profile (Cholesterol), Thyroid TSH, and Blood Sugar tests.',
    durationMinutes: 10,
    passPercentage: 70,
    questionCount: 10,
    targetAudience: 'Biochemistry Trainees, Lab Staff & Healthcare Learners',
    imagePath: trackBiochemistryImg,
    syllabus: [
      'Liver Function Test (LFT) and Bilirubin basics',
      'Kidney Function Test (KFT): Creatinine & Urea',
      'Lipid Profile: Total Cholesterol, HDL, LDL & Triglycerides',
      'Thyroid Profile (TSH, T3, T4)',
      'Fasting vs. Post-meal blood sugar testing',
    ],
    questions: [
      {
        id: 'bio-q1',
        topic: 'Liver Panel',
        prompt: 'Which organ is checked by an LFT (Liver Function Test)?',
        options: ['Heart', 'Liver', 'Lungs', 'Brain'],
        correctIndex: 1,
        explanation:
          'LFT measures liver enzymes (like SGPT/ALT, SGOT/AST) and bilirubin to check liver health.',
      },
      {
        id: 'bio-q2',
        topic: 'Jaundice',
        prompt: 'High levels of which substance in the blood cause Jaundice (yellow eyes and skin)?',
        options: ['Calcium', 'Bilirubin', 'Sodium', 'Hemoglobin'],
        correctIndex: 1,
        explanation:
          'When bilirubin builds up in the blood, it gives skin and the whites of the eyes a yellow color.',
      },
      {
        id: 'bio-q3',
        topic: 'Kidney Panel',
        prompt: 'Serum Creatinine and Blood Urea are tested in a KFT to check the health of which organs?',
        options: ['Kidneys', 'Eyes', 'Ears', 'Bones'],
        correctIndex: 0,
        explanation:
          'Healthy kidneys filter creatinine and urea out of blood; high blood levels can signal reduced kidney function.',
      },
      {
        id: 'bio-q4',
        topic: 'Lipid Profile',
        prompt: 'Which blood test panel checks Total Cholesterol, HDL, LDL, and Triglycerides?',
        options: ['CBC', 'Lipid Profile', 'Widal Test', 'Urine Routine'],
        correctIndex: 1,
        explanation:
          'A Lipid Profile measures blood fats and cholesterol to evaluate heart and blood vessel health.',
      },
      {
        id: 'bio-q5',
        topic: 'Cholesterol',
        prompt: 'In a Lipid Profile report, which type is commonly called "Good Cholesterol"?',
        options: ['HDL Cholesterol', 'VLDL', 'Triglycerides', 'Creatinine'],
        correctIndex: 0,
        explanation:
          'HDL (High-Density Lipoprotein) helps remove extra cholesterol from the bloodstream, so higher HDL is protective.',
      },
      {
        id: 'bio-q6',
        topic: 'Thyroid Testing',
        prompt: 'Which common blood test is used first to check if the Thyroid gland is working normally?',
        options: ['TSH (Thyroid Stimulating Hormone)', 'ESR', 'Bilirubin', 'Platelet count'],
        correctIndex: 0,
        explanation:
          'TSH is the primary screening blood test to check for an underactive (hypothyroid) or overactive (hyperthyroid) gland.',
      },
      {
        id: 'bio-q7',
        topic: 'Sugar Testing',
        prompt: 'What does PPBS (Post-Prandial Blood Sugar) mean?',
        options: [
          'Blood sugar checked 2 hours after eating a meal',
          'Blood sugar checked while sleeping',
          'Urine sugar checked before birth',
          'Cholesterol checked at night',
        ],
        correctIndex: 0,
        explanation:
          'PPBS is measured exactly 2 hours after starting a meal to see how well the body handles food sugar.',
      },
      {
        id: 'bio-q8',
        topic: 'Joint Pain',
        prompt: 'High levels of which substance in blood can cause Gout (painful swelling in toes or joints)?',
        options: ['Uric Acid', 'Vitamin C', 'Hemoglobin', 'TSH'],
        correctIndex: 0,
        explanation:
          'Excess uric acid in the blood can form sharp crystals in joints, causing gout pain.',
      },
      {
        id: 'bio-q9',
        topic: 'Electrolytes',
        prompt: 'Sodium (Na+) and Potassium (K+) belong to which group of routine blood tests?',
        options: ['Serum Electrolytes', 'Blood Grouping', 'Coagulation Profile', 'Malaria Test'],
        correctIndex: 0,
        explanation:
          'Sodium, potassium, and chloride are electrolytes that help balance water, nerves, and heart rhythm.',
      },
      {
        id: 'bio-q10',
        topic: 'Sample Type',
        prompt: 'Most routine biochemistry tests (LFT, KFT, Lipid Profile) are run on which part of blood?',
        options: ['Clear Serum (after clotting & spinning)', 'Whole clotted mass', 'White blood cells only', 'Bone marrow'],
        correctIndex: 0,
        explanation:
          'Biochemistry analyzers test clear liquid serum separated from red cells in a centrifuge.',
      },
    ],
  },
  {
    id: 'blood-banking',
    code: 'BLB',
    domainSlug: 'immunohematology',
    domainLabel: 'Blood Banking & Serology',
    skillSlug: 'Blood_Banking_and_Immunohematology',
    title: 'Blood Banking & Immunohematology',
    shortSummary:
      'Simple ABO & Rh blood grouping, universal donor & recipient rules, crossmatching, and safe blood storage.',
    durationMinutes: 10,
    passPercentage: 70,
    questionCount: 10,
    targetAudience: 'Blood Bank Trainees, MLT Students & Nursing Assistants',
    syllabus: [
      'The four main ABO blood groups (A, B, AB, O)',
      'Rh Positive (+) and Rh Negative (−) meaning',
      'Universal Donor and Universal Recipient',
      'Why crossmatching is done before transfusion',
      'Blood storage temperature & donor safety screening',
    ],
    questions: [
      {
        id: 'blb-q1',
        topic: 'Blood Groups',
        prompt: 'What are the four main ABO blood groups?',
        options: ['A, B, AB, and O', 'X, Y, Z, and W', '1, 2, 3, and 4', 'Red, Blue, Green, Yellow'],
        correctIndex: 0,
        explanation:
          'Every person belongs to one of four main ABO blood groups: A, B, AB, or O.',
      },
      {
        id: 'blb-q2',
        topic: 'Universal Donor',
        prompt: 'Which blood group’s red blood cells are known as the "Universal Donor" in emergencies?',
        options: ['AB Positive', 'O Negative', 'A Positive', 'B Positive'],
        correctIndex: 1,
        explanation:
          'O Negative red cells lack A, B, and Rh antigens, so they are safest for emergency transfusion when type is unknown.',
      },
      {
        id: 'blb-q3',
        topic: 'Universal Recipient',
        prompt: 'Which blood group is known as the "Universal Recipient" for red blood cells?',
        options: ['O Negative', 'AB Positive', 'A Negative', 'B Negative'],
        correctIndex: 1,
        explanation:
          'People with AB Positive blood have no anti-A, anti-B, or anti-Rh antibodies against donor red cells.',
      },
      {
        id: 'blb-q4',
        topic: 'Rh Factor',
        prompt: 'What does the "+" or "−" sign (like B+ or O−) after a blood group indicate?',
        options: [
          'The Rh factor (D antigen) is present (+) or absent (−)',
          'Whether blood sugar is high or low',
          'Whether blood is warm or cold',
          'The patient’s age group',
        ],
        correctIndex: 0,
        explanation:
          'If your red blood cells carry the Rh(D) protein, you are Rh positive (+); if not, you are Rh negative (−).',
      },
      {
        id: 'blb-q5',
        topic: 'Blood Grouping',
        prompt: 'During a simple slide blood group test, what shows a positive reaction with Anti-A or Anti-B drops?',
        options: [
          'Visible clumping (agglutination) of the blood',
          'The blood turns green',
          'The slide freezes',
          'The blood disappears',
        ],
        correctIndex: 0,
        explanation:
          'Clumping (agglutination) occurs when the antibody reagent matches the antigen on the person’s red blood cells.',
      },
      {
        id: 'blb-q6',
        topic: 'Safety Matching',
        prompt: 'What is the test performed before giving blood to a patient to confirm donor and patient blood match safely?',
        options: ['Crossmatch test', 'Blood Sugar test', 'Urine test', 'X-ray'],
        correctIndex: 0,
        explanation:
          'Crossmatching mixes a small drop of donor cells with recipient serum to confirm safe compatibility before transfusion.',
      },
      {
        id: 'blb-q7',
        topic: 'Storage Temperature',
        prompt: 'At what refrigerator temperature are blood bags (Packed RBCs) stored in a blood bank?',
        options: ['2°C to 6°C', '37°C', '100°C boiling', '−80°C'],
        correctIndex: 0,
        explanation:
          'Red blood cell bags are kept chilled at 2°C to 6°C in special monitored blood bank refrigerators.',
      },
      {
        id: 'blb-q8',
        topic: 'Donor Screening',
        prompt: 'Why is every donated blood unit tested for HIV, Hepatitis B, Hepatitis C, Syphilis, and Malaria?',
        options: [
          'To protect the patient from receiving infections through blood',
          'To change the blood group',
          'To increase the blood volume',
          'To change blood color',
        ],
        correctIndex: 0,
        explanation:
          'Mandatory infection screening ensures donated blood is completely safe for patients receiving a transfusion.',
      },
      {
        id: 'blb-q9',
        topic: 'Donation Basics',
        prompt: 'Approximately how much blood is collected during one standard adult blood donation?',
        options: ['350 mL to 450 mL', '2 Liters', '10 mL', '5 Liters'],
        correctIndex: 0,
        explanation:
          'A standard donation collects 350–450 mL of blood, which the healthy human body replaces safely within weeks.',
      },
      {
        id: 'blb-q10',
        topic: 'Donor Eligibility',
        prompt: 'Who is generally eligible to donate blood safely?',
        options: [
          'A healthy adult (18–65 years) meeting weight and hemoglobin requirements',
          'Any newborn baby',
          'Someone currently having high fever and severe anemia',
          'Only people over age 90',
        ],
        correctIndex: 0,
        explanation:
          'Healthy adults aged 18–65 with adequate weight and hemoglobin (usually ≥12.5 g/dL) can safely donate blood.',
      },
    ],
  },
  {
    id: 'lab-qc-biosafety',
    code: 'QCB',
    domainSlug: 'medical-lab-technology',
    domainLabel: 'Medical Lab Technology',
    skillSlug: 'Laboratory_Quality_Control_and_Biosafety',
    title: 'Lab Quality Control & Biosafety (ISO 15189)',
    shortSummary:
      'Essential everyday lab safety: PPE, sample labeling rules, Quality Control checks, spill cleaning, and expiry checks.',
    durationMinutes: 10,
    passPercentage: 70,
    questionCount: 10,
    targetAudience: 'Lab Trainees, Technicians & Diagnostic Staff',
    syllabus: [
      'Everyday PPE: Gloves, lab coat & hand hygiene',
      'Why proper patient sample labeling is mandatory',
      'Cleaning blood spills safely',
      'Daily Quality Control (QC) checks on machines',
      'Reagent expiry date and report accuracy basics',
    ],
    questions: [
      {
        id: 'qcb-q1',
        topic: 'Labeling Rules',
        prompt: 'What should you do if a blood tube arrives in the lab with NO patient name or label on it?',
        options: [
          'Guess the name from memory',
          'Reject the sample and ask for a properly labeled fresh sample',
          'Write any random name on it',
          'Test it anyway',
        ],
        correctIndex: 1,
        explanation:
          'Testing an unlabeled tube can give the wrong patient someone else’s report; unlabeled samples must always be rejected.',
      },
      {
        id: 'qcb-q2',
        topic: 'Daily Quality Check',
        prompt: 'Why do diagnostic labs run Quality Control (QC) samples every morning before patient tests?',
        options: [
          'To confirm the analyzer machine is giving accurate readings',
          'To waste reagents',
          'To clean the floor',
          'To print extra paper',
        ],
        correctIndex: 0,
        explanation:
          'Running QC checks verifies that machines and reagents are calibrated and accurate before testing real patient samples.',
      },
      {
        id: 'qcb-q3',
        topic: 'Lab Rules',
        prompt: 'Is eating food or drinking tea allowed on the blood testing workbench?',
        options: [
          'Yes, during lunch break',
          'No, eating and drinking inside the testing area is strictly prohibited',
          'Only if you wear gloves',
          'Only cold drinks are allowed',
        ],
        correctIndex: 1,
        explanation:
          'Never eat, drink, or store food in lab work areas to avoid accidental contamination with blood or chemicals.',
      },
      {
        id: 'qcb-q4',
        topic: 'Reagent Check',
        prompt: 'What important date must you always check on a test kit or reagent bottle before using it?',
        options: ['Expiry date', 'Customer birthday', 'Holiday date', 'Electricity bill date'],
        correctIndex: 0,
        explanation:
          'Expired reagents can give false or inaccurate test results and must never be used.',
      },
      {
        id: 'qcb-q5',
        topic: 'Spill Cleaning',
        prompt: 'If a few drops of blood spill on the lab table, what should be used to disinfect the spot?',
        options: [
          'Freshly prepared bleach / sodium hypochlorite solution',
          'Plain dry cloth only',
          'Perfume spray',
          'Cooking oil',
        ],
        correctIndex: 0,
        explanation:
          'Diluted sodium hypochlorite (bleach) effectively kills bloodborne germs and makes the surface safe.',
      },
      {
        id: 'qcb-q6',
        topic: 'Tube Handling',
        prompt: 'How should collected blood tubes be placed while carrying them inside the lab?',
        options: [
          'Standing upright inside a secure tube rack',
          'Loose in a trouser pocket',
          'Rolling on a tray without caps',
          'Held in your mouth',
        ],
        correctIndex: 0,
        explanation:
          'Carrying tubes upright in a rack prevents spills, tube breakage, and sample mixing.',
      },
      {
        id: 'qcb-q7',
        topic: 'Hand Hygiene',
        prompt: 'What should you do right after taking off your disposable lab gloves?',
        options: [
          'Wash hands thoroughly with soap and water or use sanitizer',
          'Touch your eyes immediately',
          'Put the same gloves in your pocket for tomorrow',
          'Shake hands with patients right away',
        ],
        correctIndex: 0,
        explanation:
          'Microscopic tears or skin contact can happen while removing gloves, so hand hygiene is always mandatory afterward.',
      },
      {
        id: 'qcb-q8',
        topic: 'Needle Safety',
        prompt: 'What is the very first step if a used needle accidentally pricks your finger?',
        options: [
          'Wash the area gently with soap and running water and report to the lab supervisor',
          'Hide it and tell nobody',
          'Apply strong acid on the wound',
          'Keep working without washing',
        ],
        correctIndex: 0,
        explanation:
          'Immediate soap-and-water washing and reporting allows timely medical advice and protection.',
      },
      {
        id: 'qcb-q9',
        topic: 'Report Timing',
        prompt: 'What does "TAT" (Turnaround Time) mean in a pathology lab?',
        options: [
          'Total time taken from sample collection to delivering the final report',
          'Time spent cleaning windows',
          'Number of tables in the room',
          'Temperature of the water bath',
        ],
        correctIndex: 0,
        explanation:
          'Turnaround Time (TAT) tracks how quickly and reliably a lab completes testing and releases reports.',
      },
      {
        id: 'qcb-q10',
        topic: 'Patient Privacy',
        prompt: 'Should a patient’s medical blood test report be shared publicly on social media?',
        options: [
          'No, patient reports are strictly confidential',
          'Yes, anyone can post them online',
          'Only if the report is normal',
          'Yes, without asking the patient',
        ],
        correctIndex: 0,
        explanation:
          'Patient medical data and lab results are strictly confidential and shared only with the patient or authorized doctor.',
      },
    ],
  },
];
