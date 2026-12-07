const fotos = [
  { archivo: "fotos/portafolio/portafolio-03.jpeg", categoria: "deportiva", texto: "Fútbol · Jugador en acción" },
  { archivo: "fotos/portafolio/portafolio-04.jpeg", categoria: "deportiva", texto: "Fútbol · Celebración en la cancha" },
  { archivo: "fotos/portafolio/portafolio-05.jpeg", categoria: "deportiva", texto: "Fútbol · Disputa por el balón" },
  { archivo: "fotos/portafolio/portafolio-06.jpeg", categoria: "deportiva", texto: "Fútbol · Partido bajo la lluvia" },
  { archivo: "fotos/portafolio/portafolio-07.jpeg", categoria: "deportiva", texto: "Fútbol · Retrato de jugador" },
  { archivo: "fotos/portafolio/portafolio-08.jpeg", categoria: "deportiva", texto: "Fútbol · Portero en la cancha" },
  { archivo: "fotos/portafolio/portafolio-09.jpeg", categoria: "deportiva", texto: "Fútbol · Jugada entre equipos" },
  { archivo: "fotos/portafolio/portafolio-10.jpeg", categoria: "deportiva", texto: "Fútbol · Duelo por el balón" },
  { archivo: "fotos/portafolio/portafolio-11.jpeg", categoria: "deportiva", texto: "Fútbol · Jugador con el balón" },
  { archivo: "fotos/portafolio/portafolio-13.jpeg", categoria: "personal", texto: "Danza · Presentación cultural" },
  { archivo: "fotos/portafolio/portafolio-14.jpeg", categoria: "personal", texto: "Retrato en desfile cultural" },
  { archivo: "fotos/portafolio/portafolio-12.jpeg", categoria: "personal", texto: "Danza · Bailarín en escena" },
  { archivo: "fotos/portafolio/portafolio-17.jpeg", categoria: "personal", texto: "Música · Músico en desfile" },
  { archivo: "fotos/portafolio/portafolio-18.jpeg", categoria: "personal", texto: "Música · Instrumentista en desfile" }
];

const fotosSemifinal = Array.from({ length: 21 }, (_, indice) => {
  const numero = String(indice + 1).padStart(2, "0");
  return {
    archivo: `fotos/deportes/semifinal-ida-${numero}.jpeg`,
    categoria: "semifinal",
    texto: `Semifinal de ida · Inter de Tecla vs. Luis Ángel Firpo · Foto ${indice + 1}`
  };
});

const whatsappBaseUrl = "https://wa.me/50361072525";

function createPhotoCard(foto) {
  const tarjeta = document.createElement("article");
  tarjeta.className = "photo-card";

  const boton = document.createElement("button");
  boton.type = "button";
  boton.setAttribute("aria-label", `${foto.texto}. Ver fotografía ampliada`);

  const imagen = document.createElement("img");
  imagen.src = foto.archivo;
  imagen.alt = foto.texto;
  imagen.loading = "lazy";
  imagen.decoding = "async";

  const pie = document.createElement("span");
  pie.className = "photo-caption";
  pie.textContent = foto.texto;

  boton.append(imagen, pie);
  tarjeta.append(boton);
  return tarjeta;
}

function renderPhotoGalleries() {
  const galerias = {
    deportiva: document.getElementById("galeria-deportiva"),
    personal: document.getElementById("galeria-personal"),
    semifinal: document.getElementById("galeria-semifinal")
  };

  for (const foto of [...fotos, ...fotosSemifinal]) {
    const galeria = galerias[foto.categoria];
    if (!galeria) {
      throw new Error(`No existe una galería para la categoría "${foto.categoria}".`);
    }
    galeria.append(createPhotoCard(foto));
  }
}

function initializePhotoModal() {
  const modal = document.getElementById("photo-modal");
  const imagenModal = document.getElementById("photo-modal-image");
  const pieModal = document.getElementById("photo-modal-caption");
  const botonCerrar = modal.querySelector(".photo-dialog-close");

  for (const galeria of document.querySelectorAll(".gallery-grid")) {
    galeria.addEventListener("click", (evento) => {
      const botonFoto = evento.target.closest(".photo-card button");
      if (!botonFoto) {
        return;
      }

      const imagen = botonFoto.querySelector("img");
      imagenModal.src = imagen.src;
      imagenModal.alt = imagen.alt;
      pieModal.textContent = imagen.alt;
      modal.showModal();
    });
  }

  botonCerrar.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      modal.close();
    }
  });
}

function initializeServiceModal() {
  const modal = document.getElementById("service-modal");
  const titulo = document.getElementById("modal-title");
  const descripcion = document.getElementById("modal-description");
  const enlaceWhatsapp = document.getElementById("modal-whatsapp");

  for (const tarjeta of document.querySelectorAll(".service-card")) {
    tarjeta.addEventListener("click", () => {
      const servicio = tarjeta.dataset.service;
      titulo.textContent = servicio;
      descripcion.textContent = tarjeta.dataset.description;
      enlaceWhatsapp.href = `${whatsappBaseUrl}?text=${encodeURIComponent(`Hola Josss Photos, quiero cotizar el servicio de ${servicio}.`)}`;
      modal.showModal();
    });
  }

  modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
      modal.close();
    }
  });
}

function updateCopyrightYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

function initializePage() {
  renderPhotoGalleries();
  initializePhotoModal();
  initializeServiceModal();
  updateCopyrightYear();
}

initializePage();
