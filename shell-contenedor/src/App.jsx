import React, { Suspense } from "react";

const UsuariosApp = React.lazy(() => import("usuarios/App"));
const ProductosApp = React.lazy(() => import("productos/App"));

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Shell Contenedor</h1>

      <Suspense fallback={<p>Cargando microfrontends...</p>}>
        <section style={{ marginBottom: "40px" }}>
          <UsuariosApp />
        </section>

        <section>
          <ProductosApp />
        </section>
      </Suspense>
    </div>
  );
}

export default App;
