/**
 * Campus Event Management & Registration Portal
 * Simple, modular Vanilla JavaScript for 1st Semester Project
 * Uses localStorage for full offline persistence without complex backend setup.
 */

// --- Default Demo Data (Preloaded on first visit) ---
const INITIAL_EVENTS = [
  {
    id: "evt-101",
    title: "InnovateX: Annual Campus Hackathon 2026",
    category: "Fest",
    date: "2026-12-15",
    time: "09:00 AM - 05:00 PM",
    venue: "Main Auditorium & Computing Lab",
    description: "A 24-hour hackathon to build software and hardware solutions addressing real-world problems. Exciting cash prizes, certificates, and mentorship from industry leaders.",
    eligibility: "Open to all Engineering & BCA/MCA students",
    totalSeats: 50,
    seatsBooked: 42
  },
  {
    id: "evt-102",
    title: "Hands-on Workshop: Intro to AI & Machine Learning",
    category: "Workshop",
    date: "2026-12-08",
    time: "10:30 AM - 01:30 PM",
    venue: "Seminar Hall B (Block 2)",
    description: "Learn Python fundamentals for AI, explore neural networks, and train your very first image classification model from scratch.",
    eligibility: "1st & 2nd Year Students (Basic Python helpful)",
    totalSeats: 30,
    seatsBooked: 28
  },
  {
    id: "evt-103",
    title: "Seminar: Future of Cloud & Cybersecurity",
    category: "Seminar",
    date: "2026-12-18",
    time: "02:00 PM - 04:30 PM",
    venue: "Conference Room 1",
    description: "Distinguished tech architects share practical roadmaps for landing roles in cloud infrastructure, ethical hacking, and defense operations.",
    eligibility: "All Branches & Semesters",
    totalSeats: 40,
    seatsBooked: 40 // Sold out test case
  },
  {
    id: "evt-104",
    title: "CodeChef Chapter: Speed Debugging Challenge",
    category: "Competition",
    date: "2026-12-22",
    time: "11:00 AM - 01:00 PM",
    venue: "Computer Lab 4",
    description: "Test your algorithmic problem solving and bug-hunting skills against the clock. Top 3 coders win goodies and certificates.",
    eligibility: "Open to 1st & 2nd Semester students",
    totalSeats: 35,
    seatsBooked: 15
  },
  {
    id: "evt-105",
    title: "Sanskriti: Inter-College Cultural Evening",
    category: "Fest",
    date: "2026-12-28",
    time: "05:00 PM - 09:00 PM",
    venue: "Open Air Amphitheatre",
    description: "An evening full of vibrant music, drama, solo & group dance performances, and campus band wars.",
    eligibility: "All Campus Students & Faculty",
    totalSeats: 150,
    seatsBooked: 110
  }
];

// --- Storage Keys ---
const STORAGE_EVENTS_KEY = "campus_portal_events";
const STORAGE_REGS_KEY = "campus_portal_registrations";

// --- State Management ---
let events = [];
let registrations = [];
let currentFilter = "All";
let searchQuery = "";
let selectedEventForReg = null;

// --- Initialize App ---
document.addEventListener("DOMContentLoaded", () => {
  loadData();
  setupEventListeners();
  renderEvents();
  updateStats();
  renderOrganizerTable();
});

// Load data from localStorage or fallback to defaults
function loadData() {
  const savedEvents = localStorage.getItem(STORAGE_EVENTS_KEY);
  if (savedEvents) {
    try {
      events = JSON.parse(savedEvents);
    } catch (e) {
      events = [...INITIAL_EVENTS];
    }
  } else {
    events = [...INITIAL_EVENTS];
    saveEventsToStorage();
  }

  const savedRegs = localStorage.getItem(STORAGE_REGS_KEY);
  if (savedRegs) {
    try {
      registrations = JSON.parse(savedRegs);
    } catch (e) {
      registrations = [];
    }
  } else {
    // Generate initial sample registrations matching booked counts for demo
    registrations = [
      {
        regId: "REG-2026-8941",
        eventId: "evt-101",
        eventTitle: "InnovateX: Annual Campus Hackathon 2026",
        studentName: "Aman Sharma",
        rollNo: "26CS014",
        email: "aman.s@campus.edu",
        branch: "Computer Science",
        semester: "1st Sem",
        phone: "9876543210",
        timestamp: "2026-11-28 14:20"
      },
      {
        regId: "REG-2026-8942",
        eventId: "evt-102",
        eventTitle: "Hands-on Workshop: Intro to AI & Machine Learning",
        studentName: "Priya Verma",
        rollNo: "26IT029",
        email: "priya.v@campus.edu",
        branch: "Information Tech",
        semester: "1st Sem",
        phone: "9812345678",
        timestamp: "2026-11-29 11:15"
      }
    ];
    saveRegsToStorage();
  }
}

