import { useState } from 'react';


const PESAN_SUASANA = {
  Fokus: 'Semoga sesi coding hari ini berjalan lancar dan minim bug.',
  Santai: 'Nikmati proses eksplorasi komponen React langkah demi langkah.',
  Semangat: 'Energi bagus untuk menyelesaikan latihan Modul 6 sampai tuntas!',
};

/**
 * Modul 6.5.1 — Penanganan Event & Controlled Component.
 * Nilai input dan select sepenuhnya dikendalikan oleh state React
 * menggunakan pola value + onChange serta event handler camelCase.
 */
function PanelSapaan() {
  const [nama, setNama] = useState('');
  const [suasana, setSuasana] = useState('Fokus');

  const namaTampil = nama.trim() || 'Tamu';

  function bersihkanForm() {
    setNama('');
    setSuasana('Fokus');
  }

  return (
    <div className="state-box">
      <div className="state-box__header">
        <div>
          <p className="state-box__eyebrow">Controlled Component</p>
          <h3 className="state-box__judul">Panel Sapaan Interaktif</h3>
        </div>
        <span className="char-badge mono">{nama.length}/40</span>
      </div>

      <div className="form-grid-compact">
        <div className="field">
          <label htmlFor="input-nama-sapaan">Nama Panggilan</label>
          <input
            id="input-nama-sapaan"
            type="text"
            maxLength={40}
            placeholder="Ketik namamu di sini..."
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="select-suasana">Suasana Belajar</label>
          <select
            id="select-suasana"
            value={suasana}
            onChange={(e) => setSuasana(e.target.value)}
          >
            <option value="Fokus">Fokus</option>
            <option value="Santai">Santai</option>
            <option value="Semangat">Semangat</option>
          </select>
        </div>
      </div>

      <div className="sapaan-preview" aria-live="polite">
        <p className="sapaan-preview__halo">
          Halo, <strong>{namaTampil}</strong>!
        </p>
        <p className="sapaan-preview__pesan">
          Mode <span className="mono">{suasana}</span>: {PESAN_SUASANA[suasana]}
        </p>
      </div>

      <div className="button-row">
        <button
          type="button"
          className="btn-outline"
          onClick={bersihkanForm}
          disabled={nama === '' && suasana === 'Fokus'}
        >
          Bersihkan Input
        </button>
      </div>
    </div>
  );
}

export default PanelSapaan;
