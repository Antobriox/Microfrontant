import PerfilUsuario from "./components/PerfilUsuario";
import BotonEditar from "./components/BotonEditar";

export default function UsuariosApp() {
  return (
    <div>
      <h2>Microfrontend Usuarios</h2>
      <PerfilUsuario />
      <BotonEditar>Editar</BotonEditar>
    </div>
  );
}
