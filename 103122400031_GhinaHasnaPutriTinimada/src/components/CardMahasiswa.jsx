import { buatInisialNama } from '../data/mahasiswaAwal';

const KELAS_MINAT = {
  Frontend: 'chip--frontend',
  Backend: 'chip--backend',
  'UI/UX': 'chip--uiux',
  Data: 'chip--data',
};

/**
 * Modul 6.4 — Props.
 * Menerima data read-only dari komponen induk melalui destructuring props
 * dengan props agar data dapat digunakan oleh komponen kartu.
 */
function KartuProfil({
  nama,
  nim,
  programStudi,
  kelas,
  fokusMinat,
  onHapus,
}) {
  const inisial = buatInisialNama(nama);

  return (
    <article className="profil-card">
      <div className="profil-card__top">
        <div className={`avatar-circle ${KELAS_MINAT[fokusMinat]}`} aria-hidden="true">
          {inisial}
        </div>
        <div className="profil-card__identitas">
          <h3 className="profil-card__nama">{nama}</h3>
          <p className="profil-card__nim mono">{nim}</p>
        </div>
      </div>

      <div className="profil-card__meta">
        <span>{programStudi}</span>
        <span className="dot-sep" aria-hidden="true">•</span>
        <span className="mono">{kelas}</span>
      </div>

      <div className="profil-card__footer">
        <span className={`chip ${KELAS_MINAT[fokusMinat]}`}>{fokusMinat}</span>
        {onHapus && (
          <button
            type="button"
            className="btn-ghost-danger"
            onClick={onHapus}
            aria-label={`Hapus ${nama}`}
          >
            Hapus
          </button>
        )}
      </div>
    </article>
  );
}

export default KartuProfil;
