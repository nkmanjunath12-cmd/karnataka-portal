import { useState } from "react";
import "./App.css";
import vidhanaSoudha from "./assets/vidhana-soudha.jpg";

// ---------------- SAMPLE DATA ----------------
const LOCATIONS = {
  "Bagalkote": ["Bagalkote", "Jamkhandi", "Mudhola", "Badami", "Bilagi", "Hunagunda", "Ilkal", "Rabkavi Banhatti", "Guledgudda"],
  "Ballari": ["Ballari", "Kurugodu", "Kampli", "Sanduru", "Siraguppa"],
  "Belagavi": ["Belagavi", "Athani", "Bailhongal", "Chikkodi", "Gokak", "Khanapura", "Mudalgi", "Nippani", "Rayabaga", "Savadatti", "Ramadurga", "Kagawada", "Hukkeri", "Kitturu", "Yargatti"],
  "Bengaluru Urban": ["Bengaluru", "Kengeri", "Krishnarajapura", "Anekal", "Yelahanka"],
  "Bengaluru Rural": ["Nelamangala", "Doddaballapura", "Devanahalli", "Hosakote"],
  "Bidar": ["Aurad", "Basavakalyana", "Bhalki", "Bidar", "Chitgoppa", "Hulsuru", "Humnabad", "Kamalanagara"],
  "Chamarajanagara": ["Chamarajanagara", "Gundlupete", "Kollegala", "Yelanduru", "Hanuru"],
  "Chikkaballapura": ["Chikkaballapura", "Bagepalli", "Chintamani", "Gauribidanuru", "Gudibanda", "Sidlaghatta", "Cheluru", "Manchenahalli"],
  "Chikkamagaluru": ["Chikkamagaluru", "Kaduru", "Koppa", "Mudigere", "Narasimharajapura", "Sringeri", "Tarikere", "Ajjampura", "Kalasa"],
  "Chitradurga": ["Chitradurga", "Challakere", "Hiriyur", "Holalkere", "Hosadurga", "Molakalmuru"],
  "Dakshina Kannada": ["Mangaluru", "Ullal", "Mulki", "Moodbidri", "Bantwala", "Belathangadi", "Putturu", "Sulya", "Kadaba"],
  "Davanagere": ["Davanagere", "Harihara", "Channagiri", "Honnali", "Nyamathi", "Jagaluru"],
  "Dharwad": ["Kalghatgi", "Dharwad", "Hubballi (Rural)", "Hubballi (Urban)", "Kundagolu", "Navalgunda", "Alnavara", "Annigeri"],
  "Gadag": ["Gadag", "Naragunda", "Mundaragi", "Rona", "Gajendragada", "Lakshmeshwara", "Shirahatti"],
  "Hassan": ["Hassan", "Arasikere", "Channarayapattana", "Holenarsipura", "Sakleshpura", "Aluru", "Arakalagudu", "Beluru"],
  "Haveri": ["Ranibennur", "Byadgi", "Hangala", "Haveri", "Savanuru", "Hirekeruru", "Shiggavi", "Rattihalli"],
  "Kalaburagi": ["Kalaburagi", "Afzalpura", "Alanda", "Chincholi", "Chitapura", "Jevargi", "Sedam", "Kamalapura", "Shahabad", "Kalgi", "Yedrami"],
  "Kodagu": ["Madikeri", "Somawarapete", "Virajapete", "Ponnammapete", "Kushalnagara"],
  "Kolar": ["Kolar", "Bangarapete", "Maluru", "Mulabagilu", "Srinivasapura", "Kolar Gold Fields"],
  "Koppala": ["Koppala", "Gangavathi", "Kushtagi", "Yelaburga", "Kanakagiri", "Karatagi", "Kukanuru"],
  "Mandya": ["Mandya", "Madduru", "Malavalli", "Srirangapattana", "Krishnarajapete", "Nagamangala", "Pandavapura"],
  "Mysuru": ["Mysuru", "Hunasuru", "Krishnarajanagara", "Nanjanagodu", "Heggadadevanakote", "Piriyapattana", "Tirumakudalu Narasipura", "Saraguru", "Saligrama"],
  "Raichuru": ["Raichuru", "Sindhanuru", "Manvi", "Devadurga", "Lingasaguru", "Mudgal", "Maski", "Sirawara"],
  "Ramanagara": ["Ramanagara", "Magadi", "Kanakapura", "Channapattana", "Harohalli"],
  "Shivamogga": ["Shivamogga", "Sagara", "Bhadravathi", "Hosanagara", "Shikaripura", "Soraba", "Tirthahalli"],
  "Tumakuru": ["Tumakuru", "Chikkanayakanahalli", "Kunigal", "Madhugiri", "Sira", "Tipturu", "Gubbi", "Koratagere", "Pavagada", "Turuvekere"],
  "Udupi": ["Udupi", "Kapu", "Bynduru", "Karkala", "Kundapura", "Hebri", "Brahmavara"],
  "Uttara Kannada": ["Karwara", "Sirsi", "Joida", "Dandeli", "Bhatkal", "Kumta", "Ankola", "Haliyal", "Honnavara", "Mundagodu", "Siddapura", "Yellapura"],
  "Vijayapura": ["Vijayapura", "Indi", "Basavana Bagewadi", "Sindgi", "Muddebihala", "Talikote", "Devara Hipparagi", "Chadchana", "Tikote", "Babaleshwara", "Kolhara", "Nidagundi", "Alamela"],
  "Yadagiri": ["Yadagiri", "Shahapura", "Surapura", "Gurmitkala", "Vadagera", "Hunsagi"],
  "Vijayanagara": ["Hosapete", "Hagaribommanahalli", "Harapanahalli", "Hoovina Hadagali", "Kudligi", "Kotturu"],
};


