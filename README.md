# 🍕 Pizzería Mamma Mia! - Hito 6: Context API

En este hito, se migró la gestión del estado de la aplicación a una arquitectura global utilizando **Context API**. Esto permite que el carrito de compras y la información de usuario sean accesibles desde cualquier componente sin necesidad de "prop drilling".

##  Funcionalidades Implementadas

- **Gestión Global del Carrito**: Implementación de `CartContext` para centralizar la lógica de productos, cantidades y el cálculo automático del monto total.
- **Renderizado Condicional de Navegación**: El Navbar ahora reacciona a un `token` de usuario:
  - **Usuario Autenticado (`true`)**: Muestra botones de 🔓 Profile y 🔒 Logout.
  - **Invitado (`false`)**: Muestra botones de 🔐 Login y 🔐 Register.
- **Sincronización en Tiempo Real**: El botón del total en el Navbar se actualiza instantáneamente al añadir productos desde las tarjetas de pizza o modificarlos en el carrito.
- **Formateo de Moneda**: Uso de `.toLocaleString("es-CL")` en toda la aplicación para mostrar precios con formato de moneda chilena.

##  Tecnologías Utilizadas

- **React** (Hooks: `useState`, `useEffect`, `useContext`)
- **React Context API**
- **React Router DOM** (Navegación SPA)
- **Bootstrap 5** (Diseño responsivo y componentes de UI)
- **Fetch API** (Consumo de datos desde backend local)

##  Estructura del Hito

- `src/context/CartContext.jsx`: Corazón de la lógica global.
- `src/components/Navbar.jsx`: Componente dinámico que consume el contexto.
- `src/pages/Home.jsx`: Integración de Header y catálogo de pizzas.

##  Estudiante
- **Jesus Gonzalez**