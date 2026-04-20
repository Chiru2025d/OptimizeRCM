import { useState } from "react";
import StatCard from "../components/StatCard";

// SchedulePage.jsx – upcoming meetings list + simple calendar grid.

const MONTHS  = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const INITIAL_EVENTS = [
  { id: "EV001", title: "Sprint Planning",        date: new Date().toISOString().slice(0, 10), time: "10:00", type: "Meeting",  attendees: 8,  location: "Conf Room A" },
  { id: "EV002", title: "HR Review",              date: new Date(Date.now() + 86400000).toISOString().slice(0, 10), time: "14:00", type: "Review", attendees: 4,  location: "HR Office"  },
  { id: "EV003", title: "Client Demo — Q3",       date: new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10), time: "11:30", type: "Demo",  attendees: 12, location: "Zoom"       },
  { id: "EV004", title: "Team Building Activity", date: new Date(Date.now() + 86400000 * 5).toISOString().slice(0, 10), time: "15:00", type: "Event",  attendees: 30, location: "Cafeteria"  },
];

const TYPE_COLORS = { Meeting: "#eff6ff", Review: "#fff8e7", Demo: "#f0fdf4", Event: "#fdf4ff", default: "#f8fafc" };
const TYPE_ICONS  = { Meeting: "📅", Review: "📊", Demo: "💻", Event: "🎉", default: "📌" };

