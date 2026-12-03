document.addEventListener("DOMContentLoaded", () => {
  const dynamicContent = document.getElementById("dynamic-content");
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const menuIcon = document.querySelector(".menu-icon");
  const navLinks = document.querySelectorAll(".nav-links a");
  const logo = document.querySelector(".logo");

  const DEFAULT_TITLE = document.title;
  const setActiveNav = (activeId) => {
    document.title = DEFAULT_TITLE;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.id === activeId);
    });
  };

  const escapeHtml = (str = "") =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const getPinnedSubjects = () => {
    try {
      return JSON.parse(localStorage.getItem("igdtuw_pinned_subjects") || "[]");
    } catch {
      return [];
    }
  };

  const isSubjectPinned = (subject, branch, year, semester) => {
    return getPinnedSubjects().some(
      (item) =>
        item.subject === subject &&
        item.branch === (branch || "") &&
        String(item.year) === String(year || "") &&
        item.semester === (semester || "")
    );
  };

  const togglePinSubject = (entry) => {
    const pinned = getPinnedSubjects();
    const idx = pinned.findIndex(
      (item) =>
        item.subject === entry.subject &&
        item.branch === (entry.branch || "") &&
        String(item.year) === String(entry.year || "") &&
        item.semester === (entry.semester || "")
    );
    let nowPinned = false;
    if (idx >= 0) {
      pinned.splice(idx, 1);
    } else {
      pinned.unshift({
        subject: entry.subject,
        branch: entry.branch || "",
        year: entry.year || "",
        semester: entry.semester || "",
      });
      nowPinned = true;
    }
    localStorage.setItem("igdtuw_pinned_subjects", JSON.stringify(pinned));
    return nowPinned;
  };

  const closeMobileMenu = () => {
    if (menuToggle && menuToggle.checked) {
      menuToggle.checked = false;
      menuIcon?.setAttribute("aria-expanded", "false");
    }
  };

  menuToggle?.addEventListener("change", () => {
    menuIcon?.setAttribute("aria-expanded", menuToggle.checked ? "true" : "false");
  });

  window.addEventListener("scroll", () => {
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    }
  }, { passive: true });

  document.addEventListener("click", (e) => {
    if (menuToggle?.checked && navbar && !navbar.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Footer navigation & scroll links
  document.querySelectorAll(".footer-col a[data-nav]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.dataset.nav;
      const navEl = document.getElementById(targetId);
      if (navEl) {
        navEl.click();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  });

  document.querySelectorAll(".footer-col a[data-scroll]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const sectionId = link.dataset.scroll;
      renderHome();
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 150);
    });
  });

  document.getElementById("back-to-top-btn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (logo) {
    logo.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        renderHome();
        closeMobileMenu();
      }
    });
  }

  // Data for branches and subjects
  const branches = {
    "cse-ai": {
      name: "CSE-AI",
      icon: "fas fa-brain",
      years: {
        1: {
          "1st Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Communication Skills",
            "Programming with Python",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
            "Web Application Development",
          ],
          "2nd Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "Introduction to Data Science",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Software Engineering",
            "Design and Analysis of Algorithm",
            "Operations Management",
            "Ergonomic Design",
            "Introduction to Internet of Things",
          ],
          "4th Semester": [
            "Database Management Systems",
            "Computer Organization and Architecture",
            "Operating Systems",
            "Data Communication and Computer Networks",
            "Advanced IoT and Real World Applications",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Machine Learning",
            "Java Programming",
            "Theory of Computation",
            "Recommender Systems",
            "Disaster Management",
            "Competitive Coding",
          ],
          "6th Semester": [
            // "Capstone Project",
            // "Blockchain",
            // "Cyber Security",
            // "Cloud Computing",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Data Analytics",
        //     // "Big Data",
        //     // "Information Security",
        //     // "Advanced Algorithms",
        //   ],
        //   "8th Semester": [
        //     // "Distributed Systems",
        //     // "Advanced Topics in AI",
        //     // "IoT",
        //     // "Robotics",
        //   ],
        // },
      },
    },
    cse: {
      name: "CSE",
      icon: "fas fa-desktop",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Programming with C",
            "IT Workshop",
            "Basics of Electrical and Electronics Engineering",
            "Web Application Development",
            "Communication Skills",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Data Structures",
            "IT Workshop",
            "Basics of Electrical and Electronics Engineering",
            "Mobile Application Development",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Database Management Systems",
            "Artificial Intelligence",
            "Operations Management",
            "Ergonomic Design",
            "Object Oriented Programming",
          ],
          "4th Semester": [
            "Design and Analysis of Algorithms",
            "Computer Networks",
            "Operating Systems",
            "Software Engineering",
            "Open Source Technologies",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Object Oriented Programming",
            "Artificial Intelligence",
            "Theory of Computation",
            "Disaster Management",
            "Cloud Computing Systems and Applications",
            "Human Computer Interaction",
            "Cryptography",
          ],
          "6th Semester": [
            // "Artificial Intelligence",
            // "IoT",
            // "Robotics",
            // "Blockchain",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "VLSI Design",
        //     // "Optical Communication",
        //     // "Satellite Communication",
        //     // "Wireless Networks",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in CS",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    "ece-ai": {
      name: "ECE-AI",
      icon: "fas fa-microchip",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Fundamentals of Electrical Sciences",
            "Communication Skills",
            "Signals & Systems",
            "Electronics Workshop",
            "Programming Fundamentals",
            "Web Application Development",
          ],
          "2nd Semester": [
            "Environmental Sciences",
            "Applied Physics",
            "Network Analysis and Synthesis",
            "Programming Fundamentals",
            "Web Application Development",
            "Introduction to Data Science",
            "IT Workshop",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Analog and Digital Electronics",
            "Data Structures and Algorithms",
            "Electronics Circuit Simulation Workshop",
            "Advanced Electronic Workshop",
          ],
          "4th Semester": [
            "Computer Organization and Architecture",
            "Artificial Intelligence",
            "Analog Communication Systems",
            "Design and Ananlysis of Algorithms",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Digital Signal Processing",
            "Hardware Modeling using Verilog",
            "Machine Learning",
            "Data Communication and Computer Networks",
            "Disaster Management",
            "Embedded Systems",
          ],
          "6th Semester": [
            // "AI in Healthcare",
            // "Advanced ML",
            // "Mobile Computing",
            // "Distributed Systems",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Data Analytics",
        //     // "Big Data",
        //     // "Information Security",
        //     // "Advanced Algorithms",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in ECE-AI",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    ece: {
      name: "ECE",
      icon: "fas fa-code-branch",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Fundamentals of Electrical Sciences",
            "Communication Skills",
            "Signals & Systems",
            "Electronics Workshop",
            "Programming Fundamentals",
            "Web Application Development",
          ],
          "2nd Semester": [
            "Environmental Sciences",
            "Applied Physics",
            "Network Analysis and Synthesis",
            "Programming Fundamentals",
            "Web Application Development",
            "Introduction to Data Science",
            "IT Workshop",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Digital System Design",
            "Analog Communication Systems",
            "Electronics Circuit Simulation Workshop",
            "Advanced Electronic Workshop",
          ],
          "4th Semester": [
            "Analog Electronics",
            "Electromagnetic Field Theory & Antenna",
            "Digital Communication Systems",
            "Control Systems",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Digital Signal Processing",
            "Hardware Modeling using Verilog",
            "Microwave Theory and Techniques",
            "Data Communication and Computer Networks",
            "Disaster Management",
            "Embedded Systems",
          ],
          "6th Semester": [
            // "Machine Learning",
            // "Artificial Intelligence",
            // "Deep Learning",
            // "Computer Vision",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Natural Language Processing",
        //     // "AI Ethics",
        //     // "AI in Healthcare",
        //     // "Advanced ML",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in ECE",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    it: {
      name: "IT",
      icon: "fas fa-globe",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Communication Skills",
            "Programming with Python",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Object Oriented Programming",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
            "Introduction to Data Science",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Data Structures and Algorithm",
            "Database Management Systems",
            "Operations Management",
            "Ergonomic Design",
            "Indian Knowledge System",
            "Open Source Technologies",
          ],
          "4th Semester": [
            "Design and Analysis of Algorithms",
            "Operating Systems",
            "Software Engineering",
            "Cloud Computing",
            "Fundamentals of Devops",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Data Communication and Computer Networks",
            "Java Programming",
            "Artificial Intelligence",
            "Social Network and Mining",
            "Disaster Management",
            "Competitive Coding",
          ],
          "6th Semester": [
            // "Information and Network Security ",
            // "Theory of Computation",
            // "Machine Learning",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Advanced Topics in IT",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //     // "Data Analytics",
        //   ],
        //   "8th Semester": [
        //     // "Advanced Algorithms",
        //     // "Robotics",
        //     // "IoT",
        //     // "Satellite Communication",
        //   ],
        // },
      },
    },
    aiml: {
      name: "AIML",
      icon: "fas fa-robot",
      years: {
        1: {
          "1st Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Communication Skills",
            "Programming with Python",
            "Web Application Development",
            "IT Workshop",
            "Basics of Electrical and Electronics Engineering",
          ],
          "2nd Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Object Oriented Programming",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
            "Introduction to Data Science",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Discrete Mathematics",
            "Data Structures and Algorithm",
            "Database Management Systems",
            "Operations Management",
            "Ergonomic Design",
            "Indian Knowledge System",
            "Open Source Technologies",
          ],
          "4th Semester": [
            "Design and Analysis of Algorithms",
            "Operating Systems",
            "Artificial Intelligence",
            "Cloud Computing",
            "Fundamentals of Devops",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Java Programming",
            "Machine Learning",
            "Software Engineering",
            "Social Network and Mining",
            "Disaster Management",
            "Competitive Coding",
          ],
          "6th Semester": [
            // "Blockchain",
            // "Mobile Computing",
            // "Distributed Systems",
            // "Advanced Algorithms",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Operating Systems",
        //     // "Computer Networks",
        //     // "Information Security",
        //     // "Web Development",
        //   ],
        //   "8th Semester": [
        //     // "Advanced Topics in AIML",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //     // "Advanced AI",
        //   ],
        // },
      },
    },
    mae: {
      name: "MAE",
      icon: "fas fa-cogs",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Communication Skills",
            "Elements of Mechanical Engineering",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Workshop Practice",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Engineering Mechanics",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Introduction to Data Science",
            "Engineering Graphics & CAD Modelling",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Production Technology-I",
            "Engineering Materials",
            "Thermal Engineering-I",
            "Machine Drawing Lab",
            "Robotics Lab",
          ],
          "4th Semester": [
            "Thermal Engineering - II",
            "Production Technology - II",
            "Fluid Mechanics and Hydraulic Machines",
            "Strength of Materials",
            "IoT Lab",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Machine Design",
            "Automobile Engineering",
            "Applied Measurement & Industrial Metrology",
            "Artificial Intelligence in MAE",
            "Disaster Management",
            "Elements of CNC and Robotics Programming",
          ],
          "6th Semester": [
            // "Computational Fluid Dynamics",
            // "Composite Materials",
            // "Industrial Automation",
            // "Quality Management",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Supply Chain Management",
        //     // "Aerospace Engineering",
        //     // "Robotics and Automation",
        //     // "Energy Management",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in MAE",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
    dmam: {
      name: "DMAM",
      icon: "fas fa-chart-line",
      years: {
        1: {
          "1st Semester": [
            "Applied Mathematics",
            "Applied Physics",
            "Communication Skills",
            "Elements of Mechanical Engineering",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Workshop Practice",
          ],
          "2nd Semester": [
            "Probability and Statistics",
            "Environmental Sciences",
            "Engineering Mechanics",
            "Basics of Electrical and Electronics Engineering",
            "Programming Fundamentals",
            "Introduction to Data Science",
            "Engineering Graphics & CAD Modelling",
            "Soft Skills and Personality Development",
          ],
        },
        2: {
          "3rd Semester": [
            "Numerical Techniques for Engineers",
            "Production Technology-I",
            "Engineering Materials",
            "Thermal Engineering-I",
            "Machine Drawing Lab",
            "Robotics Lab",
          ],
          "4th Semester": [
            "Thermal Engineering - II",
            "Production Technology - II",
            "Fluid Mechanics and Hydraulic Machines",
            "Strength of Materials",
            "IoT Lab",
            "Understanding Human Values",
          ],
        },
        3: {
          "5th Semester": [
            "Machine Design",
            "Automobile Engineering",
            "Applied Measurement & Industrial Metrology",
            "Artificial Intelligence in MAE",
            "Disaster Management",
            "Elements of CNC and Robotics Programming",
          ],
          "6th Semester": [
            // "Computational Fluid Dynamics",
            // "Composite Materials",
            // "Industrial Automation",
            // "Quality Management",
          ],
        },
        // 4: {
        //   "7th Semester": [
        //     // "Advanced Analytics",
        //     // "Business Intelligence",
        //     // "IoT in Marketing",
        //     // "AI in Marketing",
        //   ],
        //   "8th Semester": [
        //     // "Mobile Marketing",
        //     // "Supply Chain Management",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
        // 5: {
        //   "9th Semester": [
        //     // "Advanced Topics in DMAM",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //     // "Communication Skills",
        //   ],
        //   "10th Semester": [
        //     // "Advanced AI",
        //     // "Capstone Project",
        //     // "Data Analytics",
        //     // "Robotics",
        //   ],
        // },
      },
    },
    mac: {
      name: "MAC",
      icon: "fas fa-industry",
      years: {
        1: {
          "1st Semester": [
            "Calculus I",
            "Communication Skills",
            "Programming with C",
            "Environmental Sciences",
            "Web Application Development",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
          ],
          "2nd Semester": [
            "Calculus II",
            "Applied Physics",
            "Linear Algebra",
            "Programming Tools for Mathematics",
            "Soft Skills and Personality Development",
            "Basics of Electrical and Electronics Engineering",
            "IT Workshop",
          ],
        },
        2: {
          "3rd Semester": [
            // "Thermodynamics",
            // "Fluid Mechanics",
            // "Manufacturing Technology",
            // "Machine Design",
          ],
          "4th Semester": [
            // "Automobile Engineering",
            // "Robotics",
            // "CAD/CAM",
            // "Mechatronics",
          ],
        },
        // 3: {
        //   "5th Semester": [
        //     // "Automation",
        //     // "Industrial Automation",
        //     // "CNC Machines",
        //     // "Quality Control",
        //   ],
        //   "6th Semester": [
        //     // "Supply Chain Management",
        //     // "Production Planning",
        //     // "Operations Research",
        //     // "Industrial Management",
        //   ],
        // },
        // 4: {
        //   "7th Semester": [
        //     // "Advanced Manufacturing",
        //     // "Renewable Energy Systems",
        //     // "Artificial Intelligence",
        //     // "Machine Learning",
        //   ],
        //   "8th Semester": [
        //     // "Capstone Project",
        //     // "Advanced Topics in MAC",
        //     // "Software Testing",
        //     // "Quantum Computing",
        //   ],
        // },
      },
    },
  };
  const holidays = {
    2023: {
      January: ["14-Makar Sankranti", "26-Republic Day"],
      March: ["8-Holi"],
      August: ["15-Independence Day"],
      October: ["2-Gandhi Jayanti", "24-Dussehra"],
      November: ["12-Diwali"],
    },
    2024: {
      January: ["26-Republic Day"],
      March: ["25-Holi"],
      August: ["15-Independence Day"],
      October: ["2-Gandhi Jayanti", "12-Dussehra"],
      November: ["1-Diwali"],
    },
    2025: {
      August: [
        "11 - Orientation Program",
        "12 to 29 - Induction Program (UG/PG/PhD)",
        "11 - UG Registration Starts",
        "04 - Classes Start (pre-2024)",
        "05 - Classes Start (PG/PhD)",
        "12 - Classes Start (UG)",
      ],
      October: [
        "09 to 17 - Mid Term Examination (All Programs)",
        "Alumni Meet – Autumn",
        "AIST-2025 & ICMEC-2025 International Conferences",
      ],
      November: [
        "05 - Mid-Term Marks Display",
        "20 - Diwali",
        "Alumni Meet cum Industry/Institution Networking Meet",
        "8th Convocation (IGDTUW)",
      ],
      December: [
        "01 to 05 - End Term Internal Practical",
        "08 to 26 - End Term Theory Exams",
        "29 - Winter Break Begins",
      ],
    },
    2026: {
      January: [
        "12 to 19 - Even Semester Registration (All Programs)",
        "12 - Classes Begin (All Programs)",
        "Alumni Meet - Spring",
      ],
      February: ["05 to 07 - Techno-Cultural Fest (TARANGANA and INNERVE)"],
      March: [
        "06 to 13 - Mid Term Exams (All Programs)",
        "13 to 14 - IGNITE (Sports Meet)",
        "Industry Academia Connect (One Week)",
        "27 - Mid Term Marks Display",
      ],
      April: ["20 to 01 May - End Term Practical Exams (During Lab Timings)"],
      May: ["04 to 22 - End Term Theory Exams", "25 - Summer Break Starts"],
      June: [
        "Faculty Summer Vacation Starts (from 01, 08 or 15 June based on approval)",
      ],
      July: [
        "Summer Internships / Workshops Continue",
        "Results of Even Sem to be Declared by Early July",
      ],
    },
  };

  const dsaQuestions = {
    easy: [
      {
        q: "Write a function that reverses a string.",
        fn: (str) => str.split("").reverse().join(""),
      },
      {
        q: "Check if a number is a palindrome.",
        fn: (num) =>
          num.toString() === num.toString().split("").reverse().join(""),
      },
      {
        q: "Find the largest number in an array.",
        fn: (arr) => Math.max(...arr),
      },
      {
        q: "Check if a string contains a specific character.",
        fn: (str, char) => str.includes(char),
      },
      {
        q: "Sum all numbers in an array.",
        fn: (arr) => arr.reduce((acc, curr) => acc + curr, 0),
      },
    ],
    medium: [
      {
        q: "Write a function to remove duplicates from an array.",
        fn: (arr) => [...new Set(arr)],
      },
      {
        q: "Given an array of integers, return indices of the two numbers such that they add up to a specific target.",
        fn: (arr, target) => {
          for (let i = 0; i < arr.length; i++) {
            for (let j = i + 1; j < arr.length; j++) {
              if (arr[i] + arr[j] === target) return [i, j];
            }
          }
          return [];
        },
      },
      {
        q: "Check if a given string is an anagram.",
        fn: (s1, s2) =>
          s1.split("").sort().join("") === s2.split("").sort().join(""),
      },
      {
        q: "Find the factorial of a number.",
        fn: (num) => {
          if (num < 0) return -1;
          else if (num === 0) return 1;
          else {
            return num * dsaQuestions.medium[3].fn(num - 1);
          }
        },
      },
      {
        q: "Check if a number is a prime number.",
        fn: (num) => {
          for (let i = 2, s = Math.sqrt(num); i <= s; i++)
            if (num % i === 0) return false;
          return num > 1;
        },
      },
    ],
    hard: [
      {
        q: "Implement a Binary Search Tree (BST) class with insert and search methods.",
        fn: () =>
          "BST implementation requires more complex code. Please write it in the editor.",
      },
      {
        q: "Given a list of intervals, merge all overlapping intervals.",
        fn: () =>
          "This requires a complex algorithm. Please write it in the editor.",
      },
      {
        q: "Implement a function to find the shortest path in a graph using Dijkstra's algorithm.",
        fn: () =>
          "This is an anced problem. Please write the code in the editor.",
      },
      {
        q: "Given an array, find the maximum subarray sum.",
        fn: () =>
          "This requires dynamic programming. Please write the code in the editor.",
      },
      {
        q: "Implement a function to check for balanced parentheses.",
        fn: () => "This requires a stack. Please write the code in the editor.",
      },
    ],
  };

  let currentQuestions = [];

  const initialEditorCode = `
// Write your code here
function solve(input) {
  // Your code goes here
}

// Example usage:
// console.log(solve("hello"));
// console.log(solve([1, 2, 3, 4]));
`;

  // --- Render Home Function (Full Version) ---
  const renderHome = (addToHistory = true) => {
    setActiveNav("home-link");
    if (addToHistory) {
      history.pushState({ page: "home" }, "", "#home");
    }

    const pinnedSubjects = getPinnedSubjects();
    const pinnedSectionHtml = pinnedSubjects.length
      ? `
        <section class="pinned-section section-animate" id="home-pinned-section">
            <div class="pinned-header-row">
                <h3><i class="fas fa-thumbtack" style="color: var(--accent-blue);"></i> Pinned Subjects</h3>
                <span style="font-size: 0.82rem; color: var(--text-secondary);">Quick access to your bookmarked notes &amp; PYQs</span>
            </div>
            <div class="pinned-grid">
                ${pinnedSubjects
                  .map(
                    (item, idx) => `
                    <div class="pinned-card" data-pin-idx="${idx}">
                        <div class="pinned-card-text">
                            <span class="pinned-card-title">${escapeHtml(item.subject)}</span>
                            <span class="pinned-card-meta">${escapeHtml(
                              item.branch ? `${branches[item.branch]?.name || item.branch.toUpperCase()} • ${item.semester}` : "Saved Subject"
                            )}</span>
                        </div>
                        <button type="button" class="pinned-remove-btn" data-unpin-idx="${idx}" title="Unpin subject" aria-label="Unpin ${escapeHtml(item.subject)}">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </section>
      `
      : "";

    const homeQuickPicks =
      typeof window.getHomeToolkitQuickPicks === "function"
        ? window.getHomeToolkitQuickPicks(6)
        : [
            { id: "merge-pdf", name: "Merge PDF", icon: "fas fa-object-group", catClass: "cat-pdf" },
            { id: "compress-pdf", name: "Compress PDF", icon: "fas fa-compress-arrows-alt", catClass: "cat-pdf" },
            { id: "compress-image", name: "Compress Image", icon: "fas fa-compress", catClass: "cat-image" },
            { id: "image-to-pdf", name: "Image to PDF", icon: "fas fa-images", catClass: "cat-image" },
            { id: "qr-generator", name: "QR Generator", icon: "fas fa-qrcode", catClass: "cat-utility" },
            { id: "zip-creator", name: "ZIP Creator", icon: "fas fa-file-archive", catClass: "cat-utility" },
          ];

    dynamicContent.innerHTML = `
        <section class="welcome-section section-animate">
            <div class="welcome-content">
                <h1>Welcome to <br> IGDTUWHub</h1>
                <p>The ultimate resource hub for collegians.<br>Explore notes, roadmaps, and much more!</p>
            </div>
            <div class="cube-container">
                <div class="cube">
                    <div class="face front"></div>
                    <div class="face back"></div>
                    <div class="face right"></div>
                    <div class="face left"></div>
                    <div class="face top"></div>
                    <div class="face bottom"></div>
                </div>
            </div>
        </section>

        <section class="official-portals-strip section-animate" aria-label="Official IGDTUW Portals">
            <div class="official-portals-header">
                <span class="official-portals-label">
                    <i class="fas fa-university"></i> Official IGDTUW Portals
                </span>
                <button type="button" id="open-portals-modal-btn" class="portals-popup-trigger">
                    <i class="fas fa-eye"></i> Quick View <i class="fas fa-arrow-right"></i>
                </button>
            </div>
            <div class="official-portals-grid">
                <a href="https://igdtuw.in/IGDTUW/login" target="_blank" rel="noopener noreferrer" class="portal-sponsor-card">
                    <div class="portal-icon-box blue"><i class="fas fa-user-graduate"></i></div>
                    <div class="portal-sponsor-info">
                        <span class="portal-sponsor-name">ERP Portal</span>
                        <span class="portal-sponsor-sub">Login &amp; attendance</span>
                    </div>
                    <span class="portal-ext-badge" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
                </a>
                <a href="https://www.igdtuw.ac.in/" target="_blank" rel="noopener noreferrer" class="portal-sponsor-card">
                    <div class="portal-icon-box green"><i class="fas fa-university"></i></div>
                    <div class="portal-sponsor-info">
                        <span class="portal-sponsor-name">IGDTUW Website</span>
                        <span class="portal-sponsor-sub">Notices &amp; circulars</span>
                    </div>
                    <span class="portal-ext-badge" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
                </a>
                <a href="https://examduty.igdtuw.ac.in/endterm/seat.php" target="_blank" rel="noopener noreferrer" class="portal-sponsor-card">
                    <div class="portal-icon-box amber"><i class="fas fa-chair"></i></div>
                    <div class="portal-sponsor-info">
                        <span class="portal-sponsor-name">Exam Seat Check</span>
                        <span class="portal-sponsor-sub">Room &amp; seat plan</span>
                    </div>
                    <span class="portal-ext-badge" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
                </a>
            </div>
        </section>

        ${pinnedSectionHtml}

        <section class="home-toolkit-strip section-animate" aria-label="Student Toolkit">
            <div class="home-toolkit-header">
                <span class="home-toolkit-label">
                    <i class="fas fa-briefcase"></i> Student Toolkit
                </span>
            </div>
            <div class="home-toolkit-pills">
                ${homeQuickPicks
                  .slice(0, 5)
                  .map(
                    (tool) =>
                      `<button type="button" class="home-toolkit-pill ${tool.catClass || ""}" data-tool="${tool.id}"><i class="${tool.icon}"></i> <span>${tool.name}</span>${tool.isPinned ? `<i class="fas fa-thumbtack home-pin-dot"></i>` : ""}</button>`
                  )
                  .join("")}
                <button type="button" class="home-toolkit-pill primary" data-tool="${homeQuickPicks[0]?.id || "merge-pdf"}"><span>All Tools</span> <i class="fas fa-arrow-right"></i></button>
            </div>
        </section>

        <section class="home-screennote-bar section-animate" aria-label="ScreenNote Chrome Extension">
            <div class="home-screennote-left">
                <span class="home-screennote-icon"><i class="fas fa-chalkboard-teacher"></i></span>
                <div class="home-screennote-text">
                    <strong>ScreenNote &mdash; Record &amp; Annotate</strong>
                    <span>Whiteboard &amp; screen recorder extension &bull; Free on Chrome</span>
                </div>
            </div>
            <div class="home-screennote-right">
                <span class="home-screennote-divider" aria-hidden="true"></span>
                <div class="home-screennote-actions">
                    <a
                      href="https://chromewebstore.google.com/detail/screennote-%E2%80%94-record-annot/hmedeanfffglpfpbhkonnidmlgjgmopp?hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="home-chrome-cta"
                    >
                      <svg class="chrome-emblem-svg" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" fill="#fff"/>
                        <path d="M12 2a10 10 0 0 1 8.66 5H12V2z" fill="#ea4335"/>
                        <path d="M3.34 7A10 10 0 0 0 12 22l4.33-7.5L12 12H3.34z" fill="#34a853"/>
                        <path d="M20.66 7H12l4.33 7.5L12 22a10 10 0 0 0 8.66-15z" fill="#fbbc05"/>
                        <circle cx="12" cy="12" r="4.3" fill="#fff"/>
                        <circle cx="12" cy="12" r="3.3" fill="#4285f4"/>
                      </svg>
                      <span>Add to Chrome</span>
                    </a>
                    <button type="button" id="home-screennote-details" class="home-details-pill">
                      Details <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </section>

        <section class="branches-section section section-animate">
            <h2>Resources by Branch</h2>
            <p class="section-subtitle">Select your branch to access semester-wise notes, syllabus, and previous year question papers.</p>
            <div class="branches-container">
                ${Object.keys(branches)
                  .map((key) => {
                    const yearCount = Object.keys(branches[key].years).length;
                    return `
                    <div class="branch-card" data-branch="${key}">
                        <div class="branch-icon-wrap">
                            <i class="${branches[key].icon}"></i>
                        </div>
                        <div class="branch-card-info">
                            <span class="branch-title">${branches[key].name}</span>
                            <span class="branch-sub">${yearCount} Years &bull; Notes &amp; PYQs</span>
                        </div>
                        <i class="fas fa-chevron-right card-arrow"></i>
                    </div>
                `;
                  })
                  .join("")}
            </div>
        </section>

        <section class="section section-animate" id="roadmaps-section">
            <h2>Career Roadmaps</h2>
            <p class="section-subtitle">
                Explore curated tech career paths and click any card to open the step-by-step guide.
            </p>
            <div class="roadmap-nav-controls">
                <button type="button" class="slider-arrow-btn" id="roadmap-prev" aria-label="Scroll roadmaps left">
                    <i class="fas fa-chevron-left"></i>
                </button>
                <button type="button" class="slider-arrow-btn" id="roadmap-next" aria-label="Scroll roadmaps right">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
            <div class="roadmap-container" id="roadmap-slider">
                ${Object.keys(roadmapData)
                  .map(
                    (key) => `
                    <div class="roadmap-card" data-roadmap="${key}">
                        <div class="roadmap-icon-circle">
                            <i class="${roadmapData[key].icon}"></i>
                        </div>
                        <h3>${roadmapData[key].title}</h3>
                        <span class="roadmap-cta">Open Guide <i class="fas fa-external-link-alt" style="font-size:0.72rem; margin-left:4px;"></i></span>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </section>

        <section class="bottom-sections section section-animate">
            <div class="games-section card">
                <h2><i class="fas fa-gamepad" style="color: var(--accent-blue);"></i> Study Break Games</h2>
                <div class="games-container">
                    <div class="game-card" data-game="tic-tac-toe">
                        <i class="fas fa-times-circle"></i>
                        <span>Tic-Tac-Toe</span>
                    </div>
                    <div class="game-card" data-game="memory">
                        <i class="fas fa-brain"></i>
                        <span>Memory</span>
                    </div>
                    <div class="game-card" data-game="puzzle">
                        <i class="fas fa-puzzle-piece"></i>
                        <span>Puzzle</span>
                    </div>
                    <div class="game-card" data-game="pong">
                        <i class="fas fa-table-tennis"></i>
                        <span>Pong</span>
                    </div>
                    <div class="game-card" data-game="coding">
                        <i class="fas fa-code"></i>
                        <span>Mini Coding</span>
                    </div>
                </div>
            </div>
            <div class="quick-notes-section card">
                <h2><i class="fas fa-sticky-note" style="color: var(--accent-amber);"></i> Quick Notes</h2>
                <textarea id="notes-area" placeholder="Jot down quick formulas, reminders, or ideas..."></textarea>
                <div class="notes-buttons">
                    <button id="save-note-btn"><i class="fas fa-bookmark"></i> Save Note</button>
                    <button id="save-pdf-btn"><i class="fas fa-file-pdf"></i> Export PDF</button>
                </div>
                <div id="saved-notes-container"></div>
            </div>
        </section>
    `;

    document.getElementById("open-portals-modal-btn")?.addEventListener("click", () => {
      openPortalsModal();
    });

    const roadmapSlider = document.getElementById("roadmap-slider");
    document.getElementById("roadmap-prev")?.addEventListener("click", () => {
      roadmapSlider?.scrollBy({ left: -300, behavior: "smooth" });
    });
    document.getElementById("roadmap-next")?.addEventListener("click", () => {
      roadmapSlider?.scrollBy({ left: 300, behavior: "smooth" });
    });

    document.querySelectorAll(".pinned-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".pinned-remove-btn")) return;
        const idx = parseInt(card.dataset.pinIdx, 10);
        const item = getPinnedSubjects()[idx];
        if (item) {
          renderSubjectOptions(item.subject, item.branch, item.year, item.semester);
        }
      });
    });

    document.querySelectorAll(".pinned-remove-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.unpinIdx, 10);
        const pinned = getPinnedSubjects();
        if (pinned[idx]) {
          pinned.splice(idx, 1);
          localStorage.setItem("igdtuw_pinned_subjects", JSON.stringify(pinned));
          renderHome(false);
        }
      });
    });

    loadNotes();
  };
  const renderRoadmapDetails = (roadmapKey) => {
    const data = roadmapData[roadmapKey];
    if (!data) return;

    // Push to history so back button works
    history.pushState(
      { page: "roadmap-detail", key: roadmapKey },
      "",
      `#roadmap/${roadmapKey}`
    );

    const timelineHtml = data.steps
      .map(
        (step, index) => `
        <div class="timeline-item" style="animation: fadeIn 0.5s ease forwards; animation-delay: ${
          index * 0.1
        }s; opacity: 0;">
            <div class="timeline-title">${index + 1}. ${step.title}</div>
            <div class="timeline-desc">${step.desc}</div>
        </div>
    `
      )
      .join("");

    dynamicContent.innerHTML = `
        <section class="section">
            <h2 style="margin-bottom: 0.5rem;">${data.title} Path</h2>
            <p style="text-align: center; color: #a0a0a0; margin-bottom: 2rem;">Follow these steps to master the skill.</p>
            
            <div class="timeline-container">
                ${timelineHtml}
            </div>

            <div style="text-align: center; margin-top: 2rem;">
                <button class="game-back-btn" id="back-to-home-btn">Back to Home</button>
            </div>
        </section>
    `;

    // Add animation keyframes dynamically if not in CSS
    const style = document.createElement("style");
    style.innerHTML = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);

    document
      .getElementById("back-to-home-btn")
      .addEventListener("click", () => renderHome());
  };

  // Function to render the CGPA calculator
  const renderPerformance = (addToHistory = true) => {
    setActiveNav("notes-link");
    if (addToHistory) {
      history.pushState({ page: "cgpa" }, "", "#cgpa");
    }
    dynamicContent.innerHTML = `
                    <section class="performance-section section section-animate">
                        <h2>CGPA Calculator</h2>
                        <p class="section-subtitle">Calculate your semester SGPA using the official IGDTUW 10-point grading scale.</p>
                        <div class="grade-scale-bar" aria-label="IGDTUW Grading Scale">
                            <span class="grade-scale-chip"><strong>93+</strong> A+ (10)</span>
                            <span class="grade-scale-chip"><strong>85+</strong> A (9)</span>
                            <span class="grade-scale-chip"><strong>77+</strong> B+ (8)</span>
                            <span class="grade-scale-chip"><strong>69+</strong> B (7)</span>
                            <span class="grade-scale-chip"><strong>61+</strong> C+ (6)</span>
                            <span class="grade-scale-chip"><strong>53+</strong> C (5)</span>
                            <span class="grade-scale-chip"><strong>45+</strong> D (4)</span>
                        </div>
                        <div class="table-container card">
                            <div id="semester-selector-container">
                                <label for="semester-select"><i class="fas fa-graduation-cap" style="color:var(--accent-blue); margin-right:6px;"></i> Select Semester:</label>
                                <select id="semester-select"></select>
                            </div>
                            <table id="cgpa-table">
                                <thead>
                                    <tr>
                                        <th>Subject</th>
                                        <th>Credits</th>
                                        <th>Expected Marks</th>
                                        <th>Grade</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody id="subjects-table-body">
                                </tbody>
                            </table>
                            <div class="calc-actions-grid">
                                <button id="add-subject-btn" class="add-subject-btn"><i class="fas fa-plus"></i> Add Subject</button>
                                <button id="save-subjects-btn" class="add-subject-btn"><i class="fas fa-save"></i> Save Semester</button>
                                <button id="clear-subjects-btn" class="add-subject-btn"><i class="fas fa-eraser"></i> Clear</button>
                                <button id="calculate-btn" class="calculate-btn"><i class="fas fa-calculator"></i> Calculate CGPA</button>
                            </div>
                            <div id="cgpa-save-status"></div>
                        </div>
                        <div id="cgpa-result"></div>
                    </section>
                    <section class="target-cgpa-section section section-animate">
                        <h2>Advanced Target Calculator 🎯</h2>
                        <p class="section-subtitle">
                            Enter your known SGPAs below to calculate what average SGPA you need in the remaining semesters.
                        </p>
                        <div class="card">
                            <div class="target-top-row">
                                <div class="target-field-group">
                                    <label for="target-cgpa-input">Target Overall CGPA</label>
                                    <input type="number" id="target-cgpa-input" class="target-input-field" placeholder="e.g. 8.5" step="0.01" min="0" max="10">
                                </div>
                                <div class="target-field-group">
                                    <label for="target-horizon">Achieve this by end of</label>
                                    <select id="target-horizon" class="target-input-field">
                                        <option value="2">Semester 2</option>
                                        <option value="3">Semester 3</option>
                                        <option value="4">Semester 4</option>
                                        <option value="5">Semester 5</option>
                                        <option value="6">Semester 6</option>
                                        <option value="7">Semester 7</option>
                                        <option value="8" selected>Semester 8 (Graduation)</option>
                                    </select>
                                </div>
                            </div>

                            <div class="sem-grades-grid">
                                ${Array(8)
                                  .fill()
                                  .map(
                                    (_, i) => `
                                    <div class="sem-input-group">
                                        <label for="sem-grade-${i + 1}">Sem ${i + 1}</label>
                                        <input type="number" class="sem-grade-input" id="sem-grade-${i + 1}" placeholder="SGPA" min="0" max="10" step="0.01">
                                    </div>
                                `
                                  )
                                  .join("")}
                            </div>
                            
                            <button id="calc-advanced-target-btn" class="calculate-btn"><i class="fas fa-bullseye"></i> Calculate Required Grades</button>
                            
                            <div id="advanced-target-result"></div>
                        </div>
                    </section>
                `;
    setupCalculator();
    setupTargetCgpaCalculator();
  };

  const setupTargetCgpaCalculator = () => {
    const targetInput = document.getElementById("target-cgpa-input");
    const horizonSelect = document.getElementById("target-horizon");
    const calcBtn = document.getElementById("calc-advanced-target-btn");
    const resultDiv = document.getElementById("advanced-target-result");

    calcBtn.addEventListener("click", () => {
      const targetCgpa = parseFloat(targetInput.value);
      const horizonSem = parseInt(horizonSelect.value); // When do they want to achieve it?

      if (isNaN(targetCgpa) || targetCgpa < 0 || targetCgpa > 10) {
        resultDiv.innerHTML = `<div class="calc-status-banner warning">Please enter a valid Target CGPA between 0 and 10.</div>`;
        return;
      }

      let currentSum = 0;
      let filledCount = 0;
      let emptyCount = 0;

      for (let i = 1; i <= horizonSem; i++) {
        const input = document.getElementById(`sem-grade-${i}`);
        const val = parseFloat(input.value);

        if (!isNaN(val)) {
          currentSum += val;
          filledCount++;
        } else {
          emptyCount++;
        }
      }

      if (emptyCount === 0) {
        const actualCgpa = currentSum / filledCount;
        if (actualCgpa >= targetCgpa) {
          resultDiv.innerHTML = `<div class="calc-status-banner success">Congrats! You already achieved your target. Current CGPA: <strong>${actualCgpa.toFixed(2)}</strong></div>`;
        } else {
          resultDiv.innerHTML = `<div class="calc-status-banner danger">All semesters in this horizon are filled. Final CGPA: <strong>${actualCgpa.toFixed(2)}</strong> (Target missed).</div>`;
        }
        return;
      }

      const totalPointsNeeded = targetCgpa * horizonSem;
      const remainingPointsNeeded = totalPointsNeeded - currentSum;
      const requiredAverage = remainingPointsNeeded / emptyCount;

      if (requiredAverage > 10) {
        resultDiv.innerHTML = `
            <div class="calc-status-banner danger">
                You would need an average of <strong>${requiredAverage.toFixed(2)} SGPA</strong> over the next ${emptyCount} semester(s), which exceeds 10.0. Try lowering your target or extending the semester horizon.
            </div>`;
      } else if (requiredAverage <= 0) {
        resultDiv.innerHTML = `
            <div class="calc-status-banner success">
                You are already above your target! Even with 0 SGPA in the next ${emptyCount} semester(s), you stay above <strong>${targetCgpa}</strong>.
            </div>`;
      } else {
        resultDiv.innerHTML = `
            <div class="calc-status-banner info">
                To reach <strong>${targetCgpa}</strong> by Semester ${horizonSem}, aim for an average of <strong>${requiredAverage.toFixed(2)} SGPA</strong> across your remaining ${emptyCount} semester(s).
            </div>`;
      }
    });
  };

  const renderAboutUs = (addToHistory = true) => {
    setActiveNav("about-us-link");
    // 1. History Logic
    if (addToHistory) {
      history.pushState({ page: "about" }, "", "#about");
    }

    // 2. The Content
    dynamicContent.innerHTML = `
        <section class="about-us-section section section-animate">
            <h2>About IGDTUWHub</h2>
            <div class="card" style="margin-bottom: 2.5rem;">
                <p style="margin-top:0;">IGDTUWHub is a community-driven platform designed by students for students of Indira Gandhi Delhi Technical University for Women. Our mission is to provide a centralized hub for all academic resources, making college life easier and more collaborative. Here, you can find a vast collection of notes, previous year's question papers (PYQs), and other study materials submitted and shared by your peers. We believe in the power of shared knowledge to help every student succeed. ✨</p>
                <p style="margin-bottom:0; color:var(--text-secondary);">This platform also features a CGPA calculator to help you track your academic performance, focus tools like Pomodoro, campus event calendars, fun games to take a break from studying, and a personal quick notes section.</p>
            </div>
            
            <h2>Meet Our Team</h2>
            <p class="section-subtitle">The students behind IGDTUWHub.</p>
            <div class="profiles-container">
                <div class="profile-card">
                    <img class="profile-avatar" src="https://res.cloudinary.com/dafpfjkjb/image/upload/WhatsApp_Image_2025-09-25_at_19_35_13_dc8c4c19-photoaidcom-cropped_v6qffi.png" alt="Manvi Sinha"> 
                    <h3>Manvi Sinha</h3>
                    <span class="profile-branch-pill">IT &bull; Batch 2028</span>
                    <p>Hi, I’m Manvi Sinha, a curious mind who enjoys learning, building, and designing innovative solutions. I’m passionate about Web Development, ML, AI and Designing, and love tackling challenges with creativity.</p>
                    <div class="social-links">
                        <a href="https://www.linkedin.com/in/manviiiisinhhh/" target="_blank" aria-label="Manvi LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://www.instagram.com/manvisinhha/" target="_blank" aria-label="Manvi Instagram"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>

                <div class="profile-card">
                    <img class="profile-avatar" src="https://res.cloudinary.com/dafpfjkjb/image/upload/WhatsApp_Image_2025-09-25_at_19_49_34_6b47c50a-photoaidcom-cropped_txdve2.png" alt="Arni Goyal"> 
                    <h3>Arni Goyal</h3>
                    <span class="profile-branch-pill">IT &bull; Batch 2028</span>
                    <p>Hi, I’m Arni Goyal, driven by a love for learning, exploring and tackling challenges in creative ways. My interest lies in AI, ML and DL. Beyond technology, I’m passionate about Kathak, which inspires my creativity.</p>
                    <div class="social-links">
                        <a href="https://www.linkedin.com/in/arni-goyal-b2639b321/" target="_blank" aria-label="Arni LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://www.instagram.com/arni_1408/" target="_blank" aria-label="Arni Instagram"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>

                <div class="profile-card">
                    <img class="profile-avatar" src="https://res.cloudinary.com/dafpfjkjb/image/upload/WhatsApp_Image_2025-09-25_at_19_58_37_49cc5e42-photoaidcom-cropped_hmnibt.png" alt="Divya Yadav">  
                    <h3>Divya Yadav</h3>
                    <span class="profile-branch-pill">IT &bull; Batch 2028</span>
                    <p>Hi, I’m Divya Yadav! I’m passionate about Artificial Intelligence and Web Development, with a constant drive to learn and take on new challenges through both technical skills and personal creativity.</p>
                    <div class="social-links">
                        <a href="https://www.linkedin.com/in/divya-yadav-3b7592322/" target="_blank" aria-label="Divya LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://www.instagram.com/divy.ayadav482/" target="_blank" aria-label="Divya Instagram"><i class="fab fa-instagram"></i></a>
                    </div>
                </div>
            </div>

            <div class="feedback-section">
                <h3 class="feedback-title">Feedback Form</h3>
                <p style="text-align: center; color: var(--text-secondary); margin: 0 0 1.5rem 0; font-size: 0.94rem;">Have suggestions, bugs to report, or notes to share? We would love to hear from you!</p>
                
                <form id="feedback-form-ajax" action="https://formspree.io/f/mangjylp" method="POST" class="custom-feedback-form">
                    <input type="hidden" id="feedback-topic" name="topic" value="General Feedback">

                    <div class="form-group">
                        <label>Topic</label>
                        <div class="feedback-topic-pills" id="feedback-topic-pills">
                            <button type="button" class="topic-pill active" data-topic="General Feedback">General</button>
                            <button type="button" class="topic-pill" data-topic="Share Notes / PYQs">Share Notes / PYQs</button>
                            <button type="button" class="topic-pill" data-topic="Bug Report">Report Bug</button>
                            <button type="button" class="topic-pill" data-topic="Feature Idea">Feature Idea</button>
                        </div>
                    </div>

                    <div class="form-group">
                        <label for="name">Name</label>
                        <input type="text" id="name" name="name" placeholder="Your name" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Email <span style="font-size:0.8rem; color:var(--text-muted);">(Optional)</span></label>
                        <input type="email" id="email" name="email" placeholder="your.email@example.com"> 
                    </div>

                    <div class="form-group">
                        <label for="message">Message</label>
                        <textarea id="message" name="message" placeholder="Share your feedback, drive link, or suggestions..." rows="4" maxlength="500" required></textarea>
                        <div class="textarea-meta-row">
                            <span>Your message goes directly to the IGDTUWHub team.</span>
                            <span id="message-char-count">0 / 500</span>
                        </div>
                    </div>
                    
                    <button type="submit" class="submit-feedback-btn">
                        <i class="fas fa-paper-plane"></i> Send Message
                    </button>
                    <div id="form-status" class="form-status-box"></div>
                </form>
            </div>
        </section>
    `;

    // Topic pill selection & live character count
    const topicInput = document.getElementById("feedback-topic");
    document.querySelectorAll("#feedback-topic-pills .topic-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#feedback-topic-pills .topic-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        if (topicInput) topicInput.value = pill.dataset.topic;
      });
    });

    const msgTextarea = document.getElementById("message");
    const charCountEl = document.getElementById("message-char-count");
    msgTextarea?.addEventListener("input", () => {
      if (charCountEl) charCountEl.textContent = `${msgTextarea.value.length} / 500`;
    });

    // 3. AJAX Submission Logic
    const form = document.getElementById("feedback-form-ajax");
    const status = document.getElementById("form-status");

    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        const btn = form.querySelector("button[type='submit']");
        const originalText = btn.innerHTML;
        btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> Sending...`;
        btn.disabled = true;
        status.className = "form-status-box";
        status.textContent = "";

        const data = new FormData(form);
        fetch(form.action, {
          method: form.method,
          body: data,
          headers: { Accept: "application/json" },
        })
          .then((response) => {
            if (response.ok) {
              form.reset();
              if (charCountEl) charCountEl.textContent = "0 / 500";
              status.textContent = "Message sent! Thanks for helping improve IGDTUWHub.";
              status.className = "form-status-box success";
            } else {
              response.json().then((respData) => {
                status.textContent = Object.hasOwn(respData, "errors")
                  ? respData["errors"].map((error) => error["message"]).join(", ")
                  : "Oops! There was a problem submitting your form.";
                status.className = "form-status-box error";
              });
            }
          })
          .catch(() => {
            status.textContent = "Network problem — please check your connection and try again.";
            status.className = "form-status-box error";
          })
          .finally(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
          });
      });
    }
  };

  // --- Render Event Calendar (With Delete Option & Fixed PDF) ---
  const renderEventCalendar = (addToHistory = true) => {
    setActiveNav("events-link");
    if (addToHistory) {
      history.pushState({ page: "events" }, "", "#events");
    }

    const today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    // Helper: Load custom events from LocalStorage
    const getCustomEvents = () => {
      return JSON.parse(localStorage.getItem("igdtuw_custom_events") || "{}");
    };

    // Helper: Save custom events
    const saveCustomEvent = (dateStr, eventName) => {
      const events = getCustomEvents();
      if (!events[dateStr]) events[dateStr] = [];
      events[dateStr].push(eventName);
      localStorage.setItem("igdtuw_custom_events", JSON.stringify(events));
    };

    // Helper: DELETE custom events
    const deleteCustomEvent = (dateStr, index) => {
      const events = getCustomEvents();
      if (events[dateStr]) {
        events[dateStr].splice(index, 1);
        if (events[dateStr].length === 0) delete events[dateStr];

        localStorage.setItem("igdtuw_custom_events", JSON.stringify(events));
        renderCalendar(currentMonth, currentYear);
      }
    };

    const renderCalendar = (month, year) => {
      const firstDayOfMonth = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const monthName = new Date(year, month).toLocaleString("default", {
        month: "long",
      });

      const yearHolidays = holidays[year] || {};
      const monthHolidays = yearHolidays[monthName] || [];
      const customEvents = getCustomEvents();

      let calendarHtml = "";
      for (let i = 0; i < firstDayOfMonth; i++) {
        calendarHtml += "<div></div>";
      }

      const dayEventsMap = {};

      for (let i = 1; i <= daysInMonth; i++) {
        const isToday =
          i === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear();

        const holidayObj = monthHolidays.find(
          (h) => parseInt(h.split("-")[0]) === i
        );
        let eventName = holidayObj ? holidayObj.split("-").slice(1).join("-").trim() : "";

        const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
          i
        ).padStart(2, "0")}`;
        const myEvents = customEvents[dateKey] || [];

        const allEvents = [];
        if (eventName) allEvents.push({ label: eventName, type: "Official" });
        myEvents.forEach((evt) => allEvents.push({ label: evt, type: "Personal" }));

        dayEventsMap[i] = allEvents;
        const hasEvent = allEvents.length > 0;

        calendarHtml += `
            <div class="day ${isToday ? "today" : ""} ${
          hasEvent ? "has-event" : ""
        }" data-day="${i}">
                <span class="day-number">${i}</span>
                ${hasEvent ? `<div class="event-dot"></div>` : ""}
            </div>`;
      }

      document.getElementById(
        "current-month-year"
      ).textContent = `${monthName} ${year}`;
      const gridEl = document.getElementById("calendar-grid");
      gridEl.innerHTML = `
        <div class="day header">Sun</div>
        <div class="day header">Mon</div>
        <div class="day header">Tue</div>
        <div class="day header">Wed</div>
        <div class="day header">Thu</div>
        <div class="day header">Fri</div>
        <div class="day header">Sat</div>
        ${calendarHtml}
      `;

      const detailPanel = document.getElementById("selected-day-panel");
      if (detailPanel) {
        detailPanel.innerHTML = `<i class="fas fa-calendar-day" style="color:var(--accent-blue); margin-right:6px;"></i> Click any date above to view its events.`;
      }

      gridEl.querySelectorAll(".day[data-day]").forEach((dayEl) => {
        dayEl.addEventListener("click", () => {
          gridEl.querySelectorAll(".day.selected-day").forEach((el) => el.classList.remove("selected-day"));
          dayEl.classList.add("selected-day");
          const dayNum = parseInt(dayEl.dataset.day, 10);
          const items = dayEventsMap[dayNum] || [];
          const formattedDate = `${dayNum} ${monthName} ${year}`;
          if (items.length === 0) {
            detailPanel.innerHTML = `<strong>${formattedDate}:</strong> No events scheduled.`;
          } else {
            detailPanel.innerHTML = `<strong>${formattedDate}:</strong> ` +
              items.map((it) => `<span style="color:${it.type === "Official" ? "var(--accent-amber)" : "#8ab8ff"}; font-weight:500;">${it.label}</span> (${it.type})`).join(" &bull; ");
          }
        });
      });

      renderUpcomingEventsList(month, year, monthHolidays);
    };

    const renderUpcomingEventsList = (month, year, officialHolidays) => {
      const listContainer = document.getElementById("event-list-container");
      const customEvents = getCustomEvents();
      let listItems = "";

      officialHolidays.forEach((h) => {
        listItems += `<li><span style="color:#ffc107; font-weight:600;">${
          h.split("-")[0]
        } ${new Date(year, month).toLocaleString("default", {
          month: "short",
        })}:</span> ${h.split("-").slice(1).join("-").trim()} <span style="color:var(--text-muted); font-size:0.8rem;">(Official)</span></li>`;
      });

      Object.keys(customEvents).forEach((dateKey) => {
        const [eYear, eMonth, eDay] = dateKey.split("-");
        if (parseInt(eYear) === year && parseInt(eMonth) === month + 1) {
          customEvents[dateKey].forEach((evt, index) => {
            listItems += `
                        <li style="display: flex; justify-content: space-between; align-items: center;">
                            <span>
                                <span style="color:#5d9cff; font-weight:600;">${eDay} ${new Date(
              year,
              month
            ).toLocaleString("default", { month: "short" })}:</span> 
                                ${evt} <span style="color:var(--text-muted); font-size:0.8rem;">(Personal)</span>
                            </span>
                            <i class="fas fa-trash delete-event-btn" 
                               data-date="${dateKey}" 
                               data-index="${index}" 
                               style="color: #ec5fa5; cursor: pointer; margin-left: 10px;"
                               title="Remove Event"></i>
                        </li>`;
          });
        }
      });

      if (!listItems) {
        listContainer.innerHTML =
          "<p style='text-align:center; color:var(--text-muted); margin:1rem 0 0 0;'>No events for this month.</p>";
      } else {
        listContainer.innerHTML = `<ul class="question-list">${listItems}</ul>`;
      }

      document.querySelectorAll(".delete-event-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const dDate = e.target.dataset.date;
          const dIndex = e.target.dataset.index;
          if (confirm("Are you sure you want to remove this event?")) {
            deleteCustomEvent(dDate, dIndex);
          }
        });
      });
    };

    dynamicContent.innerHTML = `
        <section class="events-section section section-animate">
            <h2>Event Calendar</h2>
            <p class="section-subtitle">Stay on top of IGDTUW academic dates, fests, and your personal reminders.</p>
            <div class="dashboard-grid">
                <div class="card">
                    <div class="calendar-header-bar">
                        <button id="prev-month-btn" class="calendar-nav-btn" aria-label="Previous month"><i class="fas fa-chevron-left"></i></button>
                        <h3 id="current-month-year"></h3>
                        <button id="next-month-btn" class="calendar-nav-btn" aria-label="Next month"><i class="fas fa-chevron-right"></i></button>
                    </div>
                    <div class="calendar-grid" id="calendar-grid"></div>
                    <div id="selected-day-panel" class="selected-day-panel"></div>
                </div>

                <div class="card">
                    <h3 style="margin-top:0;">Quick Links</h3>
                    
                    <button id="academic-cal-btn" class="academic-cal-btn">
                        <i class="fas fa-file-pdf"></i> View Academic Calendar
                    </button>
                    
                    <div id="pdf-viewer-container" style="display: none; margin-top: 1rem; border-top: 1px solid var(--border-subtle); padding-top: 1rem;">
                        <div style="display: flex; justify-content: space-between; align-items:center; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.65rem;">
                            <span style="color: #fff; font-weight: 600;">IGDTUW Academic Calendar</span>
                            <div style="display: flex; align-items: center; gap: 0.5rem;">
                                <a href="./IGDTUWHUB_Calendar.pdf" target="_blank" rel="noopener noreferrer" class="note-mini-btn save" style="text-decoration: none; display: inline-flex; align-items: center; gap: 0.35rem;">
                                    <i class="fas fa-external-link-alt"></i> Open PDF
                                </a>
                                <button id="close-pdf-btn" class="remove-note-btn">Close</button>
                            </div>
                        </div>
                        <iframe id="pdf-frame" src="" width="100%" height="440px" style="border: 1px solid var(--border-subtle); border-radius: 8px; background: #181818;"></iframe>
                    </div>

                    <hr style="border: 0; border-top: 1px solid var(--border-subtle); margin: 1.75rem 0;">

                    <h3 style="margin-top:0;">Add New Event</h3>
                    <div class="event-form-stack">
                        <input type="date" id="date-picker" class="event-input" value="${
                          today.toISOString().split("T")[0]
                        }">
                        <input type="text" id="event-name-input" class="event-input" placeholder="Event Name (e.g., Exam, Fest)">
                        <button id="add-event-btn" class="calculate-btn"><i class="fas fa-plus"></i> Add Event</button>
                    </div>
                    
                    <h3 style="margin-top: 1.75rem; margin-bottom: 0.5rem;">Events this Month</h3>
                    <div id="event-list-container"></div>
                </div>
            </div>
        </section>
    `;

    // Navigation Listeners
    document.getElementById("prev-month-btn").addEventListener("click", () => {
      currentMonth--;
      if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
      }
      renderCalendar(currentMonth, currentYear);
    });

    document.getElementById("next-month-btn").addEventListener("click", () => {
      currentMonth++;
      if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
      }
      renderCalendar(currentMonth, currentYear);
    });

    // --- PDF VIEWER LOGIC (Local IGDTUWHUB_Calendar.pdf) ---
    document
      .getElementById("academic-cal-btn")
      .addEventListener("click", () => {
        const container = document.getElementById("pdf-viewer-container");
        const frame = document.getElementById("pdf-frame");
        const localPdfUrl = "./IGDTUWHUB_Calendar.pdf";

        if (container.style.display === "none") {
          container.style.display = "block";
          if (!frame.getAttribute("src")) {
            frame.setAttribute("src", localPdfUrl);
          }
        } else {
          container.style.display = "none";
        }
      });

    document.getElementById("close-pdf-btn").addEventListener("click", () => {
      document.getElementById("pdf-viewer-container").style.display = "none";
    });

    // Add Event Logic
    document.getElementById("add-event-btn").addEventListener("click", () => {
      const dateInput = document.getElementById("date-picker").value;
      const nameInput = document.getElementById("event-name-input").value;

      if (dateInput && nameInput) {
        saveCustomEvent(dateInput, nameInput);
        alert(`Event "${nameInput}" added!`);
        document.getElementById("event-name-input").value = "";

        const selectedDate = new Date(dateInput);
        if (
          selectedDate.getMonth() === currentMonth &&
          selectedDate.getFullYear() === currentYear
        ) {
          renderCalendar(currentMonth, currentYear);
        }
      } else {
        alert("Please select a date and enter an event name.");
      }
    });

    renderCalendar(currentMonth, currentYear);
  };
  const searchAllSubjects = (query) => {
    const term = query.toLowerCase().trim();
    if (term.length < 2) return [];
    const results = [];
    Object.keys(branches).forEach((branchId) => {
      const branch = branches[branchId];
      Object.keys(branch.years).forEach((year) => {
        Object.keys(branch.years[year]).forEach((semester) => {
          branch.years[year][semester].forEach((subject) => {
            if (subject.toLowerCase().includes(term)) {
              results.push({
                subject,
                branchId,
                branchName: branch.name,
                year,
                semester,
              });
            }
          });
        });
      });
    });
    return results;
  };

  // Function to render the resources page
  const renderResources = (addToHistory = true) => {
    setActiveNav("resources-link");
    if (addToHistory) {
      history.pushState({ page: "resources" }, "", "#resources");
    }
    const savedCourses = JSON.parse(
      localStorage.getItem("igdtuw_saved_courses") || "null"
    );
    let loadCoursesButton = "";
    if (savedCourses) {
      loadCoursesButton = `<button id="load-saved-courses-btn" class="add-subject-btn" style="margin-top: 1rem;"><i class="fas fa-bookmark"></i> Load My Saved Courses (${savedCourses.branch?.toUpperCase()} &bull; ${savedCourses.semester})</button>`;
    }

    const pinnedSubjects = getPinnedSubjects();
    const pinnedBarHtml = pinnedSubjects.length
      ? `
        <div class="pinned-section" style="padding-top:0; margin-bottom:1.5rem;">
            <div class="pinned-header-row">
                <h3><i class="fas fa-thumbtack" style="color: var(--accent-blue);"></i> Pinned Subjects</h3>
            </div>
            <div class="pinned-grid">
                ${pinnedSubjects
                  .map(
                    (item, idx) => `
                    <div class="pinned-card" data-pin-idx="${idx}">
                        <div class="pinned-card-text">
                            <span class="pinned-card-title">${escapeHtml(item.subject)}</span>
                            <span class="pinned-card-meta">${escapeHtml(
                              item.branch ? `${branches[item.branch]?.name || item.branch.toUpperCase()} • ${item.semester}` : "Saved Subject"
                            )}</span>
                        </div>
                        <button type="button" class="pinned-remove-btn" data-unpin-idx="${idx}" title="Unpin subject"><i class="fas fa-times"></i></button>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </div>`
      : "";

    const homeQuickPicks =
      typeof window.getHomeToolkitQuickPicks === "function"
        ? window.getHomeToolkitQuickPicks(6)
        : [
            { id: "merge-pdf", name: "Merge PDF", icon: "fas fa-object-group", catClass: "cat-pdf" },
            { id: "compress-pdf", name: "Compress PDF", icon: "fas fa-compress-arrows-alt", catClass: "cat-pdf" },
            { id: "compress-image", name: "Compress Image", icon: "fas fa-compress", catClass: "cat-image" },
            { id: "image-to-pdf", name: "Image to PDF", icon: "fas fa-images", catClass: "cat-image" },
            { id: "qr-generator", name: "QR Generator", icon: "fas fa-qrcode", catClass: "cat-utility" },
            { id: "zip-creator", name: "ZIP Creator", icon: "fas fa-file-archive", catClass: "cat-utility" },
          ];

    dynamicContent.innerHTML = `
                    <section class="resources-section section section-animate">
                        <h2>Resources by Branch</h2>
                        <p class="section-subtitle">Search any subject across all branches or choose your department below.</p>
                        <div id="search-container">
                            <div class="search-input-wrap">
                                <i class="fas fa-search"></i>
                                <input type="text" id="search-bar" placeholder="Search any branch or subject (e.g. Operating Systems, DBMS, CSE)...">
                            </div>
                            ${loadCoursesButton}
                        </div>
                        ${pinnedBarHtml}
                        <div id="global-search-results" class="global-search-results" style="display: none;"></div>
                        <div class="branches-container" id="branches-container">
                            ${Object.keys(branches)
                              .map((key) => {
                                const yearCount = Object.keys(branches[key].years).length;
                                return `
                                <div class="branch-card" data-branch="${key}">
                                    <div class="branch-icon-wrap">
                                        <i class="${branches[key].icon}"></i>
                                    </div>
                                    <div class="branch-card-info">
                                        <span class="branch-title">${branches[key].name}</span>
                                        <span class="branch-sub">${yearCount} Years &bull; Notes &amp; PYQs</span>
                                    </div>
                                    <i class="fas fa-chevron-right card-arrow"></i>
                                </div>
                            `;
                              })
                              .join("")}
                        </div>
                    </section>
                `;

    const globalResultsContainer = document.getElementById("global-search-results");
    document.getElementById("search-bar").addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase().trim();
      const branchCards = document.querySelectorAll(".branch-card");
      let visibleBranches = 0;

      branchCards.forEach((card) => {
        const branchName = card.querySelector(".branch-title").textContent.toLowerCase();
        const show = !searchTerm || branchName.includes(searchTerm);
        card.style.display = show ? "flex" : "none";
        if (show) visibleBranches++;
      });

      const subjectMatches = searchAllSubjects(searchTerm);
      if (searchTerm.length >= 2) {
        globalResultsContainer.style.display = "block";
        if (subjectMatches.length > 0) {
          globalResultsContainer.innerHTML = `
            <h3 class="global-search-heading"><i class="fas fa-book" style="color:var(--accent-blue);"></i> Matching Subjects (${subjectMatches.length})</h3>
            <div class="global-results-grid">
              ${subjectMatches
                .slice(0, 18)
                .map((m) => {
                  const pinned = isSubjectPinned(m.subject, m.branchId, m.year, m.semester);
                  return `
                    <div class="global-subject-card" data-subject="${escapeHtml(m.subject)}" data-branch="${m.branchId}" data-year="${m.year}" data-semester="${m.semester}">
                      <div class="pinned-card-text">
                        <span class="pinned-card-title">${escapeHtml(m.subject)}</span>
                        <span class="subject-branch-tag">${escapeHtml(m.branchName)} &bull; ${escapeHtml(m.year)} Yr &bull; ${escapeHtml(m.semester)}</span>
                      </div>
                      <button type="button" class="pin-toggle-btn ${pinned ? "pinned" : ""}" data-pin-subject="${escapeHtml(m.subject)}" data-pin-branch="${m.branchId}" data-pin-year="${m.year}" data-pin-semester="${m.semester}" title="${pinned ? "Unpin" : "Pin to Home"}">
                        <i class="fas fa-thumbtack"></i>
                      </button>
                    </div>
                  `;
                })
                .join("")}
            </div>
          `;

          globalResultsContainer.querySelectorAll(".global-subject-card").forEach((card) => {
            card.addEventListener("click", (ev) => {
              if (ev.target.closest(".pin-toggle-btn")) return;
              renderSubjectOptions(
                card.dataset.subject,
                card.dataset.branch,
                card.dataset.year,
                card.dataset.semester
              );
            });
          });

          globalResultsContainer.querySelectorAll(".pin-toggle-btn").forEach((btn) => {
            btn.addEventListener("click", (ev) => {
              ev.stopPropagation();
              const nowPinned = togglePinSubject({
                subject: btn.dataset.pinSubject,
                branch: btn.dataset.pinBranch,
                year: btn.dataset.pinYear,
                semester: btn.dataset.pinSemester,
              });
              btn.classList.toggle("pinned", nowPinned);
              btn.title = nowPinned ? "Unpin" : "Pin to Home";
            });
          });
        } else if (visibleBranches === 0) {
          globalResultsContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin:1rem 0;">No branches or subjects matched "${escapeHtml(searchTerm)}".</p>`;
        } else {
          globalResultsContainer.style.display = "none";
          globalResultsContainer.innerHTML = "";
        }
      } else {
        globalResultsContainer.style.display = "none";
        globalResultsContainer.innerHTML = "";
      }
    });

    document.querySelectorAll("#branches-container ~ .pinned-section, .resources-section .pinned-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".pinned-remove-btn")) return;
        const idx = parseInt(card.dataset.pinIdx, 10);
        const item = getPinnedSubjects()[idx];
        if (item) {
          renderSubjectOptions(item.subject, item.branch, item.year, item.semester);
        }
      });
    });

    document.querySelectorAll(".resources-section .pinned-remove-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.unpinIdx, 10);
        const pinned = getPinnedSubjects();
        if (pinned[idx]) {
          pinned.splice(idx, 1);
          localStorage.setItem("igdtuw_pinned_subjects", JSON.stringify(pinned));
          renderResources(false);
        }
      });
    });

    if (savedCourses) {
      document
        .getElementById("load-saved-courses-btn")
        .addEventListener("click", () => {
          if (
            savedCourses &&
            savedCourses.branch &&
            savedCourses.year &&
            savedCourses.semester
          ) {
            renderSemesterSubjects(
              savedCourses.branch,
              savedCourses.year,
              savedCourses.semester
            );
          } else {
            alert("Saved courses data is corrupt or incomplete.");
            localStorage.removeItem("igdtuw_saved_courses");
          }
        });
    }
  };

  // Function to render a specific branch's year content
  const renderBranchYears = (branchId, addToHistory = true) => {
    setActiveNav("resources-link");
    if (addToHistory) {
      history.pushState(
        { page: "years", branchId: branchId },
        "",
        `#${branchId}`
      );
    }
    const branch = branches[branchId];
    dynamicContent.innerHTML = `
                    <section class="years-section section section-animate">
                        <div class="breadcrumb-bar">
                            <span class="breadcrumb-link" id="bc-resources">Resources</span>
                            <i class="fas fa-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-current">${branch.name}</span>
                        </div>
                        <h2>${branch.name} - Select Year</h2>
                        <div class="years-container">
                            ${Object.keys(branch.years)
                              .map((year) => {
                                const semCount = Object.keys(branch.years[year]).length;
                                return `
                                <div class="year-card" data-branch="${branchId}" data-year="${year}">
                                    <div class="branch-icon-wrap" style="background:rgba(75,137,220,0.14); color:var(--accent-blue);">
                                        <i class="fas fa-layer-group"></i>
                                    </div>
                                    <div class="card-meta-info">
                                        <span>${year} Year</span>
                                        <span class="card-sub-hint">${semCount} Semesters</span>
                                    </div>
                                    <i class="fas fa-chevron-right card-arrow"></i>
                                </div>
                            `;
                              })
                              .join("")}
                        </div>
                        <div class="action-row">
                            <button class="game-back-btn" id="back-to-branches-btn"><i class="fas fa-arrow-left"></i> Back to Branches</button>
                        </div>
                    </section>
                `;
    document.getElementById("bc-resources").addEventListener("click", () => renderResources());
    document
      .getElementById("back-to-branches-btn")
      .addEventListener("click", () => renderResources());
  };

  const renderYearSemesters = (branchId, year, addToHistory = true) => {
    setActiveNav("resources-link");
    if (addToHistory) {
      history.pushState(
        { page: "semesters", branchId: branchId, year: year },
        "",
        `#${branchId}/${year}`
      );
    }
    const semesters = branches[branchId].years[year];
    dynamicContent.innerHTML = `
                    <section class="semesters-section section section-animate">
                        <div class="breadcrumb-bar">
                            <span class="breadcrumb-link" id="bc-resources">Resources</span>
                            <i class="fas fa-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-link" id="bc-branch">${branches[branchId].name}</span>
                            <i class="fas fa-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-current">${year} Year</span>
                        </div>
                        <h2>${branches[branchId].name} - ${year} Year</h2>
                        <div class="semesters-container">
                            ${Object.keys(semesters)
                              .map((semester) => {
                                const subCount = semesters[semester].length;
                                return `
                                <div class="semester-card" data-branch="${branchId}" data-year="${year}" data-semester="${semester}">
                                    <div class="branch-icon-wrap" style="background:rgba(159,85,255,0.14); color:#b47cff;">
                                        <i class="fas fa-calendar-alt"></i>
                                    </div>
                                    <div class="card-meta-info">
                                        <span>${semester}</span>
                                        <span class="card-sub-hint">${subCount > 0 ? `${subCount} Subjects` : "Resources coming soon"}</span>
                                    </div>
                                    <i class="fas fa-chevron-right card-arrow"></i>
                                </div>
                            `;
                              })
                              .join("")}
                        </div>
                        <div class="action-row">
                            <button class="game-back-btn btn-accent-pill" id="save-courses-btn" data-branch="${branchId}" data-year="${year}"><i class="fas fa-bookmark"></i> Save My Courses</button>
                            <button class="game-back-btn" id="back-to-years-btn" data-branch="${branchId}"><i class="fas fa-arrow-left"></i> Back to Years</button>
                        </div>
                    </section>
                `;
    document.getElementById("bc-resources").addEventListener("click", () => renderResources());
    document.getElementById("bc-branch").addEventListener("click", () => renderBranchYears(branchId));
    document
      .getElementById("back-to-years-btn")
      .addEventListener("click", () => {
        renderBranchYears(branchId);
      });
    document
      .getElementById("save-courses-btn")
      .addEventListener("click", () => {
        const selectedSemester = prompt(
          "Please enter the semester you want to save (e.g., '1st Semester'):"
        );
        if (selectedSemester && semesters[selectedSemester]) {
          localStorage.setItem(
            "igdtuw_saved_courses",
            JSON.stringify({
              branch: branchId,
              year: year,
              semester: selectedSemester,
            })
          );
          alert("Courses saved successfully!");
        } else {
          alert("Invalid semester entered.");
        }
      });
  };

  const renderSemesterSubjects = (
    branchId,
    year,
    semester,
    addToHistory = true
  ) => {
    setActiveNav("resources-link");
    if (addToHistory) {
      history.pushState(
        {
          page: "subjects",
          branchId: branchId,
          year: year,
          semester: semester,
        },
        "",
        `#${branchId}/${year}/${semester.replace(" ", "-")}`
      );
    }
    const subjects = branches[branchId]?.years[year]?.[semester];
    if (!subjects) {
      alert(
        "Course data not found. Please try again or clear your saved courses."
      );
      renderResources();
      return;
    }
    let subjectBoxesHtml = subjects
      .map((subject) => {
        const pinned = isSubjectPinned(subject, branchId, year, semester);
        return `
                    <div class="subject-box" data-subject="${escapeHtml(subject)}" data-branch="${branchId}" data-year="${year}" data-semester="${semester}">
                        <div class="branch-icon-wrap" style="background:rgba(75,137,220,0.14); color:var(--accent-blue);">
                            <i class="fas fa-book"></i>
                        </div>
                        <div class="card-meta-info">
                            <span>${escapeHtml(subject)}</span>
                            <span class="card-sub-hint">Notes &amp; PYQs</span>
                        </div>
                        <button type="button" class="pin-toggle-btn ${pinned ? "pinned" : ""}" data-pin-subject="${escapeHtml(subject)}" title="${pinned ? "Unpin from Home" : "Pin to Home"}" aria-label="Pin ${escapeHtml(subject)}">
                            <i class="fas fa-thumbtack"></i>
                        </button>
                        <i class="fas fa-chevron-right card-arrow"></i>
                    </div>
                `;
      })
      .join("");

    dynamicContent.innerHTML = `
                    <section class="subjects-section section section-animate">
                        <div class="breadcrumb-bar">
                            <span class="breadcrumb-link" id="bc-resources">Resources</span>
                            <i class="fas fa-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-link" id="bc-branch">${branches[branchId].name}</span>
                            <i class="fas fa-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-link" id="bc-year">${year} Year</span>
                            <i class="fas fa-chevron-right breadcrumb-sep"></i>
                            <span class="breadcrumb-current">${semester}</span>
                        </div>
                        <h2>${semester} Subjects</h2>
                        <div class="subject-boxes-container">
                            ${subjectBoxesHtml || `<div class="card" style="grid-column:1/-1; text-align:center; color:var(--text-secondary);">Subjects for this semester will be added soon!</div>`}
                        </div>
                        <div class="action-row">
                            <button class="game-back-btn" id="back-to-semesters" data-branch="${branchId}" data-year="${year}"><i class="fas fa-arrow-left"></i> Back to Semesters</button>
                        </div>
                    </section>
                `;
    document.querySelectorAll(".subjects-section .pin-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const nowPinned = togglePinSubject({
          subject: btn.dataset.pinSubject,
          branch: branchId,
          year: year,
          semester: semester,
        });
        btn.classList.toggle("pinned", nowPinned);
        btn.title = nowPinned ? "Unpin from Home" : "Pin to Home";
      });
    });
    document.getElementById("bc-resources").addEventListener("click", () => renderResources());
    document.getElementById("bc-branch").addEventListener("click", () => renderBranchYears(branchId));
    document.getElementById("bc-year").addEventListener("click", () => renderYearSemesters(branchId, year));
  };

  const subjectLinks = {
    "Applied Mathematics":
      "https://drive.google.com/drive/folders/1LLI98y-jqeJZeXjY6qg4mVXHDiOgMgTP?usp=drive_link",
    "Applied Physics":
      "https://drive.google.com/drive/folders/1m0addOBmQjwP8rdl0vZL29tt2PPHDe8R?usp=drive_link",
    "IT Workshop":
      "https://drive.google.com/drive/folders/1Z7Jh7pcu4XgBrEL0ACR0UGerwutaxqAY?usp=drive_link",
    "Programming with Python":
      "https://drive.google.com/drive/folders/13BGj6bG5bYCRfImMJ0b28Qwfj0SoXfFX?usp=drive_link",
    "Probability and Statistics":
      "https://drive.google.com/drive/folders/1_zlQA3XSzkz8OrnePJGU7G6sNhCJ92TY?usp=drive_link",
    "Environmental Sciences":
      "https://drive.google.com/drive/folders/1_mNHz2xo30754lAcNJdsQmKZvS3NI_uM?usp=drive_link",
    "Web Application Development":
      "https://drive.google.com/drive/folders/1KPMQfQG1kkyevGuhe-pbvL6LrpInkQGC?usp=drive_link",
    "Basics of Electrical and Electronics Engineering":
      "https://drive.google.com/drive/folders/1X48lSL1_LIRmoOb_cAlh-AppsnyW0tu_?usp=drive_link",
    "Communication Skills":
      "https://drive.google.com/drive/folders/16lHKOBdPbWruYPks3xLFuJte5MzRGtQm?usp=drive_link",
    "Data Structures":
      "https://drive.google.com/drive/folders/1FYj-oCqsSg0LJ5qhEctS6sAgS52vR0ac?usp=drive_link",
    "Introduction to Data Science":
      "https://drive.google.com/drive/folders/1hF6CzhCaKuJb2YvPI7ypvxKRBL1XKwDe?usp=drive_link",
    "Soft Skills and Personality Development":
      "https://drive.google.com/drive/folders/1d9_zPLadzn_ExjNfD0DuOfARScB4mLQ9?usp=drive_link",
    "Fundamentals of Electrical Sciences":
      "https://drive.google.com/drive/folders/1W0IL6NrYjt5UCwvH2aYzmHLhnMa6_Kvb?usp=drive_link",
    "Signals & Systems":
      "https://drive.google.com/drive/folders/1DilmTPvKwKk6q8_-ctnDEJyXJbkTfhNK?usp=drive_link",
    "Object Oriented Programming":
      "https://drive.google.com/drive/folders/1mni41RgLBgtahHYwHRByzsarvuoicBgy?usp=drive_link",
    "Elements of Mechanical Engineering":
      "https://drive.google.com/drive/folders/1se-WAPXb9_AWQZ7o1RvsaIVJXLEYOmMa?usp=drive_link",
    "Engineering Mechanics":
      "https://drive.google.com/drive/folders/1Tq5JrNZilon7GxkvFh-wN_FEei0J-jJP?usp=drive_link",
    "Programming with C":
      "https://drive.google.com/drive/folders/1l0bB5kTo6DHj3fPvXGId-LyP9O_SUpvK?usp=drive_link",
    "Electronics Workshop":
      "https://drive.google.com/drive/folders/1aBc1owgICAf_DK20P7I-tR9lDXTmjbAO?usp=drive_link",
    "Programming Fundamentals":
      "https://drive.google.com/drive/folders/1-LPF6YxsvldZqxkwMzsJhpHJ01iD3l7i?usp=drive_link",
    "Workshop Practice":
      "https://drive.google.com/drive/folders/1y4u16aD_sG51_FtDU6PBL4Dnr3zQc_nk?usp=drive_link",
    "Discrete Mathematics":
      "https://drive.google.com/drive/folders/1VxWIJfY791LAWtQrMcTdPtnfuAvVohJp",
    "Data Structures and Algorithm":
      "https://drive.google.com/drive/folders/1FYj-oCqsSg0LJ5qhEctS6sAgS52vR0ac",
    "Database Management Systems":
      "https://drive.google.com/drive/folders/1jKnE_loOGHCCaxnbDpflBDf6A4EKmMnj?usp=drive_link",
    "Operations Management":
      "https://drive.google.com/drive/folders/1Hnpt92cMZNFxA_nGyGLN62TCOy0uIhzP",
    "Open Source Technologies":
      "https://drive.google.com/drive/folders/1FbT1675wBhIQ7gVtV3zx3j0lQ7rMXltA",
    "Indian Knowledge System":
      "https://drive.google.com/drive/folders/1JKisG10iMNF4qKzmJS9c45dAmUOphS59",
    "Design and Analysis of Algorithms":
      "https://drive.google.com/drive/folders/1Z-5TbKvFhYWdEGlEmzrJS3eTUk4zRvnf?usp=drive_link",
    "Operating Systems":
      "https://drive.google.com/drive/folders/1wi1wpyJ-NkaZjitHBOlugutWrfHmVZzB?usp=drive_link",
    "Cloud Computing":
      "https://drive.google.com/drive/folders/1FJn3W-bgHF9bllkkDAtd6xhjspqEeX6E?usp=drive_link",
    "Software Engineering":
      "https://drive.google.com/drive/folders/1SJMMxPDMypkQbbP02oFPfIKTwOMI6uPY?usp=drive_link",
    "Fundamentals of Devops":
      "https://drive.google.com/drive/folders/1TLRSwOtOMpuW1yyxr5lrpgmadwgVsEbC?usp=drive_link",
    "Artificial Intelligence":
      "https://drive.google.com/drive/folders/1IE-_mXKynVWpojvvOGCCMhJHPhPExt0A?usp=drive_link",
    "Computer Organization and Architecture":
      "https://drive.google.com/drive/folders/1pr5vlwc1AFVmZQgsQkDz8VDE_qzf6eAE?usp=drive_link",
    "Data Communication and Computer Networks":
      "https://drive.google.com/drive/folders/1c7e9-jFw82_EqKRBdhYk8O_wrnbBqoVs?usp=drive_link",
    "Advanced IoT and Real World Applications":
      "https://drive.google.com/drive/folders/1FciF5VeeKg4-iXVcrTE3KzNTh3aHn89d?usp=drive_link",
    "Computer Networks":
      "https://drive.google.com/drive/folders/1COjUvylpWabPNpaV7KcPU_MJ_rDzHUnj?usp=drive_link",
    "Analog Electronics":
      "https://drive.google.com/drive/folders/1aM54lOajoK0Sv3RGIbtypwDudtZ6uKHX?usp=drive_link",
    "Electromagnetic Field Theory & Antenna":
      "https://drive.google.com/drive/folders/1Lw8ET8ldSqx4JFv8LUm3DYiIdZeNCUzp?usp=drive_link",
    "Digital Communication Systems":
      "https://drive.google.com/drive/folders/16Tixly8QPx2Jktypc7gHPKT_toGoVIfR?usp=drive_link",
    "Control Systems":
      "https://drive.google.com/drive/folders/18XQwSUrOdVrLXwfxfZH53aRauT1gcd-z?usp=drive_link",
    "Thermal Engineering - II":
      "https://drive.google.com/drive/folders/1WOD4b4aSSXennn_u7zTpN7LWG3hBnunb?usp=drive_link",
    "Production Technology - II":
      "https://drive.google.com/drive/folders/1tGhsRereUlVSGEONPYyo0r_FdV6ZV2wv?usp=drive_link",
    "Fluid Mechanics and Hydraulic Machines":
      "https://drive.google.com/drive/folders/1RUXOPf9OxMf9K1l9-5ssJl9NLHhr0XZA?usp=drive_link",
    "Strength of Materials":
      "https://drive.google.com/drive/folders/1XOX7lJEhWfXcNAr3LMuhWjo0I47iYrJR?usp=drive_link",
    "IoT Lab":
      "https://drive.google.com/drive/folders/15qXoIellUeSYWs2B2pVpvXmS8Y8xmGlD?usp=drive_link",
    "Understanding Human Values":
      "https://drive.google.com/drive/folders/11kT61zI7-NJRkRsLS2cBjqhkEqGRWLW9?usp=drive_link",
    "Java Programming":
      "https://drive.google.com/drive/folders/1ai7C9v-FqlMxSXs4Iz29hBEtFDA1oRsQ?usp=drive_link",
    "Social Network and Mining":
      "https://drive.google.com/drive/folders/1CW_NcYUmSbbu3uvmgLC62GW9GyglrtyI?usp=drive_link",
    "Competitive Coding":
      "coming-soon.html",
    "Disaster Management":
      "coming-soon.html",

    //"subject": "link",
    // add more subjects here...
  };

  const pyqLinks = {
    "Data Communication and Computer Networks":
    "https://drive.google.com/drive/u/1/folders/1u5iLDXBdjEbZK0PuWZTU0Pz9m6lo2I9C?usp=drive_link",
    "Workshop Practice":
    "coming-soon.html",
    "Applied Mathematics":
      "https://drive.google.com/drive/folders/1vuQlxljaUk-nd1J7cLsGeM9P4BisY54v?usp=drive_link",
    "Applied Physics":
      "https://drive.google.com/drive/folders/1lD2QvIAW_7beX65zqu9rKYBgCa1fkqCs?usp=drive_link",
    "Programming with Python":
      "https://drive.google.com/drive/folders/1HhJlqmXWmRuoODcax-PbLEjdsdb_y55x?usp=drive_link",
    "IT Workshop":
      "https://drive.google.com/drive/folders/1WWSY6PQdv--uGEHlu20Z376LM3GA8IDq?usp=drive_link",
    "Communication Skills":
      "https://drive.google.com/drive/folders/1lLbwQNr_i5iiM0tlImezsEMWYOAfaOVB?usp=drive_link",
    "Environmental Sciences":
      "https://drive.google.com/drive/folders/1OUEnMuy0eZnE8gSqcjSB5u35WNIY6NVt?usp=drive_link",
    "Introduction to Data Science":
      "https://drive.google.com/drive/folders/1ROIfGg9IB_m20iRb6IgrQguL-xgnuYQN?usp=drive_link",
    "Web Application Development":
      "https://drive.google.com/drive/folders/19AUfb-6i1LukbpkwdYWpv6HNEVn5Wper?usp=drive_link",
    "Soft Skills and Personality Development":
      "https://drive.google.com/drive/folders/1_Teky5w13k88V_zKHgpQTb7v1XyD2_8f?usp=drive_link",
    "Probability and Statistics":
      "https://drive.google.com/drive/folders/1HDqQX8EGhHA2HvQXSIM_QZ54ojtKX__q?usp=drive_link",
    "Object Oriented Programming":
      "https://drive.google.com/drive/folders/1BVZ5szuIywvNNu_FYc7xY5AdyQirTU0m?usp=drive_link",
    "Discrete Mathematics":
      "https://drive.google.com/drive/folders/1-y7yYuKIgqs35f4tguQwHv8O9RbaIYx2",
    "Software Engineering":
      "https://drive.google.com/drive/folders/1j-mLBHgBjG0cNBSeSDRN6XfrI5D1uPYv",
    "Design and Analysis of Algorithm":
      "https://drive.google.com/drive/folders/1Ty7qvCZsYghf4x9aQKev_a2oukkdra8E",
    "Operations Management":
      "https://drive.google.com/drive/folders/1PJfbTUJ-xL4x12DLb3Fp_IgZA8Y6Pcw1",
    "Artificial Intelligence":
      "https://drive.google.com/drive/folders/1j8MkHSglhUEEjtacSjaA_GCtbvp9BCDo",
    "Computer Networks":
      "https://drive.google.com/drive/folders/1gaOxKWX5jPiw-qGICgU6KkBW8bRP-yiM",
    "Operating Systems":
      "https://drive.google.com/drive/folders/1nvXoCsuMLx1TZqG4oG4SjU_o6x93huln",
    "Data Structures and Algorithm":
      "https://drive.google.com/drive/folders/1JQHLCETFYXILJU8aYZ4hw6tPofHhdO8I",
    "Basics of Electrical and Electronics Engineering":
      "https://drive.google.com/drive/folders/131wqerkY-ygTtDpDkyJzG8vWo751rKgp",
    "Database Management Systems":
      "https://drive.google.com/drive/folders/1WvVDqC7XKC-w5FmB4jeUPXnDqB4HP8Mh?usp=drive_link",
    "Programming with C":
      "https://drive.google.com/drive/folders/13JYqi-6qzWiuqyNcQmO2F6HQGitJriRY",
    "Signals & Systems":
      "https://drive.google.com/drive/folders/1-xBztDfOZEFvEjkhp_5lIk7yY-nl7uhe",
    "Programming Fundamentals":
      "https://drive.google.com/drive/folders/1l3RxhRQhOrVr7ItJpH_2Kce_Ur8nsDUE",
    "Electronics Workshop":
      "coming-soon.html",
    "Fundamentals of Electrical Sciences":
      "coming-soon.html",
    "Ergonomic Design":
      "coming-soon.html",
    "Introduction to Internet of Things":
       "https://drive.google.com/drive/folders/10wc-MPYlVwJbeAQp6Od_66Jn6ZDi2ney",
    "Advanced IoT and Real World Applications":
      "coming-soon.html",
    "Cloud Computing":
      "https://drive.google.com/drive/folders/17K71KaAuYSvNG6yB4tAVjomZYSKnhBoe?usp=drive_link",
    "Fundamentals of Devops":
      "https://drive.google.com/drive/folders/1N_VD9Pb-iarRA3PeGxxigjvyFuLjLJPI",
    "Data Structures": 
      "https://drive.google.com/drive/folders/1JQHLCETFYXILJU8aYZ4hw6tPofHhdO8I",
    "Mobile Application Development":
      "https://drive.google.com/drive/folders/1n5ODhFZac24Zd4mktc1YZPoUvQPN4xEu",
    "Network Analysis and Synthesis":
      "coming-soon.html",
    "Indian Knowledge System":
      "https://drive.google.com/drive/folders/1psUnoWfLg3VgpUB3sabYZCEpAapQqEdO",
    "Open Source Technologies":
      "https://drive.google.com/drive/folders/1DTdBKXqoEY0EVLH9aoxj6Inr6SVij6iX",
    "Engineering Graphics & CAD Modelling":
      "coming-soon.html",
    "Engineering Materials":
      "coming-soon.html",
    "Numerical Techniques for Engineers":
      "coming-soon.html",
    "Production Technology-I":
      "coming-soon.html",
    "Thermal Engineering-I":
      "coming-soon.html",
    "Robotics Lab":
      "coming-soon.html",
    "Thermal Engineering-II":
      "coming-soon.html",
    "Production Technology-II":
      "coming-soon.html",
    "Fluid Mechanics and Hydraulic Machines":
      "coming-soon.html",
    "Strength of Materials":
      "https://drive.google.com/drive/folders/1-X__gb4stO7p8SBnpdkZHsYWNZwF1SHn",
    "IoT Lab":
      "coming-soon.html",
    "Calculus I":
      "coming-soon.html",
    "Calculus II":
      "coming-soon.html",
    "Linear Algebra":
      "coming-soon.html",
    "Programming Tools for Mathematics":
      "coming-soon.html",
    "Design and Analysis of Algorithms":
      "https://drive.google.com/drive/folders/1Ty7qvCZsYghf4x9aQKev_a2oukkdra8E",
    "Understanding Human Values":
      "https://drive.google.com/drive/folders/1kqH7SAEvLtVpkUqsE49iOjCyVmndyQjn?usp=drive_link",

    
    // keep adding subjects with their PYQ links...
  };

  const renderSubjectOptions = (
    subject,
    branch,
    year,
    semester,
    addToHistory = true
  ) => {
    setActiveNav("resources-link");
    if (addToHistory) {
      history.pushState(
        {
          page: "options",
          subject: subject,
          branch: branch,
          year: year,
          semester: semester,
        },
        "",
        `#${subject.replace(/ /g, "-")}`
      );
    }

    const notesLink = subjectLinks[subject] || "coming-soon.html";
    const pyqLink = pyqLinks[subject] || "coming-soon.html";
    const notesSoon = notesLink === "coming-soon.html" || notesLink === "#";
    const pyqSoon = pyqLink === "coming-soon.html" || pyqLink === "#";

    const breadcrumbHtml = branch && year && semester
      ? `<div class="breadcrumb-bar">
           <span class="breadcrumb-link" id="bc-resources">Resources</span>
           <i class="fas fa-chevron-right breadcrumb-sep"></i>
           <span class="breadcrumb-link" id="bc-branch">${branches[branch]?.name || branch}</span>
           <i class="fas fa-chevron-right breadcrumb-sep"></i>
           <span class="breadcrumb-link" id="bc-subjects">${semester}</span>
           <i class="fas fa-chevron-right breadcrumb-sep"></i>
           <span class="breadcrumb-current">${subject}</span>
         </div>`
      : "";

    const pinned = isSubjectPinned(subject, branch, year, semester);
    dynamicContent.innerHTML = `
    <section class="subject-options-section section section-animate">
      ${breadcrumbHtml}
      <h2>${escapeHtml(subject)}</h2>
      <p class="section-subtitle">Choose what you would like to open for this subject.</p>
      <div class="notes-and-pyq-container">
        <a href="${notesLink}" target="_blank" class="resource-option-card notes-option">
          <div class="resource-option-icon"><i class="fas fa-book-open"></i></div>
          <h3>Notes &amp; Material</h3>
          <p>Lecture notes, slides, and curated study guides</p>
          <span class="resource-pill ${notesSoon ? "soon" : ""}">${notesSoon ? "Coming Soon" : "Open Drive ↗"}</span>
        </a>
        <a href="${pyqLink}" target="_blank" class="resource-option-card pyq-option">
          <div class="resource-option-icon"><i class="fas fa-file-alt"></i></div>
          <h3>Previous Year Papers</h3>
          <p>Mid-term and end-term question papers</p>
          <span class="resource-pill ${pyqSoon ? "soon" : ""}">${pyqSoon ? "Coming Soon" : "Open Drive ↗"}</span>
        </a>
      </div>
      <div class="action-row">
        <button class="game-back-btn ${pinned ? "btn-accent-pill" : ""}" id="pin-subject-option-btn">
          <i class="fas fa-thumbtack"></i> ${pinned ? "Pinned to Home" : "Pin Subject"}
        </button>
        <button class="game-back-btn" id="back-to-subjects" 
                data-branch="${branch || ""}" data-year="${year || ""}" data-semester="${semester || ""}">
          <i class="fas fa-arrow-left"></i> ${branch ? "Back to Subjects" : "Back to Resources"} 
        </button>
      </div>
    </section>
  `;

    document.getElementById("pin-subject-option-btn")?.addEventListener("click", (e) => {
      const btn = e.currentTarget;
      const nowPinned = togglePinSubject({ subject, branch, year, semester });
      btn.classList.toggle("btn-accent-pill", nowPinned);
      btn.innerHTML = `<i class="fas fa-thumbtack"></i> ${nowPinned ? "Pinned to Home" : "Pin Subject"}`;
    });

    document.getElementById("bc-resources")?.addEventListener("click", () => renderResources());
    document.getElementById("bc-branch")?.addEventListener("click", () => renderBranchYears(branch));
    document.getElementById("bc-subjects")?.addEventListener("click", () => renderSemesterSubjects(branch, year, semester));

    const backBtn = document.getElementById("back-to-subjects");
    backBtn.addEventListener("click", () => {
      if (branch && year && semester) {
        renderSemesterSubjects(branch, year, semester);
      } else {
        renderResources();
      }
    });
  };

  // const renderUnitSelection = (subject, type, branch, year, semester) => {
  //   dynamicContent.innerHTML = `
  //                   <section class="unit-selection-section section">
  //                       <h2>${subject} - ${type.toUpperCase()}</h2>
  //                       <div class="unit-list">
  //                           <ul>
  //                               <li class="card" data-unit="1" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-1</li>
  //                               <li class="card" data-unit="2" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-2</li>
  //                               <li class="card" data-unit="3" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-3</li>
  //                               <li class="card" data-unit="4" data-subject="${subject}" data-type="${type}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Unit-4</li>
  //                           </ul>
  //                       </div>
  //                       <button class="game-back-btn" id="back-to-subject-options" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Back to Options</button>
  //                   </section>
  //               `;
  // };

  // const renderPyqSelection = (subject, branch, year, semester) => {
  //   dynamicContent.innerHTML = `
  //                   <section class="pyq-selection-section section">
  //                       <h2>${subject} - PYQ</h2>
  //                       <div class="pyq-options-container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
  //                           <div class="card mid-sem-option" data-type="pyq" data-term="mid" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}" style="padding: 2rem; font-size: 1.5rem;">
  //                               Mid-Sem
  //                           </div>
  //                           <div class="card end-sem-option" data-type="pyq" data-term="end" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}" style="padding: 2rem; font-size: 1.5rem;">
  //                               End-Sem
  //                           </div>
  //                       </div>
  //                       <button class="game-back-btn" id="back-to-subject-options" data-subject="${subject}" data-branch="${branch}" data-year="${year}" data-semester="${semester}">Back to Options</button>
  //                   </section>
  //               `;
  // };

  const renderPyqViewer = (subject, term, addToHistory = true) => {
    if (addToHistory) {
      history.pushState(
        { page: "pyq-view", subject: subject, term: term },
        "",
        `#pyq/${subject.replace(/ /g, "-")}/${term}`
      );
    }
    // ... leave the rest of the function exactly as it is ...
    const notesContent = `
    <h2>${subject} - PYQs</h2>
    <div class="card">
      <h3>Previous Year Questions</h3>
      <p>This is a placeholder for the PYQs. Replace this with Google Drive links per subject.</p>
      <a href="https://drive.google.com/drive/folders/your_subject_pyq_link" target="_blank">View PYQs</a>
    </div>
  `;

    dynamicContent.innerHTML = `
    <section class="notes-viewer section">
      ${notesContent}
      <button class="game-back-btn" id="back-to-subject-options" 
              data-subject="${subject}">Back to Options</button>
    </section>
  `;
  };

  const renderUnitViewer = (subject, type, unit) => {
    const notesContent = `
                    <h2>${subject} - ${type.toUpperCase()} | Unit ${unit}</h2>
                    <div class="card">
                        <h3>Example Content for Unit ${unit}</h3>
                        <p>This is a placeholder for the notes and resources. In a real-world application, this content would be fetched dynamically from a database. This is a dummy example to show how the notes would be displayed.</p>
                        <p>This section can include text, images, and other media relevant to the unit.</p>
                        <a href="https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf" target="_blank">View as PDF</a>
                    </div>
                `;
    dynamicContent.innerHTML = `
                    <section class="notes-viewer section">
                        ${notesContent}
                         <button class="game-back-btn" id="back-to-unit-selection" data-subject="${subject}" data-type="${type}">Back to Units</button>
                    </section>
                `;
  };

  // Helper functions for games and notes
  const loadNotes = () => {
    const notesArea = document.getElementById("notes-area");
    const saveNoteBtn = document.getElementById("save-note-btn");
    const savePdfBtn = document.getElementById("save-pdf-btn");
    const savedNotesContainer = document.getElementById("saved-notes-container");
    if (!notesArea || !savedNotesContainer) return;

    const sectionEl = notesArea.closest(".quick-notes-section");
    if (sectionEl && !document.getElementById("notes-search")) {
      const searchWrap = document.createElement("div");
      searchWrap.className = "notes-search-wrap";
      searchWrap.innerHTML = `<i class="fas fa-search"></i><input type="text" id="notes-search" placeholder="Search saved notes..." />`;
      savedNotesContainer.parentNode.insertBefore(searchWrap, savedNotesContainer);
    }

    const notesSearchInput = document.getElementById("notes-search");

    const getStoredNotes = () => {
      try {
        return JSON.parse(localStorage.getItem("igdtuw_saved_notes") || "[]");
      } catch {
        return [];
      }
    };

    const setStoredNotes = (notes) => {
      localStorage.setItem("igdtuw_saved_notes", JSON.stringify(notes));
    };

    let editingIndex = null;

    const renderNotesList = () => {
      const savedNotes = getStoredNotes();
      const query = (notesSearchInput?.value || "").toLowerCase().trim();

      const indexed = savedNotes
        .map((note, idx) => ({ note, idx }))
        .filter(({ note }) => !query || note.text.toLowerCase().includes(query))
        .sort((a, b) => {
          const pinDiff = (b.note.pinned ? 1 : 0) - (a.note.pinned ? 1 : 0);
          if (pinDiff !== 0) return pinDiff;
          return new Date(b.note.date) - new Date(a.note.date);
        });

      savedNotesContainer.innerHTML = "";
      if (savedNotes.length === 0) {
        savedNotesContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:0.88rem; margin:0.5rem 0;">No saved notes yet. Write something above and click Save Note.</p>`;
        return;
      }
      if (indexed.length === 0) {
        savedNotesContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); font-size:0.88rem; margin:0.5rem 0;">No notes match "${escapeHtml(query)}".</p>`;
        return;
      }

      indexed.forEach(({ note, idx }) => {
        const noteElement = document.createElement("div");
        noteElement.className = `saved-note ${note.pinned ? "pinned" : ""}`;

        if (editingIndex === idx) {
          noteElement.innerHTML = `
            <div style="flex:1;">
              <textarea class="note-edit-textarea" id="edit-note-input-${idx}">${escapeHtml(note.text)}</textarea>
              <div class="note-edit-actions">
                <button type="button" class="note-mini-btn save" data-save-edit="${idx}">Save</button>
                <button type="button" class="note-mini-btn" data-cancel-edit="${idx}">Cancel</button>
              </div>
            </div>
          `;
        } else {
          noteElement.innerHTML = `
            <div style="flex:1; min-width:0;">
              ${note.pinned ? `<div class="note-pinned-tag"><i class="fas fa-thumbtack"></i> Pinned</div>` : ""}
              <p>${escapeHtml(note.text)}</p>
              <div class="note-date">${new Date(note.date).toLocaleString()}</div>
            </div>
            <div class="note-actions">
              <button type="button" class="note-action-btn ${note.pinned ? "pinned" : ""}" data-pin-note="${idx}" title="${note.pinned ? "Unpin note" : "Pin note"}">
                <i class="fas fa-thumbtack"></i>
              </button>
              <button type="button" class="note-action-btn" data-edit-note="${idx}" title="Edit note">
                <i class="fas fa-pen"></i>
              </button>
              <button type="button" class="remove-note-btn" data-index="${idx}" title="Delete note">
                <i class="fas fa-trash-alt"></i>
              </button>
            </div>
          `;
        }
        savedNotesContainer.appendChild(noteElement);
      });

      savedNotesContainer.querySelectorAll("[data-pin-note]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.pinNote, 10);
          const notes = getStoredNotes();
          if (notes[i]) {
            notes[i].pinned = !notes[i].pinned;
            setStoredNotes(notes);
            renderNotesList();
          }
        });
      });

      savedNotesContainer.querySelectorAll("[data-edit-note]").forEach((btn) => {
        btn.addEventListener("click", () => {
          editingIndex = parseInt(btn.dataset.editNote, 10);
          renderNotesList();
        });
      });

      savedNotesContainer.querySelectorAll("[data-save-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.saveEdit, 10);
          const editBox = document.getElementById(`edit-note-input-${i}`);
          const updatedText = editBox?.value.trim();
          if (updatedText) {
            const notes = getStoredNotes();
            if (notes[i]) {
              notes[i].text = updatedText;
              notes[i].date = new Date().toISOString();
              setStoredNotes(notes);
            }
          }
          editingIndex = null;
          renderNotesList();
        });
      });

      savedNotesContainer.querySelectorAll("[data-cancel-edit]").forEach((btn) => {
        btn.addEventListener("click", () => {
          editingIndex = null;
          renderNotesList();
        });
      });

      savedNotesContainer.querySelectorAll(".remove-note-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.index, 10);
          const notes = getStoredNotes();
          notes.splice(i, 1);
          setStoredNotes(notes);
          if (editingIndex === i) editingIndex = null;
          renderNotesList();
        });
      });
    };

    if (saveNoteBtn) {
      saveNoteBtn.onclick = () => {
        const noteContent = notesArea.value.trim();
        if (noteContent) {
          const notes = getStoredNotes();
          notes.push({
            text: noteContent,
            date: new Date().toISOString(),
            pinned: false,
          });
          setStoredNotes(notes);
          notesArea.value = "";
          renderNotesList();
        }
      };
    }

    if (savePdfBtn) {
      savePdfBtn.onclick = () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        const typedContent = notesArea.value.trim();
        const notes = getStoredNotes();
        const exportText = typedContent || notes.map((n) => `• ${n.text}`).join("\n\n");
        if (exportText) {
          const lines = doc.splitTextToSize(exportText, 180);
          doc.text(lines, 15, 15);
          doc.save("my-notes.pdf");
        } else {
          alert("Please write or save some notes to export as PDF.");
        }
      };
    }

    if (notesSearchInput) {
      notesSearchInput.oninput = renderNotesList;
    }

    renderNotesList();
  };

  const setupCalculator = () => {
    const tableBody = document.getElementById("subjects-table-body");
    const addSubjectBtn = document.getElementById("add-subject-btn");
    const calculateBtn = document.getElementById("calculate-btn");
    const saveSubjectsBtn = document.getElementById("save-subjects-btn");
    const clearSubjectsBtn = document.getElementById("clear-subjects-btn");
    const saveStatusDiv = document.getElementById("cgpa-save-status");
    const cgpaResultDiv = document.getElementById("cgpa-result");
    const semesterSelect = document.getElementById("semester-select");

    const showCalcBanner = (msg, type = "info") => {
      if (!saveStatusDiv) return;
      saveStatusDiv.innerHTML = `<div class="calc-status-banner ${type}">${msg}</div>`;
      setTimeout(() => {
        if (saveStatusDiv) saveStatusDiv.innerHTML = "";
      }, 3000);
    };

    const semesters = Array.from({ length: 8 }, (_, i) => `Semester ${i + 1}`);
    semesters.forEach((sem) => {
      const option = document.createElement("option");
      option.value = sem;
      option.textContent = sem;
      semesterSelect.appendChild(option);
    });

    let currentSemester = semesterSelect.value;

    const loadSubjects = (semester) => {
      const savedSubjects = JSON.parse(
        localStorage.getItem(`cgpa_${semester}`) || "[]"
      );
      tableBody.innerHTML = "";
      cgpaResultDiv.innerHTML = "";
      if (savedSubjects.length > 0) {
        savedSubjects.forEach((sub) =>
          addSubjectRow(sub.name, sub.credits, sub.marks)
        );
      } else {
        addSubjectRow();
      }
    };

    const saveSubjects = () => {
      const rows = document.querySelectorAll("#subjects-table-body tr");
      const subjectsToSave = [];
      rows.forEach((row) => {
        const subjectName = row.querySelector('input[type="text"]').value;
        const credits = row.querySelector(".credits-input").value;
        const marks = row.querySelector(".marks-input").value;
        subjectsToSave.push({
          name: subjectName,
          credits: credits,
          marks: marks,
        });
      });
      localStorage.setItem(
        `cgpa_${currentSemester}`,
        JSON.stringify(subjectsToSave)
      );
      showCalcBanner(`${currentSemester} subjects saved locally!`, "success");
    };

    semesterSelect.addEventListener("change", (e) => {
      currentSemester = e.target.value;
      loadSubjects(currentSemester);
    });

    loadSubjects(currentSemester);

    addSubjectBtn.addEventListener("click", () => {
      addSubjectRow();
    });

    clearSubjectsBtn?.addEventListener("click", () => {
      tableBody.innerHTML = "";
      addSubjectRow();
      cgpaResultDiv.innerHTML = "";
      localStorage.removeItem(`cgpa_${currentSemester}`);
      showCalcBanner(`Cleared ${currentSemester} rows.`, "info");
    });

    calculateBtn.addEventListener("click", () => {
      const rows = document.querySelectorAll("#subjects-table-body tr");
      let totalCredits = 0;
      let totalGradePoints = 0;
      let isValid = true;

      for (const row of rows) {
        const creditsInput = row.querySelector(".credits-input");
        const marksInput = row.querySelector(".marks-input");

        const credits = parseFloat(creditsInput.value);
        const marks = parseFloat(marksInput.value);

        if (
          isNaN(credits) ||
          isNaN(marks) ||
          credits < 0 ||
          marks < 0 ||
          marks > 100
        ) {
          isValid = false;
          showCalcBanner("Please enter valid numbers for credits and marks (0–100).", "warning");
          break;
        }

        const gpaPoint = getGpaPoint(marks);
        totalCredits += credits;
        totalGradePoints += credits * gpaPoint;
      }

      if (isValid && totalCredits > 0) {
        const cgpa = totalGradePoints / totalCredits;
        let gradeLabel = "Keep Pushing";
        if (cgpa >= 9.3) gradeLabel = "A+ Outstanding";
        else if (cgpa >= 8.5) gradeLabel = "A Excellent";
        else if (cgpa >= 7.7) gradeLabel = "B+ Very Good";
        else if (cgpa >= 6.9) gradeLabel = "B Good";
        else if (cgpa >= 6.1) gradeLabel = "C+ Above Average";
        else if (cgpa >= 5.3) gradeLabel = "C Average";
        else if (cgpa >= 4.5) gradeLabel = "D Pass";

        cgpaResultDiv.innerHTML = `
          <div class="cgpa-result-card">
            <span class="cgpa-result-label">${currentSemester} SGPA / CGPA</span>
            <span class="cgpa-result-score">${cgpa.toFixed(2)}</span>
            <span class="cgpa-result-meta">${gradeLabel} &bull; ${totalCredits} Total Credits</span>
          </div>`;
      } else if (isValid) {
        cgpaResultDiv.innerHTML = `<div class="calc-status-banner warning">Please add at least one subject with credits &gt; 0 to calculate.</div>`;
      } else {
        cgpaResultDiv.innerHTML = "";
      }
    });

    saveSubjectsBtn.addEventListener("click", saveSubjects);
  };

  const getGradeMeta = (marks) => {
    const m = parseFloat(marks);
    if (isNaN(m) || m < 0 || m > 100) return { label: "—", cls: "" };
    if (m >= 93) return { label: "A+ (10)", cls: "high" };
    if (m >= 85) return { label: "A (9)", cls: "high" };
    if (m >= 77) return { label: "B+ (8)", cls: "mid" };
    if (m >= 69) return { label: "B (7)", cls: "mid" };
    if (m >= 61) return { label: "C+ (6)", cls: "low" };
    if (m >= 53) return { label: "C (5)", cls: "low" };
    if (m >= 45) return { label: "D (4)", cls: "low" };
    return { label: "F (0)", cls: "fail" };
  };

  const addSubjectRow = (name = "", credits = 0, marks = 0) => {
    const tableBody = document.getElementById("subjects-table-body");
    const row = document.createElement("tr");
    const meta = getGradeMeta(marks);
    row.innerHTML = `
                    <td><input type="text" value="${name}" placeholder="Subject Name"></td>
                    <td><input type="number" class="credits-input" value="${credits}" min="0" step="0.5"></td>
                    <td><input type="number" class="marks-input" value="${marks}" min="0" max="100"></td>
                    <td><span class="live-grade-badge ${meta.cls}">${meta.label}</span></td>
                    <td><button class="remove-subject-btn" title="Remove subject"><i class="fas fa-trash-alt"></i></button></td>
                `;
    tableBody.appendChild(row);

    const marksInput = row.querySelector(".marks-input");
    const gradeBadge = row.querySelector(".live-grade-badge");
    marksInput.addEventListener("input", () => {
      const updated = getGradeMeta(marksInput.value);
      gradeBadge.textContent = updated.label;
      gradeBadge.className = `live-grade-badge ${updated.cls}`;
    });

    row.querySelector(".remove-subject-btn").addEventListener("click", (e) => {
      e.target.closest("tr").remove();
    });
  };

  const getGpaPoint = (marks) => {
    if (marks >= 93) return 10;
    else if (marks >= 85) return 9;
    else if (marks >= 77) return 8;
    else if (marks >= 69) return 7;
    else if (marks >= 61) return 6;
    else if (marks >= 53) return 5;
    else if (marks >= 45) return 4;
    else return 0;
  };
  // --- Roadmap Data (Updated with PDFs & New Fields) ---
  const roadmapData = {
    fullstack: {
      title: "Full Stack Development",
      icon: "fas fa-layer-group",
      pdf: "https://roadmap.sh/pdfs/roadmaps/full-stack.pdf", // REPLACE THIS
    },
    appdev: {
      title: "App Development",
      icon: "fas fa-mobile-alt",
      pdf: "https://roadmap.sh/pdfs/roadmaps/android.pdf", // REPLACE THIS
    },
    arvr: {
      title: "AR / VR",
      icon: "fas fa-vr-cardboard",
      pdf: "https://github.com/Priyanshu-CODERX/extended-reality-roadmap", // REPLACE THIS
    },
    dsa: {
      title: "DSA & CP",
      icon: "fas fa-brain",
      pdf: "https://roadmap.sh/r/embed?id=674df7fb5039431075164c67", // REPLACE THIS
    },
    aiml: {
      title: "Machine Learning",
      icon: "fas fa-robot",
      pdf: "https://roadmap.sh/r/ml-engineer-3dqvu", // REPLACE THIS
    },
    "data-science": {
      title: "Data Science",
      icon: "fas fa-chart-pie",
      pdf: "https://roadmap.sh/pdfs/roadmaps/ai-data-scientist.pdf", // REPLACE THIS
    },
  };
  const societiesData = [
    // --- TECHNICAL ---
    {
      name: "TechNeeds",
      category: "Technical",
      type: "Tech Community",
      desc: "A vibrant community for tech enthusiasts offering resources, hackathons, and expert sessions to foster innovation.",
      link: "https://www.instagram.com/techneeds_igdtuw_/",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/Tech_needs_image_f83gtz.jpg",
    },
    {
      name: "Lean In IGDTUW",
      category: "Technical",
      type: "Mentorship",
      desc: "A thriving community fostering collaboration and sisterhood through mentorship circles and expert-led sessions.",
      link: "https://www.instagram.com/leanin.igdtuw/",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/lean_in_igdtuw_logo_crtjw2.jpg",
    },
    {
      name: "AWS Cloud Club",
      category: "Technical",
      type: "Cloud Computing",
      desc: "Student-driven community deepening understanding of Amazon Web Services through events and industry connections.",
      link: "https://www.instagram.com/awscloudclubigdtuw/",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330494/Aws_cloud_zxqfdl.jpg",
    },
    {
      name: "Minerva",
      category: "Technical",
      type: "Tech Forum",
      desc: "A technical forum where alumni and professionals share expertise in Web Dev, AR/VR, and Robotics.",
      link: "https://www.instagram.com/minerva.igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330562/fad42caf-5e74-4b72-854b-07045dbc8f66.png",
    },
    {
      name: "AI Club",
      category: "Technical",
      type: "Artificial Intelligence",
      desc: "Collaborative space for AI/ML enthusiasts to delve into technologies via workshops and hackathons.",
      link: "https://www.instagram.com/aiclubigdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330610/7c27a5cc-873c-488f-a49c-e3180538c87b.png",
    },
    {
      name: "GDG IGDTUW",
      category: "Technical",
      type: "Development",
      desc: "Google Developer Student Club focusing on Android, Flutter, and Cloud skills to solve real-world problems.",
      link: "https://www.instagram.com/gdg_igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330705/6abd3bc5-6f0e-4de2-b980-8307235ab70d.png",
    },
    {
      name: "AssetMerkle",
      category: "Technical",
      type: "Web3 & Blockchain",
      desc: "Student-led Web3 community hosting hackathons and hands-on learning in a pressure-free environment.",
      link: "https://www.instagram.com/assetmerkle.igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330784/de617b45-be88-4826-bc4d-dbf80e64da98.png",
    },
    {
      name: "IEEE IGDTUW",
      category: "Technical",
      type: "Professional Body",
      desc: "Empowering women in technical roles and driving social impact through the Sparsh Outreach Program.",
      link: "https://www.instagram.com/ieeeigdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330853/2ca9f831-d377-4bb1-80d8-cb2977662c9b.png",
    },
    {
      name: "Microsoft Student Chapter",
      category: "Technical",
      type: "Technical",
      desc: "The go-to community for guidance in Engineering, Web Dev, AR/VR, and Data Analytics.",
      link: "https://www.instagram.com/msc.igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330908/f3c29829-4697-4ee0-ae03-79b2be80a1e8.png",
    },
    {
      name: "Nirvana",
      category: "Technical",
      type: "Design",
      desc: "A unique platform to explore UI/UX, graphic design, and branding with mentorship and competitions.",
      link: "https://www.instagram.com/designclubigdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764330973/aae5c8e2-6301-444a-ad2a-3e0ebb902cc9.png",
    },

    // --- CULTURAL ---
    {
      name: "Taarangana",
      category: "Cultural",
      type: "Cultural Fest",
      desc: "The annual cultural fest of IGDTUW, bringing together music, art, dance, and grand celebrations.",
      link: "https://www.instagram.com/taarangana/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331042/f03b1487-8ba8-45d4-93ae-e0ec840ec9a9.png",
    },
    {
      name: "Tarannum",
      category: "Cultural",
      type: "Music Society",
      desc: "Vibrant platform for exploring musical talents across genres like classical, semi-classical, and a capella.",
      link: "https://www.instagram.com/tarannum.igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331130/8bca0b91-0982-4194-85fe-bc322c69dfe9.png",
    },
    {
      name: "Hypnotics",
      category: "Cultural",
      type: "Dance Society",
      desc: "The Western Dance Society renowned for its charm, talent, and excellence in Waacking, Locking, and Hip-hop.",
      link: "https://www.instagram.com/hypnotics_igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331187/1108bd98-b61d-4780-ad47-578f36c33b29.png",
    },
    {
      name: "Rahnuma",
      category: "Cultural",
      type: "Dramatics",
      desc: "The dramatics society known for street plays and stage productions that drive social change.",
      link: "https://www.instagram.com/rahnuma_igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331276/ddfbce9a-38bc-4302-a4b2-962c17eb2f11.png",
    },
    {
      name: "Zena",
      category: "Cultural",
      type: "Fashion Society",
      desc: "Where creativity meets the runway. Zena challenges stereotypes and celebrates diversity in fashion.",
      link: "https://www.instagram.com/zena.igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331329/76e92632-6530-4464-9194-298228a5c5a9.png",
    },

    // --- MEDIA & CREATIVE ---
    {
      name: "Prekshya",
      category: "Media",
      type: "Photography",
      desc: "Capturing the essence of university life through photowalks, workshops, and creative coverage.",
      link: "https://www.instagram.com/prekshya_igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331387/75511677-c07f-440e-af83-5586a57bd0ec.png",
    },

    // --- LITERARY & OTHERS ---
    {
      name: "Finivesta",
      category: "Literary",
      type: "Finance",
      desc: "Cultivating a community passionate about financial literacy, ethical practices, and the world of economy.",
      link: "https://www.instagram.com/finivesta_igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331452/0fe58a36-1e3c-4da9-a778-be0f5af07e65.png",
    },
    {
      name: "Synergy",
      category: "Sports",
      type: "Sports Club",
      desc: "The official Sports Club of IGDTUW, promoting physical fitness, team spirit, and athletic excellence.",
      link: "https://www.instagram.com/synergy_igdtuw/?hl=en",
      image:
        "https://res.cloudinary.com/dz69xznw7/image/upload/v1764331506/1ff51e81-d878-4f15-83ba-5df3c0a97762.png",
    },
  ];

  // --- 2. Render Societies Function (Sorted List) ---
  const renderSocieties = (addToHistory = true) => {
    setActiveNav("societies-link");
    if (addToHistory) {
      history.pushState({ page: "societies" }, "", "#societies");
    }

    const sortOrder = ["Technical", "Cultural", "Media", "Literary", "Sports"];
    const sortedSocieties = [...societiesData].sort((a, b) => {
      return sortOrder.indexOf(a.category) - sortOrder.indexOf(b.category);
    });

    const categoryCounts = sortOrder.reduce((acc, cat) => {
      acc[cat] = sortedSocieties.filter((s) => s.category === cat).length;
      return acc;
    }, {});

    const societyCardsHtml = sortedSocieties
      .map(
        (soc) => `
    <div class="society-card" data-category="${soc.category}">
        <span class="society-category-badge">${soc.category}</span>
        <img src="${soc.image}" alt="${soc.name}" class="society-logo">
        <h3>${soc.name}</h3>
        <span class="society-type">${soc.type}</span>
        <p>${soc.desc}</p>
        <a href="${soc.link}" target="_blank" class="society-link-btn">
            <i class="fab fa-instagram"></i> Visit Page
        </a>
    </div>
  `
      )
      .join("");

    dynamicContent.innerHTML = `
    <section class="section section-animate">
        <h2>Student Societies</h2>
        <p class="section-subtitle">Discover IGDTUW's technical, cultural, creative, literary, and sports communities.</p>
        
        <div id="search-container" style="margin-bottom: 1.25rem;">
            <div class="search-input-wrap">
                <i class="fas fa-search"></i>
                <input type="text" id="society-search-bar" placeholder="Search societies by name, domain, or keyword...">
            </div>
        </div>

        <div class="category-filters" id="society-category-filters">
            <button type="button" class="filter-pill active" data-filter="All">All (${sortedSocieties.length})</button>
            ${sortOrder
              .map(
                (cat) =>
                  `<button type="button" class="filter-pill" data-filter="${cat}">${cat} (${categoryCounts[cat]})</button>`
              )
              .join("")}
        </div>

        <div class="societies-toolbar-meta" id="societies-count-meta">
            Showing all ${sortedSocieties.length} societies
        </div>
        
        <div class="societies-container" id="societies-grid">
            ${societyCardsHtml}
            <div class="societies-empty-state" id="societies-empty" style="display: none;">
                <i class="fas fa-search"></i>
                <p style="margin: 0 0 0.9rem 0;">No societies matched your search or filter.</p>
                <button type="button" class="filter-pill active" id="reset-society-filters">Reset Filters</button>
            </div>
        </div>
    </section>
  `;

    let activeCategory = "All";
    const searchInput = document.getElementById("society-search-bar");
    const countMeta = document.getElementById("societies-count-meta");
    const emptyState = document.getElementById("societies-empty");

    const filterSocieties = () => {
      const term = searchInput.value.toLowerCase().trim();
      let visibleCount = 0;

      document.querySelectorAll(".society-card").forEach((card) => {
        const name = card.querySelector("h3").textContent.toLowerCase();
        const type = card.querySelector(".society-type").textContent.toLowerCase();
        const desc = card.querySelector("p").textContent.toLowerCase();
        const category = card.dataset.category;
        const matchesSearch = !term || name.includes(term) || type.includes(term) || desc.includes(term);
        const matchesCat = activeCategory === "All" || category === activeCategory;
        const show = matchesSearch && matchesCat;
        card.style.display = show ? "flex" : "none";
        if (show) visibleCount++;
      });

      if (countMeta) {
        countMeta.textContent =
          activeCategory === "All" && !term
            ? `Showing all ${sortedSocieties.length} societies`
            : `Showing ${visibleCount} of ${sortedSocieties.length} societies`;
      }
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? "block" : "none";
      }
    };

    searchInput.addEventListener("input", filterSocieties);
    document.querySelectorAll("#society-category-filters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("#society-category-filters .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        activeCategory = pill.dataset.filter;
        filterSocieties();
      });
    });

    document.getElementById("reset-society-filters")?.addEventListener("click", () => {
      searchInput.value = "";
      activeCategory = "All";
      document.querySelectorAll("#society-category-filters .filter-pill").forEach((p) => {
        p.classList.toggle("active", p.dataset.filter === "All");
      });
      filterSocieties();
    });
  };
  // Game Logic
  const renderGames = (addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) history.pushState({ page: "games" }, "", "#games");
    dynamicContent.innerHTML = `
                    <section class="games-section section section-animate">
                        <h2>Study Break Games</h2>
                        <div class="games-container">
                            <div class="game-card" data-game="tic-tac-toe">
                                <i class="fas fa-times-circle"></i>
                                <span>Tic-Tac-Toe</span>
                            </div>
                            <div class="game-card" data-game="memory">
                                <i class="fas fa-brain"></i>
                                <span>Memory</span>
                            </div>
                            <div class="game-card" data-game="puzzle">
                                <i class="fas fa-puzzle-piece"></i>
                                <span>Puzzle</span>
                            </div>
                            <div class="game-card" data-game="pong">
                                <i class="fas fa-table-tennis"></i>
                                <span>Pong</span>
                            </div>
                            <div class="game-card" data-game="coding">
                                <i class="fas fa-code"></i>
                                <span>Mini Coding Games</span>
                            </div>
                        </div>
                    </section>
                `;
  };

  const renderTicTacToe = (addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) {
      history.pushState({ page: "tictactoe" }, "", "#game/tictactoe");
    }
    dynamicContent.innerHTML = `
                    <section class="game-section section section-animate">
                        <h2>Tic-Tac-Toe</h2>
                        <div class="game-container">
                            <div class="game-board" id="tictactoe-board">
                                ${Array(9)
                                  .fill()
                                  .map(
                                    (_, i) =>
                                      `<div class="game-cell" data-index="${i}"></div>`
                                  )
                                  .join("")}
                            </div>
                            <div class="game-message" id="tictactoe-message">Player X's turn</div>
                            <button class="game-reset-btn" id="tictactoe-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;
    let board = ["", "", "", "", "", "", "", "", ""];
    let currentPlayer = "X";
    let isGameActive = true;
    const messageEl = document.getElementById("tictactoe-message");
    const cells = document.querySelectorAll("#tictactoe-board .game-cell");
    const winningConditions = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    const handleCellClick = (e) => {
      const cell = e.target;
      const index = cell.dataset.index;
      if (board[index] !== "" || !isGameActive) return;
      board[index] = currentPlayer;
      cell.innerHTML = currentPlayer;
      cell.style.color = currentPlayer === "X" ? "#4b89dc" : "#d63384";
      checkResult();
    };

    const checkResult = () => {
      let roundWon = false;
      for (let i = 0; i <= 7; i++) {
        const winCondition = winningConditions[i];
        let a = board[winCondition[0]];
        let b = board[winCondition[1]];
        let c = board[winCondition[2]];
        if (a === "" || b === "" || c === "") continue;
        if (a === b && b === c) {
          roundWon = true;
          break;
        }
      }

      if (roundWon) {
        messageEl.innerHTML = `Player ${currentPlayer} has won!`;
        isGameActive = false;
        return;
      }
      if (!board.includes("")) {
        messageEl.innerHTML = `Game ended in a draw!`;
        isGameActive = false;
        return;
      }
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      messageEl.innerHTML = `Player ${currentPlayer}'s turn`;
    };

    document.getElementById("tictactoe-reset").addEventListener("click", () => {
      board = ["", "", "", "", "", "", "", "", ""];
      isGameActive = true;
      currentPlayer = "X";
      messageEl.innerHTML = `Player X's turn`;
      cells.forEach((cell) => (cell.innerHTML = ""));
    });

    cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
  };

  const renderMemoryGame = (addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) {
      history.pushState({ page: "memory" }, "", "#game/memory");
    }
    dynamicContent.innerHTML = `
                    <section class="game-section section section-animate">
                        <h2>Memory Game</h2>
                        <div class="game-container">
                            <div class="memory-grid" id="memory-grid"></div>
                            <div class="game-message" id="memory-message">Find the matching pairs!</div>
                            <button class="game-reset-btn" id="memory-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;
    const pairs = ["A", "B", "C", "D", "E", "F", "G", "H"];
    const gameCards = [...pairs, ...pairs];
    let shuffledCards = gameCards.sort(() => 0.5 - Math.random());
    let firstCard = null;
    let secondCard = null;
    let lockBoard = true;
    let matchesFound = 0;
    const grid = document.getElementById("memory-grid");
    const messageEl = document.getElementById("memory-message");

    shuffledCards.forEach((value) => {
      const cardElement = document.createElement("div");
      cardElement.classList.add("memory-card", "flipped");
      cardElement.innerHTML = `<div class="back" style="background-color: #d63384;"></div><div class="front">${value}</div>`;
      grid.appendChild(cardElement);
    });

    setTimeout(() => {
      document
        .querySelectorAll(".memory-card")
        .forEach((card) => card.classList.remove("flipped"));
      lockBoard = false;
      messageEl.textContent = "Start playing!";
    }, 2000);

    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".memory-card");
      if (!card || lockBoard) return;
      card.classList.add("flipped");

      if (!firstCard) {
        firstCard = card;
        return;
      }
      secondCard = card;
      checkForMatch();
    });

    function checkForMatch() {
      lockBoard = true;
      const isMatch =
        firstCard.querySelector(".front").textContent ===
        secondCard.querySelector(".front").textContent;
      if (isMatch) {
        disableCards();
      } else {
        unflipCards();
      }
    }

    function disableCards() {
      firstCard.classList.add("matched");
      secondCard.classList.add("matched");
      firstCard = null;
      secondCard = null;
      lockBoard = false;
      matchesFound++;
      if (matchesFound === gameCards.length / 2) {
        messageEl.textContent = "You won! You found all the pairs!";
      }
    }

    function unflipCards() {
      setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        firstCard = null;
        secondCard = null;
        lockBoard = false;
      }, 1000);
    }

    document
      .getElementById("memory-reset")
      .addEventListener("click", renderMemoryGame);
  };

  const renderPuzzleGame = (addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) {
      history.pushState({ page: "puzzle" }, "", "#game/puzzle");
    }
    dynamicContent.innerHTML = `
                    <section class="game-section section section-animate">
                        <h2>Puzzle Game</h2>
                        <div class="game-container">
                            <div class="puzzle-board" id="puzzle-board"></div>
                            <div class="game-message" id="puzzle-message">Arrange the tiles in the correct order!</div>
                            <button class="game-reset-btn" id="puzzle-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;
    const board = document.getElementById("puzzle-board");
    const messageEl = document.getElementById("puzzle-message");
    let puzzle = [1, 2, 3, 4, 5, 6, 7, 8, 0];
    let emptyIndex = 8;

    function drawBoard() {
      board.innerHTML = "";
      puzzle.forEach((num, index) => {
        const cell = document.createElement("div");
        cell.classList.add("puzzle-cell");
        if (num === 0) {
          cell.classList.add("empty");
          emptyIndex = index;
        } else {
          cell.textContent = num;
          cell.addEventListener("click", () => moveTile(index));
        }
        board.appendChild(cell);
      });
    }

    function isSolvable(arr) {
      let inversions = 0;
      for (let i = 0; i < arr.length - 1; i++) {
        for (let j = i + 1; j < arr.length; j++) {
          if (arr[i] && arr[j] && arr[i] > arr[j]) {
            inversions++;
          }
        }
      }
      return inversions % 2 === 0;
    }

    function shuffleBoard() {
      do {
        puzzle = puzzle.sort(() => Math.random() - 0.5);
      } while (!isSolvable(puzzle));
      drawBoard();
    }

    function moveTile(index) {
      const row = Math.floor(index / 3);
      const col = index % 3;
      const emptyRow = Math.floor(emptyIndex / 3);
      const emptyCol = emptyIndex % 3;

      if (
        (Math.abs(row - emptyRow) === 1 && col === emptyCol) ||
        (Math.abs(col - emptyCol) === 1 && row === emptyRow)
      ) {
        [puzzle[index], puzzle[emptyIndex]] = [
          puzzle[emptyIndex],
          puzzle[index],
        ];
        drawBoard();
        checkWin();
      }
    }

    function checkWin() {
      const winState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
      if (JSON.stringify(puzzle) === JSON.stringify(winState)) {
        messageEl.textContent = "You won!";
      }
    }

    document
      .getElementById("puzzle-reset")
      .addEventListener("click", shuffleBoard);

    shuffleBoard();
  };

  const renderPongGame = (addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) {
      history.pushState({ page: "pong" }, "", "#game/pong");
    }
    dynamicContent.innerHTML = `
                    <section class="game-section section section-animate">
                        <h2>Pong</h2>
                        <div class="game-container">
                            <canvas id="pong-canvas" width="600" height="400"></canvas>
                            <div class="game-message" id="pong-message">Use W/S or Up/Down to move, press Space to start</div>
                            <button class="game-reset-btn" id="pong-reset">Reset</button>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;

    const canvas = document.getElementById("pong-canvas");
    const ctx = canvas.getContext("2d");
    let gameStarted = false;
    let player1Score = 0;
    let player2Score = 0;

    const ball = {
      x: canvas.width / 2,
      y: canvas.height / 2,
      radius: 10,
      velocityX: 5,
      velocityY: 5,
      speed: 7,
      color: "#fff",
    };

    const user = {
      x: 0,
      y: canvas.height / 2 - 50,
      width: 10,
      height: 100,
      score: 0,
      color: "#4b89dc",
      dy: 0, // for keyboard movement
    };

    const com = {
      x: canvas.width - 10,
      y: canvas.height / 2 - 50,
      width: 10,
      height: 100,
      score: 0,
      color: "#d63384",
    };

    let animationFrameId = null;
    const maxScore = 10;

    const stopGame = (winner) => {
      cancelAnimationFrame(animationFrameId);
      document.getElementById(
        "pong-message"
      ).textContent = `${winner} wins! Game Over.`;
      document.getElementById("pong-message").style.display = "block";
      gameStarted = false;
    };

    function drawRect(x, y, w, h, color) {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    }

    function drawCircle(x, y, r, color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2, false);
      ctx.closePath();
      ctx.fill();
    }

    function drawText(text, x, y, color) {
      ctx.fillStyle = color;
      ctx.font = "75px Arial";
      ctx.fillText(text, x, y);
    }

    function drawNet() {
      for (let i = 0; i <= canvas.height; i += 15) {
        drawRect(canvas.width / 2 - 1, i, 2, 10, "#e0e0e0");
      }
    }

    function resetBall() {
      ball.x = canvas.width / 2;
      ball.y = canvas.height / 2;
      ball.speed = 7;
      ball.velocityX = -ball.velocityX;
    }

    // Keyboard and mouse controls
    document.addEventListener("keydown", (e) => {
      if (e.key === "w" || e.key === "W" || e.key === "ArrowUp") user.dy = -5;
      else if (e.key === "s" || e.key === "S" || e.key === "ArrowDown")
        user.dy = 5;
      else if (e.key === " " && !gameStarted) {
        gameStarted = true;
        document.getElementById("pong-message").style.display = "none";
      }
    });

    document.addEventListener("keyup", (e) => {
      if (
        e.key === "w" ||
        e.key === "W" ||
        e.key === "s" ||
        e.key === "S" ||
        e.key === "ArrowUp" ||
        e.key === "ArrowDown"
      ) {
        user.dy = 0;
      }
    });

    function collision(b, p) {
      p.top = p.y;
      p.bottom = p.y + p.height;
      p.left = p.x;
      p.right = p.x + p.width;

      b.top = b.y - b.radius;
      b.bottom = b.y + b.radius;
      b.left = b.x - b.radius;
      b.right = b.x + b.radius;

      return (
        p.left < b.right &&
        p.top < b.bottom &&
        p.right > b.left &&
        p.bottom > b.top
      );
    }

    function update() {
      if (!gameStarted) return;

      user.y += user.dy;
      user.y = Math.max(0, Math.min(canvas.height - user.height, user.y));

      ball.x += ball.velocityX;
      ball.y += ball.velocityY;

      let comLevel = 0.1;
      com.y += (ball.y - (com.y + com.height / 2)) * comLevel;

      if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.velocityY = -ball.velocityY;
      }

      let player = ball.x < canvas.width / 2 ? user : com;
      if (collision(ball, player)) {
        let collidePoint = ball.y - (player.y + player.height / 2);
        collidePoint = collidePoint / (player.height / 2);

        let angleRad = (Math.PI / 4) * collidePoint;
        let direction = ball.x < canvas.width / 2 ? 1 : -1;
        ball.velocityX = direction * ball.speed * Math.cos(angleRad);
        ball.velocityY = ball.speed * Math.sin(angleRad);
        ball.speed += 0.5;
      }

      if (ball.x - ball.radius < 0) {
        com.score++;
        resetBall();
        if (com.score >= maxScore) stopGame("Computer");
      } else if (ball.x + ball.radius > canvas.width) {
        user.score++;
        resetBall();
        if (user.score >= maxScore) stopGame("You");
      }
    }

    function render() {
      drawRect(0, 0, canvas.width, canvas.height, "#000");
      drawNet();
      drawText(user.score, canvas.width / 4, canvas.height / 5, "#e0e0e0");
      drawText(com.score, (3 * canvas.width) / 4, canvas.height / 5, "#e0e0e0");
      drawRect(user.x, user.y, user.width, user.height, user.color);
      drawRect(com.x, com.y, com.width, com.height, com.color);
      drawCircle(ball.x, ball.y, ball.radius, ball.color);
    }

    function gameLoop() {
      update();
      render();
      animationFrameId = requestAnimationFrame(gameLoop);
    }

    document.getElementById("pong-reset").addEventListener("click", () => {
      user.score = 0;
      com.score = 0;
      gameStarted = false;
      document.getElementById("pong-message").textContent =
        "Use W/S or Up/Down to move, press Space to start";
      document.getElementById("pong-message").style.display = "block";
      resetBall();
    });

    gameLoop();
  };

  const renderCodingGame = (level = null, addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) {
      history.pushState({ page: "coding" }, "", "#game/coding");
    }
    dynamicContent.innerHTML = `
                    <section class="coding-game-section section section-animate">
                        <h2>Mini Coding Games</h2>
                        <div class="card coding-game-container">
                            <div class="coding-options">
                                <div class="coding-difficulty-card easy-box" data-level="easy">
                                    <div class="front">Easy</div>
                                    <div class="back">Basic string and array manipulation.</div>
                                </div>
                                <div class="coding-difficulty-card medium-box" data-level="medium">
                                    <div class="front">Medium</div>
                                    <div class="back">Algorithms, data structures, and logic.</div>
                                </div>
                                <div class="coding-difficulty-card hard-box" data-level="hard">
                                    <div class="front">Hard</div>
                                    <div class="back">Advanced graph and tree problems.</div>
                                </div>
                            </div>
                            <button class="game-back-btn" id="game-back-btn">Back to Games</button>
                        </div>
                    </section>
                `;

    const difficultyCards = document.querySelectorAll(
      ".coding-difficulty-card"
    );
    difficultyCards.forEach((card) => {
      card.addEventListener("click", () => {
        const level = card.dataset.level;
        renderCodingQuestions(level);
      });
      card.addEventListener("mouseenter", () => card.classList.add("flipped"));
      card.addEventListener("mouseleave", () =>
        card.classList.remove("flipped")
      );
    });
  };

  const renderCodingQuestions = (level, addToHistory = true) => {
    setActiveNav(null);
    if (addToHistory) {
      history.pushState(
        { page: "coding-questions", level: level },
        "",
        `#game/coding/${level}`
      );
    }
    dynamicContent.innerHTML = `
                    <section class="coding-game-section section section-animate">
                        <h2>${
                          level.charAt(0).toUpperCase() + level.slice(1)
                        } Questions</h2>
                        <div class="card coding-editor-container">
                            <div class="question-list-container">
                                <h3 id="question-text">Select a question to begin.</h3>
                                <ul class="question-list" id="question-list">
                                    ${dsaQuestions[level]
                                      .map(
                                        (q, index) =>
                                          `<li data-q-level="${level}" data-q-index="${index}">${q.q}</li>`
                                      )
                                      .join("")}
                                </ul>
                            </div>
                            <textarea id="code-editor" placeholder="Write your JavaScript code here..."></textarea>
                            <button id="run-code-btn" class="add-subject-btn">Run Code</button>
                            <pre id="coding-output"></pre>
                        </div>
                        <button class="game-back-btn" id="game-back-btn">Back to Mini Games</button>
                    </section>
                `;

    document.getElementById("code-editor").value = initialEditorCode;

    document.querySelectorAll(".question-list li").forEach((item) => {
      item.addEventListener("click", () => {
        const index = item.dataset.qIndex;
        const question = dsaQuestions[level][index];
        document.getElementById("question-text").textContent = question.q;
        document.getElementById("code-editor").value = initialEditorCode;
      });
    });

    document.getElementById("run-code-btn").addEventListener("click", () => {
      const code = document.getElementById("code-editor").value;
      const outputEl = document.getElementById("coding-output");
      try {
        const runCode = new Function("console", code);
        let consoleOutput = "";
        const fakeConsole = {
          log: (...args) => {
            consoleOutput += args.join(" ") + "\n";
          },
        };
        runCode(fakeConsole);
        outputEl.textContent = consoleOutput;
        outputEl.style.color = "#e0e0e0";
      } catch (error) {
        outputEl.textContent = `Error: ${error.message}`;
        outputEl.style.color = "red";
      }
    });

    document.getElementById("game-back-btn").addEventListener("click", (e) => {
      e.preventDefault();
      renderCodingGame();
    });
  };

  // Event listeners for navigation links
  // Event listeners for navigation links
  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = e.target.id;
      if (id === "home-link") renderHome();
      else if (id === "resources-link") renderResources();
      else if (id === "societies-link")
        renderSocieties(); // <--- UPDATED THIS LINE
      else if (id === "notes-link") renderPerformance();
      else if (id === "about-us-link") renderAboutUs();
      else if (id === "events-link") renderEventCalendar();
      else if (id === "pomodoro-link") renderPomodoro();
      else if (id === "tools-link") renderToolkit();
    });
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  logo.addEventListener("click", () => {
    renderHome();
    closeMobileMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Event delegation for dynamically added elements
  document.addEventListener("click", (e) => {
    if (e.target.closest(".branch-card")) {
      const branchCard = e.target.closest(".branch-card");
      const branchId = branchCard.dataset.branch;
      renderBranchYears(branchId);
    } else if (e.target.closest(".year-card")) {
      const yearCard = e.target.closest(".year-card");
      const branchId = yearCard.dataset.branch;
      const year = yearCard.dataset.year;
      renderYearSemesters(branchId, year);
    } else if (e.target.closest(".semester-card")) {
      const semesterCard = e.target.closest(".semester-card");
      const branchId = semesterCard.dataset.branch;
      const year = semesterCard.dataset.year;
      const semester = semesterCard.dataset.semester;
      renderSemesterSubjects(branchId, year, semester);
    } else if (e.target.closest(".subject-box")) {
      if (e.target.closest(".pin-toggle-btn")) return;
      const subjectBox = e.target.closest(".subject-box");
      const subject = subjectBox.dataset.subject;
      const branch = subjectBox.dataset.branch;
      const year = subjectBox.dataset.year;
      const semester = subjectBox.dataset.semester;
      renderSubjectOptions(subject, branch, year, semester);
    } else if (e.target.closest(".mid-sem-option")) {
      const option = e.target.closest(".mid-sem-option");
      const subject = option.dataset.subject;
      const term = option.dataset.term;
      renderPyqViewer(subject, term);
    } else if (e.target.closest(".end-sem-option")) {
      const option = e.target.closest(".end-sem-option");
      const subject = option.dataset.subject;
      const term = option.dataset.term;
      renderPyqViewer(subject, term);
    } else if (e.target.closest(".unit-list li")) {
      const unitItem = e.target.closest(".unit-list li");
      const unit = unitItem.dataset.unit;
      const subject = unitItem.dataset.subject;
      const type = unitItem.dataset.type;
      const branch = unitItem.dataset.branch;
      const year = unitItem.dataset.year;
      const semester = unitItem.dataset.semester;
      renderUnitViewer(subject, type, unit, branch, year, semester);
    } else if (e.target.closest(".game-card")) {
      const gameCard = e.target.closest(".game-card");
      const gameType = gameCard.dataset.game;
      if (gameType === "tic-tac-toe") {
        renderTicTacToe();
      } else if (gameType === "memory") {
        renderMemoryGame();
      } else if (gameType === "puzzle") {
        renderPuzzleGame();
      } else if (gameType === "pong") {
        renderPongGame();
      } else if (gameType === "coding") {
        renderCodingGame();
      }
    } else if (e.target.closest(".home-toolkit-pill")) {
      const btn = e.target.closest(".home-toolkit-pill");
      const toolId = btn.dataset.tool || "merge-pdf";
      renderToolkit(toolId);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (e.target.id === "game-back-btn") {
      renderGames();
    } else if (e.target.id === "back-to-subjects") {
      const btn = e.target;
      const branchId = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderSemesterSubjects(branchId, year, semester);
    } else if (e.target.closest(".roadmap-card")) {
      const card = e.target.closest(".roadmap-card");
      const key = card.dataset.roadmap;
      // Open PDF directly
      const pdfUrl = roadmapData[key].pdf;
      if (pdfUrl) {
        window.open(pdfUrl, "_blank");
      } else {
        alert("Roadmap PDF coming soon!");
      }
    } else if (e.target.id === "back-to-semesters") {
      const btn = e.target;
      const branchId = btn.dataset.branch;
      const year = btn.dataset.year;
      renderYearSemesters(branchId, year);
    } else if (e.target.id === "back-to-subject-options") {
      const btn = e.target;
      const subject = btn.dataset.subject;
      const branch = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderSubjectOptions(subject, branch, year, semester);
    } else if (e.target.id === "back-to-pyq-options") {
      const btn = e.target;
      const subject = btn.dataset.subject;
      const branch = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderSubjectOptions(subject, branch, year, semester);
    } else if (e.target.id === "back-to-unit-selection") {
      const btn = e.target;
      const subject = btn.dataset.subject;
      const type = btn.dataset.type;
      const branch = btn.dataset.branch;
      const year = btn.dataset.year;
      const semester = btn.dataset.semester;
      renderUnitViewer(subject, type, unit, branch, year, semester);
    } else if (e.target.closest(".roadmap-card")) {
      const card = e.target.closest(".roadmap-card");
      const key = card.dataset.roadmap;
      renderRoadmapDetails(key);
    }
  });

  // STUDENT TOOLKIT
  const renderToolkit = (initialTool = "merge-pdf", addToHistory = true) => {
    setActiveNav("tools-link");
    const safeTool = initialTool || "merge-pdf";
    if (addToHistory) {
      history.pushState({ page: "tools", tool: safeTool }, "", `#tools/${safeTool}`);
    }
    if (typeof window.renderStudentToolkit === "function") {
      window.renderStudentToolkit(dynamicContent, safeTool, (activeToolId) => {
        history.replaceState({ page: "tools", tool: activeToolId }, "", `#tools/${activeToolId}`);
      });
    } else {
      dynamicContent.innerHTML = `<section class="section"><h2>Student Toolkit</h2><p class="section-subtitle">Toolkit module failed to load. Please refresh the page.</p></section>`;
    }
  };

  // function
  function loadSection(sectionId) {
    const navLink = document.getElementById(sectionId);
    if (navLink) {
      navLink.click(); // trigger the same action as navbar
    } else {
      console.error("Section not found:", sectionId);
    }
  }

  // POMODORO

  const renderPomodoro = (addToHistory = true) => {
    setActiveNav("pomodoro-link");
    if (addToHistory) {
      history.pushState({ page: "pomodoro" }, "", "#pomodoro");
    }

    const RING_CIRCUMFERENCE = 2 * Math.PI * 102;
    let completedSessions = parseInt(localStorage.getItem("igdtuw_pomodoro_count") || "0", 10);

    const DEFAULT_PREFS = {
      focusMin: 25,
      shortMin: 5,
      longMin: 15,
      musicMode: "lofi",
      volume: 0.6,
    };

    const getPomodoroPrefs = () => {
      try {
        return {
          ...DEFAULT_PREFS,
          ...JSON.parse(localStorage.getItem("igdtuw_pomodoro_prefs") || "{}"),
        };
      } catch {
        return { ...DEFAULT_PREFS };
      }
    };

    const savePomodoroPrefs = (prefs) => {
      localStorage.setItem("igdtuw_pomodoro_prefs", JSON.stringify(prefs));
    };

    const getPomodoroTasks = () => {
      try {
        return JSON.parse(localStorage.getItem("igdtuw_pomodoro_tasks") || "[]");
      } catch {
        return [];
      }
    };

    const savePomodoroTasks = (tasks) => {
      localStorage.setItem("igdtuw_pomodoro_tasks", JSON.stringify(tasks));
    };

    let prefs = getPomodoroPrefs();

    dynamicContent.innerHTML = `
    <section class="pomodoro-section section-animate">
      <h1>Pomodoro Timer</h1>
      <p>Boost your focus with structured study intervals and ambient soundscapes ⏳</p>

      <div class="pomodoro-card">
        <div class="pomodoro-top-meta">
          <div class="pomodoro-stats-pill">
            <i class="fas fa-check-circle" style="color: var(--accent-blue);"></i>
            <span>Completed: <strong id="pomodoro-session-count">${completedSessions}</strong></span>
          </div>
          <button type="button" id="pomodoro-settings-toggle" class="pomodoro-settings-toggle">
            <i class="fas fa-sliders-h"></i> Customize
          </button>
        </div>

        <div id="pomodoro-settings-panel" class="pomodoro-settings-panel">
          <div class="duration-field">
            <label for="pref-focus-min">Focus (min)</label>
            <input type="number" id="pref-focus-min" min="1" max="120" value="${prefs.focusMin}" />
          </div>
          <div class="duration-field">
            <label for="pref-short-min">Short (min)</label>
            <input type="number" id="pref-short-min" min="1" max="60" value="${prefs.shortMin}" />
          </div>
          <div class="duration-field">
            <label for="pref-long-min">Long (min)</label>
            <input type="number" id="pref-long-min" min="1" max="90" value="${prefs.longMin}" />
          </div>
        </div>

        <!-- Session Buttons -->
        <div class="session-selector">
          <button id="pomodoro-button" class="session-selector-button active">Focus</button>
          <button id="short-break-button" class="session-selector-button">Short Break</button>
          <button id="long-break-button" class="session-selector-button">Long Break</button>
        </div>

        <!-- Circular Progress Ring + Timer Display -->
        <div class="timer-ring-wrapper">
          <svg class="timer-ring-svg" viewBox="0 0 220 220" aria-hidden="true">
            <circle class="timer-ring-bg" cx="110" cy="110" r="102" />
            <circle
              id="timer-ring-progress"
              class="timer-ring-progress"
              cx="110"
              cy="110"
              r="102"
              stroke-dasharray="${RING_CIRCUMFERENCE}"
              stroke-dashoffset="0"
            />
          </svg>
          <div class="timer-display-inner">
            <div id="timer-display" class="timer-display">${String(prefs.focusMin).padStart(2, "0")}:00</div>
            <span id="timer-mode-label" class="timer-mode-label">Focus Session</span>
          </div>
        </div>

        <!-- Controls -->
        <div class="control-buttons">
          <button id="start-button" class="control-button"><i class="fas fa-play"></i> Start</button>
          <button id="pause-button" class="control-button hidden"><i class="fas fa-pause"></i> Pause</button>
          <button id="reset-button" class="control-button"><i class="fas fa-redo"></i> Reset</button>
        </div>
        <div id="pomodoro-status-banner"></div>

        <!-- Study Tasks To-Do List -->
        <div class="pomodoro-tasks-section">
          <div class="pomodoro-tasks-header">
            <h3><i class="fas fa-tasks" style="color: var(--accent-blue);"></i> Study Tasks</h3>
            <button type="button" id="clear-completed-tasks-btn" class="clear-tasks-btn">Clear done</button>
          </div>
          <div class="task-input-row">
            <input type="text" id="pomodoro-task-input" placeholder="e.g. Finish DBMS Unit 2..." maxlength="120" />
            <button type="button" id="add-pomodoro-task-btn" class="task-add-btn">Add</button>
          </div>
          <ul id="pomodoro-task-list" class="pomodoro-task-list"></ul>
        </div>

        <!-- Music Controls -->
        <div class="music-section">
          <h3>
            <span>Focus Music</span>
            <span id="music-equalizer" class="equalizer" aria-hidden="true">
              <span></span><span></span><span></span>
            </span>
          </h3>
          
          <!-- Music Mode Selector -->
          <div class="music-modes">
            <button id="lofi-mode" class="music-mode-button ${prefs.musicMode === "lofi" ? "active" : ""}"><i class="fas fa-headphones"></i> Lofi</button>
            <button id="chill-mode" class="music-mode-button ${prefs.musicMode === "chill" ? "active" : ""}"><i class="fas fa-mug-hot"></i> Chill</button>
            <button id="rainy-mode" class="music-mode-button ${prefs.musicMode === "rainy" ? "active" : ""}"><i class="fas fa-cloud-rain"></i> Rainy Day</button>
          </div>
          <audio id="audio-player" loop></audio>
          <div class="music-controls-bar">
            <button id="play-pause-btn"><i class="fas fa-play"></i> Play Music</button>
            <label class="volume-control" for="music-volume" title="Adjust music volume">
              <i class="fas fa-volume-up"></i>
              <input type="range" id="music-volume" min="0" max="1" step="0.05" value="${prefs.volume}" />
            </label>
          </div>
        </div>
      </div>
    </section>
  `;

    // ================= Timer Logic =================
    const timerDisplay = document.getElementById("timer-display");
    const timerModeLabel = document.getElementById("timer-mode-label");
    const ringProgress = document.getElementById("timer-ring-progress");
    const startButton = document.getElementById("start-button");
    const pauseButton = document.getElementById("pause-button");
    const resetButton = document.getElementById("reset-button");
    const pomodoroButton = document.getElementById("pomodoro-button");
    const shortBreakButton = document.getElementById("short-break-button");
    const longBreakButton = document.getElementById("long-break-button");
    const sessionCountEl = document.getElementById("pomodoro-session-count");
    const pomodoroStatusEl = document.getElementById("pomodoro-status-banner");
    const settingsToggle = document.getElementById("pomodoro-settings-toggle");
    const settingsPanel = document.getElementById("pomodoro-settings-panel");
    const focusInput = document.getElementById("pref-focus-min");
    const shortInput = document.getElementById("pref-short-min");
    const longInput = document.getElementById("pref-long-min");

    let WORK_DURATION = prefs.focusMin * 60;
    let SHORT_BREAK_DURATION = prefs.shortMin * 60;
    let LONG_BREAK_DURATION = prefs.longMin * 60;

    let totalDuration = WORK_DURATION;
    let currentTime = WORK_DURATION;
    let timer = null;
    let isPaused = false;
    let isRunning = false;

    const clampMins = (val, min, max, fallback) => {
      const n = parseInt(val, 10);
      if (isNaN(n)) return fallback;
      return Math.max(min, Math.min(max, n));
    };

    settingsToggle?.addEventListener("click", () => {
      settingsPanel?.classList.toggle("open");
      settingsToggle.classList.toggle("active");
    });

    [focusInput, shortInput, longInput].forEach((input) => {
      input?.addEventListener("change", () => {
        prefs.focusMin = clampMins(focusInput.value, 1, 120, 25);
        prefs.shortMin = clampMins(shortInput.value, 1, 60, 5);
        prefs.longMin = clampMins(longInput.value, 1, 90, 15);
        focusInput.value = prefs.focusMin;
        shortInput.value = prefs.shortMin;
        longInput.value = prefs.longMin;
        savePomodoroPrefs(prefs);

        WORK_DURATION = prefs.focusMin * 60;
        SHORT_BREAK_DURATION = prefs.shortMin * 60;
        LONG_BREAK_DURATION = prefs.longMin * 60;
        if (!isRunning) {
          resetTimer(false);
        }
      });
    });

    function formatTime(seconds) {
      const minutes = Math.floor(seconds / 60);
      const remainingSeconds = seconds % 60;
      return `${String(minutes).padStart(2, "0")}:${String(
        remainingSeconds
      ).padStart(2, "0")}`;
    }

    function playCompletionChime() {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
      } catch (_) {}
    }

    function updateTimerDisplay() {
      const formatted = formatTime(currentTime);
      timerDisplay.textContent = formatted;
      const progress = totalDuration > 0 ? (totalDuration - currentTime) / totalDuration : 0;
      ringProgress.style.strokeDashoffset = `${RING_CIRCUMFERENCE * progress}`;
      if (isRunning && !isPaused) {
        document.title = `${formatted} — ${timerModeLabel.textContent} | IGDTUWHub`;
      }
    }

    function startTimer() {
      clearInterval(timer);
      isRunning = true;
      if (pomodoroStatusEl) pomodoroStatusEl.innerHTML = "";
      startButton.classList.add("hidden");
      pauseButton.classList.remove("hidden");
      updateTimerDisplay();

      timer = setInterval(() => {
        if (!isPaused) {
          currentTime--;
          updateTimerDisplay();
          if (currentTime <= 0) {
            clearInterval(timer);
            isRunning = false;
            document.title = DEFAULT_TITLE;
            playCompletionChime();

            if (pomodoroButton.classList.contains("active")) {
              completedSessions++;
              localStorage.setItem("igdtuw_pomodoro_count", String(completedSessions));
              if (sessionCountEl) sessionCountEl.textContent = String(completedSessions);
              if (pomodoroStatusEl) {
                pomodoroStatusEl.innerHTML = `<div class="calc-status-banner success">Focus session complete! Take a well-earned break.</div>`;
              }
            } else if (pomodoroStatusEl) {
              pomodoroStatusEl.innerHTML = `<div class="calc-status-banner info">Break finished! Ready for your next focus block?</div>`;
            }

            resetTimer(false);
          }
        }
      }, 1000);
    }

    function pauseTimer() {
      isPaused = true;
      document.title = DEFAULT_TITLE;
      startButton.innerHTML = `<i class="fas fa-play"></i> Resume`;
      startButton.classList.remove("hidden");
      pauseButton.classList.add("hidden");
    }

    function resetTimer(clearBanner = true) {
      clearInterval(timer);
      isPaused = false;
      isRunning = false;
      document.title = DEFAULT_TITLE;
      if (clearBanner && pomodoroStatusEl) pomodoroStatusEl.innerHTML = "";

      if (pomodoroButton.classList.contains("active")) {
        totalDuration = WORK_DURATION;
        timerModeLabel.textContent = "Focus Session";
      } else if (shortBreakButton.classList.contains("active")) {
        totalDuration = SHORT_BREAK_DURATION;
        timerModeLabel.textContent = "Short Break";
      } else {
        totalDuration = LONG_BREAK_DURATION;
        timerModeLabel.textContent = "Long Break";
      }
      currentTime = totalDuration;

      startButton.innerHTML = `<i class="fas fa-play"></i> Start`;
      startButton.classList.remove("hidden");
      pauseButton.classList.add("hidden");
      updateTimerDisplay();
    }

    startButton.addEventListener("click", () => {
      isPaused = false;
      startTimer();
    });
    pauseButton.addEventListener("click", pauseTimer);
    resetButton.addEventListener("click", () => resetTimer(true));

    [pomodoroButton, shortBreakButton, longBreakButton].forEach((button) => {
      button.addEventListener("click", () => {
        [pomodoroButton, shortBreakButton, longBreakButton].forEach((btn) =>
          btn.classList.remove("active")
        );
        button.classList.add("active");
        resetTimer(true);
      });
    });

    updateTimerDisplay();

    // ================= Study Tasks Logic =================
    const taskInput = document.getElementById("pomodoro-task-input");
    const addTaskBtn = document.getElementById("add-pomodoro-task-btn");
    const taskListEl = document.getElementById("pomodoro-task-list");
    const clearDoneBtn = document.getElementById("clear-completed-tasks-btn");

    const renderPomodoroTasks = () => {
      const tasks = getPomodoroTasks();
      taskListEl.innerHTML = "";
      if (tasks.length === 0) {
        taskListEl.innerHTML = `<li style="text-align:center; color:var(--text-muted); font-size:0.82rem; padding:0.4rem;">No tasks yet. Add what you want to finish in this session!</li>`;
        return;
      }
      tasks.forEach((t, idx) => {
        const li = document.createElement("li");
        li.className = `pomodoro-task-item ${t.done ? "done" : ""}`;
        li.innerHTML = `
          <label class="pomodoro-task-label">
            <input type="checkbox" ${t.done ? "checked" : ""} data-task-toggle="${idx}" />
            <span>${escapeHtml(t.text)}</span>
          </label>
          <button type="button" class="task-del-btn" data-task-del="${idx}" title="Remove task">
            <i class="fas fa-times"></i>
          </button>
        `;
        taskListEl.appendChild(li);
      });

      taskListEl.querySelectorAll("[data-task-toggle]").forEach((cb) => {
        cb.addEventListener("change", () => {
          const i = parseInt(cb.dataset.taskToggle, 10);
          const tasksArr = getPomodoroTasks();
          if (tasksArr[i]) {
            tasksArr[i].done = cb.checked;
            savePomodoroTasks(tasksArr);
            renderPomodoroTasks();
          }
        });
      });

      taskListEl.querySelectorAll("[data-task-del]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const i = parseInt(btn.dataset.taskDel, 10);
          const tasksArr = getPomodoroTasks();
          tasksArr.splice(i, 1);
          savePomodoroTasks(tasksArr);
          renderPomodoroTasks();
        });
      });
    };

    const addNewPomodoroTask = () => {
      const text = taskInput.value.trim();
      if (!text) return;
      const tasksArr = getPomodoroTasks();
      tasksArr.push({ id: Date.now(), text, done: false });
      savePomodoroTasks(tasksArr);
      taskInput.value = "";
      renderPomodoroTasks();
    };

    addTaskBtn?.addEventListener("click", addNewPomodoroTask);
    taskInput?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") addNewPomodoroTask();
    });
    clearDoneBtn?.addEventListener("click", () => {
      const remaining = getPomodoroTasks().filter((t) => !t.done);
      savePomodoroTasks(remaining);
      renderPomodoroTasks();
    });
    renderPomodoroTasks();

    // ================= Music Player =================
    const audioPlayer = document.getElementById("audio-player");
    const lofiBtn = document.getElementById("lofi-mode");
    const chillBtn = document.getElementById("chill-mode");
    const rainyBtn = document.getElementById("rainy-mode");
    const equalizer = document.getElementById("music-equalizer");
    const playPauseBtn = document.getElementById("play-pause-btn");
    const volumeSlider = document.getElementById("music-volume");

    const tracks = {
      lofi: "music/lofi.mp3",
      chill: "music/cozy.mp3",
      rainy: "music/rain.mp3",
    };

    let currentMode = prefs.musicMode || "lofi";
    audioPlayer.src = tracks[currentMode] || tracks.lofi;
    audioPlayer.volume = prefs.volume ?? 0.6;

    volumeSlider?.addEventListener("input", () => {
      const vol = parseFloat(volumeSlider.value);
      audioPlayer.volume = vol;
      prefs.volume = vol;
      savePomodoroPrefs(prefs);
    });

    function syncPlayState(isPlaying) {
      if (isPlaying) {
        playPauseBtn.innerHTML = `<i class="fas fa-pause"></i> Pause Music`;
        equalizer?.classList.add("playing");
      } else {
        playPauseBtn.innerHTML = `<i class="fas fa-play"></i> Play Music`;
        equalizer?.classList.remove("playing");
      }
    }

    function switchMode(mode) {
      currentMode = mode;
      prefs.musicMode = mode;
      savePomodoroPrefs(prefs);

      [lofiBtn, chillBtn, rainyBtn].forEach((btn) =>
        btn.classList.remove("active", "lofi-active", "chill-active", "rainy-active")
      );

      if (mode === "lofi") lofiBtn.classList.add("active", "lofi-active");
      if (mode === "chill") chillBtn.classList.add("active", "chill-active");
      if (mode === "rainy") rainyBtn.classList.add("active", "rainy-active");

      audioPlayer.src = tracks[mode];
      audioPlayer.play().then(() => syncPlayState(true)).catch(() => syncPlayState(false));
    }

    playPauseBtn.addEventListener("click", () => {
      if (audioPlayer.paused) {
        if (!audioPlayer.src) audioPlayer.src = tracks[currentMode];
        audioPlayer.play().then(() => syncPlayState(true)).catch(() => {});
      } else {
        audioPlayer.pause();
        syncPlayState(false);
      }
    });

    lofiBtn.addEventListener("click", () => switchMode("lofi"));
    chillBtn.addEventListener("click", () => switchMode("chill"));
    rainyBtn.addEventListener("click", () => switchMode("rainy"));
  };

  document.getElementById("pomodoro-link").addEventListener("click", (e) => {
    e.preventDefault();
    renderPomodoro();
  });

  // Chatbot functionality
  // --- Chatbot Elements ---
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotBox = document.getElementById("chatbot-box");
  const chatbotClose = document.getElementById("chatbot-close");
  const chatbotClear = document.getElementById("chatbot-clear");
  const chatbotMessages = document.getElementById("chatbot-messages");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotSend = document.getElementById("chatbot-send");

  const botIntents = {
    greetings: [
      "Hello! 👋 How can I help you navigate IGDTUWHub today?",
      "Hi there! 😊 Ask me for notes, PYQs, CGPA calculator, roadmaps, or events!",
      "Hey! 👩‍💻 Looking for study material, societies, or a focus timer?",
    ],
    help: [
      "I can take you straight to Resources (Notes & PYQs), CGPA Calculator, Career Roadmaps, Societies, Pomodoro Timer, Event Calendar, or Study Break Games. Just type or tap a shortcut below!",
    ],
    roadmaps: [
      {
        text: "🚀 Taking you to the Career Roadmaps section!",
        action: () => {
          renderHome();
          setTimeout(() => {
            const section = document.getElementById("roadmaps-section");
            if (section) {
              section.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }, 250);
        },
      },
    ],
    societies: [
      {
        text: "🤝 Opening Student Societies for you!",
        action: () => {
          renderSocieties();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    okay: [
      "Glad to help!",
      "Awesome! Let me know if you need anything else.",
    ],
    thanks: ["You're welcome! 😊", "Happy to help!", "Anytime! Good luck with your studies!"],
    bye: ["Goodbye! 👋 Have a productive day!", "See you soon!"],
    games: [
      {
        text: "🎮 Opening Study Break Games for you!",
        action: () => {
          renderGames();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    resources: [
      {
        text: "📚 Loading branch-wise Notes & PYQs...",
        action: () => {
          renderResources();
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    cgpa: [
      {
        text: "📊 Opening the CGPA & Target Calculator...",
        action: () => {
          loadSection("notes-link");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    about: [
      {
        text: "👩‍💻 Opening About Us & Feedback Form...",
        action: () => {
          loadSection("about-us-link");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    events: [
      {
        text: "📅 Opening the IGDTUW Event Calendar!",
        action: () => {
          loadSection("events-link");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    pomodoro: [
      {
        text: "⏳ Launching Pomodoro Timer & Focus Music...",
        action: () => {
          loadSection("pomodoro-link");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    portals: [
      {
        text: "🏛️ Opening Official IGDTUW Portals (ERP, Main Website & Exam Seat Check)!",
        action: () => openPortalsModal(),
      },
    ],
    tools: [
      {
        text: "🧰 Opening Student Toolkit — Merge/Split/Compress PDFs, Image Compressor, QR Generator, ZIP Creator & Batch Renamer!",
        action: () => {
          renderToolkit("merge-pdf");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      },
    ],
    fallback: [
      "🤔 I didn't quite catch that. Try 'tools', 'merge pdf', 'college links', 'ERP', 'notes', 'CGPA', 'societies', or 'pomodoro'!",
    ],
  };

  // --- Utility: Pick a random response from an intent ---
  const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // --- Message UI with IGDTUWHub Bot Avatar ---
  const addMessage = (sender, text, matches = null) => {
    const row = document.createElement("div");
    row.className = `chat-msg-row ${sender}`;

    if (sender === "bot") {
      const avatar = document.createElement("img");
      avatar.src = "favicon.png";
      avatar.alt = "IGDTUWBot";
      avatar.className = "chat-bot-avatar";
      row.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    const textSpan = document.createElement("span");
    textSpan.textContent = typeof text === "string" ? text : text.text;
    bubble.appendChild(textSpan);

    if (sender === "bot" && Array.isArray(matches) && matches.length > 0) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "chat-subject-links";
      matches.slice(0, 4).forEach((m) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chat-subject-link";
        btn.textContent = `${m.subject} (${m.branchName} • ${m.semester})`;
        btn.addEventListener("click", () => {
          renderSubjectOptions(m.subject, m.branchId, m.year, m.semester);
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        linksWrap.appendChild(btn);
      });
      bubble.appendChild(linksWrap);
    }

    row.appendChild(bubble);

    chatbotMessages.appendChild(row);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  };

  const showTypingIndicator = () => {
    const row = document.createElement("div");
    row.className = "chat-msg-row bot";
    row.id = "chatbot-typing-row";

    const avatar = document.createElement("img");
    avatar.src = "favicon.png";
    avatar.alt = "IGDTUWBot";
    avatar.className = "chat-bot-avatar";
    row.appendChild(avatar);

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble bot";
    bubble.innerHTML = `<span class="typing-dots"><span></span><span></span><span></span></span>`;
    row.appendChild(bubble);

    chatbotMessages.appendChild(row);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  };

  const removeTypingIndicator = () => {
    document.getElementById("chatbot-typing-row")?.remove();
  };

  // --- Bot NLP Logic ---
  const getBotResponse = (userMessage) => {
    const msg = userMessage.toLowerCase().trim();

    if (msg.match(/\b(hi|hello|hey|hii|hola)\b/)) return getRandom(botIntents.greetings);
    if (msg.includes("help") || msg.includes("what can you do")) return getRandom(botIntents.help);
    if (msg.match(/\b(okay|ok|fine|cool|nice)\b/)) return getRandom(botIntents.okay);
    if (msg.match(/\b(thank|thanks|thx)\b/)) return getRandom(botIntents.thanks);
    if (msg.match(/\b(bye|goodbye|see ya)\b/)) return getRandom(botIntents.bye);
    if (msg.includes("resource") || msg.includes("note") || msg.includes("pyq") || msg.includes("syllabus") || msg.includes("branch"))
      return getRandom(botIntents.resources);
    if (msg.includes("cgpa") || msg.includes("sgpa") || msg.includes("gpa") || msg.includes("grade") || msg.includes("target"))
      return getRandom(botIntents.cgpa);
    if (msg.includes("career") || msg.includes("roadmap") || msg.includes("path"))
      return getRandom(botIntents.roadmaps);
    if (msg.includes("game") || msg.includes("pong") || msg.includes("puzzle") || msg.includes("tic") || msg.includes("coding"))
      return getRandom(botIntents.games);
    if (msg.includes("society") || msg.includes("societies") || msg.includes("club"))
      return getRandom(botIntents.societies);
    if (msg.includes("about") || msg.includes("team") || msg.includes("feedback") || msg.includes("contribute"))
      return getRandom(botIntents.about);
    if (msg.includes("event") || msg.includes("calendar") || msg.includes("holiday") || msg.includes("exam") || msg.includes("fest"))
      return getRandom(botIntents.events);
    if (msg.includes("pomodoro") || msg.includes("timer") || msg.includes("focus") || msg.includes("music") || msg.includes("lofi"))
      return getRandom(botIntents.pomodoro);
    if (
      msg.includes("erp") ||
      msg.includes("seat") ||
      msg.includes("portal") ||
      msg.includes("college link") ||
      msg.includes("igdtuw website") ||
      msg.includes("main website") ||
      msg.includes("login")
    )
      return getRandom(botIntents.portals);

    if (msg.includes("merge pdf") || (msg.includes("merge") && msg.includes("pdf")))
      return {
        text: "📄 Opening Merge PDF tool...",
        action: () => {
          renderToolkit("merge-pdf");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("split pdf") || (msg.includes("split") && msg.includes("pdf")))
      return {
        text: "✂️ Opening Split PDF tool...",
        action: () => {
          renderToolkit("split-pdf");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("compress pdf"))
      return {
        text: "🗜️ Opening Compress PDF tool...",
        action: () => {
          renderToolkit("compress-pdf");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("compress image") || msg.includes("resize image") || msg.includes("reduce image"))
      return {
        text: "🖼️ Opening Image Compressor & Resizer...",
        action: () => {
          renderToolkit("compress-image");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("image to pdf") || msg.includes("img to pdf") || msg.includes("jpg to pdf") || msg.includes("png to pdf"))
      return {
        text: "📑 Opening Image to PDF converter...",
        action: () => {
          renderToolkit("image-to-pdf");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("pdf to image") || msg.includes("pdf to png") || msg.includes("pdf to jpg"))
      return {
        text: "📸 Opening PDF to Image converter...",
        action: () => {
          renderToolkit("pdf-to-image");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("watermark") || msg.includes("stamp"))
      return {
        text: "🏷️ Opening Add Watermark tool for PDFs & Images...",
        action: () => {
          renderToolkit("watermark");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("qr") || msg.includes("qrcode"))
      return {
        text: "📱 Opening QR Code Generator...",
        action: () => {
          renderToolkit("qr-generator");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("zip") || msg.includes("archive"))
      return {
        text: "🗜️ Opening ZIP Creator...",
        action: () => {
          renderToolkit("zip-creator");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("rename") || msg.includes("renamer"))
      return {
        text: "✏️ Opening Batch File Renamer...",
        action: () => {
          renderToolkit("file-renamer");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("word count") || msg.includes("case converter") || msg.includes("character count"))
      return {
        text: "🔤 Opening Word Counter & Case Converter...",
        action: () => {
          renderToolkit("word-case");
          window.scrollTo({ top: 0, behavior: "smooth" });
        },
      };
    if (msg.includes("tool") || msg.includes("toolkit") || msg.includes("pdf"))
      return getRandom(botIntents.tools);

    const subjectMatches = searchAllSubjects(msg.replace(/^(find|search|open)\s+/i, ""));
    if (subjectMatches.length > 0) {
      return {
        text: `📚 Found ${subjectMatches.length} matching subject(s):`,
        matches: subjectMatches,
      };
    }

    return getRandom(botIntents.fallback);
  };

  // --- Send Message ---
  const sendMessage = () => {
    const userMessage = chatbotInput.value.trim();
    if (!userMessage) return;
    addMessage("user", userMessage);
    chatbotInput.value = "";

    removeTypingIndicator();
    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const botResponse = getBotResponse(userMessage);

      if (typeof botResponse === "string") {
        addMessage("bot", botResponse);
      } else if (botResponse && typeof botResponse === "object") {
        addMessage("bot", botResponse.text, botResponse.matches || null);
        if (botResponse.action) botResponse.action();
      }
    }, 360);
  };
  const handleRouting = () => {
    const hash = window.location.hash;

    // 1. If no hash, go Home
    if (!hash || hash === "#home") {
      renderHome(false);
      return;
    }

    const cleanHash = decodeURIComponent(hash.substring(1));
    const parts = cleanHash.split("/");
    const mainPage = parts[0];

    // ROUTING LOGIC
    if (mainPage === "resources") renderResources(false);
    else if (mainPage === "societies") renderSocieties(false);
    else if (mainPage === "games") renderGames(false);
    else if (mainPage === "cgpa") renderPerformance(false);
    else if (mainPage === "events") renderEventCalendar(false);
    else if (mainPage === "pomodoro") renderPomodoro(false);
    else if (mainPage === "tools") renderToolkit(parts[1] || "merge-pdf", false);
    else if (mainPage === "about") renderAboutUs(false);
    // Specific fix for Roadmaps: if hash is #roadmaps, go home and scroll
    else if (mainPage === "roadmaps") {
      renderHome(false);
      setTimeout(() => {
        const section = document.getElementById("roadmaps-section");
        if (section) section.scrollIntoView();
      }, 100);
    } else if (mainPage === "game" && parts[1]) {
      // ... (keep your existing game routing)
      if (parts[1] === "tictactoe") renderTicTacToe(false);
      else if (parts[1] === "memory") renderMemoryGame(false);
      else if (parts[1] === "puzzle") renderPuzzleGame(false);
      else if (parts[1] === "pong") renderPongGame(false);
      else if (parts[1] === "coding") {
        if (parts[2]) renderCodingQuestions(parts[2], false);
        else renderCodingGame(null, false);
      }
    } else if (branches[mainPage]) {
      if (parts.length === 1) renderBranchYears(mainPage, false);
      else if (parts.length === 2)
        renderYearSemesters(mainPage, parts[1], false);
      else if (parts.length === 3)
        renderSemesterSubjects(
          mainPage,
          parts[1],
          parts[2].replace(/-/g, " "),
          false
        );
    } else if (
      subjectLinks[mainPage.replace(/-/g, " ")] ||
      pyqLinks[mainPage.replace(/-/g, " ")]
    ) {
      renderSubjectOptions(mainPage.replace(/-/g, " "), "", "", "", false);
    } else {
      renderHome(false);
    }
  };
  // --- Browser Back/Forward Buttons ---
  window.addEventListener("popstate", (event) => {
    if (event.state) {
      const s = event.state;
      if (s.page === "home") renderHome(false);
      else if (s.page === "resources") renderResources(false);
      else if (s.page === "societies") renderSocieties(false);
      else if (s.page === "games") renderGames(false);
      else if (s.page === "cgpa") renderPerformance(false);
      else if (s.page === "about") renderAboutUs(false);
      else if (s.page === "events") renderEventCalendar(false);
      else if (s.page === "pomodoro") renderPomodoro(false);
      else if (s.page === "tools") renderToolkit(s.tool || "merge-pdf", false);
      else if (s.page === "roadmap-detail") renderRoadmapDetails(s.key);
      else if (s.page === "years") renderBranchYears(s.branchId, false);
      else if (s.page === "semesters")
        renderYearSemesters(s.branchId, s.year, false);
      else if (s.page === "subjects")
        renderSemesterSubjects(s.branchId, s.year, s.semester, false);
      else if (s.page === "options")
        renderSubjectOptions(s.subject, s.branch, s.year, s.semester, false);
      else if (s.page === "tictactoe") renderTicTacToe(false);
      else if (s.page === "memory") renderMemoryGame(false);
      else if (s.page === "puzzle") renderPuzzleGame(false);
      else if (s.page === "pong") renderPongGame(false);
      else if (s.page === "coding") renderCodingGame(null, false);
      else if (s.page === "coding-questions")
        renderCodingQuestions(s.level, false);
    } else {
      handleRouting();
    }
  });

  const portalsModal = document.getElementById("college-links-modal");
  const portalsModalClose = document.getElementById("portals-modal-close");
  const portalsModalOverlay = document.getElementById("portals-modal-overlay");
  const footerPortalsLink = document.getElementById("footer-portals-link");

  const openPortalsModal = () => {
    portalsModal?.classList.add("open");
  };

  const closePortalsModal = () => {
    portalsModal?.classList.remove("open");
  };

  portalsModalClose?.addEventListener("click", closePortalsModal);
  portalsModalOverlay?.addEventListener("click", closePortalsModal);
  footerPortalsLink?.addEventListener("click", (e) => {
    e.preventDefault();
    openPortalsModal();
  });

  // --- Initial Page Load ---
  handleRouting();
  // --- Event Listeners ---
  const setChatbotOpen = (open) => {
    chatbotBox.classList.toggle("open", open);
    chatbotToggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) {
      if (chatbotMessages.children.length === 0) {
        addMessage("bot", "👋 Hi! I'm IGDTUWBot. Tap a shortcut below or ask me for notes, PYQs, CGPA, or events!");
      }
      setTimeout(() => chatbotInput?.focus(), 180);
    }
  };

  chatbotToggle.addEventListener("click", () => {
    setChatbotOpen(!chatbotBox.classList.contains("open"));
  });
  chatbotClose.addEventListener("click", () => {
    setChatbotOpen(false);
  });
  chatbotClear?.addEventListener("click", () => {
    chatbotMessages.innerHTML = "";
    addMessage("bot", "👋 Chat cleared! How can I help you navigate IGDTUWHub?");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (portalsModal?.classList.contains("open")) closePortalsModal();
      if (chatbotBox.classList.contains("open")) setChatbotOpen(false);
      closeMobileMenu();
    }
  });
  chatbotSend.addEventListener("click", sendMessage);
  chatbotInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  });
  document.querySelectorAll("#chatbot-quick-chips .chat-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chatbotInput.value = chip.dataset.msg;
      sendMessage();
    });
  });

  // --- PWA Service Worker & Install Prompt ---
  if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const installAppBtn = document.getElementById("install-app-btn");

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installAppBtn) {
      installAppBtn.style.display = "inline-flex";
    }
  });

  installAppBtn?.addEventListener("click", async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    installAppBtn.style.display = "none";
  });

  window.addEventListener("appinstalled", () => {
    deferredInstallPrompt = null;
    if (installAppBtn) installAppBtn.style.display = "none";
  });

  // --- ScreenNote Chrome Extension Delayed Popup & Details Modal ---
  const screenNoteToast = document.getElementById("screennote-toast-popup");
  const screenNoteToastClose = document.getElementById("screennote-toast-close");
  const screenNoteToastMore = document.getElementById("screennote-toast-more");
  const screenNoteModal = document.getElementById("screennote-modal");

  const openScreenNoteModal = () => {
    if (!screenNoteModal) return;
    screenNoteModal.classList.add("open");
    document.body.style.overflow = "hidden";
  };

  const closeScreenNoteModal = () => {
    if (!screenNoteModal) return;
    screenNoteModal.classList.remove("open");
    document.body.style.overflow = "";
  };

  screenNoteModal?.querySelectorAll("[data-sn-close]").forEach((el) => {
    el.addEventListener("click", closeScreenNoteModal);
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("#home-screennote-details")) {
      openScreenNoteModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && screenNoteModal?.classList.contains("open")) {
      closeScreenNoteModal();
    }
  });

  if (screenNoteToast) {
    const dismissScreenNoteToast = () => {
      screenNoteToast.classList.remove("visible");
    };

    try {
      if (!sessionStorage.getItem("igdtuw_screennote_seen")) {
        sessionStorage.setItem("igdtuw_screennote_seen", "1");
        setTimeout(() => {
          screenNoteToast.classList.add("visible");
        }, 3500);
      }
    } catch {
      setTimeout(() => {
        screenNoteToast.classList.add("visible");
      }, 3500);
    }

    screenNoteToastClose?.addEventListener("click", dismissScreenNoteToast);
    screenNoteToastMore?.addEventListener("click", () => {
      dismissScreenNoteToast();
      openScreenNoteModal();
    });
  }
}); // End of DOMContentLoaded


