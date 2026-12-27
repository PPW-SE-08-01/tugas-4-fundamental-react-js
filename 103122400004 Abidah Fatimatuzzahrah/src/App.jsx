import Sapaan from "./components/Sapaan";
import CardMahasiswa from "./components/CardMahasiswa";
import Counter from "./components/Counter";
import FormNama from "./components/FormNama";
import DaftarMahasiswa from "./components/DaftarMahasiswa";
import LatihanPenutup from "./components/LatihanPenutup";

const elemen = <h1>Halo, Praktikum React!</h1>;

function App() {
    return (
        <div className="App">
            {elemen}
            <section>
                <Sapaan />
            </section>
            <section>
                <h2>Props</h2>
                <CardMahasiswa nama="Ani" nim="10121001" />
                <CardMahasiswa nama="Budi" nim="10121002" />
            </section>
            <section>
                <h2>State</h2>
                <Counter />
            </section>
            <section>
                <h2>Penanganan Event</h2>
                <FormNama />
            </section>
            <section>
                <h2>Render List</h2>
                <DaftarMahasiswa />
            </section>
            <section>
                <h2>Latihan Penutup</h2>
                <LatihanPenutup />
            </section>
        </div>
    );
}

export default App;
