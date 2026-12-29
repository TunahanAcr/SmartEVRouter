/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : React UI for US-01 EV Driver & Electric Vehicle registration and range preview
*/
import { useState } from 'react';
import StationsPanel from './StationsPanel';


const css = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;700&family=Figtree:wght@400;500;600&display=swap');

.ev {
  --ink: #0d2b33;
  --muted: #5d747a;
  --line: #d5e2e1;
  --bg: #eef4f3;
  --card: #ffffff;
  --accent: #0e8f84;
  --accent-ink: #ffffff;
  --accent-soft: #d9f1ee;
  --warn: #b4531a;
  --ok: #0e7a54;
  --err: #b3261e;
  --err-soft: #fde8e6;
  --ok-soft: #dcf5e8;
  min-height: 100vh;
  background: var(--bg);
  color: var(--ink);
  font-family: 'Figtree', system-ui, sans-serif;
  padding: 32px 16px 64px;
  box-sizing: border-box;
}
.ev *, .ev *::before, .ev *::after { box-sizing: border-box; }
.ev-wrap { max-width: 980px; margin: 0 auto; }

.ev-head { margin-bottom: 28px; }
.ev-head h1 {
  font-family: 'Sora', sans-serif;
  font-size: clamp(1.8rem, 4vw, 2.6rem);
  line-height: 1.1;
  margin: 0 0 8px;
  letter-spacing: -0.02em;
}
.ev-head p { margin: 0; color: var(--muted); max-width: 60ch; }

.ev-toast {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 16px; border-radius: 12px; margin-bottom: 20px;
  font-weight: 500; border: 1px solid;
  animation: ev-pop .25s ease-out;
}
.ev-toast.success { background: var(--ok-soft); color: var(--ok); border-color: #9fdcb9; }
.ev-toast.error { background: var(--err-soft); color: var(--err); border-color: #f1b5b0; }
@keyframes ev-pop { from { transform: translateY(-6px); opacity: 0; } to { transform: none; opacity: 1; } }

.ev-grid { display: grid; grid-template-columns: 1fr 1.25fr; gap: 20px; align-items: start; }
@media (max-width: 800px) { .ev-grid { grid-template-columns: 1fr; } }

.ev-card {
  background: var(--card); border: 1px solid var(--line);
  border-radius: 16px; padding: 24px;
}
.ev-card h2 { font-family: 'Sora', sans-serif; font-size: 1.15rem; margin: 0 0 4px; }
.ev-card .sub { color: var(--muted); font-size: .92rem; margin: 0 0 20px; }

.ev label { display: block; font-size: .88rem; font-weight: 600; margin-bottom: 6px; }
.ev .field { margin-bottom: 16px; }
.ev .hint { font-weight: 400; color: var(--muted); }
.ev input {
  width: 100%; padding: 11px 13px; font: inherit; color: var(--ink);
  background: #f8fbfb; border: 1px solid var(--line); border-radius: 10px;
  transition: border-color .15s, box-shadow .15s;
}
.ev input:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 3px var(--accent-soft); }
.ev .row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 480px) { .ev .row { grid-template-columns: 1fr; } }