function saveEventsToStorage() {
  localStorage.setItem(STORAGE_EVENTS_KEY, JSON.stringify(events));
}

function saveRegsToStorage() {
  localStorage.setItem(STORAGE_REGS_KEY, JSON.stringify(registrations));
}

// --- Setup UI Event Listeners ---
function setupEventListeners() {
  // Navigation Tabs (Student View vs Organizer Portal)
  document.getElementById("btnStudentView").addEventListener("click", () => switchView("student"));
  document.getElementById("btnOrganizerView").addEventListener("click", () => switchView("organizer"));

  // Category Filter Chips
  const filterChips = document.querySelectorAll(".category-chip");
  filterChips.forEach(chip => {
    chip.addEventListener("click", (e) => {
      filterChips.forEach(c => c.classList.remove("active"));
      e.target.classList.add("active");
      currentFilter = e.target.getAttribute("data-category");
      renderEvents();
    });
  });

  // Search Input
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase().trim();
    renderEvents();
  });

  // Registration Form Submit
  document.getElementById("studentRegForm").addEventListener("submit", handleStudentRegistration);

  // Create Event Form Submit (Organizer)
  document.getElementById("createEventForm").addEventListener("submit", handleCreateEvent);

  // Close Modals on Overlay or close button click
  document.querySelectorAll(".modal-overlay").forEach(overlay => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeAllModals();
      }
    });
  });

  document.querySelectorAll(".close-modal-btn").forEach(btn => {
    btn.addEventListener("click", closeAllModals);
  });

  // Print Slip Button
  document.getElementById("btnPrintSlip").addEventListener("click", () => {
    window.print();
  });

  // Open Create Event Modal Button
  document.getElementById("btnOpenCreateModal").addEventListener("click", () => {
    document.getElementById("createEventForm").reset();
    openModal("createEventModal");
  });

  // Reset Demo Data Button
  document.getElementById("btnResetDemoData").addEventListener("click", () => {
    if (confirm("Reset portal to initial demo events and registrations?")) {
      localStorage.removeItem(STORAGE_EVENTS_KEY);
      localStorage.removeItem(STORAGE_REGS_KEY);
      loadData();
      renderEvents();
      updateStats();
      renderOrganizerTable();
      showToast("Data reset to initial demo state!", "info");
    }
  });
}

// --- Switch between Student & Organizer views ---
function switchView(viewName) {
  const studentViewBtn = document.getElementById("btnStudentView");
  const organizerViewBtn = document.getElementById("btnOrganizerView");
  const studentSection = document.getElementById("studentSection");
  const organizerSection = document.getElementById("organizerSection");
  const heroSection = document.getElementById("heroSection");

  if (viewName === "student") {
    studentViewBtn.classList.add("active");
    studentViewBtn.classList.remove("secondary");
    organizerViewBtn.classList.remove("active");
    organizerViewBtn.classList.add("secondary");

    studentSection.style.display = "block";
    organizerSection.style.display = "none";
    heroSection.style.display = "block";
  } else {
    organizerViewBtn.classList.add("active");
    organizerViewBtn.classList.remove("secondary");
    studentViewBtn.classList.remove("active");
    studentViewBtn.classList.add("secondary");

    studentSection.style.display = "none";
    organizerSection.style.display = "block";
    heroSection.style.display = "none";
    renderOrganizerTable();
  }
}

