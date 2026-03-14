Proyecto simple de ecommerce hecho con React y TypeScript. La aplicación consume productos desde una API externa y los muestra en tarjetas en la pantalla.

Tecnologías usadas
- React
- TypeScript
- Vite
- CSS

API utilizada
https://fakestoreapi.com/products

Qué hace el proyecto
- Conecta con una API para obtener una lista de productos.
- Guarda los productos en un estado usando useState.
- Usa useEffect para hacer la petición al cargar la aplicación.
- Recorre los productos y genera una tarjeta por cada uno.
- Cada tarjeta muestra información básica como título, precio e imagen.
- Los productos se organizan dentro de un contenedor con estilos CSS.

Estructura básica
src
- App.tsx (maneja la lógica principal y el consumo del API)
- components/
  - ProductCard.tsx (componente de tarjeta de producto)
- css para estilos de tarjetas y contenedor

Estilos
- Se creó un contenedor para todas las tarjetas.
- El fondo de la página usa un gradiente rosado a morado.
- Las tarjetas tienen estilos básicos con borde, sombra y espaciado.

Objetivo
Practicar conceptos básicos de React como componentes, props, estado, consumo de APIs y renderizado de listas usando TypeScript.

Autor: Kevin Stiward Balvin Garcia
