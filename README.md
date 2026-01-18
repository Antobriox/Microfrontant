# Arquitectura de Microfrontends con Vite y Module Federation

## 📌 Descripción general

Este proyecto implementa una arquitectura de **microfrontends** utilizando **React**, **Vite 5** y **Module Federation** mediante el plugin `@originjs/vite-plugin-federation`.

La aplicación se divide en tres partes independientes:

- **microfrontend-usuarios**: gestiona la vista de perfil de usuario.
- **microfrontend-productos**: gestiona la vista de productos.
- **shell-contenedor**: actúa como aplicación contenedora que integra ambos microfrontends.

Cada microfrontend es una aplicación autónoma que puede ejecutarse de forma independiente y, al mismo tiempo, ser consumida dinámicamente por el shell.

---

## 🧱 Estructura del proyecto

```
Microfrontant/
├─ microfrontend-usuarios/
├─ microfrontend-productos/
└─ shell-contenedor/
```

---

## ⚙️ Tecnologías utilizadas

- React
- Vite 5
- Module Federation (`@originjs/vite-plugin-federation`)
- styled-components
- JavaScript (ESNext)

---

## 🧠 Principios aplicados

- Separación de responsabilidades
- Independencia de despliegue
- Aislamiento de estilos
- Carga dinámica de microfrontends
- Reutilización de dependencias compartidas

---

## 🚀 Ejecución del proyecto

### 1️⃣ Construir los microfrontends

En cada microfrontend:

```bash
npm run build
npm run preview
```

Usuarios: http://localhost:4173  
Productos: http://localhost:4174  

---

### 2️⃣ Ejecutar el shell

```bash
cd shell-contenedor
npm run dev
```

Acceder a: http://localhost:5170

---

## 🎯 Conclusión

Este proyecto demuestra una implementación funcional de una arquitectura de microfrontends con integración real, estilos aislados y modularidad completa.
