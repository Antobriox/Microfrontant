import styled from "styled-components";

const Card = styled.div`
  border: 2px solid #007bff;
  padding: 16px;
  border-radius: 10px;
  width: 200px;
`;

export default function CardProducto() {
  return (
    <Card>
      <h3>Balon de Futbol</h3>
      <p>$10.00</p>
    </Card>
  );
}
