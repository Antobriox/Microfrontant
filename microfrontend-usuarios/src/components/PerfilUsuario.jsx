import styled from "styled-components";

const Perfil = styled.div`
  border: 2px solid #28a745;
  padding: 16px;
  border-radius: 10px;
  width: 200px;
`;

export default function PerfilUsuario() {
  return (
    <Perfil>
      <h3>Antonio Briones</h3>
      <p>Administrador</p>
    </Perfil>
  );
}
