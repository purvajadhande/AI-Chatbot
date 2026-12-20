
import React, { useState, useEffect, useRef } from "react";

const initialMessages = [
  {
    sender: "bot",
    text: "Hello! 👋 Welcome to Smart College Admission Assistant. Ask me anything about courses, admission, fees or scholarships!"
  }
];

const knowledge = [
  {
    keys: ["course", "courses"],
    answer: "We offer MCA, MBA, BCA, BBA, B.Sc and other courses. Which course would you like to know about?"
  },
  {
    keys: ["admission", "apply"],
    answer: "For admission, check your eligibility, prepare your documents and contact the college admission office."
  },
  {
    keys: ["document", "documents"],
    answer: "Common documents include 10th and 12th marksheets, graduation marksheet, Aadhaar card, photographs and transfer certificate."
  },
  {
    keys: ["fee", "fees"],
    answer: "Fees depend on the selected course and college. Please contact the admission office for the latest fee details."
  },
  {
    keys: ["eligibility"],
    answer: "Eligibility depends on the course. For MCA, graduation and applicable admission criteria are required."
  },
  {
    keys: ["mca"],
    answer: "MCA is a postgraduate computer application course. It focuses on programming, databases, software development and computer applications."
  },
  {
    keys: ["mba"],
    answer: "MBA is a postgraduate management course. It covers marketing, finance, HR and business management."
  },
  {
    keys: ["bca"],
    answer: "BCA is an undergraduate computer application course covering programming, databases and software fundamentals."
  },
  {
    keys: ["placement", "job"],
    answer: "Placement opportunities depend on the college and course. Students should develop technical skills, communication and interview preparation."
  },
  {
    keys: ["scholarship"],
    answer: "Scholarships may be available through government and institutional schemes. Eligibility depends on the scheme and student details."
  },
  {
    keys: ["contact", "phone", "email"],
    answer: "Please contact your college admission office for verified phone numbers, email addresses and office timings."
  },
  {
    keys: ["hello", "hi", "hey"],
    answer: "Hello! 😊 How can I help you with college admission today?"
  },
  {
    keys: ["thank"],
    answer: "You're welcome! 😊 Happy to help."
  },
  {
    keys: ["who are you", "your name"],
    answer: "I am Smart College Admission Assistant, designed to help students with admission information."
  }
];

const courses = [
  { name: "MCA", interest: "technology", description: "Computer applications and software development" },
  { name: "BCA", interest: "technology", description: "Programming and computer fundamentals" },
  { name: "B.Sc Computer Science", interest: "technology", description: "Computer science and programming" },
  { name: "MBA", interest: "business", description: "Management, finance and marketing" },
  { name: "BBA", interest: "business", description: "Business administration and management" },
  { name: "B.Com", interest: "commerce", description: "Accounting, finance and commerce" }
];

const documentNames = [
  "10th Marksheet",
  "12th Marksheet",
  "Graduation Marksheet",
  "Transfer Certificate",
  "Aadhaar Card",
  "Passport Size Photographs",
  "Caste Certificate (if applicable)",
  "Income Certificate (if applicable)",
  "Domicile Certificate (if applicable)"
];

