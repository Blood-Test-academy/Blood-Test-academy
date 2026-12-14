import { DomainCategory, Language } from '../types/certification';

export const UI_TRANSLATIONS: Record<
  Language,
  {
    nav: {
      tracks: string;
      howItWorks: string;
      curriculum: string;
      verifyId: string;
      startFreeTest: string;
    };
    landing: {
      onlineAssessment: string;
      instantCertificate: string;
      getCertifiedPrefix: string;
      heroDescription: (passPct: number) => string;
      startFreeAssessment: string;
      previewSampleCertificate: string;
      recommendedFor: string;
      activeTrackLabel: string;
      codeLabel: string;
      formatLabel: string;
      formatValue: string;
      passMarkLabel: string;
      kpiLengthLabel: string;
      kpiLengthValue: (count: number) => string;
      kpiTimeLabel: string;
      kpiTimeValue: (mins: number) => string;
      kpiPassLabel: string;
      kpiPassValue: (pct: number) => string;
      kpiOutputLabel: string;
      kpiOutputValue: string;
      tracksHeading: string;
      tracksSubheading: string;
      domainFilters: Record<DomainCategory, string>;
      qsShort: string;
      minShort: string;
      selectedTrack: string;
      viewSyllabus: string;
      takeTest: string;
      howHeading: string;
      howSubheading: string;
      steps: { title: string; body: string }[];
      activeBlueprint: string;
      trackPrefix: string;
      verifyExisting: string;
      startTrackBtn: (code: string) => string;
      proofHeading: string;
      proofSubheading: string;
      testimonials: { quote: string; name: string; role: string }[];
      footerSubtitle: string;
      footerTracks: string;
      footerVerify: string;
      footerStart: string;
    };
    assessment: {
      trackLabel: string;
      answered: string;
      lowTime: string;
      exitTest: string;
      unansweredHeading: (count: number) => string;
      unansweredHint: string;
      continueReviewing: string;
      submitNow: string;
      questionOf: (current: number, total: number) => string;
      flagged: string;
      flagForReview: string;
      previous: string;
      nextQuestion: string;
      submitAssessment: string;
      navigatorTitle: string;
      navigatorHint: string;
      legendAnswered: (count: number) => string;
      legendUnanswered: (count: number) => string;
      legendFlagged: string;
    };
    results: {
      passedBadge: string;
      failedBadge: (pct: number) => string;
      passedDesc: string;
      failedDesc: string;
      finalScore: string;
      correctLabel: string;
      detailsTitle: string;
      detailsHint: string;
      errName: string;
      errEmail: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      roleLabel: string;
      affiliationLabel: string;
      affiliationPlaceholder: string;
      retakeHigher: string;
      generateCertificate: string;
      retakeAssessment: string;
      browseTracks: string;
      answerKeyTitle: string;
      answerKeyHint: string;
      correctTag: string;
      unansweredTag: string;
      incorrectTag: string;
      yourAnswer: string;
      correctAnswer: string;
      roles: string[];
    };
    certificate: {
      sampleBanner: string;
      issuedBanner: string;
      credentialId: string;
      issuedPrefix: string;
      takeTestToEarn: string;
      downloadPng: string;
      preparingPng: string;
      savePdf: string;
      copyVerifyLink: string;
      linkCopied: string;
      pngError: string;
      backToTracks: string;
      openVerifyLookup: string;
    };
    verify: {
      backToAcademy: string;
      heading: string;
      subheadingPrefix: string;
      subheadingSuffix: string;
      inputPlaceholder: string;
      verifyBtn: string;
      verifiedTitle: string;
      verifiedBody: (name: string, skill: string, pct: number, grade: string) => string;
      openPrintable: string;
      notFoundTitle: (id: string) => string;
      notFoundBody: string;
      recentRecords: string;
      inspectRecord: string;
    };
  }
