import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import {
  FaYoutube, FaEnvelope, FaWhatsapp, FaPlus, FaClock,
  FaArrowRight, FaChevronLeft, FaChevronRight, FaTimes,
} from 'react-icons/fa';

const WHATSAPP_NUMBER = '59163460134';
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
const EMAIL = 'benturaduque2017@gmail.com';

const faqData = [
  {
    q: '¿Cuál es el horario de atención?',
    a: 'La hacienda funciona las 24 horas, los 7 días de la semana.',
  },
  {
    q: '¿Cómo puedo llegar?',
    a: 'Ubicada en Hacienda La Koya, Bolivia. Puedes consultarnos por WhatsApp para indicaciones detalladas.',
  },
  {
    q: '¿Se pueden hacer reservas?',
    a: 'Sí, contáctanos por WhatsApp o email para consultas y reservas.',
  },
  {
    q: '¿Qué productos artesanales ofrecen?',
    a: 'Principalmente quesos de chivo artesanales, además de la experiencia gastronómica completa.',
  },
];

const dishes = [
  {
    name: 'Queso de Chivo',
    text: 'Nuestro principal orgullo. Queso artesanal elaborado con técnicas tradicionales transmitidas por generaciones.',
  },
  {
    name: 'Asado de Chivo',
    text: 'Preparado con recetas típicas de la región, cocido a la perfección para una experiencia gastronómica inolvidable.',
  },
  {
    name: 'Chivo a la Cruz',
    text: 'Nuestro plato insignia. Carne de chivo asada lentamente, un sabor que solo se encuentra en La Koya.',
  },
];

const testimonials = [
  {
    text: 'Un lugar mágico, la tranquilidad y los paisajes son incomparables. El queso de chivo es espectacular.',
    author: 'María L.',
  },
  {
    text: 'Vinimos en familia y fue una experiencia increíble. La atención es muy cálida, se siente como en casa.',
    author: 'Carlos R.',
  },
  {
    text: 'Llegué por los videos de YouTube y superó mis expectativas. Pronto volvemos.',
    author: 'Ana P.',
  },
];

const galleryImages = [
  { id: 1, src: 'img/streetview_large.jpg', thumb: 'img/streetview_medium.jpg', alt: 'Formaciones rocosas rojizas de Hacienda La Koya bajo un cielo azul', category: 'Paisaje' },
  { id: 2, src: 'img/streetview6_large.jpg', thumb: 'img/streetview6_medium.jpg', alt: 'Paisaje rural con vegetación nativa en Hacienda La Koya', category: 'Paisaje' },
  { id: 3, src: 'img/streetview2_large.jpg', thumb: 'img/streetview2_medium.jpg', alt: 'Vista alternativa de los cerros y quebradas de la hacienda', category: 'Paisaje' },
  { id: 4, src: 'img/streetview3_large.jpg', thumb: 'img/streetview3_medium.jpg', alt: 'Flora y rocas del entorno natural de Hacienda La Koya', category: 'Naturaleza' },
  { id: 5, src: 'img/streetview4_large.jpg', thumb: 'img/streetview4_medium.jpg', alt: 'Panorámica del paisaje serrano de la propiedad', category: 'Naturaleza' },
  { id: 6, src: 'img/streetview5_large.jpg', thumb: 'img/streetview5_medium.jpg', alt: 'Vegetación y senderos naturales de Hacienda La Koya', category: 'Naturaleza' },
  { id: 7, src: 'img/video1.jpg', thumb: 'img/video1.jpg', alt: 'Escena del video de presentación de Hacienda La Koya', category: 'Actividades' },
  { id: 8, src: 'img/video2.jpg', thumb: 'img/video2.jpg', alt: 'Escena del segundo video de Hacienda La Koya', category: 'Actividades' },
];

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="mb-10 md:mb-14">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-orange-800 mb-3">{eyebrow}</p>
      <h2 className="text-3xl md:text-4xl font-light tracking-tight text-stone-900">{title}</h2>
    </div>
  );
}

