

const productos = [
    { nombre: "Pintura de Gato", precio: 20, img: "https://i.pinimg.com/236x/45/15/82/451582773c480532849e59e84d30df25.jpg" },
    { nombre: "Pintura de Gato", precio: 20, img: "https://i.pinimg.com/236x/45/15/82/451582773c480532849e59e84d30df25.jpg" },
    { nombre: "Pintura de Gato", precio: 20, img: "https://i.pinimg.com/236x/45/15/82/451582773c480532849e59e84d30df25.jpg" },
    { nombre: "Pintura de Gato", precio: 20, img: "https://i.pinimg.com/236x/45/15/82/451582773c480532849e59e84d30df25.jpg" },
    { nombre: "Pintura de Gato", precio: 20, img: "https://i.pinimg.com/236x/45/15/82/451582773c480532849e59e84d30df25.jpg" },
    { nombre: "Pintura de Gato", precio: 20, img: "https://i.pinimg.com/236x/45/15/82/451582773c480532849e59e84d30df25.jpg" },
    { nombre: "playera", precio: 2000, img: "https://m.media-amazon.com/images/I/61pa8ou5T9L._AC_SX522_.jpg" }
];

const contenedor = document.getElementById("contenedor");

productos.forEach(prod => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
        <img src="${prod.img}" alt="${prod.nombre}">
        <h3>${prod.nombre}</h3>
        <p>$${prod.precio}</p>
        <button>Agregar</button>
    `;

    contenedor.appendChild(card);
});



