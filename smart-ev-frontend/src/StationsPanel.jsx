/*
Name(s) Surname(s) : Betül TEMÜR, Zeynep Nur DİNDAR, Tunahan ACAR
Student No(s)#     : 231805022, 231805029, 241805053
General Comments   : React UI component for US-04 Charging Station and live Socket management
*/
import { useEffect, useState } from 'react';

const STATUS_STYLES = {
  AVAILABLE: { bg: '#dcfce7', color: '#166534', border: '#86efac' },
  OCCUPIED: { bg: '#fef3c7', color: '#92400e', border: '#fcd34d' },
  FAULTED: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' },
};

export default function StationsPanel() {
  const [stations, setStations] = useState([]);
  const [locationFilter, setLocationFilter] = useState('');
  const [stationForm, setStationForm] = useState({
    name: '',
    location: '',
    operatingHours: '24/7',
  });
  const [socketForm, setSocketForm] = useState({
    stationId: '',
    connectorType: 'DC',
    maxPower: '120',
  });
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const fetchStations = async (loc = locationFilter) => {
    try {
      const query = loc.trim() ? `?location=${encodeURIComponent(loc.trim())}` : '';
      const res = await fetch(`/api/stations${query}`);
      const data = await res.json().catch(() => []);
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status}`);
      setStations(data);
      if (data.length > 0 && !socketForm.stationId) {
        setSocketForm((prev) => ({ ...prev, stationId: String(data[0].id) }));
      }
    } catch (err) {
      setFeedback({ type: 'error', message: `Failed to load stations: ${err.message}` });
    }
  };

  useEffect(() => {
    fetchStations('');
  }, []);

  const handleCreateStation = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    try {
      const res = await fetch('/api/stations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stationForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status} Bad Request`);
      setFeedback({ type: 'success', message: `Station #${data.id} (${data.name}) created.` });
      setStationForm({ name: '', location: '', operatingHours: '24/7' });
      setSocketForm((prev) => ({ ...prev, stationId: String(data.id) }));
      fetchStations();
    } catch (err) {
      setFeedback({ type: 'error', message: `Station Error: ${err.message}` });
    }
  };

  const handleAddSocket = async (e) => {
    e.preventDefault();
    setFeedback({ type: '', message: '' });
    try {
      const payload = {
        connectorType: socketForm.connectorType,
        maxPower: parseFloat(socketForm.maxPower),
      };
      const res = await fetch(`/api/stations/${socketForm.stationId}/sockets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || `HTTP ${res.status} Bad Request`);
      setFeedback({
        type: 'success',
        message: `Socket #${data.id} (${data.connectorType}, ${data.maxPower} kW) added to Station #${data.stationId}.`,
      });
      fetchStations();
    } catch (err) {
      setFeedback({ type: 'error', message: `Socket Error: ${err.message}` });
    }
  };

  const handleStatusChange = async (socketId, newStatus) => {
    setFeedback({ type: '', message: '' });
    try {
      const res = await fetch(`/api/stations/sockets/${socketId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data.message || `HTTP ${res.status}: Invalid transition to ${newStatus} (e.g., FAULTED -> OCCUPIED is blocked)`
        );
      }
      setFeedback({ type: 'success', message: `Socket #${socketId} updated to ${data.status}.` });
      fetchStations();
    } catch (err) {
      setFeedback({ type: 'error', message: `State Transition Error: ${err.message}` });
    }
  };

  const card = {
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    padding: '22px',
    boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)',
  };

  const input = {
    width: '100%',
    padding: '10px 12px',
    marginTop: '6px',
    marginBottom: '14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    boxSizing: 'border-box',
    fontSize: '14px',
  };

  const btn = {
    width: '100%',
    padding: '11px 16px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#0f766e',
    color: '#ffffff',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
  };

  return (
    <div>
      {feedback.message && (
        <div
          style={{
            padding: '12px 16px',
            borderRadius: '10px',
            marginBottom: '18px',
            fontSize: '14px',
            fontWeight: '500',
            backgroundColor: feedback.type === 'success' ? '#dcfce7' : '#fee2e2',
            color: feedback.type === 'success' ? '#166534' : '#991b1b',
            border: `1px solid ${feedback.type === 'success' ? '#86efac' : '#fca5a5'}`,
          }}
        >
          {feedback.message}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '20px', marginBottom: '22px' }}>
        <div style={card}>
          <h2 style={{ margin: '0 0 4px', fontSize: '18px' }}>Register charging station</h2>
          <p style={{ margin: '0 0 16px', color: '#64748b', fontSize: '13px' }}>Add a new physical station location.</p>
          <form onSubmit={handleCreateStation}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Station name</label>
            <input
              style={input}
              placeholder="e.g. ADU Merkez Charge"
              value={stationForm.name}
              onChange={(e) => setStationForm({ ...stationForm, name: e.target.value })}
              required
            />
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Location</label>
            <input
              style={input}
              placeholder="e.g. Aydin Efeler"
              value={stationForm.location}
              onChange={(e) => setStationForm({ ...stationForm, location: e.target.value })}
              required
            />
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Operating hours</label>
            <input
              style={input}
              placeholder="e.g. 24/7"
              value={stationForm.operatingHours}
              onChange={(e) => setStationForm({ ...stationForm, operatingHours: e.target.value })}
              required
            />
            <button style={btn} type="submit">Create station</button>
          </form>
        </div>

        <div style={card}>
          <h2 style={{ margin: '0 0 4px', fontSize: '18px' }}>Add charging socket</h2>
          <p style={{ margin: '0 0 16px', color: '#64748b', fontSize: '13px' }}>New sockets start as AVAILABLE.</p>
          <form onSubmit={handleAddSocket}>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Station</label>
            <select
              style={input}
              value={socketForm.stationId}
              onChange={(e) => setSocketForm({ ...socketForm, stationId: e.target.value })}
              required
            >
              <option value="" disabled>Select a station</option>
              {stations.map((s) => (
                <option key={s.id} value={s.id}>#{s.id} — {s.name}</option>
              ))}
            </select>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Connector type</label>
            <select
              style={input}
              value={socketForm.connectorType}
              onChange={(e) => setSocketForm({ ...socketForm, connectorType: e.target.value })}
            >
              <option value="DC">DC (Fast Charge)</option>
              <option value="AC">AC (Standard)</option>
            </select>
            <label style={{ fontSize: '13px', fontWeight: '600' }}>Max power (kW)</label>
            <input
              style={input}
              type="number"
              step="0.1"
              min="1"
              value={socketForm.maxPower}
              onChange={(e) => setSocketForm({ ...socketForm, maxPower: e.target.value })}
              required
            />
            <button style={btn} type="submit" disabled={!socketForm.stationId}>Add socket</button>
          </form>
        </div>
      </div>

      <div style={card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div>
            <h2 style={{ margin: '0 0 2px', fontSize: '18px' }}>Charging stations & live sockets</h2>
            <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>Click a status button to test live state transitions.</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '13px' }}
              placeholder="Filter by location..."
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />
            <button
              type="button"
              onClick={() => fetchStations(locationFilter)}
              style={{ padding: '8px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', background: '#f8fafc', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}
            >
              Search
            </button>
          </div>
        </div>

        {stations.length === 0 ? (
          <div style={{ padding: '24px', textAlign: 'center', color: '#64748b', border: '1px dashed #cbd5e1', borderRadius: '10px', fontSize: '14px' }}>
            No stations found. Create your first charging station above.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {stations.map((station) => (
              <div key={station.id} style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '16px', backgroundColor: '#f8fafc' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <div>
                    <strong style={{ fontSize: '15px', color: '#0f172a' }}>#{station.id} · {station.name}</strong>
                    <div style={{ fontSize: '13px', color: '#64748b' }}>{station.location} · {station.operatingHours}</div>
                  </div>
                  <span style={{ fontSize: '12px', color: '#0f766e', fontWeight: '600', background: '#ccfbf1', padding: '4px 10px', borderRadius: '999px' }}>
                    {station.sockets.length} socket(s)
                  </span>
                </div>

                {station.sockets.length === 0 ? (
                  <div style={{ fontSize: '13px', color: '#94a3b8' }}>No sockets attached yet.</div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {station.sockets.map((socket) => {
                      const badge = STATUS_STYLES[socket.status] || STATUS_STYLES.AVAILABLE;
                      return (
                        <div
                          key={socket.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            flexWrap: 'wrap',
                            gap: '10px',
                            backgroundColor: '#ffffff',
                            border: '1px solid #e2e8f0',
                            borderRadius: '8px',
                            padding: '10px 12px',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <strong style={{ fontSize: '13px' }}>Socket #{socket.id}</strong>
                            <span style={{ fontSize: '13px', color: '#475569' }}>{socket.connectorType} · {socket.maxPower} kW</span>
                            <span
                              style={{
                                fontSize: '11px',
                                fontWeight: '700',
                                padding: '3px 8px',
                                borderRadius: '999px',
                                backgroundColor: badge.bg,
                                color: badge.color,
                                border: `1px solid ${badge.border}`,
                              }}
                            >
                              {socket.status}
                            </span>
                          </div>
                          <div style={{ display: 'flex', gap: '6px' }}>
                            {['AVAILABLE', 'OCCUPIED', 'FAULTED'].map((st) => (
                              <button
                                key={st}
                                type="button"
                                disabled={socket.status === st}
                                onClick={() => handleStatusChange(socket.id, st)}
                                style={{
                                  padding: '5px 9px',
                                  fontSize: '11px',
                                  fontWeight: '600',
                                  borderRadius: '6px',
                                  border: '1px solid #cbd5e1',
                                  backgroundColor: socket.status === st ? '#e2e8f0' : '#ffffff',
                                  color: socket.status === st ? '#64748b' : '#0f172a',
                                  cursor: socket.status === st ? 'default' : 'pointer',
                                }}
                              >
                                {st}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
