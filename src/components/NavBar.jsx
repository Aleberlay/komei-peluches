import CartWidget from "./CartWidget";
import "./NavBar.css";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="navbar__brand">Komei Peluches</div>
      <ul className="navbar__links">
        <li><a href="#">Inicio</a></li>
        <li><a href="#">Peluches a la venta</a></li>
        <li><a href="#">Personalizados</a></li>
        <li><a href="#">Llaveros</a></li>
      </ul>
      <CartWidget />
    </nav>
  );
}