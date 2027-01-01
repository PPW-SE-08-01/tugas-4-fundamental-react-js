import Sapaan from './components/Sapaan';
import CardMahasiswa from './components/CardMahasiswa';
import Counter from './components/Counter';
import FormNama from './components/FormNama';
import RenderList from './components/RenderList';
import DaftarMahasiswa from './components/DaftarMahasiswa';

function App() {
  const elemen = <h2>Halo, Praktikum React!</h2>;
  return (
    <main>
      <header><h1>React JS Practical Guide</h1><p>Modul 6 - React Dasar</p></header>
      <section><h2>6.1 JSX</h2>{elemen}</section>
      <section><h2>6.3 Component</h2><Sapaan /></section>
      <section>
        <h2>6.4 Props</h2>
        <CardMahasiswa nama="Ani" nim="10121001" />
        <CardMahasiswa nama="Budi" nim="10121002" />
      </section>
      <section><h2>6.5 State</h2><Counter /></section>
      <section><h2>6.5.1 Event Handling</h2><FormNama /></section>
      <section><h2>6.6 Render List</h2><RenderList /></section>
      <section><h2>6.7 Latihan Gabungan</h2><DaftarMahasiswa /></section>
    </main>
  );
}
export default App;
