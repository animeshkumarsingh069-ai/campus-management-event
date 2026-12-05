# 🎓 Campus Event Management & Registration Portal

> **First Semester Web Development Project**  
> Built with: **HTML5, CSS3, and Vanilla JavaScript (with LocalStorage)**  
> *Simple, clean, completely functional, and 100% explainable in Viva / Practical exams!*

---

## 📌 1. Project Overview (Aapka Project Kya Karta Hai)

Yeh ek web-based portal hai jo college ke fests, workshops, seminars, aur competitions ko manage karta hai. Isme do main roles hain:
1. **Students (Aam Chhatra):**
   - Upcoming campus events ko category-wise browse aur search kar sakte hain.
   - Live seat availability dekh sakte hain (kitni seats bachi hain).
   - Instant registration form bhar ke apni seat book kar sakte hain.
   - **Downloadable / Printable Confirmation Slip (Digital Pass)** receive karte hain with Unique ID & simulated QR Code.
   - Over-registration nahi ho sakta (agar seats 0 ho jayein toh registration auto-lock ho jata hai).

2. **Organizers / Admin (College Committee):**
   - Naye events create kar sakte hain (Schedule, Venue, Eligibility, Seat Limit, Description ke sath).
   - Har event ke registered students ki list dekh sakte hain.
   - Events ko delete ya monitor kar sakte hain.

---

## 🚀 2. How to Run (Project Kaise Run Karein)

Koi complex software ya node/python install karne ki zaroorat nahi hai:
1. Simply is folder mein `index.html` file par **Double Click** karein.
2. Yeh aapke kisi bhi web browser (Chrome, Edge, Firefox) mein instantly open ho jayega!
3. Agar chahein toh VS Code mein **Live Server** extension se bhi "Open with Live Server" kar sakte hain.

---

## 🧩 3. Key Modules Explained (Modules Kaise Kaam Karte Hain)

| Module | Kaam (Purpose) | Code Location |
| :--- | :--- | :--- |
| **1. Event Creation & Management** | Organizer naye events add karta hai aur purane events ko delete kar sakta hai. | `handleCreateEvent()` aur `deleteEvent()` in `app.js` |
| **2. Student Registration** | Student apna Name, Roll No, Branch, Semester, Email enter karke register karta hai. | `handleStudentRegistration()` in `app.js` |
| **3. Seat Limit & Over-Registration Prevention** | Check karta hai ki `seatsBooked < totalSeats`. Agar seats full ho jayein toh button disabled ho jata hai. | `openRegistrationModal()` aur `renderEvents()` |
| **4. Live Seat-Count Display** | Real-time progress bar aur countdown dikhata hai ki kitni seats bachi hain. | `renderEvents()` & `updateStats()` |
| **5. Confirmation Slip Generator** | Unique Pass ID (`REG-2026-XXXX`) generate karke printable modal show karta hai (`window.print()`). | `showConfirmationSlip()` |
| **6. Organizer Dashboard** | Sabhi events aur registered participants ka tabular overview dikhata hai. | `renderOrganizerTable()` aur `viewParticipants()` |

---

## 💡 4. Viva / Presentation Preparation Guide (Teacher ko kya bolna hai)

Jab examiner ya teacher aapse questions puchein, toh aap ye clear answers de sakte hain:

### Q1: "Aapne is project mein kaunsi technologies use ki hain?"
> **Answer:**  
> *"Sir/Ma'am, maine is project ko build karne ke liye pure **Frontend Stack** use kiya hai:*  
> - *Structure ke liye **HTML5** (semantic tags jaise header, nav, main, section, footer).*  
> - *Styling aur responsiveness ke liye **CSS3** (Flexbox, CSS Grid, Modals, aur `@media print` printable tickets ke liye).*  
> - *Logic aur DOM manipulation ke liye **Vanilla JavaScript (ES6)**.*  
> - *Data persistence ke liye browser ka **LocalStorage API** use kiya hai jisse page reload hone par bhi data delete nahi hota."*

---

### Q2: "Aap Over-Registration kaise rok rahe hain? (How do you prevent over-registration?)"
> **Answer:**  
> *"Sir, code mein humne 2-level check lagaya hai:*  
> 1. *Pehle UI level pe: Jab `seatsBooked >= totalSeats` ho jati hain, toh button automatic 'Registration Closed' ho jata hai aur `disabled` attribute lag jata hai.*  
> 2. *Doosra JavaScript level pe: Registration submit hone par function pehle check karta hai `if (event.seatsBooked >= event.totalSeats)`. Agar full hai toh alert/toast message de deta hai aur seat count increase nahi hota."*

---

### Q3: "Data kahan save ho raha hai? Kya backend database hai?"
> **Answer:**  
> *"Sir, kyunki yeh first semester ka web design project hai, isme humne client-side storage ke liye **HTML5 Web Storage (localStorage)** use kiya hai. Browser mein `localStorage.setItem()` aur `localStorage.getItem()` se data JSON format mein store hota hai. Future semester mein hum isme Node.js/Python aur MongoDB/MySQL backend bhi integrate kar sakte hain."*

---

### Q4: "Printable Confirmation Slip kaise generate ho rahi hai?"
> **Answer:**  
> *"Registration submit hote hi hum ek dynamic registration ID generate karte hain (e.g. `REG-2026-XXXX`) aur ek customized digital pass screen par show karte hain. Jab user 'Print / Save as PDF' par click karta hai, toh JavaScript ka `window.print()` trigger hota hai. Humne CSS mein `@media print` likha hai jo faltu buttons ko hide karke sirf clean ticket print/save karta hai."*

---

## 📁 5. Project File Structure (File Structure)

```text
Campus Event Management & Registration Portal/
│
├── index.html       --> Main Webpage (Semantic HTML, Modals, Layout)
├── style.css        --> Complete styling, responsive design, ticket print layout
├── app.js           --> Complete JavaScript logic, localStorage, event handlers
└── README.md        --> Project documentation & Viva preparation notes
```

---

## 🎯 6. Features Checklist
- [x] Pre-loaded with realistic college events (Hackathon, AI Workshop, Cloud Seminar, Speed Debugging, Cultural Fest).
- [x] Real-time category filtering (All, Fest, Workshop, Seminar, Competition) & instant search bar.
- [x] Live seat status badges (`Available`, `Fast Filling`, `FULL/CLOSED`).
- [x] Over-registration protection.
- [x] Instant Printable / PDF Confirmation Slip generation with unique ID and simulated QR.
- [x] Organizer dashboard with "Create Event" and "View Registered Students" list.
- [x] "Reset Demo Data" button in case you want to restore default events anytime during a demo!