function App() {
  const [activeTab, setActiveTab] = useState("Chatbot");
  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admissionMessages")) || initialMessages;
    } catch {
      return initialMessages;
    }
  });

  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [listening, setListening] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [student, setStudent] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admissionStudent")) || {
        name: "",
        email: "",
        phone: "",
        course: "MCA"
      };
    } catch {
      return { name: "", email: "", phone: "", course: "MCA" };
    }
  });

  const [marks, setMarks] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("MCA");
  const [eligibilityResult, setEligibilityResult] = useState("");
  const [interest, setInterest] = useState("technology");
  const [checkedDocs, setCheckedDocs] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admissionDocs")) || [];
    } catch {
      return [];
    }
  });

  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState(5);
  const [feedbackList, setFeedbackList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("admissionFeedback")) || [];
    } catch {
      return [];
    }
  });

  const [registrationDone, setRegistrationDone] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("admissionMessages", JSON.stringify(messages));
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    localStorage.setItem("admissionStudent", JSON.stringify(student));
  }, [student]);

  useEffect(() => {
    localStorage.setItem("admissionDocs", JSON.stringify(checkedDocs));
  }, [checkedDocs]);

  useEffect(() => {
    localStorage.setItem("admissionFeedback", JSON.stringify(feedbackList));
  }, [feedbackList]);

  const getAnswer = (question) => {
    const q = question.toLowerCase();

    const match = knowledge.find(item =>
      item.keys.some(key => q.includes(key))
    );

    if (match) return match.answer;

    if (q.includes("नमस्कार") || q.includes("नमस्ते")) {
      return "नमस्कार! 😊 मी तुम्हाला कॉलेज admission संदर्भात मदत करू शकतो.";
    }

    if (q.includes("शुल्क") || q.includes("फी")) {
      return "कोर्सनुसार फी वेगळी असते. योग्य माहितीसाठी कॉलेज admission office शी संपर्क करा.";
    }

    if (q.includes("प्रवेश") || q.includes("दाखला")) {
      return "प्रवेशासाठी eligibility तपासा आणि आवश्यक documents तयार ठेवा.";
    }

    return "Sorry! I could not understand your question. Please ask about courses, admission, fees, eligibility, documents or scholarships. 😊";
  };

  const sendMessage = (text = input) => {
    const question = text.trim();
    if (!question || typing) return;

    setMessages(prev => [...prev, { sender: "user", text: question }]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const answer = getAnswer(question);
      setMessages(prev => [...prev, { sender: "bot", text: answer }]);
      setTyping(false);
    }, 900);
  };

  const clearChat = () => {
    setMessages(initialMessages);
    localStorage.setItem("admissionMessages", JSON.stringify(initialMessages));
  };

  const speakAnswer = (text) => {
    if (!("speechSynthesis" in window)) {
      alert("Your browser does not support voice response.");
      return;
    }

    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = /[\u0900-\u097F]/.test(text) ? "mr-IN" : "en-IN";
    speech.rate = 0.9;
    window.speechSynthesis.speak(speech);
  };

  const startVoice = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice input is not supported. Please use Google Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onerror = (event) => {
      if (event.error === "no-speech") {
        alert("No speech detected. Please speak clearly and try again.");
      } else {
        alert("Voice error: " + event.error);
      }
    };

    recognition.onend = () => setListening(false);

    recognition.start();
  };

  const registerStudent = (e) => {
    e.preventDefault();

    if (!student.name || !student.email || !student.phone) {
      alert("Please fill all student details.");
      return;
    }

    setRegistrationDone(true);
    alert("Student profile saved successfully!");
  };

  const checkEligibility = () => {
    const percentage = Number(marks);

    if (!marks || percentage < 0 || percentage > 100) {
      setEligibilityResult("Please enter valid marks between 0 and 100.");
      return;
    }

    if (selectedCourse === "MCA") {
      setEligibilityResult(
        percentage >= 50
          ? "Your marks meet this sample percentage benchmark. Final MCA eligibility depends on graduation, entrance and applicable admission rules."
          : "Your marks are below this sample 50% benchmark. Please verify the current official MCA admission criteria."
      );
    } else if (percentage >= 45) {
      setEligibilityResult(
        "Your marks meet this sample percentage benchmark. Please confirm the official course eligibility rules with the college."
      );
    } else {
      setEligibilityResult(
        "Your marks are below this sample benchmark. Please check the official college admission requirements."
      );
    }
  };

  const toggleDocument = (doc) => {
    setCheckedDocs(prev =>
      prev.includes(doc)
        ? prev.filter(item => item !== doc)
        : [...prev, doc]
    );
  };

  const submitFeedback = (e) => {
    e.preventDefault();

    if (!feedback.trim()) {
      alert("Please write your feedback.");
      return;
    }

    setFeedbackList(prev => [
      ...prev,
      {
        rating,
        comment: feedback,
        date: new Date().toLocaleDateString()
      }
    ]);

    setFeedback("");
    alert("Thank you for your feedback! ⭐");
  };

  const recommendedCourses = courses.filter(
    course => course.interest === interest
  );

  const suggestions = [
    "What courses are available?",
    "What documents are required?",
    "Tell me about MCA",
    "How can I apply for admission?",
    "Tell me about scholarships"
  ];

  const tabs = [
    "Chatbot",
    "Dashboard",
    "Eligibility",
    "Scholarships",
    "Documents",
    "Recommendations",
    "Feedback"
  ];

  const styles = `
    * { box-sizing: border-box; }
    body { margin: 0; font-family: Arial, sans-serif; }
    .app {
      min-height: 100vh;
      background: #f5f2fc;
      color: #242038;
      transition: .3s;
    }
    .app.dark { background: #171326; color: #f4efff; }
    .navbar {
      background: #542b91;
      color: white;
      padding: 17px 5%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      box-shadow: 0 4px 15px #0002;
    }
    .brand { font-size: 20px; font-weight: bold; }
    .nav-actions { display: flex; align-items: center; gap: 10px; }
    .theme-btn, .nav-btn {
      border: 1px solid #ffffff70;
      background: #ffffff18;
      color: white;
      border-radius: 8px;
      padding: 9px 13px;
      cursor: pointer;
    }
    .tabs {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px;
      padding: 15px;
      background: white;
      box-shadow: 0 2px 8px #0001;
    }
    .dark .tabs { background: #211a35; }
    .tab {
      border: 0;
      border-radius: 8px;
      padding: 10px 14px;
      background: #eee8f8;
      color: #542b91;
      font-weight: bold;
      cursor: pointer;
    }
    .tab.active { background: #542b91; color: white; }
    .main { max-width: 1100px; margin: auto; padding: 30px 18px; }
    .hero { text-align: center; margin-bottom: 25px; }
    .hero h1 { color: #6739a8; font-size: 32px; margin-bottom: 10px; }
    .dark .hero h1 { color: #c8a9ff; }
    .hero p { line-height: 1.6; color: #777; }
    .dark .hero p { color: #c8bfd8; }
    .panel {
      background: white;
      color: #29233a;
      border-radius: 16px;
      padding: 24px;
      box-shadow: 0 6px 25px #38245b12;
      margin-bottom: 20px;
    }
    .dark .panel { background: #251d3b; color: #f4efff; }
    .panel h2 { color: #6336a1; margin-top: 0; }
    .dark .panel h2 { color: #c8a9ff; }
    .chat-box { height: 420px; overflow-y: auto; padding: 12px; background: #f8f6fc; border-radius: 12px; }
    .dark .chat-box { background: #1b162b; }
    .message { max-width: 85%; padding: 12px 15px; border-radius: 14px; margin: 12px 0; line-height: 1.5; white-space: pre-wrap; }
    .user { margin-left: auto; background: #6739a8; color: white; border-bottom-right-radius: 3px; }
    .bot { margin-right: auto; background: #e9e0f7; color: #2b2140; border-bottom-left-radius: 3px; }
    .message button { border: 0; background: transparent; cursor: pointer; font-size: 17px; margin-left: 8px; }
    .chat-input { display: flex; gap: 8px; margin-top: 15px; }
    input, select, textarea {
      width: 100%; padding: 12px; border: 1px solid #d9cfe9;
      border-radius: 8px; font-size: 15px; outline-color: #6739a8;
      background: white; color: #29233a;
    }
    textarea { resize: vertical; min-height: 90px; }
    .primary, .secondary {
      padding: 11px 17px; border: 0; border-radius: 8px;
      cursor: pointer; font-weight: bold; white-space: nowrap;
    }
    .primary { background: #6739a8; color: white; }
    .secondary { background: #eee7f8; color: #542b91; }
    .primary:hover { background: #492477; }
    .suggestions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 15px; }
    .suggestions button {
      background: #f0e9fa; color: #542b91; border: 0;
      border-radius: 20px; padding: 9px 13px; cursor: pointer;
    }
    .typing { color: #8a6bb5; font-style: italic; padding: 10px; }
    .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
    .field { display: flex; flex-direction: column; gap: 7px; }
    .field label { font-weight: bold; }
    .full { grid-column: 1 / -1; }
    .cards { display: grid; grid-template-columns: repeat(auto-fit,minmax(210px,1fr)); gap: 15px; }
    .mini-card {
      background: #f3edfb; border-radius: 12px; padding: 18px;
      border-left: 4px solid #6739a8;
    }
    .dark .mini-card { background: #34294d; }
    .mini-card h3 { color: #6739a8; margin-top: 5px; }
    .dark .mini-card h3 { color: #d1baff; }
    .big-number { font-size: 30px; font-weight: bold; color: #6739a8; }
    .dark .big-number { color: #d1baff; }
    .progress { height: 10px; background: #e4dced; border-radius: 20px; overflow: hidden; margin: 12px 0; }
    .progress-fill { height: 100%; background: #7544b5; transition: width .3s; }
    .check-row { display: flex; gap: 12px; padding: 12px; border-bottom: 1px solid #e7dfef; align-items: center; }
    .check-row input { width: auto; }
    .result { margin-top: 15px; padding: 14px; background: #eee7f8; border-radius: 10px; line-height: 1.5; }
    .dark .result { background: #382b52; }
    .stars { font-size: 24px; color: #e4a51b; cursor: pointer; }
    .footer { text-align: center; padding: 20px; color: #887c99; font-size: 13px; }
    .empty { color: #897d9a; text-align: center; padding: 25px; }
    @media(max-width:650px) {
      .navbar { justify-content: center; text-align: center; }
      .brand { width: 100%; }
      .main { padding: 20px 12px; }
      .hero h1 { font-size: 25px; }
      .form-grid { grid-template-columns: 1fr; }
      .full { grid-column: auto; }
      .chat-input { flex-wrap: wrap; }
      .chat-input input { min-width: 100%; }
      .message { max-width: 95%; }
      .tabs { justify-content: flex-start; }
    }
  `;

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <style>{styles}</style>

      <header className="navbar">
        <div className="brand">🎓 Smart Admission Assistant</div>
        <div className="nav-actions">
          <span>● Online</span>
          <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>
      </header>

      <nav className="tabs">
        {tabs.map(tab => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      <main className="main">
        <div className="hero">
          <h1>Welcome to Smart College Admission Assistant</h1>
          <p>Your smart companion for college admissions, courses and student guidance.</p>
        </div>

        {activeTab === "Chatbot" && (
          <section className="panel">
            <h2>🤖 Admission Chatbot</h2>
            <div className="chat-box">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.sender}`}>
                  <strong>{msg.sender === "bot" ? "Assistant" : "You"}: </strong>
                  {msg.text}
                  {msg.sender === "bot" && (
                    <button title="Listen" onClick={() => speakAnswer(msg.text)}>🔊</button>
                  )}
                </div>
              ))}
              {typing && <div className="typing">Assistant is typing...</div>}
              <div ref={chatEndRef} />
            </div>

            <div className="suggestions">
              {suggestions.map((s, i) => (
                <button key={i} onClick={() => sendMessage(s)}>{s}</button>
              ))}
            </div>

            <div className="chat-input">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && sendMessage()}
                placeholder="Type your question here..."
              />
              <button className="secondary" onClick={startVoice}>
                {listening ? "🎙️ Listening..." : "🎤 Voice"}
              </button>
              <button className="primary" onClick={() => sendMessage()}>Send ➤</button>
            </div>
            <button className="secondary" style={{ marginTop: 12 }} onClick={clearChat}>
              🗑️ Clear Chat
            </button>
            <p style={{ fontSize: 12, color: "#998da8" }}>
              Note: Chatbot uses predefined responses. Voice recognition requires browser support.
            </p>
          </section>
        )}

        {activeTab === "Dashboard" && (
          <section className="panel">
            <h2>📊 Student Dashboard</h2>
            <form onSubmit={registerStudent}>
              <div className="form-grid">
                <div className="field">
                  <label>Student Name</label>
                  <input
                    required
                    placeholder="Enter your name"
                    value={student.name}
                    onChange={e => setStudent({ ...student, name: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={student.email}
                    onChange={e => setStudent({ ...student, email: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Mobile Number</label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10 digit mobile number"
                    value={student.phone}
                    onChange={e => setStudent({ ...student, phone: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label>Interested Course</label>
                  <select
                    value={student.course}
                    onChange={e => setStudent({ ...student, course: e.target.value })}
                  >
                    {courses.map(c => <option key={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div className="full">
                  <button className="primary" type="submit">Save Student Profile</button>
                </div>
              </div>
            </form>

            {registrationDone && <div className="result">✅ Student profile saved successfully!</div>}

            <div className="cards" style={{ marginTop: 22 }}>
              <div className="mini-card">
                <h3>Student</h3>
                <strong>{student.name || "Not registered"}</strong>
              </div>
              <div className="mini-card">
                <h3>Selected Course</h3>
                <strong>{student.course}</strong>
              </div>
              <div className="mini-card">
                <h3>Documents Completed</h3>
                <strong>{checkedDocs.length} / {documentNames.length}</strong>
              </div>
              <div className="mini-card">
                <h3>Chat Messages</h3>
                <strong>{messages.length}</strong>
              </div>
            </div>
          </section>
        )}

        {activeTab === "Eligibility" && (
          <section className="panel">
            <h2>🎯 Admission Eligibility Checker</h2>
            <p>Enter your marks to check a sample eligibility benchmark.</p>
            <div className="form-grid">
              <div className="field">
                <label>Select Course</label>
                <select value={selectedCourse} onChange={e => setSelectedCourse(e.target.value)}>
                  {courses.map(c => <option key={c.name}>{c.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Percentage (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={marks}
                  onChange={e => setMarks(e.target.value)}
                  placeholder="Enter percentage"
                />
              </div>
              <div className="full">
                <button className="primary" onClick={checkEligibility}>Check Eligibility</button>
              </div>
            </div>
            {eligibilityResult && <div className="result">📌 {eligibilityResult}</div>}
            <p style={{ color: "#9a8da8", fontSize: 12 }}>
              This is only a sample checker, not an official admission decision. Always verify current course rules.
            </p>
          </section>
        )}

        {activeTab === "Scholarships" && (
          <section className="panel">
            <h2>🎓 Scholarship Finder</h2>
            <p>Explore scholarship categories and check official scheme requirements.</p>
            <div className="cards">
              <div className="mini-card">
                <h3>🏛️ Government Scholarships</h3>
                <p>Explore central and state government scholarship schemes.</p>
                <a href="https://scholarships.gov.in/" target="_blank" rel="noreferrer">National Scholarship Portal ↗</a>
              </div>
              <div className="mini-card">
                <h3>📚 State Scholarships</h3>
                <p>Check Maharashtra state scholarship schemes and eligibility.</p>
                <a href="https://mahadbt.maharashtra.gov.in/" target="_blank" rel="noreferrer">MahaDBT Portal ↗</a>
              </div>
              <div className="mini-card">
                <h3>🏫 College Scholarships</h3>
                <p>Ask your college about merit-based and institution-specific support.</p>
              </div>
            </div>
            <div className="result">
              💡 Keep your marksheets, income certificate and other required documents ready. Scheme eligibility varies.
            </div>
          </section>
        )}

        {activeTab === "Documents" && (
          <section className="panel">
            <h2>📁 Admission Document Checklist</h2>
            <p>Tick the documents you have prepared.</p>
            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: `${checkedDocs.length / documentNames.length * 100}%` }}
              />
            </div>
            <strong>{checkedDocs.length} of {documentNames.length} completed</strong>

            {documentNames.map(doc => (
              <label className="check-row" key={doc}>
                <input
                  type="checkbox"
                  checked={checkedDocs.includes(doc)}
                  onChange={() => toggleDocument(doc)}
                />
                <span style={{ textDecoration: checkedDocs.includes(doc) ? "line-through" : "none" }}>
                  {doc}
                </span>
              </label>
            ))}
            <button className="secondary" style={{ marginTop: 15 }} onClick={() => setCheckedDocs([])}>
              Reset Checklist
            </button>
          </section>
        )}

        {activeTab === "Recommendations" && (
          <section className="panel">
            <h2>✨ Smart Course Recommendation</h2>
            <p>Choose your area of interest to explore suggested courses.</p>
            <div className="field">
              <label>Your Interest</label>
              <select value={interest} onChange={e => setInterest(e.target.value)}>
                <option value="technology">Technology & Computers</option>
                <option value="business">Business & Management</option>
                <option value="commerce">Commerce & Finance</option>
              </select>
            </div>
            <div className="cards" style={{ marginTop: 20 }}>
              {recommendedCourses.map(course => (
                <div className="mini-card" key={course.name}>
                  <h3>🎓 {course.name}</h3>
                  <p>{course.description}</p>
                  <button
                    className="secondary"
                    onClick={() => {
                      setStudent({ ...student, course: course.name });
                      setActiveTab("Dashboard");
                    }}
                  >
                    Select Course
                  </button>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: "#998da8" }}>
              Suggestions are based on selected interests, not an AI prediction.
            </p>
          </section>
        )}

        {activeTab === "Feedback" && (
          <section className="panel">
            <h2>⭐ Student Feedback</h2>
            <form onSubmit={submitFeedback}>
              <div className="field">
                <label>Rate your experience</label>
                <div className="stars">
                  {[1, 2, 3, 4, 5].map(n => (
                    <span key={n} onClick={() => setRating(n)}>
                      {n <= rating ? "★" : "☆"}
                    </span>
                  ))}
                </div>
              </div>
              <div className="field" style={{ marginTop: 18 }}>
                <label>Your Feedback</label>
                <textarea
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  placeholder="Write your feedback here..."
                />
              </div>
              <button className="primary" style={{ marginTop: 15 }} type="submit">
                Submit Feedback
              </button>
            </form>

            <h3 style={{ marginTop: 25 }}>Recent Feedback</h3>
            {feedbackList.length === 0 ? (
              <p className="empty">No feedback submitted yet.</p>
            ) : (
              feedbackList.map((item, i) => (
                <div className="mini-card" key={i} style={{ marginTop: 10 }}>
                  <strong>{"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}</strong>
                  <p>{item.comment}</p>
                  <small>{item.date}</small>
                </div>
              ))
            )}
          </section>
        )}
      </main>

      <footer className="footer">
        © 2026 Smart College Admission Assistant | Student Support Platform
      </footer>
    </div>
  );
}

export default App;
