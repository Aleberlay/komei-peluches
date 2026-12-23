import './App.css'
import Badge from './components/Badge';
import ProductCard from './components/ProductCard';
import NavBar from './components/NavBar';
import ItemListContainer from './components/ItemListContainer';

function App() {

  return (
    <>
      <section>
        <NavBar />
        <ItemListContainer greeting="Komei Peluches" />
      </section>

      <section>
        <p>Encargos personalizados y envíos a todo el país</p>
        <Badge units={5} />
        <Badge units={2} />
        <Badge units={0} />

        <ProductCard
          title="Peluche de Gato"
          price="10000"
          detail="Peluche de gato de 30cm"
          img="/img/peluche-gato.webp"
        />
      </section>
    </>
  )
}

export default App