> = {
  en: {
    nav: {
      tracks: 'Tracks',
      howItWorks: 'How It Works',
      curriculum: 'Curriculum',
      verifyId: 'Verify ID',
      startFreeTest: 'Start Free Test',
    },
    landing: {
      onlineAssessment: '100% Online Assessment',
      instantCertificate: 'Instant Verifiable Certificate',
      getCertifiedPrefix: 'Get Certified in',
      heroDescription: (passPct) =>
        `Prove your clinical diagnostic competence with a structured 10-question assessment. Pass with ${passPct}% or higher to generate an instant Blood Test Academy certificate with a unique verification ID.`,
      startFreeAssessment: 'Start Free Assessment',
      previewSampleCertificate: 'Preview Sample Certificate',
      recommendedFor: 'Recommended for:',
      activeTrackLabel: 'Active Certification Track',
      codeLabel: 'Code',
      formatLabel: 'Format: Online MCQ',
      formatValue: 'Online MCQ',
      passMarkLabel: 'Pass Mark:',
      kpiLengthLabel: 'Assessment Length',
      kpiLengthValue: (count) => `${count} Clinical MCQs`,
      kpiTimeLabel: 'Time Allocation',
      kpiTimeValue: (mins) => `${mins} Minutes`,
      kpiPassLabel: 'Passing Benchmark',
      kpiPassValue: (pct) => `${pct}% Score`,
      kpiOutputLabel: 'Credential Output',
      kpiOutputValue: 'PNG, PDF & ID',
      tracksHeading: 'Blood Test Academy Certification Tracks',
      tracksSubheading:
        'Select a diagnostic specialization below to review its clinical syllabus or start the certification test immediately.',
      domainFilters: {
        all: 'All Tracks',
        'medical-lab-technology': 'Medical Lab Tech',
        phlebotomy: 'Phlebotomy',
        hematology: 'Hematology',
        biochemistry: 'Biochemistry',
        immunohematology: 'Blood Banking',
      },
      qsShort: 'Qs',
      minShort: 'min',
      selectedTrack: 'Selected Track',
      viewSyllabus: 'View Syllabus',
      takeTest: 'Take Test',
      howHeading: 'How Certification Works',
      howSubheading:
        'A direct, merit-based evaluation process designed for busy laboratory professionals and MLT students.',
      steps: [
        {
          title: '01. Complete the 10-Minute Clinical Quiz',
          body: 'Answer 10 scenario-based multiple-choice questions covering tube additives, analytical protocols, and safety procedures.',
        },
        {
          title: '02. Review Score & Clinical Rationales',
          body: 'Receive instant grading with detailed explanations for every answer. Score 70% or higher to unlock certificate issuance.',
        },
        {
          title: '03. Download PNG/PDF & Share Verification ID',
          body: 'Enter your full name to generate an official Blood Test Academy certificate carrying a unique ID employers can verify online.',
        },
      ],
      activeBlueprint: 'Active Syllabus Blueprint',
      trackPrefix: 'Track',
      verifyExisting: 'Verify an Existing Certificate ID',
      startTrackBtn: (code) => `Start ${code} Assessment`,
      proofHeading: 'Trusted by Diagnostic Trainees & Lab Staff',
      proofSubheading:
        'Candidates attach their Blood Test Academy credential IDs to lab technician resumes and internship applications.',
      testimonials: [
        {
          quote:
            '“Before my hospital pathology interview, I revised the order of draw and coagulation ratios here. Scoring 90% gave me a verifiable certificate I attached directly to my CV.”',
          name: 'Rohit Deshmukh',
          role: 'Junior Lab Technician · MedCare Diagnostics, Pune',
        },
        {
          quote:
            '“The explanations after the Clinical Hematology test clarified MCV/RDW anemia patterns and platelet clumping far better than textbook notes alone.”',
          name: 'Ananya Nair',
          role: 'BMLT Final Year Student · Kochi',
        },
        {
          quote:
            '“We use the Blood Test Academy verification lookup to check entry-level phlebotomy applicants’ understanding of tourniquet timing and sample rejection criteria.”',
          name: 'Sandeep Kulkarni',
          role: 'Lab Quality Coordinator · Apex Pathology, Nagpur',
        },
      ],
      footerSubtitle: 'Online Clinical Laboratory Skill Assessment & Verification Portal',
      footerTracks: 'Certification Tracks',
      footerVerify: 'Verify Certificate',
      footerStart: 'Start Assessment',
    },
    assessment: {
      trackLabel: 'Track',
      answered: 'Answered',
      lowTime: 'Low Time',
      exitTest: 'Exit Test',
      unansweredHeading: (count) =>
        `You still have ${count} unanswered ${count === 1 ? 'question' : 'questions'}.`,
      unansweredHint:
        'Unanswered items are scored as incorrect. Submit anyway or review the palette.',
      continueReviewing: 'Continue Reviewing',
      submitNow: 'Submit Now',
      questionOf: (current, total) => `Question ${current} of ${total}`,
      flagged: 'Flagged',
      flagForReview: 'Flag for Review',
      previous: 'Previous',
      nextQuestion: 'Next Question',
      submitAssessment: 'Submit Assessment',
      navigatorTitle: 'Question Navigator',
      navigatorHint: 'Jump directly to any question before submitting.',
      legendAnswered: (count) => `Answered (${count})`,
      legendUnanswered: (count) => `Unanswered (${count})`,
      legendFlagged: 'Flagged for review',
    },
    results: {
      passedBadge: 'PASSED — Eligible for Certification',
      failedBadge: (pct) => `NOT PASSED — ${pct}% Required`,
      passedDesc:
        'You met the Blood Test Academy competency benchmark. Complete your candidate details below to generate your certificate.',
      failedDesc:
        'Review the clinical rationales below to strengthen weak topics, then retake the assessment anytime.',
      finalScore: 'Final Score',
      correctLabel: 'correct',
      detailsTitle: 'Candidate Certificate Details',
      detailsHint:
        'Verify spelling carefully — your certificate and verification ID are generated from this entry.',
      errName: 'Please enter your full name as it should appear on the certificate.',
      errEmail: 'Please enter a valid email address for your certificate record.',
      fullNameLabel: 'Full Name on Certificate *',
      fullNamePlaceholder: 'e.g. Drishti Patel',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'you@example.com',
      roleLabel: 'Current Role',
      affiliationLabel: 'Lab / College / City (Optional)',
      affiliationPlaceholder: 'e.g. City Diagnostics, Jaipur',
      retakeHigher: 'Retake for Higher Score',
      generateCertificate: 'Generate Official Certificate',
      retakeAssessment: 'Retake Assessment',
      browseTracks: 'Browse Other Tracks',
      answerKeyTitle: 'Clinical Answer Key & Rationales',
      answerKeyHint: 'Inspect each question, your response, and the clinical reasoning.',
      correctTag: 'Correct',
      unansweredTag: 'Unanswered',
      incorrectTag: 'Incorrect',
      yourAnswer: 'Your answer:',
      correctAnswer: 'Correct answer:',
      roles: [
        'DMLT / BMLT Student',
        'Medical Lab Technician',
        'Phlebotomist',
        'Pathology Trainee',
        'Healthcare Professional',
      ],
    },
    certificate: {
      sampleBanner: 'Sample Certificate Preview — Pass Test to Issue Yours',
      issuedBanner: 'Official Certificate Issued & Saved to Registry',
      credentialId: 'Credential ID:',
      issuedPrefix: 'Issued',
      takeTestToEarn: 'Take Free Test to Earn Yours',
      downloadPng: 'Download PNG',
      preparingPng: 'Preparing PNG...',
      savePdf: 'Save PDF',
      copyVerifyLink: 'Copy Verify Link',
      linkCopied: 'Link Copied',
      pngError:
        'Unable to export PNG directly in this browser. Use Save PDF instead.',
      backToTracks: 'Back to All Certification Tracks',
      openVerifyLookup: 'Open in Certificate Verification Lookup',
    },
    verify: {
      backToAcademy: 'Back to Academy',
      heading: 'Verify a Blood Test Academy Certificate',
      subheadingPrefix: 'Enter a unique Credential ID (for example',
      subheadingSuffix: ') to confirm authenticity, score standing, and issue date.',
      inputPlaceholder: 'Enter Certificate ID (e.g. BTA-MLT-2026-DEMO)',
      verifyBtn: 'Verify Credential',
      verifiedTitle: 'Verified Credential — Authentic Record Found',
      verifiedBody: (name, skill, pct, grade) =>
        `Awarded to ${name} for ${skill} (${pct}% · ${grade}).`,
      openPrintable: 'Open Printable View',
      notFoundTitle: (id) => `No Certificate Found for “${id}”`,
      notFoundBody:
        'Check the spelling of the Certificate ID, or verify that it was issued on this device. Sample IDs: BTA-MLT-2026-DEMO or BTA-PHL-2026-8412.',
      recentRecords: 'Recent Verified Records',
      inspectRecord: 'Inspect Record',
    },
  },
  hi: {
    nav: {
      tracks: 'कोर्स ट्रैक',
      howItWorks: 'प्रक्रिया',
      curriculum: 'पाठ्यक्रम',
      verifyId: 'सत्यापन (Verify)',
      startFreeTest: 'निःशुल्क टेस्ट शुरू करें',
    },
    landing: {
      onlineAssessment: '100% ऑनलाइन मूल्यांकन',
      instantCertificate: 'तुरंत वेरिफाई होने वाला सर्टिफिकेट',
      getCertifiedPrefix: 'सर्टिफिकेट प्राप्त करें:',
      heroDescription: (passPct) =>
        `10 प्रश्नों के क्लिनिकल टेस्ट के साथ अपनी लैब दक्षता साबित करें। ${passPct}% या उससे अधिक अंक प्राप्त करें और यूनिक वेरिफिकेशन ID के साथ Blood Test Academy का सर्टिफिकेट तुरंत डाउनलोड करें।`,
      startFreeAssessment: 'निःशुल्क टेस्ट शुरू करें',
      previewSampleCertificate: 'सैंपल सर्टिफिकेट देखें',
      recommendedFor: 'किसके लिए उपयोगी:',
      activeTrackLabel: 'सक्रिय सर्टिफिकेशन ट्रैक',
      codeLabel: 'कोड',
      formatLabel: 'प्रारूप: ऑनलाइन MCQ',
      formatValue: 'ऑनलाइन MCQ',
      passMarkLabel: 'पासिंग अंक:',
      kpiLengthLabel: 'टेस्ट में प्रश्न',
      kpiLengthValue: (count) => `${count} क्लिनिकल प्रश्न`,
      kpiTimeLabel: 'कुल समय',
      kpiTimeValue: (mins) => `${mins} मिनट`,
      kpiPassLabel: 'पासिंग मानक',
      kpiPassValue: (pct) => `${pct}% अंक`,
      kpiOutputLabel: 'सर्टिफिकेट फॉर्मेट',
      kpiOutputValue: 'PNG, PDF और ID',
      tracksHeading: 'Blood Test Academy सर्टिफिकेशन ट्रैक',
      tracksSubheading:
        'नीचे दिए गए डायग्नोस्टिक विषय का सिलेबस देखें या तुरंत सर्टिफिकेशन टेस्ट शुरू करें।',
      domainFilters: {
        all: 'सभी ट्रैक',
        'medical-lab-technology': 'मेडिकल लैब टेक',
        phlebotomy: 'फ्लेबोटॉमी',
        hematology: 'हेमेटोलॉजी',
        biochemistry: 'बायोकेमिस्ट्री',
        immunohematology: 'ब्लड बैंकिंग',
      },
      qsShort: 'प्रश्न',
      minShort: 'मिनट',
      selectedTrack: 'चयनित ट्रैक',
      viewSyllabus: 'सिलेबस देखें',
      takeTest: 'टेस्ट दें',
      howHeading: 'सर्टिफिकेशन प्रक्रिया कैसे काम करती है',
      howSubheading:
        'व्यस्त लैब प्रोफेशनल्स और MLT छात्रों के लिए सीधा और पारदर्शी ऑनलाइन मूल्यांकन।',
      steps: [
        {
          title: '01. 10-मिनट का क्लिनिकल टेस्ट पूरा करें',
          body: 'ट्यूब एडिटिव्स, एनालिटिकल प्रोटोकॉल और लैब सेफ्टी पर आधारित 10 बहुविकल्पीय प्रश्नों के उत्तर दें।',
        },
        {
          title: '02. स्कोर और विस्तृत व्याख्या देखें',
          body: 'टेस्ट सबमिट करते ही तुरंत परिणाम और हर प्रश्न की क्लिनिकल व्याख्या प्राप्त करें। सर्टिफिकेट के लिए कम से कम 70% अंक आवश्यक हैं।',
        },
        {
          title: '03. PNG/PDF डाउनलोड करें और ID शेयर करें',
          body: 'अपना पूरा नाम दर्ज करें और एक यूनिक वेरिफिकेशन ID वाला आधिकारिक Blood Test Academy सर्टिफिकेट तुरंत प्राप्त करें।',
        },
      ],
      activeBlueprint: 'सक्रिय पाठ्यक्रम (Syllabus)',
      trackPrefix: 'ट्रैक',
      verifyExisting: 'पुराना सर्टिफिकेट ID वेरिफाई करें',
      startTrackBtn: (code) => `${code} टेस्ट शुरू करें`,
      proofHeading: 'डायग्नोस्टिक छात्रों और लैब स्टाफ का भरोसा',
      proofSubheading:
        'अभ्यर्थी अपने Blood Test Academy क्रेडेंशियल ID को लैब टेक्नीशियन रेज़्यूमे और इंटर्नशिप आवेदन के साथ जोड़ते हैं।',
      testimonials: [
        {
          quote:
            '“हॉस्पिटल पैथोलॉजी इंटरव्यू से पहले मैंने यहां ऑर्डर ऑफ ड्रॉ और कोएगुलेशन रेशियो का अभ्यास किया। 90% स्कोर के साथ मिला वेरिफाइड सर्टिफिकेट मैंने सीधे अपने CV में लगाया।”',
          name: 'रोहित देशमुख',
          role: 'जूनियर लैब टेक्नीशियन · मेडकेयर डायग्नोस्टिक्स, पुणे',
        },
        {
          quote:
            '“क्लिनिकल हेमेटोलॉजी टेस्ट के बाद मिली व्याख्या ने MCV/RDW एनीमिया पैटर्न और प्लेटलेट क्लंपिंग को किताबों से भी बेहतर तरीके से समझाया।”',
          name: 'अनन्या नायर',
          role: 'BMLT अंतिम वर्ष की छात्रा · कोच्चि',
        },
        {
          quote:
            '“हम नए फ्लेबोटॉमी आवेदकों के टूर्निकेट टाइमिंग और सैंपल रिजेक्शन नियमों की समझ जांचने के लिए Blood Test Academy वेरिफिकेशन पोर्टल का उपयोग करते हैं।”',
          name: 'संदीप कुलकर्णी',
          role: 'लैब क्वालिटी कोऑर्डिनेटर · एपेक्स पैथोलॉजी, नागपुर',
        },
      ],
      footerSubtitle: 'ऑनलाइन क्लिनिकल लेबोरेटरी कौशल मूल्यांकन एवं सत्यापन पोर्टल',
      footerTracks: 'सर्टिफिकेशन ट्रैक',
      footerVerify: 'सर्टिफिकेट वेरिफाई करें',
      footerStart: 'टेस्ट शुरू करें',
    },
    assessment: {
      trackLabel: 'ट्रैक',
      answered: 'उत्तर दिए गए',
      lowTime: 'कम समय शेष',
      exitTest: 'टेस्ट बंद करें',
      unansweredHeading: (count) => `आपके अभी भी ${count} प्रश्न अनुत्तरित हैं।`,
      unansweredHint:
        'बिना उत्तर वाले प्रश्नों के 0 अंक माने जाएंगे। फिर भी सबमिट करें या प्रश्नों की समीक्षा करें।',
      continueReviewing: 'समीक्षा जारी रखें',
      submitNow: 'अभी सबमिट करें',
      questionOf: (current, total) => `प्रश्न ${current} / ${total}`,
      flagged: 'चिह्नित (Flagged)',
      flagForReview: 'समीक्षा के लिए चिह्नित करें',
      previous: 'पिछला प्रश्न',
      nextQuestion: 'अगला प्रश्न',
      submitAssessment: 'टेस्ट सबमिट करें',
      navigatorTitle: 'प्रश्न नेविगेटर',
      navigatorHint: 'सबमिट करने से पहले किसी भी प्रश्न पर सीधे जाएं।',
      legendAnswered: (count) => `उत्तर दिए (${count})`,
      legendUnanswered: (count) => `शेष (${count})`,
      legendFlagged: 'समीक्षा के लिए चिह्नित',
    },
    results: {
      passedBadge: 'उत्तीर्ण (PASSED) — सर्टिफिकेट के लिए पात्र',
      failedBadge: (pct) => `अनुत्तीर्ण — पास होने के लिए ${pct}% आवश्यक`,
      passedDesc:
        'आपने Blood Test Academy का दक्षता मानक पूरा कर लिया है। सर्टिफिकेट जनरेट करने के लिए नीचे अपना विवरण भरें।',
      failedDesc:
        'नीचे दिए गए सही उत्तर और व्याख्या पढ़ें ताकि कमजोर विषयों को मजबूत कर सकें, और फिर से टेस्ट दें।',
      finalScore: 'अंतिम स्कोर',
      correctLabel: 'सही',
      detailsTitle: 'अभ्यर्थी सर्टिफिकेट विवरण',
      detailsHint:
        'नाम की वर्तनी ध्यान से जांचें — आपका सर्टिफिकेट और वेरिफिकेशन ID इसी जानकारी से बनेगा।',
      errName: 'कृपया अपना पूरा नाम दर्ज करें जैसा आप सर्टिफिकेट पर चाहते हैं।',
      errEmail: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      fullNameLabel: 'सर्टिफिकेट के लिए पूरा नाम *',
      fullNamePlaceholder: 'उदा. दृष्टि पटेल',
      emailLabel: 'ईमेल पता *',
      emailPlaceholder: 'you@example.com',
      roleLabel: 'वर्तमान पद / भूमिका',
      affiliationLabel: 'लैब / कॉलेज / शहर (वैकल्पिक)',
      affiliationPlaceholder: 'उदा. सिटी डायग्नोस्टिक्स, जयपुर',
      retakeHigher: 'बेहतर स्कोर के लिए दोबारा टेस्ट दें',
      generateCertificate: 'आधिकारिक सर्टिफिकेट जनरेट करें',
      retakeAssessment: 'दोबारा टेस्ट दें',
      browseTracks: 'अन्य ट्रैक देखें',
      answerKeyTitle: 'उत्तर कुंजी और क्लिनिकल व्याख्या',
      answerKeyHint: 'प्रत्येक प्रश्न, आपका उत्तर और सही क्लिनिकल कारण देखें।',
      correctTag: 'सही',
      unansweredTag: 'अनुत्तरित',
      incorrectTag: 'गलत',
      yourAnswer: 'आपका उत्तर:',
      correctAnswer: 'सही उत्तर:',
      roles: [
        'DMLT / BMLT छात्र',
        'मेडिकल लैब टेक्नीशियन',
        'फ्लेबोटॉमिस्ट',
        'पैथोलॉजी ट्रेनी',
        'हेल्थकेयर प्रोफेशनल',
      ],
    },
    certificate: {
      sampleBanner: 'सैंपल सर्टिफिकेट पूर्वावलोकन — अपना पाने के लिए टेस्ट पास करें',
      issuedBanner: 'आधिकारिक सर्टिफिकेट जारी और रजिस्ट्री में सहेजा गया',
      credentialId: 'सर्टिफिकेट ID:',
      issuedPrefix: 'जारी तिथि',
      takeTestToEarn: 'अपना सर्टिफिकेट पाने के लिए निःशुल्क टेस्ट दें',
      downloadPng: 'PNG डाउनलोड करें',
      preparingPng: 'PNG तैयार हो रहा है...',
      savePdf: 'PDF सेव करें',
      copyVerifyLink: 'वेरिफाई लिंक कॉपी करें',
      linkCopied: 'लिंक कॉपी हो गया',
      pngError: 'इस ब्राउज़र में PNG डाउनलोड विफल रहा। कृपया Save PDF का उपयोग करें।',
      backToTracks: 'सभी सर्टिफिकेशन ट्रैक पर वापस जाएं',
      openVerifyLookup: 'सर्टिफिकेट वेरिफिकेशन पेज पर खोलें',
    },
    verify: {
      backToAcademy: 'अकादमी पर वापस जाएं',
      heading: 'Blood Test Academy सर्टिफिकेट वेरिफाई करें',
      subheadingPrefix: 'प्रामाणिकता, स्कोर और जारी तिथि की पुष्टि करने के लिए यूनिक सर्टिफिकेट ID (जैसे',
      subheadingSuffix: ') दर्ज करें।',
      inputPlaceholder: 'सर्टिफिकेट ID दर्ज करें (जैसे BTA-MLT-2026-DEMO)',
      verifyBtn: 'सर्टिफिकेट जांचें',
      verifiedTitle: 'सत्यापित क्रेडेंशियल — प्रामाणिक रिकॉर्ड मिला',
      verifiedBody: (name, skill, pct, grade) =>
        `${name} को ${skill} के लिए प्रदान किया गया (${pct}% · ${grade})।`,
      openPrintable: 'प्रिंटेबल व्यू खोलें',
      notFoundTitle: (id) => `“${id}” के लिए कोई सर्टिफिकेट नहीं मिला`,
      notFoundBody:
        'कृपया सर्टिफिकेट ID की स्पेलिंग जांचें, या सुनिश्चित करें कि यह इसी डिवाइस पर जारी हुआ था। सैंपल ID: BTA-MLT-2026-DEMO या BTA-PHL-2026-8412।',
      recentRecords: 'हाल के सत्यापित रिकॉर्ड',
      inspectRecord: 'रिकॉर्ड देखें',
    },
  },
};
