import { useState } from 'react';

const TARGET_SESI = 10;
const PILIHAN_LANGKAH = [1, 2, 5];

/**
 * Modul 6.5 — State (useState).
 * Mengelola jumlah sesi latihan secara lokal, ukuran langkah increment,
 * serta menghitung persentase progres menuju target belajar.
 */
function PenghitungSesi() {
  const [totalSesi, setTotalSesi] = useState(0);
  const [langkah, setLangkah] = useState(1);
  const [catatanTerakhir, setCatatanTerakhir] = useState(
    'Belum ada perubahan. Klik tombol untuk mencoba useState.',
  );

  const persentase = Math.min(100, Math.round((totalSesi / TARGET_SESI) * 100));
  const targetTercapai = totalSesi >= TARGET_SESI;

  function tambahSesi() {
    const nilaiBaru = totalSesi + langkah;
    setTotalSesi(nilaiBaru);
    setCatatanTerakhir(`Ditambah +${langkah} (sekarang ${nilaiBaru} sesi).`);
  }

  function kurangiSesi() {
    if (totalSesi === 0) return;
    const nilaiBaru = Math.max(0, totalSesi - langkah);
    setTotalSesi(nilaiBaru);
    setCatatanTerakhir(`Dikurangi -${langkah} (sekarang ${nilaiBaru} sesi).`);
  }

  function resetSesi() {
    setTotalSesi(0);
    setCatatanTerakhir('Hitungan dikembalikan ke nilai awal (0).');
  }

  return (
    <div className="state-box">
      <div className="state-box__header">
        <div>
          <p className="state-box__eyebrow">useState Counter</p>
          <h3 className="state-box__judul">Penghitung Sesi Latihan</h3>
        </div>
        <div className="langkah-picker" role="group" aria-label="Pilih langkah hitung">
          <span className="langkah-picker__label">Step:</span>
          {PILIHAN_LANGKAH.map((nilai) => (
            <button
              key={nilai}
              type="button"
              className={`step-chip ${langkah === nilai ? 'step-chip--aktif' : ''}`}
              onClick={() => setLangkah(nilai)}
            >
              ±{nilai}
            </button>
          ))}
        </div>
      </div>

      <div className="counter-display">
        <span className="counter-display__angka mono">{totalSesi}</span>
        <span className="counter-display__satuan">
          / {TARGET_SESI} sesi target
        </span>
      </div>

      <div className="progress-track" aria-label={`Progres ${persentase}%`}>
        <div
          className={`progress-fill ${targetTercapai ? 'progress-fill--done' : ''}`}
          style={{ width: `${persentase}%` }}
        />
      </div>

      <div className="progress-caption">
        <span>{targetTercapai ? 'Target sesi tercapai!' : `Progres: ${persentase}%`}</span>
        <span className="muted">{catatanTerakhir}</span>
      </div>

      <div className="button-row">
        <button type="button" className="btn-primary" onClick={tambahSesi}>
          Tambah (+{langkah})
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={kurangiSesi}
          disabled={totalSesi === 0}
        >
          Kurang (-{langkah})
        </button>
        <button type="button" className="btn-outline" onClick={resetSesi}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default PenghitungSesi;
