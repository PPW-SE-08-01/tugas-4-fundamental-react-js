/**
 * Modul 6.1.2 (JSX) & 6.3.1 (Functional Component).
 * Menampilkan identitas praktikum dan demonstrasi ekspresi JSX dinamis
 * di dalam satu elemen induk semantik.
 */
function WelcomeBanner() {
  const praktikan = {
    nama: 'Ghina Hasna Putri Tinimada',
    nim: '103122400031',
    mataKuliah: 'Perancangan dan Pemrograman Web',
    modul: 'Modul 6 — React Dasar (Vite + JavaScript)',
  };

  const tanggalSekarang = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const poinKonsep = [
    { judul: 'JSX', info: 'Sintaks HTML di dalam JavaScript menggunakan className.' },
    { judul: 'Component', info: 'Blok UI mandiri berawalan huruf kapital yang mudah dipakai ulang.' },
    { judul: 'Unidirectional Data', info: 'Data mengalir rapi dari parent ke child melalui props.' },
  ];

  return (
    <article className="welcome-banner">
      <div className="welcome-banner__grid">
        <div className="welcome-banner__intro">
          <p className="eyebrow">Laporan Praktikum Interaktif</p>
          <h3 className="welcome-banner__judul">
            Selamat Datang di Ruang Belajar React Dasar
          </h3>
          <p className="welcome-banner__teks">
            Komponen ini merupakan <strong>functional component</strong> yang
            mengembalikan struktur <code>JSX</code>. Data praktikan di samping
            disisipkan secara dinamis menggunakan kurung kurawal{' '}
            <code>{'{ekspresi}'}</code>.
          </p>
          <p className="welcome-banner__tanggal">Diakses pada {tanggalSekarang}</p>
        </div>

        <aside className="meta-box" aria-label="Identitas praktikan">
          <dl className="meta-box__list">
            <div>
              <dt>Nama Praktikan</dt>
              <dd>{praktikan.nama}</dd>
            </div>
            <div>
              <dt>NIM</dt>
              <dd className="mono">{praktikan.nim}</dd>
            </div>
            <div>
              <dt>Mata Kuliah</dt>
              <dd>{praktikan.mataKuliah}</dd>
            </div>
            <div>
              <dt>Topik</dt>
              <dd>{praktikan.modul}</dd>
            </div>
          </dl>
        </aside>
      </div>

      <div className="konsep-strip">
        {poinKonsep.map((poin) => (
          <div key={poin.judul} className="konsep-strip__item">
            <span className="konsep-strip__label">{poin.judul}</span>
            <p>{poin.info}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

export default WelcomeBanner;
