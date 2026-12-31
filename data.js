/* ============ EDIT ONLY THIS FILE: every page updates automatically ============ */
const DATA = {
  name: "Mohammed Jubair",
  role: "Interpreter, translator, data analyst and graphic designer",
  study: "Computer Science student at the University of the People",
  bio: "I help people with data, design, social media and English ⇄ Rohingya interpreting and translation. My background is in education, community development and humanitarian work.",
  about: "I spent my first working years teaching, training and supporting community programmes with CODEC, Save the Children and CNRS, where I still work as an assistant ICT trainer. I am also studying Computer Science online at the University of the People, taking freelance work and making free learning tools for the web.",
  available: "Available for freelance work",
  photo: "assets/images/profile.jpg",
  video: "assets/video/introduction.mp4", // Introduction video; leave empty to hide this part
  videoCover: "assets/video/introduction.jpg",
  cv: "assets/cv/Mohammed_Jubair_Resume.pdf", // Public copy: keep your address, phone and referees' contacts out of this file
  email: "pcrc.mdjubair@gmail.com",
  location: "Bangladesh",
  stats: [["3+","years of experience"],["3","organizations"],["4","languages"],["11","certificates"]],
  services: [
    ["English ⇄ Rohingya interpreting","Spoken interpreting, remote or in person."],
    ["Graphic design","Logos, social media posts, banners and branded visuals."],
    ["Data entry, analysis and annotation","Accurate data entry, clean data, clear insights and careful annotation."],
    ["Software development","Simple websites like Bright Path, built with the help of AI."],
    ["Social media management","Content planning, posting and community handling."],
    ["Digital marketing","Campaigns and ads planned around your audience."],
    ["Promotional videos","Reels, ads and brand videos."],
    ["English ⇄ Rohingya translation","Accurate, culturally aware translation for documents and media."],
    ["Transcription","Audio and video transcripts in English and Rohingya."],
    ["ICT and English training support","Classroom support, learning materials and IELTS preparation help."]
  ],
  skills: ["Research","Networking","MS Office","Google Docs","HubSpot basics","ClickUp basics","Management","Leadership","Critical thinking","Community health work"],
  languages: ["English","Rohingya","Burmese","Bangla"],
  projects: [
    // ["Title","Description","Link","Link text","Picture (leave empty for the drawn cover)","Small label"],
    ["Bright Path","A free learning website in simple English, with 132 short lessons and stories across 11 units.","https://zawmyaw.github.io/website/","Open Bright Path","assets/images/bright-path.jpg","Learning website"],
    ["Growth & Design Journal","Practical guides on digital marketing, social media, graphic design and video editing.","https://zawmyaw.github.io/Blog-Website/","Read the blog","","Blog"]
  ],
  // Research papers: same order as projects
  research: [
    ["From Exclusion to Genocide to Exile: The Rohingya in Myanmar and Bangladesh","A review of court and UN documents, reports and studies about the Rohingya crisis. Published on Zenodo in 2026 as a preprint, so it is not peer reviewed. Written with the help of AI.","https://doi.org/10.5281/zenodo.25841338","Read the paper","assets/images/rohingya-paper.png","Research paper"]
  ],
  // Library: a group with no items stays hidden, and the whole part is hidden until something is added.
  // ["Title","Writer or short description","Link","Picture (may be empty)"]. Only add files you made or have permission to share.
  library: {
    books: [
      ["First Steps with a Computer","Eight short lessons in simple English. PDF, made with the help of AI","assets/library/first-steps-with-a-computer.pdf","assets/library/first-steps-cover.png"],
      ["My ICT Book","20 lessons, 4 reviews and a project, with a study plan and answers. PDF, 134 pages","assets/library/my-ict-book.pdf","assets/library/my-ict-book-cover.jpg"],
      ["My English Book: Class 1","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-1.pdf","assets/library/english-class-1-cover.jpg"],
      ["My English Book: Class 2","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-2.pdf","assets/library/english-class-2-cover.jpg"],
      ["My English Book: Class 3","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-3.pdf","assets/library/english-class-3-cover.jpg"],
      ["My English Book: Class 4","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-4.pdf","assets/library/english-class-4-cover.jpg"],
      ["My English Book: Class 5","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-5.pdf","assets/library/english-class-5-cover.jpg"],
      ["My English Book: Class 6","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-6.pdf","assets/library/english-class-6-cover.jpg"],
      ["My English Book: Class 7","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-7.pdf","assets/library/english-class-7-cover.jpg"],
      ["My English Book: Class 8","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-8.pdf","assets/library/english-class-8-cover.jpg"],
      ["My English Book: Class 9","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-9.pdf","assets/library/english-class-9-cover.jpg"],
      ["My English Book: Class 10","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-10.pdf","assets/library/english-class-10-cover.jpg"],
      ["My English Book: Class 11","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-11.pdf","assets/library/english-class-11-cover.jpg"],
      ["My English Book: Class 12","11 units with stories, review tests and a final exam. PDF, 104 pages","assets/library/english-class-12.pdf","assets/library/english-class-12-cover.jpg"],
      ["My Grammar Book: Class 1","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-1.pdf","assets/library/grammar-class-1-cover.jpg"],
      ["My Grammar Book: Class 2","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-2.pdf","assets/library/grammar-class-2-cover.jpg"],
      ["My Grammar Book: Class 3","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-3.pdf","assets/library/grammar-class-3-cover.jpg"],
      ["My Grammar Book: Class 4","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-4.pdf","assets/library/grammar-class-4-cover.jpg"],
      ["My Grammar Book: Class 5","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-5.pdf","assets/library/grammar-class-5-cover.jpg"],
      ["My Grammar Book: Class 6","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-6.pdf","assets/library/grammar-class-6-cover.jpg"],
      ["My Grammar Book: Class 7","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-7.pdf","assets/library/grammar-class-7-cover.jpg"],
      ["My Grammar Book: Class 8","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-8.pdf","assets/library/grammar-class-8-cover.jpg"],
      ["My Grammar Book: Class 9","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-9.pdf","assets/library/grammar-class-9-cover.jpg"],
      ["My Grammar Book: Class 10","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-10.pdf","assets/library/grammar-class-10-cover.jpg"],
      ["My Grammar Book: Class 11","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-11.pdf","assets/library/grammar-class-11-cover.jpg"],
      ["My Grammar Book: Class 12","20 lessons, 4 reviews and a final test. PDF, 104 pages","assets/library/grammar-class-12.pdf","assets/library/grammar-class-12-cover.jpg"],
      ["Complete English Grammar","161 units from beginner to advanced, with practice and answers. PDF, 398 pages","assets/library/complete-english-grammar.pdf","assets/library/complete-english-grammar-cover.jpg"],
      ["English Grammar Practice Book","161 units of exercises and 16 mixed tests, with answers. PDF, 286 pages","assets/library/grammar-practice-book.pdf","assets/library/grammar-practice-book-cover.jpg"],
      ["5000 Advanced English Words","Words from A to Z with meanings, synonyms and examples. PDF, 184 pages","assets/library/5000-advanced-english-words.pdf","assets/library/5000-advanced-english-words-cover.jpg"]
    ],
    history: [
      ["A Short History of the Computer","From the 1830s to the smartphone. Made with the help of AI","assets/library/history-of-the-computer.html",""]
    ],
    photos: [
      ["10 useful keyboard shortcuts","A poster for new computer users. Made with the help of AI","","assets/library/keyboard-shortcuts.png"]
    ],
    videos: [
      ["How to Make a Strong Password","Five simple steps, spoken by an AI version of my voice. Made with the help of AI","assets/library/strong-password.mp4",""]
    ]
  },
  experience: [
    // ["Job title","Organization","Dates","Short description"],
    ["Assistant Trainer, Advanced ICT","Center For Natural Resource Studies (CNRS)","Jan 2025 – present","Assisted the trainer in delivering ICT lessons, supported students in practical sessions, managed classroom activities and gave technical guidance."],
    ["Assistant Trainer, IELTS Preparation","Center For Natural Resource Studies (CNRS)","Jan 2024 – Dec 2025","Supported training, participant coordination and documentation; prepared learning materials and helped students improve their English."],
    ["Assistant Monitor Officer (AMO)","Save the Children","Jan 2024 – Dec 2024","Monitored programme activities, maintained attendance and beneficiary records, prepared reports and coordinated with staff."],
    ["School Teacher","Community Development Centre (CODEC)","Jan 2023 – Dec 2023","Taught classes, prepared lesson plans, assessed student progress and maintained attendance records."]
  ],
  // The last stop on the road, still ahead: ["Title","Organization","Label","Short description"]
  next: ["Associate of Science in Computer Science","University of the People (UoPeople)","Next step","Studying online now, at the pre-degree stage."],
  education: [
    ["Associate of Science in Computer Science (in progress)","University of the People (UoPeople), pre-degree stage, Sep 2026 – present"],
    ["RhEAP Program for Higher Education","Oct 2026 – present"],
    ["Secondary School Certificate (SSC)","Shine-Star Model Private Academy, 2017 – 2022"],
    ["Basic and Advanced Computer Course","UNHCR-CODEC EPRC Project, 2022"]
  ],
  certificates: [
    // ["Title","Details","Link or picture (may be empty)"]. Cover ID numbers, birth date, parents and camp before adding a picture.
    ["Community Health Worker (CHW), Level 1","UNHCR and CNRS, 360-hour training, 2024","assets/certificates/community-health-worker.jpg"],
    ["Advanced Computer Course","UNHCR-CODEC, July – December 2022, grade A+","assets/certificates/advanced-computer-course.jpg"],
    ["Basic Computer Course","UNHCR-CODEC, January – June 2022, grade A+","assets/certificates/basic-computer-course.jpg"],
    ["EF SET English Certificate","B2 Upper Intermediate, 53/100, October 2026","https://cert.efset.org/P9seRo"],
    ["From Code to Creation: Mastering Game Programming","HP on edX, August 2026","https://courses.edx.org/certificates/d46406be925640d1abd97e9c5f8d1045"],
    ["A Complete Guide to Game Design","HP on edX, August 2026","https://courses.edx.org/certificates/62471d9b8e0f4ac684fdb9ec9bd341fa"],
    ["Introduction to Project Management with ClickUp","Coursera, November 2026","https://coursera.org/verify/Q3B3VW4QZROI"],
    ["Introduction to Google Docs","Coursera, November 2026","https://coursera.org/verify/NDBVQXTM8ZCB"],
    ["Introduction to CRM with HubSpot","Coursera, November 2026","https://coursera.org/verify/NRRL8KRHJA5A"],
    ["IELTS General Training","British Council, March 2025",""],
    ["Standard Ten / SSC certificate","Shine-Star Model Private Academy, 2022","assets/certificates/standard-ten.jpg"]
  ],
  socials: [
    // Add your own profile links: ["Facebook","https://facebook.com/your-name"],
    ["zawmyaw.github.io/Portfolio","https://zawmyaw.github.io/Portfolio/"],
    ["LinkedIn","https://www.linkedin.com/in/zawmyaw/"],
    ["Google Scholar","https://scholar.google.com/citations?user=4rw3c_cAAAAJ"],
    ["My paper on Zenodo","https://doi.org/10.5281/zenodo.25841338"],
    ["YouTube","https://www.youtube.com/@risewithjubair70"],
    ["Facebook","https://www.facebook.com/zawmyawnyi"],
    ["Instagram","https://www.instagram.com/zaw_myaw/"],
    ["X","https://x.com/ZawmyawNyi"],
    ["GitHub","https://github.com/zawmyaw"],
    ["Free ICT lessons","https://github.com/ICT-Learning-with-Jubair"]
  ]
};