// --- Update Top Hero Statistics ---
function updateStats() {
  const totalEventsCount = events.length;
  let totalCapacity = 0;
  let totalBooked = 0;

  events.forEach(evt => {
    totalCapacity += Number(evt.totalSeats);
    totalBooked += Number(evt.seatsBooked);
  });

  const availableSeats = Math.max(0, totalCapacity - totalBooked);

  document.getElementById("statTotalEvents").innerText = totalEventsCount;
  document.getElementById("statTotalBooked").innerText = totalBooked;
  document.getElementById("statSeatsLeft").innerText = availableSeats;
}

// --- Render Event Cards for Students ---
function renderEvents() {
  const grid = document.getElementById("eventsGrid");
  grid.innerHTML = "";

  // Filter based on category and search query
  const filteredEvents = events.filter(evt => {
    const matchesCategory = (currentFilter === "All" || evt.category.toLowerCase() === currentFilter.toLowerCase());
    const matchesSearch = evt.title.toLowerCase().includes(searchQuery) ||
                          evt.description.toLowerCase().includes(searchQuery) ||
                          evt.venue.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filteredEvents.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; padding: 3rem; background: white; border-radius: 12px; border: 1px dashed #cbd5e1;">
        <h3 style="color: #64748b; margin-bottom: 8px;">No events found</h3>
        <p style="color: #94a3b8; font-size: 0.9rem;">Try selecting a different category or clearing your search keywords.</p>
      </div>
    `;
    return;
  }

  filteredEvents.forEach(evt => {
    const seatsRemaining = Math.max(0, evt.totalSeats - evt.seatsBooked);
    const percentBooked = Math.min(100, Math.round((evt.seatsBooked / evt.totalSeats) * 100));

    // Determine Status Badge & Colors
    let statusClass = "status-open";
    let statusText = `${seatsRemaining} Seats Left`;
    let progressColorClass = "";
    let isFull = false;

    if (seatsRemaining === 0) {
      statusClass = "status-full";
      statusText = "FULL / CLOSED";
      progressColorClass = "danger";
      isFull = true;
    } else if (seatsRemaining <= 5) {
      statusClass = "status-fast";
      statusText = `Fast Filling (${seatsRemaining} left)`;
      progressColorClass = "warning";
    }

    // Category Badge Class
    const catClass = getCategoryBadgeClass(evt.category);

    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `
      <div class="card-header-bar">
        <span class="category-badge ${catClass}">${escapeHtml(evt.category)}</span>
        <span class="status-badge ${statusClass}">${statusText}</span>
      </div>
      <div class="card-body">
        <h3 class="event-title">${escapeHtml(evt.title)}</h3>
        <p class="event-desc">${escapeHtml(evt.description)}</p>
        
        <div class="event-meta">
          <div class="meta-item">
            📅 <strong>Date:</strong> ${escapeHtml(evt.date)}
          </div>
          <div class="meta-item">
            ⏰ <strong>Time:</strong> ${escapeHtml(evt.time)}
          </div>
          <div class="meta-item">
            📍 <strong>Venue:</strong> ${escapeHtml(evt.venue)}
          </div>
          <div class="meta-item">
            🎓 <strong>Eligibility:</strong> ${escapeHtml(evt.eligibility || 'Open for all students')}
          </div>
        </div>

        <div class="seat-progress-container">
          <div class="seat-labels">
            <span>Seat Capacity</span>
            <span>${evt.seatsBooked} / ${evt.totalSeats} Booked (${seatsRemaining} Available)</span>
          </div>
          <div class="progress-bar-bg">
            <div class="progress-bar-fill ${progressColorClass}" style="width: ${percentBooked}%"></div>
          </div>
        </div>
      </div>
      <div class="card-footer">
        <button 
          class="btn-register" 
          ${isFull ? "disabled" : ""} 
          onclick="openRegistrationModal('${evt.id}')">
          ${isFull ? "Registration Closed" : "Register Now"}
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}

function getCategoryBadgeClass(category) {
  switch (category.toLowerCase()) {
    case "fest": return "badge-fest";
    case "workshop": return "badge-workshop";
    case "seminar": return "badge-seminar";
    case "competition": return "badge-competition";
    default: return "badge-other";
  }
}

// --- Registration Logic ---
window.openRegistrationModal = function(eventId) {
  const event = events.find(e => e.id === eventId);
  if (!event) return;

  const seatsLeft = event.totalSeats - event.seatsBooked;
  if (seatsLeft <= 0) {
    showToast("Sorry! Registration is closed as all seats are booked.", "error");
    return;
  }

  selectedEventForReg = event;

  // Fill in modal header details
  document.getElementById("modalEventTitle").innerText = event.title;
  document.getElementById("modalEventMeta").innerText = `${event.date} | ${event.venue} | ${seatsLeft} Seats Remaining`;
  document.getElementById("hiddenEventId").value = event.id;

  // Clear previous inputs
  document.getElementById("studentRegForm").reset();

  openModal("registrationModal");
};

function handleStudentRegistration(e) {
  e.preventDefault();

  if (!selectedEventForReg) return;

  const event = events.find(ev => ev.id === selectedEventForReg.id);
  if (!event) return;

  // Crucial check: Prevent over-registration
  if (event.seatsBooked >= event.totalSeats) {
    showToast("Error: No seats left! Over-registration prevented.", "error");
    closeAllModals();
    renderEvents();
    return;
  }

  // Get student inputs
  const studentName = document.getElementById("regFullName").value.trim();
  const rollNo = document.getElementById("regRollNo").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const branch = document.getElementById("regBranch").value.trim();
  const semester = document.getElementById("regSemester").value;
  const phone = document.getElementById("regPhone").value.trim();

  // Generate unique Registration Pass ID: REG-<year>-<4 random digits>
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  const regId = `REG-2026-${randomSuffix}`;
  const now = new Date();
  const formattedTime = now.toLocaleDateString() + " " + now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  // Update seat count
  event.seatsBooked += 1;
  saveEventsToStorage();

  // Create registration record
  const newRegistration = {
    regId,
    eventId: event.id,
    eventTitle: event.title,
    studentName,
    rollNo,
    email,
    branch,
    semester,
    phone,
    timestamp: formattedTime
  };

  registrations.push(newRegistration);
  saveRegsToStorage();

  // Update UI stats and cards
  updateStats();
  renderEvents();
  renderOrganizerTable();

  // Close form modal
  closeAllModals();

  // Show Toast
  showToast(`Registration Successful! Pass generated: ${regId}`, "success");

  // Show Printable Confirmation Slip
  showConfirmationSlip(newRegistration, event);
}

// Display the Printable Confirmation Slip modal
function showConfirmationSlip(reg, event) {
  document.getElementById("slipRegId").innerText = reg.regId;
  document.getElementById("slipEventTitle").innerText = event.title;
  document.getElementById("slipDateTime").innerText = `${event.date} (${event.time})`;
  document.getElementById("slipVenue").innerText = event.venue;
  document.getElementById("slipStudentName").innerText = reg.studentName;
  document.getElementById("slipRollNo").innerText = reg.rollNo;
  document.getElementById("slipBranchSem").innerText = `${reg.branch} - ${reg.semester}`;
  document.getElementById("slipEmail").innerText = reg.email;
  document.getElementById("slipTimestamp").innerText = reg.timestamp;

  openModal("printableSlipModal");
}

// --- Organizer Dashboard Logic ---
function renderOrganizerTable() {
  const tableBody = document.getElementById("organizerTableBody");
  tableBody.innerHTML = "";

  if (events.length === 0) {
    tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: #94a3b8; padding: 2rem;">No events registered yet. Click "+ Create New Event" to add one.</td></tr>`;
    return;
  }

  events.forEach((evt, index) => {
    const seatsRemaining = Math.max(0, evt.totalSeats - evt.seatsBooked);
    const catClass = getCategoryBadgeClass(evt.category);

    const row = document.createElement("tr");
    row.innerHTML = `
      <td><strong>#${index + 1}</strong></td>
      <td>
        <strong>${escapeHtml(evt.title)}</strong><br>
        <small style="color: #64748b;">${escapeHtml(evt.venue)}</small>
      </td>
      <td><span class="category-badge ${catClass}">${escapeHtml(evt.category)}</span></td>
      <td>${escapeHtml(evt.date)}</td>
      <td>
        <strong>${evt.seatsBooked}</strong> / ${evt.totalSeats}
        <span style="display: block; font-size: 0.8rem; color: ${seatsRemaining === 0 ? '#ef4444' : '#10b981'}; font-weight: 600;">
          ${seatsRemaining === 0 ? 'Full' : seatsRemaining + ' free'}
        </span>
      </td>
      <td>
        <div class="action-btns">
          <button class="btn-sm btn-view" onclick="viewParticipants('${evt.id}')" title="View Registered Students">
            👥 Students (${evt.seatsBooked})
          </button>
          <button class="btn-sm btn-del" onclick="deleteEvent('${evt.id}')" title="Delete Event">
            🗑️ Delete
          </button>
        </div>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Handle Creating New Event by Organizer
function handleCreateEvent(e) {
  e.preventDefault();

  const title = document.getElementById("evtTitle").value.trim();
  const category = document.getElementById("evtCategory").value;
  const date = document.getElementById("evtDate").value;
  const time = document.getElementById("evtTime").value.trim();
  const venue = document.getElementById("evtVenue").value.trim();
  const totalSeats = parseInt(document.getElementById("evtCapacity").value, 10);
  const eligibility = document.getElementById("evtEligibility").value.trim();
  const description = document.getElementById("evtDescription").value.trim();

  if (totalSeats <= 0) {
    showToast("Total seat capacity must be at least 1", "error");
    return;
  }

  const newEvent = {
    id: "evt-" + Date.now(),
    title,
    category,
    date,
    time,
    venue,
    totalSeats,
    seatsBooked: 0,
    eligibility: eligibility || "Open to all students",
    description
  };

  events.unshift(newEvent);
  saveEventsToStorage();

  updateStats();
  renderEvents();
  renderOrganizerTable();

  closeAllModals();
  showToast(`Event "${title}" created successfully!`, "success");
}

// View Registered Students for an event
window.viewParticipants = function(eventId) {
  const event = events.find(e => e.id === eventId);
  if (!event) return;

  const eventParticipants = registrations.filter(r => r.eventId === eventId);

  document.getElementById("participantsModalTitle").innerText = `Participants: ${event.title}`;
  document.getElementById("participantsCountBadge").innerText = `${eventParticipants.length} Registered / ${event.totalSeats} Capacity`;

  const listContainer = document.getElementById("participantsTableBody");
  listContainer.innerHTML = "";

  if (eventParticipants.length === 0) {
    listContainer.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #94a3b8; padding: 2rem;">No students have registered for this event yet.</td></tr>`;
  } else {
    eventParticipants.forEach((p, idx) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${idx + 1}</td>
        <td><code>${escapeHtml(p.regId)}</code></td>
        <td><strong>${escapeHtml(p.studentName)}</strong></td>
        <td>${escapeHtml(p.rollNo)}</td>
        <td>${escapeHtml(p.branch)} (${escapeHtml(p.semester)})</td>
      `;
      listContainer.appendChild(tr);
    });
  }

  openModal("participantsModal");
};

// Delete Event
window.deleteEvent = function(eventId) {
  const event = events.find(e => e.id === eventId);
  if (!event) return;

  if (confirm(`Are you sure you want to delete "${event.title}"?`)) {
    events = events.filter(e => e.id !== eventId);
    // Optionally clean registrations
    registrations = registrations.filter(r => r.eventId !== eventId);
    saveEventsToStorage();
    saveRegsToStorage();

    updateStats();
    renderEvents();
    renderOrganizerTable();
    showToast("Event deleted successfully", "info");
  }
};

// --- Modal Helper Functions ---
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("open");
  }
}

function closeAllModals() {
  document.querySelectorAll(".modal-overlay").forEach(modal => {
    modal.classList.remove("open");
  });
  selectedEventForReg = null;
}

// --- Toast Notification Helper ---
function showToast(message, type = "info") {
  const toast = document.getElementById("toastBox");
  toast.innerText = message;
  toast.className = `toast-box show toast-${type}`;

  setTimeout(() => {
    toast.className = "toast-box";
  }, 3500);
}

// Security Helper: Escape HTML to prevent basic script injections
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