function FaqItem({ q, a }) {
  return (
    <details className="group border-b border-stone-200">
      <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-stone-800">
        {q}
        <FaPlus aria-hidden="true" className="shrink-0 text-xs text-stone-500 transition-transform group-open:rotate-45" />
      </summary>
      <p className="pb-5 text-sm leading-relaxed text-stone-600">{a}</p>
    </details>
  );
}

function Lightbox({ images, index, onChange, onClose }) {
  const ref = useRef(null);
  const image = images[index];
  const step = (delta) => onChange((index + delta + images.length) % images.length);

  // <dialog> modal: foco atrapado, Escape y retorno de foco los resuelve el navegador.
  useEffect(() => {
    ref.current.showModal();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const control = 'absolute w-11 h-11 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-white/25 transition-colors';

  return (
    <dialog
      ref={ref}
      aria-label={image.alt}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current.close()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
      className="m-0 h-full w-full max-h-none max-w-none bg-stone-950/95 p-4 open:flex items-center justify-center"
    >
      <img src={image.src} alt={image.alt} className="max-h-[85vh] max-w-full object-contain" />
      <button type="button" onClick={() => ref.current.close()} aria-label="Cerrar imagen ampliada" className={`${control} top-4 right-4`}>
        <FaTimes />
      </button>
      <button type="button" onClick={() => step(-1)} aria-label="Imagen anterior" className={`${control} bottom-4 left-4`}>
        <FaChevronLeft />
      </button>
      <button type="button" onClick={() => step(1)} aria-label="Imagen siguiente" className={`${control} bottom-4 right-4`}>
        <FaChevronRight />
      </button>
    </dialog>
  );
}

function YouTubeFacade({ videoId, title, thumbnail }) {
  const [loaded, setLoaded] = useState(false);
  if (loaded) {
    return (
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        frameBorder="0"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    );
  }
  return (
    <button
      type="button"
      onClick={() => setLoaded(true)}
      aria-label={`Reproducir video: ${title}`}
      className="relative block w-full h-full group"
    >
      <img src={thumbnail} alt="" loading="lazy" className="w-full h-full object-cover" />
      <span className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/45 transition-colors">
        <span className="w-16 h-16 rounded-full bg-black/70 text-white flex items-center justify-center" aria-hidden="true">
          <FaYoutube className="text-3xl" />
        </span>
      </span>
    </button>
  );
}

function App() {
  const [galleryFilter, setGalleryFilter] = useState('Todos');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['Todos', ...new Set(galleryImages.map((img) => img.category))];
  const filteredImages = galleryFilter === 'Todos' ? galleryImages : galleryImages.filter((img) => img.category === galleryFilter);

  const [formData, setFormData] = useState({ nombre: '', email: '', mensaje: '', honeypot: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState(null);
  const [submittedWaLink, setSubmittedWaLink] = useState(null);

  const validateForm = () => {
    const errors = {};
    if (formData.honeypot) return errors;
    if (!formData.nombre.trim()) errors.nombre = 'El nombre es obligatorio.';
    if (!formData.email.trim()) {
      errors.email = 'El email es obligatorio.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Ingresa un email válido.';
    }
    if (!formData.mensaje.trim()) errors.mensaje = 'El mensaje es obligatorio.';
    return errors;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.honeypot) return; // Bot detectado: no enviar ni abrir WhatsApp.
    const errors = validateForm();
    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;
    // Sitio estático (GitHub Pages): el mensaje se entrega vía WhatsApp.
    const text = `Hola Hacienda La Koya, soy ${formData.nombre.trim()} (${formData.email.trim()}).\n\n${formData.mensaje.trim()}`;
    const waLink = `${WHATSAPP_LINK}?text=${encodeURIComponent(text)}`;
    setSubmittedWaLink(waLink);
    window.open(waLink, '_blank', 'noopener,noreferrer');
    setFormStatus('success');
    setFormData({ nombre: '', email: '', mensaje: '', honeypot: '' });
    setTimeout(() => setFormStatus(null), 15000);
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 antialiased flex flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-stone-900 focus:text-white focus:px-4 focus:py-2 focus:z-[70] focus:text-sm">
        Saltar al contenido
      </a>
      <Header />

      <main id="contenido" className="flex-grow">
        {/* Hero */}
        <section id="inicio" className="relative flex min-h-[85svh] items-end text-white">
          <img src="img/hero.jpg" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/40 to-stone-950/10"></div>
          <div className="relative w-full max-w-6xl mx-auto px-6 pb-16 md:pb-24">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-200 mb-4">Bolivia · Desde 1984</p>
            <h1 className="text-[length:clamp(1.875rem,9.4vw,2.25rem)] sm:text-5xl md:text-7xl font-light tracking-tight mb-5">Hacienda La Koya</h1>
            <p className="max-w-md text-lg font-light text-stone-200 mb-8">
              Un refugio de paz y naturaleza en el corazón de Bolivia.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-stone-900 hover:bg-stone-200 transition-colors"
              >
                <FaWhatsapp aria-hidden="true" />
                Reservar por WhatsApp
              </a>
              <a href="#galeria" className="inline-flex min-h-11 items-center justify-center gap-2 text-sm text-white hover:underline underline-offset-4">
                Ver galería
                <FaArrowRight aria-hidden="true" className="text-xs" />
              </a>
            </div>
          </div>
        </section>

        {/* Historia */}
        <section id="historia" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 md:gap-20 items-center">
            <div>
              <SectionHeading eyebrow="Más de 40 años de tradición" title="Nuestra Historia" />
              <div className="space-y-4 leading-relaxed text-stone-600">
                <p>
                  El inicio de Hacienda La Koya data de mediados de junio/julio del <strong className="font-medium text-stone-900">1984</strong>. Con el transcurrir del tiempo fue convirtiéndose en lo que es hoy.
                </p>
                <p>
                  Los primeros en construir fueron <strong className="font-medium text-stone-900">Alejandro</strong> y su hijo <strong className="font-medium text-stone-900">Crecencio</strong>. Posteriormente se fue integrando toda la familia.
                </p>
                <p>
                  Hoy en día es un gran atractivo turístico, dedicándose a la crianza de caprinos, vacunos, gallinas, y principalmente a la <strong className="font-medium text-stone-900">elaboración de quesos de chivo</strong>.
                </p>
              </div>
            </div>
            <img
              src="img/streetview2_medium.jpg"
              alt="Hacienda La Koya - Vista histórica"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
        </section>

        {/* Gastronomía */}
        <section id="gastronomia" className="py-20 md:py-28 bg-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading eyebrow="Sabores auténticos de la hacienda" title="Gastronomía" />
            <ol className="grid md:grid-cols-3 gap-8 md:gap-12">
              {dishes.map((dish, i) => (
                <li key={dish.name} className="border-t border-stone-300 pt-6">
                  <span aria-hidden="true" className="text-sm tabular-nums text-orange-800">0{i + 1}</span>
                  <h3 className="mt-3 mb-2 text-xl font-light text-stone-900">{dish.name}</h3>
                  <p className="text-sm leading-relaxed text-stone-600">{dish.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Galería */}
        <section id="galeria" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading eyebrow="Imágenes de la hacienda" title="Galería" />
            <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryFilter(cat)}
                  aria-pressed={galleryFilter === cat}
                  className={`shrink-0 min-h-11 rounded-full px-5 text-sm transition-colors ${
                    galleryFilter === cat ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 auto-rows-[10rem] sm:auto-rows-[14rem] lg:auto-rows-[16rem]">
              {filteredImages.map((image, i) => {
                // Mosaico solo en "Todos": la primera destaca y la última cierra la fila.
                let span = '';
                if (galleryFilter === 'Todos' && i === 0) span = 'col-span-2 row-span-2';
                else if (galleryFilter === 'Todos' && i === filteredImages.length - 1) span = 'col-span-2';
                return (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    aria-label={`Ampliar imagen: ${image.alt}`}
                    className={`group overflow-hidden rounded-xl bg-stone-100 cursor-zoom-in ${span}`}
                  >
                    <img
                      src={span.includes('row-span-2') ? image.src : image.thumb}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Videos */}
        <section id="videos" className="py-20 md:py-28 bg-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading eyebrow="Descubre la hacienda" title="Videos" />
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <div className="aspect-video overflow-hidden rounded-xl">
                <YouTubeFacade videoId="xhkvpKPznlc" title="Video 1 Hacienda La Koya" thumbnail="img/video1.jpg" />
              </div>
              <div className="aspect-video overflow-hidden rounded-xl">
                <YouTubeFacade videoId="vCG5rDiimPk" title="Video 2 Hacienda La Koya" thumbnail="img/video2.jpg" />
              </div>
            </div>
            <a
              href="https://www.youtube.com/channel/UC08v_sQqE93hU_xYfoLBb_A"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm text-stone-700 hover:text-stone-900 hover:underline underline-offset-4"
            >
              <FaYoutube aria-hidden="true" />
              Más videos en YouTube
            </a>
          </div>
        </section>

        {/* Testimonios */}
        <section id="testimonios" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading eyebrow="Lo que dicen nuestros visitantes" title="Testimonios" />
            <div className="grid md:grid-cols-3 gap-10">
              {testimonials.map((t) => (
                <figure key={t.author} className="flex flex-col">
                  <blockquote className="flex-1 text-lg font-light leading-relaxed text-stone-800">“{t.text}”</blockquote>
                  <figcaption className="mt-5 text-sm text-stone-500">{t.author}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Ubicación */}
        <section id="ubicacion" className="py-20 md:py-28 bg-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <SectionHeading eyebrow="Dónde encontrarnos" title="Ubicación" />
            <div className="h-96 md:h-[28rem] overflow-hidden rounded-2xl bg-stone-200">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3745.0911394!2d-65.9284761!3d-21.3394507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9400cd96fad445b1%3A0x8d50a9b480555944!2sHacienda%20la%20koya!5e0!3m2!1ses!2sbo!4v1711387200000!5m2!1ses!2sbo"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Hacienda La Koya"
              ></iframe>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="max-w-xl leading-relaxed text-stone-600">
                Hacienda La Koya se encuentra en un entorno natural privilegiado,
                rodeado de paisajes impresionantes y tranquilo ambiente rural.
              </p>
              <a
                href="https://www.google.com/maps/place/Hacienda+la+koya/@-21.3394456,-65.933347,1030m/data=!3m2!1e3!4b1!4m6!3m5!1s0x9400cd96fad445b1:0x8d50a9b480555944!8m2!3d-21.3394507!4d-65.9284761!16s%2Fg%2F11q41pvzz0?entry=ttu&g_ep=EgoyMDI2MDMyMy4xIKXMDSoASAFQAw%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex min-h-11 items-center justify-center rounded-full border border-stone-900 px-6 text-sm text-stone-900 hover:bg-stone-900 hover:text-white transition-colors"
              >
                Abrir en Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 md:py-28">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_2fr] md:gap-12">
            <SectionHeading eyebrow="Resolvemos tus dudas" title="Preguntas Frecuentes" />
            <div className="border-t border-stone-200">
              {faqData.map((item) => (
                <FaqItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        </section>

        {/* Contacto */}
        <section id="contacto" className="py-20 md:py-28 bg-stone-100">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
              <div>
                <SectionHeading eyebrow="Estamos para ayudarte" title="Contacto" />
                <p className="mb-8 max-w-md leading-relaxed text-stone-600">
                  Contáctanos para más información sobre visitas, alojamiento o cualquier consulta sobre Hacienda La Koya.
                </p>
                <ul className="text-sm text-stone-700">
                  <li>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-3 hover:underline underline-offset-4">
                      <FaWhatsapp aria-hidden="true" className="text-orange-800" />
                      +591 63460134
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-3 break-all hover:underline underline-offset-4">
                      <FaEnvelope aria-hidden="true" className="shrink-0 text-orange-800" />
                      {EMAIL}
                    </a>
                  </li>
                  <li className="flex min-h-11 items-center gap-3">
                    <FaClock aria-hidden="true" className="text-orange-800" />
                    Abierto 24/7
                  </li>
                </ul>
              </div>
              <div>
                <form className="space-y-5" onSubmit={handleFormSubmit} noValidate>
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex="-1"
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    />
                  </div>
                  <div>
                    <label htmlFor="nombre" className="block text-sm text-stone-600 mb-1.5">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="nombre"
                      name="nombre"
                      required
                      autoComplete="name"
                      maxLength={80}
                      aria-invalid={!!formErrors.nombre}
                      aria-describedby={formErrors.nombre ? 'error-nombre' : undefined}
                      value={formData.nombre}
                      onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                      className={`w-full rounded-lg px-4 py-3 border bg-white text-stone-800 text-base focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors ${formErrors.nombre ? 'border-red-400' : 'border-stone-300'}`}
                      placeholder="Tu nombre"
                    />
                    {formErrors.nombre && <p id="error-nombre" role="alert" className="text-red-600 text-xs mt-1">{formErrors.nombre}</p>}
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm text-stone-600 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      inputMode="email"
                      autoComplete="email"
                      maxLength={120}
                      aria-invalid={!!formErrors.email}
                      aria-describedby={formErrors.email ? 'error-email' : undefined}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full rounded-lg px-4 py-3 border bg-white text-stone-800 text-base focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors ${formErrors.email ? 'border-red-400' : 'border-stone-300'}`}
                      placeholder="tu@email.com"
                    />
                    {formErrors.email && <p id="error-email" role="alert" className="text-red-600 text-xs mt-1">{formErrors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="mensaje" className="block text-sm text-stone-600 mb-1.5">
                      Mensaje
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows="4"
                      required
                      maxLength={1000}
                      aria-invalid={!!formErrors.mensaje}
                      aria-describedby={formErrors.mensaje ? 'error-mensaje' : undefined}
                      value={formData.mensaje}
                      onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                      className={`w-full rounded-lg px-4 py-3 border bg-white text-stone-800 text-base focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors resize-none ${formErrors.mensaje ? 'border-red-400' : 'border-stone-300'}`}
                      placeholder="Escribe tu mensaje aquí..."
                    ></textarea>
                    {formErrors.mensaje && <p id="error-mensaje" role="alert" className="text-red-600 text-xs mt-1">{formErrors.mensaje}</p>}
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-12 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-stone-700 transition-colors"
                  >
                    Enviar por WhatsApp
                  </button>
                  {formStatus === 'success' && (
                    <p role="status" className="text-green-700 text-sm text-center">
                      Abrimos WhatsApp con tu mensaje listo para enviar.{' '}
                      {submittedWaLink && (
                        <a href={submittedWaLink} target="_blank" rel="noopener noreferrer" className="underline font-medium">
                          Si no se abrió, tócalo aquí
                        </a>
                      )}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {lightboxIndex !== null && (
        <Lightbox
          images={filteredImages}
          index={lightboxIndex}
          onChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}

      {/* WhatsApp flotante */}
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        style={{ bottom: 'max(1.5rem, env(safe-area-inset-bottom))' }}
        className="fixed right-4 sm:right-6 bg-green-500 text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors z-50"
      >
        <FaWhatsapp className="text-xl sm:text-2xl" />
      </a>
    </div>
  );
}

export default App;
