# TTech API

## Descripción del Proyecto

**TTech API** es una API desarrollada en **Node.js (ESM)** que permite
realizar operaciones de gestión sobre productos tecnológicos.\
La aplicación utiliza una arquitectura modular que separa las
responsabilidades en distintos archivos (`commands.js`, `utils.js`,
`index.js`), asegurando un flujo claro y extensible.

------------------------------------------------------------------------

## 🚀 Instalación y Ejecución

### 1️⃣ Clonar el repositorio

``` bash
git clone https://github.com/lakedv/ttech-api.git
cd ttech-api
```

### 2️⃣ Instalar dependencias

``` bash
npm install
```

### 3️⃣ Ejecutar la aplicación

``` bash
npm start
```

------------------------------------------------------------------------

## 📂 Estructura del Proyecto

    ttech-api/
    │
    ├── index.js          # Punto de entrada de la aplicación
    ├── commands.js       # Comandos principales (GET, POST, PUT, DELETE)
    ├── utils.js          # Funciones auxiliares (parseo, validación, salida JSON)
    ├── package.json
    └── README.md

------------------------------------------------------------------------

## 🧠 Comandos Disponibles

El proyecto usa `commands.js` para definir comandos simples tipo CLI.

Ejemplo de ejecución desde la terminal:

``` bash
npm start -- GET products
```

O directamente con Node:

``` bash
node index.js GET products
```

------------------------------------------------------------------------

## 🧩 Funcionalidades

-   Obtener listado de productos (`GET products`).
-   Agregar productos nuevos (`POST product`).
-   Editar productos existentes (`PUT product`).
-   Eliminar productos (`DELETE product`).

Cada comando es validado por `utils.js`, que se encarga de: - Verificar
la cantidad de argumentos. - Mostrar mensajes claros en JSON. - Asegurar
que los IDs sean válidos.

------------------------------------------------------------------------

## ⚙️ Ejemplos de Uso

### 📥 Obtener productos

``` bash
npm start -- GET products
```

### ➕ Agregar producto

``` bash
npm start -- POST product "Teclado mecánico" 12000
```

### ✏️ Actualizar producto

``` bash
npm start -- PUT product 2 "Mouse inalámbrico" 8500
```

### ❌ Eliminar producto

``` bash
npm start -- DELETE product 3
```

------------------------------------------------------------------------

## 📄 Licencia

Proyecto desarrollado con fines educativos y demostrativos.\
Autor: **G. Mirarchi**