.ev-btn {
  width: 100%; padding: 12px 16px; border: none; border-radius: 10px; cursor: pointer;
  background: var(--accent); color: var(--accent-ink); font: inherit; font-weight: 600;
  transition: background .15s, transform .05s;
}
.ev-btn:hover { background: #0b7a70; }
.ev-btn:active { transform: translateY(1px); }
.ev-btn:focus-visible { outline: 3px solid var(--accent-soft); outline-offset: 2px; }

.ev-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.ev-chip {
  padding: 6px 12px; border-radius: 999px; border: 1px solid var(--line);
  background: #f8fbfb; color: var(--ink); font: inherit; font-size: .86rem; cursor: pointer;
}
.ev-chip.on { background: var(--accent-soft); border-color: var(--accent); color: #07574f; font-weight: 600; }
.ev-chip:focus-visible { outline: 3px solid var(--accent-soft); outline-offset: 1px; }

/* Live range preview: the memorable element */
.ev-preview {
  margin: 4px 0 20px; padding: 18px; border-radius: 14px;
  background: var(--ink); color: #eaf6f5;
}
.ev-preview .top { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.ev-preview .km { font-family: 'Sora', sans-serif; font-size: 2.2rem; font-weight: 700; letter-spacing: -0.02em; }
.ev-preview .km small { font-size: 1rem; font-weight: 500; opacity: .7; margin-left: 4px; }
.ev-preview .lbl { font-size: .85rem; opacity: .75; }
.ev-gauge { height: 14px; border-radius: 8px; background: #1d4651; overflow: hidden; margin-top: 14px; }
.ev-gauge > span { display: block; height: 100%; border-radius: 8px; transition: width .3s ease, background .3s; }
.ev-gauge.low > span { background: #e8a04a; }
.ev-gauge.ok > span { background: #38c9b8; }
.ev-gauge.bad > span { background: #7a8f94; }

.ev-list { display: grid; gap: 12px; }
.ev-veh { border: 1px solid var(--line); border-radius: 14px; padding: 16px; background: #fbfdfd; }
.ev-veh .t { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; flex-wrap: wrap; }
.ev-veh .name { font-weight: 600; }
.ev-veh .range { font-family: 'Sora', sans-serif; font-weight: 700; color: var(--accent); font-size: 1.25rem; }
.ev-veh .meta { display: flex; gap: 16px; flex-wrap: wrap; color: var(--muted); font-size: .86rem; margin-top: 6px; }
.ev-veh .ev-gauge { background: #e0ebea; margin-top: 12px; height: 8px; }
.ev-empty {
  border: 1px dashed var(--line); border-radius: 14px; padding: 28px 16px;
  text-align: center; color: var(--muted); font-size: .94rem;
}

.ev-tabs { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }
.ev-tab {
  padding: 9px 18px; border-radius: 999px; border: 1px solid var(--line);
  background: var(--card); color: var(--ink); font: inherit; font-weight: 600;
  font-size: .92rem; cursor: pointer; transition: all .15s;
}
.ev-tab:hover { border-color: var(--accent); color: var(--accent); }
.ev-tab.on { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }


@media (prefers-reduced-motion: reduce) {
  .ev *, .ev *::before, .ev *::after { animation: none !important; transition: none !important; }
}
`;

export default function App() {
  const [driverForm, setDriverForm] = useState({ name: '', contactInfo: '' });
  const [driverId, setDriverId] = useState('1');
  const [activeTab, setActiveTab] = useState('stations');
  const [vehicleForm, setVehicleForm] = useState({
    batteryCapacity: '75.0',
    currentSoC: '80.0',
    consumptionRate: '18.5',
  });
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleCreateDriver = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      const res = await fetch('/api/drivers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(driverForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status} Bad Request`);
      setDrivers((prev) => [...prev, data]);
      setDriverId(String(data.id));
      setDriverForm({ name: '', contactInfo: '' });
      setStatus({ type: 'success', message: `Driver created (ID: ${data.id})` });
    } catch (err) {
      setStatus({ type: 'error', message: `Driver Error: ${err.message}` });
    }
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      const payload = {
        batteryCapacity: parseFloat(vehicleForm.batteryCapacity),
        currentSoC: parseFloat(vehicleForm.currentSoC),
        consumptionRate: parseFloat(vehicleForm.consumptionRate),
      };
      const res = await fetch(`/api/drivers/${driverId}/vehicles`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status} Bad Request (Check SoC 0-100 & positive values)`);
      setVehicles((prev) => [...prev, data]);
      setStatus({ type: 'success', message: `Vehicle #${data.id} registered for Driver #${data.driverId}` });
    } catch (err) {
      setStatus({ type: 'error', message: `Validation Error: ${err.message}` });
    }
  };

  const rangeKm = (v) => {
    const cap = parseFloat(v.batteryCapacity);
    const soc = parseFloat(v.currentSoC);
    const rate = parseFloat(v.consumptionRate);
    if (!(cap > 0) || !(rate > 0) || isNaN(soc)) return null;
    return ((cap * (soc / 100)) / rate) * 100;
  };
  const calcRange = (v) => {
    const r = rangeKm(v);
    return r === null ? '–' : r.toFixed(1);
  };
  const gaugeClass = (soc) => {
    const s = parseFloat(soc);
    if (isNaN(s) || s < 0 || s > 100) return 'bad';
    return s < 20 ? 'low' : 'ok';
  };
  const gaugeWidth = (soc) => {
    const s = parseFloat(soc);
    return isNaN(s) ? 0 : Math.min(100, Math.max(0, s));
  };

  const previewRange = calcRange(vehicleForm);

   return (
    <div className="ev">
      <style>{css}</style>
      <div className="ev-wrap">
        <header className="ev-head">
          <h1>Smart EV Routing & Charging</h1>
          <div className="ev-tabs">
            <button
              type="button"
              className={`ev-tab ${activeTab === 'drivers' ? 'on' : ''}`}
              onClick={() => setActiveTab('drivers')}
            >
              Drivers & Vehicles (US-01)
            </button>
            <button
              type="button"
              className={`ev-tab ${activeTab === 'stations' ? 'on' : ''}`}
              onClick={() => setActiveTab('stations')}
            >
              Stations & Sockets (US-04)
            </button>
          </div>
        </header>

        {activeTab === 'stations' ? (
          <StationsPanel />
        ) : (
          <>
            {status.message && (
              <div className={`ev-toast ${status.type}`} role="status">
                {status.message}
              </div>
            )}

            <div className="ev-grid">
              <section className="ev-card">
                <h2>Register EV driver</h2>
                <p className="sub">Create a driver first, then attach vehicles to them.</p>
                <form onSubmit={handleCreateDriver}>
                  <div className="field">
                    <label htmlFor="d-name">Name</label>
                    <input
                      id="d-name"
                      placeholder="e.g. Tunahan Acar"
                      value={driverForm.name}
                      onChange={(e) => setDriverForm({ ...driverForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="d-contact">Contact info</label>
                    <input
                      id="d-contact"
                      placeholder="e.g. tunahan@example.com"
                      value={driverForm.contactInfo}
                      onChange={(e) => setDriverForm({ ...driverForm, contactInfo: e.target.value })}
                      required
                    />
                  </div>
                  <button className="ev-btn" type="submit">Create driver</button>
                </form>
              </section>

              <section className="ev-card">
                <h2>Add electric vehicle</h2>
                <p className="sub">The range preview updates as you type.</p>

                <div className="ev-preview" aria-live="polite">
                  <div className="top">
                    <div>
                      <div className="lbl">Estimated range</div>
                      <div className="km">{previewRange}<small>km</small></div>
                    </div>
                    <div className="lbl">{gaugeWidth(vehicleForm.currentSoC)}% charged</div>
                  </div>
                  <div className={`ev-gauge ${gaugeClass(vehicleForm.currentSoC)}`}>
                    <span style={{ width: `${gaugeWidth(vehicleForm.currentSoC)}%` }} />
                  </div>
                </div>

                <form onSubmit={handleAddVehicle}>
                  <div className="field">
                    <label htmlFor="v-driver">Driver ID</label>
                    {drivers.length > 0 && (
                      <div className="ev-chips">
                        {drivers.map((d) => (
                          <button
                            type="button"
                            key={d.id}
                            className={`ev-chip ${String(d.id) === String(driverId) ? 'on' : ''}`}
                            onClick={() => setDriverId(String(d.id))}
                          >
                            #{d.id} {d.name}
                          </button>
                        ))}
                      </div>
                    )}
                    <input
                      id="v-driver"
                      type="number"
                      value={driverId}
                      onChange={(e) => setDriverId(e.target.value)}
                      required
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="v-cap">Battery capacity <span className="hint">(kWh)</span></label>
                    <input
                      id="v-cap"
                      type="number"
                      step="0.1"
                      value={vehicleForm.batteryCapacity}
                      onChange={(e) => setVehicleForm({ ...vehicleForm, batteryCapacity: e.target.value })}
                      required
                    />
                  </div>

                  <div className="row">
                    <div className="field">
                      <label htmlFor="v-soc">State of charge <span className="hint">(%)</span></label>
                      <input
                        id="v-soc"
                        type="number"
                        step="0.1"
                        value={vehicleForm.currentSoC}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, currentSoC: e.target.value })}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="v-rate">Consumption <span className="hint">(kWh/100 km)</span></label>
                      <input
                        id="v-rate"
                        type="number"
                        step="0.1"
                        value={vehicleForm.consumptionRate}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, consumptionRate: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <button className="ev-btn" type="submit">Register vehicle</button>
                </form>
              </section>
            </div>

            <section className="ev-card" style={{ marginTop: 20 }}>
              <h2>Registered vehicles</h2>
              <p className="sub">Each vehicle shows its charge level and estimated range.</p>
              {vehicles.length === 0 ? (
                <div className="ev-empty">No vehicles yet. Register a driver and add their first vehicle above.</div>
              ) : (
                <div className="ev-list">
                  {vehicles.map((v) => (
                    <article className="ev-veh" key={v.id}>
                      <div className="t">
                        <span className="name">Vehicle #{v.id} · Driver #{v.driverId}</span>
                        <span className="range">{calcRange(v)} km</span>
                      </div>
                      <div className="meta">
                        <span>{v.batteryCapacity} kWh battery</span>
                        <span>{v.currentSoC}% charged</span>
                        <span>{v.consumptionRate} kWh/100 km</span>
                      </div>
                      <div className={`ev-gauge ${gaugeClass(v.currentSoC)}`}>
                        <span style={{ width: `${gaugeWidth(v.currentSoC)}%` }} />
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
}
