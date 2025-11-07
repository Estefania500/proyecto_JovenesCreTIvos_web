// Menu
document.addEventListener('DOMContentLoaded', function() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navbar = document.getElementById('main-navbar');

  hamburgerBtn.addEventListener('click', () => {
    navbar.classList.toggle('active');
  });
});
//Certificaciones
const testimonials = [ 
    {
        name: "Diploma desarrollo de aplicaciones web moviles",
        position: "Trayectoria de desarrollo",
        image: "./images/certificados/diploma.png",
        testimonial: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt ex et lacus pulvinar, eu fermentum sapien volutpat. Nullam non ullamcorper elit.`,
      },
  
      {
        name: "Deep Learning",
        position: "Conocimientos profundos de Deep Learning",
        image: "./images/certificados/deepLearning.png",
        testimonial: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt ex et lacus pulvinar, eu fermentum sapien volutpat. Nullam non ullamcorper elit.`,
      },

      {
        name:"IA nivel Intermedio",
        position: "Conocimientos generales de IA intermedio",
        image:"./images/certificados/IA_Intermedio.png",
        testimonial:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt ex et lacus pulvinar, eu fermentum sapien volutpat. Nullam non ullamcorper elit.`,
    },
    {
        name:"IA nivel Intermedio",
        position: "Conocimientos generales de IA intermedio",
        image:"./images/certificados/IA_Intermedio.png",
        testimonial:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt ex et lacus pulvinar, eu fermentum sapien volutpat. Nullam non ullamcorper elit.`,
    },
    {
        name:"IA nivel Associate",
        position: "Conocimientos generales de Inteligencia Artificial",
        image:"./images/certificados/IA_associate.png",
        testimonial:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt ex et lacus pulvinar, eu fermentum sapien volutpat. Nullam non ullamcorper elit.`,
    },
    {
        name:"Analisis de datos",
        position: "Conocimientos generales de analisis de datos",
        image:"./images/certificados/analisisDatos.png",
        testimonial:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce tincidunt ex et lacus pulvinar, eu fermentum sapien volutpat. Nullam non ullamcorper elit.`,
    },
];

const testimonialContainer = document.getElementById("_testimonial-container");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
let currentIndex = 0;


function showTestimonial(){

    const testimonial = testimonials[currentIndex];
    testimonialContainer.innerHTML = `
        <img src="${testimonial.image}" />
        <h3>${testimonial.name}</h3>
        <h6>${testimonial.position}</h6>
        <p>${testimonial.testimonial}</p>
    `;
}

function changeTestimonial(direction){

    currentIndex += direction;
    if(currentIndex < 0){
        currentIndex = testimonials.length -1;
    }else if(currentIndex >= testimonials.length){
        currentIndex = 0;
    }

    showTestimonial();

}

prevButton.addEventListener("click",()=> changeTestimonial(-1));
nextButton.addEventListener("click",()=> changeTestimonial(1));

showTestimonial();

//Formulario
document.addEventListener('DOMContentLoaded', function() {
  // Menú hamburguesa ...
  // Validación de formulario en tiempo real:
  const nombre = document.getElementById('nombre');
  const nombreError = document.getElementById('nombre-error');
  const email = document.getElementById('email');
  const emailError = document.getElementById('email-error');
  const telefono = document.getElementById('telefono');
  const telefonoError = document.getElementById('telefono-error');
   const asunto = document.getElementById('asunto');
  const asuntoError = document.getElementById('asunto-error');
  const mensaje = document.getElementById('mensaje');
  const mensajeError = document.getElementById('mensaje-error');

  nombre.addEventListener('input', function() {
    if (nombre.value.trim().length < 5) {
      nombreError.textContent = 'El nombre debe tener al menos 5 caracteres';
      nombreError.style.color = 'red';
    } else {
      nombreError.textContent = '';
    }
  });

  email.addEventListener('input', function() {
    const regex = /\S+@\S+\.\S+/;
    if (!regex.test(email.value)) {
      emailError.textContent = 'Correo no válido';
      emailError.style.color = 'red';
    } else {
      emailError.textContent = '';
    }
  });
  telefono.addEventListener('input', function() {
    if (!/^[0-9]{7,15}$/.test(telefono.value)) {
      telefonoError.textContent = 'Ingrese un número válido (7-15 dígitos)';
      telefonoError.style.color = 'red';
    } else {
      telefonoError.textContent = '';
    }
  });

  asunto.addEventListener('input', function() {
    if (asunto.value.trim().length < 3) {
      asuntoError.textContent = 'El asunto debe tener al menos 5 caracteres';
      asuntoError.style.color = 'red';
    } else {
      asuntoError.textContent = '';
    }
  });

  mensaje.addEventListener('input', function() {
    if (mensaje.value.trim().length < 10) {
      mensajeError.textContent = 'El mensaje debe tener al menos 10 caracteres';
      mensajeError.style.color = 'red';
    } else {
      mensajeError.textContent = '';
    }
  });
});