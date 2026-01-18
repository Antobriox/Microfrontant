import CardProducto from "./components/CardProducto";
import BotonComprar from "./components/BotonComprar";

export default function ProductosApp() {
  return (
    <div>
      <h2>Microfrontend Productos</h2>
      <CardProducto />
      <BotonComprar>Comprar</BotonComprar>
    </div>
  );
}