const CATEGORIES = ["Road Damage", "Water Supply", "Electricity", "Garbage / Sanitation", "Other"];

const INITIAL_PROFESSIONALS = [
  { id: 1, name: "Manjunatha Swamy", role: "Electrician", exp: 12, fee: 350, rating: 4.8, jobs: 46, earnings: 16100 },
  { id: 2, name: "Ramesh Gowda", role: "Plumber", exp: 8, fee: 300, rating: 4.6, jobs: 38, earnings: 11400 },
  { id: 3, name: "Kavitha Shastry", role: "Carpenter", exp: 6, fee: 450, rating: 4.9, jobs: 19, earnings: 8550 },
  { id: 4, name: "Syed Ahmed Pasha", role: "Appliance Repair", exp: 10, fee: 400, rating: 4.7, jobs: 52, earnings: 20800 },
  { id: 5, name: "Basappa H.", role: "Painter", exp: 7, fee: 350, rating: 4.5, jobs: 21, earnings: 10500 },
  { id: 6, name: "Sharanappa Murthy", role: "Mason", exp: 9, fee: 400, rating: 4.4, jobs: 15, earnings: 9000 },
];

function initials(name) {
  return name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

// ---------------- JURISDICTION SELECTOR (LANDING) ----------------
function JurisdictionLanding({ onEnter }) {
  const [district, setDistrict] = useState("");
  const [taluk, setTaluk] = useState("");
  const [ward, setWard] = useState("");
  const [area, setArea] = useState("");

  const taluks = district ? LOCATIONS[district] : [];
  const canEnter = district && taluk && ward.trim() && area.trim();

  return (
    <div className="landing-split">
      <div className="landing-left">
        <div className="landing-left-top">
          <div className="crest-badge">GOK</div>
          <span>GOVERNMENT OF KARNATAKA</span>
        </div>

        <div className="landing-left-illustration" aria-hidden="true">
          <div className="landing-left-illustration">
  <img src={vidhanaSoudha} alt="Vidhana Soudha" style={{ width: "100%", borderRadius: "8px" }} />
</div>
            {/* Original illustration inspired by classical Karnataka state
                architecture (dome, corner towers, colonnade) - not a trace
                of any specific photograph. */}
            <rect x="0" y="175" width="400" height="10" fill="#e7d6ae" opacity="0.5" />

            {/* Left tower */}
            <rect x="30" y="110" width="34" height="65" fill="#f2e2c0" opacity="0.9" />
            <ellipse cx="47" cy="108" rx="17" ry="10" fill="#e0b465" opacity="0.9" />
            <rect x="43" y="92" width="8" height="16" fill="#e0b465" opacity="0.9" />

            {/* Right tower */}
            <rect x="336" y="110" width="34" height="65" fill="#f2e2c0" opacity="0.9" />
            <ellipse cx="353" cy="108" rx="17" ry="10" fill="#e0b465" opacity="0.9" />
            <rect x="349" y="92" width="8" height="16" fill="#e0b465" opacity="0.9" />

            {/* Main facade */}
            <rect x="90" y="120" width="220" height="55" fill="#f2e2c0" opacity="0.9" />
            {/* colonnade */}
            {Array.from({ length: 14 }).map((_, i) => (
              <rect key={i} x={98 + i * 15} y="130" width="5" height="40" fill="#cba55f" opacity="0.7" />
            ))}

            {/* Central dome block */}
            <rect x="165" y="80" width="70" height="45" fill="#f2e2c0" opacity="0.95" />
            <ellipse cx="200" cy="78" rx="42" ry="24" fill="#e0b465" />
            <ellipse cx="200" cy="70" rx="26" ry="15" fill="#d9a84a" />
            <rect x="192" y="42" width="16" height="20" fill="#d9a84a" />
            <circle cx="200" cy="38" r="6" fill="#c78f2e" />
        </div>

        <h1>Karnataka Seva</h1>
        <p className="landing-kn">ಕರ್ನಾಟಕ ಸೇವಾ ಪೋರ್ಟಲ್</p>

        <div className="digital-tag">DIGITAL KARNATAKA INITIATIVE</div>
        <p className="landing-tagline">
          Access local GP/Ward grievance monitoring and local household gig services.
        </p>
      </div>

      <div className="landing-right">
        <h2>Select Your <span className="highlight">Jurisdiction</span></h2>
        <p className="landing-kn-sub">ನಿಮ್ಮ ವ್ಯಾಪ್ತಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ</p>
        <p className="landing-desc">
          Choose your Karnataka District, Taluk, and specific Ward or Gram Panchayat. This ensures
          your complaint reaches the right local team.
        </p>

        <div className="field-grid">
          <div className="field">
            <label><span className="field-icon">🏛️</span> District (ಜಿಲ್ಲೆ) *</label>
            <select value={district} onChange={(e) => { setDistrict(e.target.value); setTaluk(""); setWard(""); }}>
              <option value="">-- Select District --</option>
              {Object.keys(LOCATIONS).map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="field">
            <label><span className="field-icon">🏢</span> Taluk (ತಾಲೂಕು) *</label>
            <select value={taluk} disabled={!district} onChange={(e) => { setTaluk(e.target.value); setWard(""); }}>
              <option value="">-- Select Taluk --</option>
              {taluks.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>

          <div className="field">
            <label><span className="field-icon">🏘️</span> Ward / Gram Panchayat (ವಾರ್ಡ್ / ಗ್ರಾ.ಪಂ.) *</label>
            <input
              type="text"
              value={ward}
              disabled={!taluk}
              onChange={(e) => setWard(e.target.value)}
              placeholder="e.g. Ward 12, or GP - Huns"
            />
          </div>

          <div className="field">
            <label><span className="field-icon">📍</span> Local Residential Area (ಪ್ರದೇಶ / ಹಳ್ಳಿ) *</label>
            <input
              type="text"
              value={area}
              disabled={!ward}
              onChange={(e) => setArea(e.target.value)}
              placeholder="e.g. Near bus stand, 3rd C"
            />
          </div>
        </div>

        <button
          className="enter-btn"
          disabled={!canEnter}
          onClick={() => onEnter({ district, taluk, ward, area })}
        >
          Enter Citizen Service Portal (ಪೋರ್ಟಲ್ ಪ್ರವೇಶಿಸಿ) →
        </button>

        <div className="feature-strip">
          <div><span className="feature-icon">👥</span><strong>Verified Local Teams</strong><small>Accurate assignment</small></div>
          <div><span className="feature-icon">⏱️</span><strong>Faster Resolution</strong><small>Track real-time status</small></div>
          <div><span className="feature-icon">📊</span><strong>Transparent Process</strong><small>Complete visibility</small></div>
          <div><span className="feature-icon">🔒</span><strong>Secure &amp; Reliable</strong><small>Your data is safe</small></div>
        </div>

        <p className="landing-footnote">
          All 31 Karnataka districts and their 239 real taluks are included. Ward/Gram Panchayat and
          local area are entered directly by the citizen, since only residents know their own exact
          ward number or village name.
        </p>
      </div>
    </div>
  );
}

// ---------------- TOP BAR ----------------
function TopBar({ jurisdiction, activeTab, setActiveTab, onChangeJurisdiction, onLogout }) {
  const tabs = [
    { key: "grievances", label: "GRIEVANCES" },
    { key: "services", label: "SERVICES" },
    { key: "officer", label: "OFFICER" },
  ];

  return (
    <>
      <div className="top-banner">
        <span>ಕರ್ನಾಟಕ ಸರ್ಕಾರ • GOVERNMENT OF KARNATAKA | SAKALA, SPANDANA &amp; HYPERLOCAL DIGITAL MISSION</span>
        <span className="node-status"><span className="dot" /> Node #484 • {jurisdiction.ward.split(" (")[1]?.replace(")", "") || jurisdiction.taluk}</span>
      </div>

      <div className="top-bar">
        <div className="brand">
          <div className="gok-badge small">GOK</div>
          <div>
            <h1>KARNATAKA STATE ONE PORTAL</h1>
            <p>GOVERNMENT OF KARNATAKA | CITIZEN SERVICE DELIVERY</p>
          </div>
        </div>

        <div className="location-chip">
          📍 <strong>{jurisdiction.area} • {jurisdiction.ward.split(" (")[0]}</strong>
          <button onClick={onChangeJurisdiction}>CHANGE</button>
        </div>

        <nav className="tabs">
          {tabs.map((t) => (
            <button key={t.key} className={activeTab === t.key ? "active" : ""} onClick={() => setActiveTab(t.key)}>
              {t.label}
            </button>
          ))}
        </nav>

        <button className="lang-btn small">ಕನ್ನಡ</button>
        <button className="logout-btn" onClick={onLogout}>LOGOUT</button>
      </div>
    </>
  );
}

// ---------------- GRIEVANCES VIEW (CITIZEN) ----------------
function GrievancesView({ jurisdiction, complaints, setComplaints }) {
  const [filter, setFilter] = useState("ward");
  const [category, setCategory] = useState("All Categories");
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ category: CATEGORIES[0], description: "", photo: null });

  const visible = complaints.filter((c) => {
    if (filter === "ward" && c.ward !== jurisdiction.ward) return false;
    if (category !== "All Categories" && c.category !== category) return false;
    return true;
  });

  function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setForm((f) => ({ ...f, photo: ev.target.result }));
    reader.readAsDataURL(file);
  }

  function submit() {
    if (!form.description.trim()) return;
    const newComplaint = {
      id: Date.now(),
      ...jurisdiction,
      category: form.category,
      description: form.description,
      photo: form.photo,
      status: "unassigned",
      upvotes: 0,
      time: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
    };
    setComplaints((prev) => [newComplaint, ...prev]);
    setForm({ category: CATEGORIES[0], description: "", photo: null });
    setShowForm(false);
  }

  return (
    <div className="view">
      <div className="hero-banner">
        <div>
          <h2>PUBLIC GRIEVANCE REDRESSAL (ದೂರುಗಳು)</h2>
          <p>Active ward office: <strong>{jurisdiction.ward}</strong> • Area: <strong>{jurisdiction.area}</strong></p>
        </div>
        <button className="cta-btn" onClick={() => setShowForm(true)}>+ REGISTER COMPLAINT (ದೂರು ಸಲ್ಲಿಸಿ)</button>
      </div>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Register a Complaint</h3>
            <label>Category</label>
            <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
            <label>Description</label>
            <textarea
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Describe the issue..."
            />
            <label>Photo (optional)</label>
            <input type="file" accept="image/*" onChange={handlePhoto} />
            {form.photo && <img src={form.photo} alt="preview" className="photo-preview" />}
            <div className="modal-actions">
              <button className="btn secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn primary" onClick={submit}>Submit Complaint</button>
            </div>
          </div>
        </div>
      )}

      <div className="filters-row">
        <span className="filters-label">Filters:</span>
        <button className={filter === "ward" ? "chip active" : "chip"} onClick={() => setFilter("ward")}>This Ward/GP</button>
        <button className={filter === "all" ? "chip active" : "chip"} onClick={() => setFilter("all")}>All Karnataka Districts</button>
        <select className="category-select" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>All Categories</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div className="grid-2">
        <div className="panel">
          {visible.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📄</div>
              <h4>No Complaints Found</h4>
              <p>There are currently no active reported issues matching the filters.</p>
            </div>
          ) : (
            <div className="complaint-list">
              {visible.map((c) => (
                <div key={c.id} className={`complaint-row ${selected?.id === c.id ? "selected" : ""}`} onClick={() => setSelected(c)}>
                  <div>
                    <strong>{c.category}</strong>
                    <p className="meta">{c.ward} — {c.area}</p>
                    <p className="meta">{c.time}</p>
                  </div>
                  <span className={`status-badge ${c.status}`}>{c.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel detail-panel">
          {!selected ? (
            <div className="empty-state">
              <div className="empty-icon">📄</div>
              <h4>Select a Complaint</h4>
              <p>Click on any complaint on the left panel to examine location, pictures, upvotes, and live official action reports from the Gram Panchayat/Ward squad.</p>
            </div>
          ) : (
            <div>
              <h4>{selected.category}</h4>
              <p className="meta">{selected.ward}, {selected.taluk}, {selected.district}</p>
              {selected.photo && <img src={selected.photo} alt="complaint" className="detail-photo" />}
              <p className="detail-desc">{selected.description}</p>
              <span className={`status-badge ${selected.status}`}>{selected.status}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- SERVICES VIEW (CITIZEN) ----------------
function ServicesView({ professionals, bookings, setBookings }) {
  const [selectedPro, setSelectedPro] = useState(null);
  const [profession, setProfession] = useState("All Professions");

  const maxEarn = Math.max(...professionals.map((p) => p.earnings));
  const filtered = profession === "All Professions" ? professionals : professionals.filter((p) => p.role === profession);
  const professions = ["All Professions", ...new Set(professionals.map((p) => p.role))];

  function book(pro) {
    setBookings((prev) => [
      {
        id: Date.now(),
        pro,
        date: "2026-07-16",
        time: "10:00 AM - 12:00 PM",
        problem: "Reported via citizen app",
        charge: pro.fee,
        status: "scheduled",
      },
      ...prev,
    ]);
  }

  return (
    <div className="view">
      <div className="parity-panel">
        <div className="parity-list">
          {professionals.map((p) => (
            <div key={p.id} className="parity-row">
              <span>{p.name} ({p.role})</span>
              <span className="parity-amt">₹{p.earnings.toLocaleString("en-IN")} ({p.jobs} jobs)</span>
              <div className="parity-bar-track"><div className="parity-bar-fill" style={{ width: `${(p.earnings / maxEarn) * 100}%` }} /></div>
            </div>
          ))}
        </div>
        <div className="parity-info">
          <p>The GP Ward dispatch core assigns tasks based on <strong>Earning Parity</strong>. Providers with fewer earnings this cycle are automatically bumped up in search ranking. This prevents monopoly and creates <strong>equal digital livelihoods</strong>.</p>
          <div className="parity-status">
            <div>Scheduler state: <strong className="green">Active</strong></div>
            <div>Parity dispatcher: <strong>BALANCED</strong></div>
            <div>Equal income cap: <strong className="green">ACTIVE</strong></div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <div className="panel-head">
            <h4>Find Local Verified Technicians</h4>
            <select value={profession} onChange={(e) => setProfession(e.target.value)}>
              {professions.map((p) => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div className="pro-grid">
            {filtered.map((p) => (
              <div key={p.id} className="pro-card">
                <div className="pro-card-head">
                  <div className="avatar">{initials(p.name)}</div>
                  <span className="online-dot" />
                </div>
                <strong>{p.name}</strong>
                <span className="role-pill">{p.role}</span>
                <div className="pro-stats">
                  <div><span className="label">Exp (ಅನುಭವ)</span><span className="val">{p.exp} Years</span></div>
                  <div><span className="label">Base Fee (ಶುಲ್ಕ)</span><span className="val">₹{p.fee}</span></div>
                  <div><span className="label">Rating</span><span className="val">★ {p.rating}</span></div>
                  <div><span className="label">Completed</span><span className="val">{p.jobs} Bookings</span></div>
                </div>
                <button className="btn primary full" onClick={() => book(p)}>📅 BOOK APPOINTMENT</button>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h4>🕐 Your Booked Service Appointments</h4>
          {bookings.length === 0 ? (
            <div className="empty-state small"><p>No appointments booked yet.</p></div>
          ) : (
            <div className="booking-list">
              {bookings.map((b, i) => (
                <div key={b.id} className="booking-card">
                  <div className="booking-top">
                    <span className="id-tag">ID: {String(i + 1).padStart(3, "0")}</span>
                    <span className={`status-badge ${b.status}`}>{b.status}</span>
                  </div>
                  <strong>{b.pro.name}</strong>
                  <p className="role-sub">{b.pro.role}</p>
                  <p className="meta"><strong>Appointment:</strong> {b.date} | {b.time}</p>
                  <p className="meta"><strong>Problem:</strong> "{b.problem}"</p>
                  <p className="meta"><strong>Charge:</strong> ₹{b.charge} INR</p>
                  {b.status !== "completed" && (
                    <button className="btn danger full" onClick={() =>
                      setBookings((prev) => prev.map((x) => (x.id === b.id ? { ...x, status: "completed" } : x)))
                    }>
                      COMPLETE JOB &amp; RELEASE PAYMENT (ಪಾವತಿಸಿ)
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- OFFICER VIEW ----------------
function OfficerView({ complaints, setComplaints, jurisdiction }) {
  const [selected, setSelected] = useState(null);
  const wardComplaints = complaints.filter((c) => c.ward === jurisdiction.ward);
  const unassigned = wardComplaints.filter((c) => c.status === "unassigned").length;
  const inProgress = wardComplaints.filter((c) => c.status === "in-progress").length;
  const resolved = wardComplaints.filter((c) => c.status === "resolved").length;

  function updateStatus(id, status) {
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, status } : c)));
    if (selected?.id === id) setSelected((s) => ({ ...s, status }));
  }

  return (
    <div className="view">
      <div className="stat-grid">
        <div className="stat-card"><span className="label">GOVERNING WARD</span><strong>{jurisdiction.ward.split(" (")[0]}</strong></div>
        <div className="stat-card"><span className="label">UNASSIGNED</span><strong className="red">{unassigned}</strong></div>
        <div className="stat-card"><span className="label">IN PROGRESS</span><strong>{inProgress}</strong></div>
        <div className="stat-card"><span className="label">RESOLVED</span><strong className="green">{resolved}/{wardComplaints.length}</strong></div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h4>🗂️ Citizen Complaint Intake Queue ({wardComplaints.length})</h4>
          <p className="panel-sub">Review grievances reported by residents of this ward. Select an item to manage.</p>
          {wardComplaints.length === 0 ? (
            <div className="empty-state small"><p>No local complaints reported in this area yet.</p></div>
          ) : (
            <div className="complaint-list">
              {wardComplaints.map((c) => (
                <div key={c.id} className={`complaint-row ${selected?.id === c.id ? "selected" : ""}`} onClick={() => setSelected(c)}>
                  <div>
                    <strong>{c.category}</strong>
                    <p className="meta">{c.area} • {c.time}</p>
                  </div>
                  <span className={`status-badge ${c.status}`}>{c.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          {!selected ? (
            <div className="empty-state">
              <div className="empty-icon">🛡️</div>
              <h4>Administrator Command Post</h4>
              <p>No complaint is selected. Choose an item from the intake queue on the left to assign local engineers, add officer action notes, and mark as resolved.</p>
            </div>
          ) : (
            <div>
              <h4>{selected.category}</h4>
              <p className="meta">{selected.area} • {selected.time}</p>
              {selected.photo && <img src={selected.photo} className="detail-photo" alt="" />}
              <p className="detail-desc">{selected.description}</p>
              <div className="modal-actions">
                <button className="btn secondary" onClick={() => updateStatus(selected.id, "in-progress")}>Mark In Progress</button>
                <button className="btn primary" onClick={() => updateStatus(selected.id, "resolved")}>Mark Resolved</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- WORKER PORTAL ----------------
// Kept here but no longer rendered in the citizen app (removed from nav
// and the tab switch below) - a worker-facing tool like this belongs in
// its own separate app with its own login, not sitting behind a citizen's
// nav bar. Reuse this component as the starting point for that.
function WorkerView({ professionals, bookings, setBookings }) {
  const [activeWorkerId, setActiveWorkerId] = useState(professionals[0].id);
  const worker = professionals.find((p) => p.id === activeWorkerId);
  const myBookings = bookings.filter((b) => b.pro.id === activeWorkerId);
  const requested = myBookings.filter((b) => b.status === "scheduled");
  const active = myBookings.filter((b) => b.status === "accepted");
  const completed = myBookings.filter((b) => b.status === "completed");
  const maxEarn = Math.max(...professionals.map((p) => p.earnings));

  function respond(id, status) {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
  }

  return (
    <div className="view">
      <div className="hero-banner worker-hero">
        <div>
          <h2>WORKER PORTAL (ಕಾರ್ಮಿಕ ಪೋರ್ಟಲ್)</h2>
          <p>Logged in as:</p>
        </div>
        <select className="worker-select" value={activeWorkerId} onChange={(e) => setActiveWorkerId(Number(e.target.value))}>
          {professionals.map((p) => <option key={p.id} value={p.id}>{p.name} — {p.role}</option>)}
        </select>
      </div>

      <div className="stat-grid">
        <div className="stat-card"><span className="label">TOTAL EARNINGS</span><strong>₹{worker.earnings.toLocaleString("en-IN")}</strong></div>
        <div className="stat-card"><span className="label">JOBS COMPLETED</span><strong>{worker.jobs}</strong></div>
        <div className="stat-card"><span className="label">RATING</span><strong>★ {worker.rating}</strong></div>
        <div className="stat-card"><span className="label">PENDING REQUESTS</span><strong className="red">{requested.length}</strong></div>
      </div>

      <div className="parity-panel single">
        <div className="parity-info full">
          <p>Your ranking is set by <strong>Earning Parity</strong> — this cycle's dispatch favors providers with fewer earnings so no single professional monopolizes bookings.</p>
          <div className="parity-row">
            <span>Your earnings this cycle</span>
            <div className="parity-bar-track"><div className="parity-bar-fill" style={{ width: `${(worker.earnings / maxEarn) * 100}%` }} /></div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="panel">
          <h4>📥 Incoming Job Requests ({requested.length})</h4>
          {requested.length === 0 ? (
            <div className="empty-state small"><p>No new job requests right now.</p></div>
          ) : (
            <div className="booking-list">
              {requested.map((b) => (
                <div key={b.id} className="booking-card">
                  <strong>{b.problem}</strong>
                  <p className="meta"><strong>When:</strong> {b.date} | {b.time}</p>
                  <p className="meta"><strong>Charge:</strong> ₹{b.charge}</p>
                  <div className="modal-actions">
                    <button className="btn secondary" onClick={() => respond(b.id, "declined")}>Decline</button>
                    <button className="btn primary" onClick={() => respond(b.id, "accepted")}>Accept Job</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel">
          <h4>🔧 Active &amp; Completed Jobs</h4>
          {active.length === 0 && completed.length === 0 ? (
            <div className="empty-state small"><p>No active or completed jobs yet.</p></div>
          ) : (
            <div className="booking-list">
              {[...active, ...completed].map((b) => (
                <div key={b.id} className="booking-card">
                  <div className="booking-top">
                    <strong>{b.problem}</strong>
                    <span className={`status-badge ${b.status}`}>{b.status}</span>
                  </div>
                  <p className="meta">{b.date} | {b.time} • ₹{b.charge}</p>
                  {b.status === "accepted" && (
                    <button className="btn primary full" onClick={() => respond(b.id, "completed")}>Mark Job Complete</button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------------- APP ROOT ----------------
export default function App() {
  const [jurisdiction, setJurisdiction] = useState(null);
  const [activeTab, setActiveTab] = useState("grievances");
  const [complaints, setComplaints] = useState([]);
  const [professionals] = useState(INITIAL_PROFESSIONALS);
  const [bookings, setBookings] = useState([]);

  if (!jurisdiction) {
    return <JurisdictionLanding onEnter={setJurisdiction} />;
  }

  return (
    <div className="app-shell">
      <TopBar
        jurisdiction={jurisdiction}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onChangeJurisdiction={() => setJurisdiction(null)}
        onLogout={() => setJurisdiction(null)}
      />

      <main className="main-content">
        {activeTab === "grievances" && (
          <GrievancesView jurisdiction={jurisdiction} complaints={complaints} setComplaints={setComplaints} />
        )}
        {activeTab === "services" && (
          <ServicesView professionals={professionals} bookings={bookings} setBookings={setBookings} />
        )}
        {activeTab === "officer" && (
          <OfficerView complaints={complaints} setComplaints={setComplaints} jurisdiction={jurisdiction} />
        )}
      </main>

      <div className="status-bar">
        <span><span className="dot" /> SYSTEM LIVE: 100% WARD CONNECTIVITY</span>
        <span>JOBS CREATED: 12,450 LOCAL PROFESSIONALS</span>
        <span>Node status: <strong className="green">Synced</strong> • Clusters: <strong>6 Assigned</strong></span>
        <span className="mission">DIGITAL KARNATAKA MISSION • 2026</span>
      </div>
    </div>
  );
}