export default function SchedulePage({ showToast }) {
  const [events,      setEvents]      = useState(INITIAL_EVENTS);
  const [showModal,   setShowModal]   = useState(false);
  const [calDate,     setCalDate]     = useState(new Date());   // displayed month
  const [selectedDay, setSelectedDay] = useState(null);         // highlighted day

  const [formData, setFormData] = useState({ title: "", date: new Date().toISOString().slice(0, 10), time: "09:00", type: "Meeting", attendees: "", location: "" });

  function handleCreateEvent() {
    if (!formData.title.trim()) { showToast("Title is required.", "error"); return; }
    const newEvent = {
      id:        `EV${Date.now()}`,
      title:     formData.title.trim(),
      date:      formData.date,
      time:      formData.time,
      type:      formData.type,
      attendees: Number(formData.attendees) || 1,
      location:  formData.location.trim() || "TBD",
    };
    setEvents((prev) => [newEvent, ...prev].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)));
    showToast(`Event "${newEvent.title}" scheduled!`);
    setShowModal(false);
    setFormData({ title: "", date: new Date().toISOString().slice(0, 10), time: "09:00", type: "Meeting", attendees: "", location: "" });
  }

  function handleDeleteEvent(id) {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    showToast("Event removed.", "warning");
  }

  // ── Calendar helpers ─────────────────────────────────────
  const year  = calDate.getFullYear();
  const month = calDate.getMonth();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth     = new Date(year, month + 1, 0).getDate();

  const today         = new Date().toISOString().slice(0, 10);
  const eventDateSet  = new Set(events.map((e) => e.date));

  function prevMonth() { setCalDate(new Date(year, month - 1, 1)); }
  function nextMonth() { setCalDate(new Date(year, month + 1, 1)); }

  // Upcoming events (sorted)
  const upcomingEvents = events
    .filter((e) => e.date >= today)
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  // Events on selected day
  const dayEvents = selectedDay
    ? events.filter((e) => e.date === selectedDay)
    : [];

  return (
    <div>
      {/* ── Create event modal ── */}
      {showModal && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
          <div className="modal-box">
            <div className="modal-header">
              <div className="modal-title">📅 Schedule Event</div>
              <button className="modal-close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Event Title *</label>
                <input className="form-control" placeholder="e.g. Sprint Retrospective" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Date</label>
                  <input className="form-control" type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Time</label>
                  <input className="form-control" type="time" value={formData.time} onChange={(e) => setFormData({ ...formData, time: e.target.value })} />
                </div>
              </div>
              <div className="form-row-2col">
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="form-control" value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                    {Object.keys(TYPE_ICONS).filter((k) => k !== "default").map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Attendees</label>
                  <input className="form-control" type="number" min="1" placeholder="e.g. 5" value={formData.attendees} onChange={(e) => setFormData({ ...formData, attendees: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Location / Link</label>
                <input className="form-control" placeholder="Conf Room B / Zoom / Teams" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleCreateEvent}>Schedule</button>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI row ── */}
      <div className="stats-grid">
        <StatCard icon="📅" value={events.length}         label="Total Events"    color="purple" />
        <StatCard icon="⬆️" value={upcomingEvents.length} label="Upcoming"        color="green"  />
        <StatCard icon="📆" value={events.filter((e) => e.date === today).length} label="Today"  color="blue"   />
        <StatCard icon="👥" value={events.reduce((s, e) => s + (Number(e.attendees) || 0), 0)} label="Total Attendees" color="orange" />
      </div>

      {/* ── Calendar + upcoming list side by side ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 16, marginBottom: 24 }}>
        {/* Calendar */}
        <div className="card">
          <div className="card-header">
            <button className="btn btn-outline btn-icon-only btn-small" onClick={prevMonth}>‹</button>
            <div className="card-title">{MONTHS[month]} {year}</div>
            <button className="btn btn-outline btn-icon-only btn-small" onClick={nextMonth}>›</button>
          </div>
          <div className="card-body">
            {/* Weekday header */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 6 }}>
              {WEEKDAYS.map((d) => (
                <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 700, color: "var(--color-text-muted)", paddingBottom: 4 }}>{d}</div>
              ))}
            </div>
            {/* Day cells */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
              {/* Empty cells before the 1st */}
              {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`e-${i}`} />)}
              {/* Days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day     = i + 1;
                const dayStr  = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const isToday = dayStr === today;
                const hasEvent = eventDateSet.has(dayStr);
                const selected = dayStr === selectedDay;
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(selected ? null : dayStr)}
                    style={{
                      width: "100%", aspectRatio: "1", borderRadius: 8, border: "none", cursor: "pointer",
                      background: selected ? "var(--color-primary)" : isToday ? "#eff6ff" : "transparent",
                      color: selected ? "#fff" : isToday ? "var(--color-primary)" : "var(--color-text)",
                      fontWeight: isToday || selected ? 800 : 400, fontSize: 13, position: "relative",
                    }}
                  >
                    {day}
                    {hasEvent && (
                      <span style={{ position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)", width: 4, height: 4, borderRadius: 99, background: selected ? "#fff" : "var(--color-primary)" }} />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Events on selected day */}
            {selectedDay && (
              <div style={{ marginTop: 14, borderTop: "1px solid var(--color-border)", paddingTop: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: "var(--color-text-muted)", marginBottom: 8 }}>
                  {dayEvents.length === 0 ? "No events on this day" : `${dayEvents.length} event${dayEvents.length !== 1 ? "s" : ""}`}
                </div>
                {dayEvents.map((ev) => (
                  <div key={ev.id} style={{ padding: "8px 10px", background: TYPE_COLORS[ev.type] || TYPE_COLORS.default, borderRadius: 8, marginBottom: 6, fontSize: 12 }}>
                    <strong>{ev.time} — {ev.title}</strong>
                    <div style={{ color: "var(--color-text-muted)", marginTop: 2 }}>{ev.location}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Upcoming events */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Upcoming Events</div>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>+ Schedule</button>
          </div>
          <div style={{ padding: "8px 0" }}>
            {upcomingEvents.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: 48, marginBottom: 16, opacity: .4 }}>📅</div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>No upcoming events</div>
              </div>
            ) : (
              upcomingEvents.map((ev) => {
                const icon = TYPE_ICONS[ev.type] || TYPE_ICONS.default;
                const bg   = TYPE_COLORS[ev.type] || TYPE_COLORS.default;
                return (
                  <div key={ev.id} style={{ display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 22px", borderBottom: "1px solid var(--color-border)" }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                      {icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>{ev.title}</div>
                      <div style={{ fontSize: 12, color: "var(--color-text-muted)", marginTop: 3 }}>
                        {ev.date} · {ev.time} · {ev.location}
                      </div>
                      <div style={{ marginTop: 5, display: "flex", gap: 6 }}>
                        <span className="badge badge-info">{ev.type}</span>
                        <span className="badge badge-dot badge-active">👥 {ev.attendees}</span>
                      </div>
                    </div>
                    <button className="btn btn-danger btn-small btn-icon-only" onClick={() => handleDeleteEvent(ev.id)}>🗑️</button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
