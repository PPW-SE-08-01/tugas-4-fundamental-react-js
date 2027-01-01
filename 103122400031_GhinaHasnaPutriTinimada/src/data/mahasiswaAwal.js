
export const OPSI_FOKUS_MINAT = ['Frontend', 'Backend', 'UI/UX', 'Data'];

export const OPSI_PRODI = [
  'S1 Rekayasa Perangkat Lunak',
  'S1 Informatika',
  'S1 Teknologi Informasi',
  'S1 Sains Data',
];

export const DATA_MAHASISWA_AWAL = [
  {
    id: 101,
    nim: '103122400031',
    nama: 'Ghina Hasna Putri Tinimada',
    programStudi: 'S1 Rekayasa Perangkat Lunak',
    kelas: 'SE-48-01',
    fokusMinat: 'Frontend',
  },
  {
    id: 102,
    nim: '103122400042',
    nama: 'Nabila Rahmadani',
    programStudi: 'S1 Rekayasa Perangkat Lunak',
    kelas: 'SE-48-02',
    fokusMinat: 'UI/UX',
  },
  {
    id: 103,
    nim: '103122400058',
    nama: 'Farhan Maulana',
    programStudi: 'S1 Rekayasa Perangkat Lunak',
    kelas: 'SE-48-01',
    fokusMinat: 'Backend',
  },
  {
    id: 104,
    nim: '103122400067',
    nama: 'Sekar Ayuningtyas',
    programStudi: 'S1 Informatika',
    kelas: 'IF-48-03',
    fokusMinat: 'Data',
  },
  {
    id: 105,
    nim: '103122400073',
    nama: 'Dimas Prakoso',
    programStudi: 'S1 Rekayasa Perangkat Lunak',
    kelas: 'SE-48-02',
    fokusMinat: 'Frontend',
  },
];

export function buatInisialNama(namaLengkap) {
  const kata = namaLengkap.trim().split(/\s+/).filter(Boolean);
  if (kata.length === 0) return '?';
  if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase();
  return `${kata[0][0]}${kata[1][0]}`.toUpperCase();
}
