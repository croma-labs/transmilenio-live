import type { Metadata } from "next";

import { ParaderoPrivacy } from "@/components/paradero-privacy";

export const metadata: Metadata = {
  title: "Privacidad · Paradero",
  description: "Qué hace Paradero con tu ubicación, tus paraderos guardados y tus reportes.",
  alternates: { canonical: "/paradero/privacidad", languages: { es: "/paradero/privacidad", en: "/paradero/privacy" } },
};

export default function ParaderoPrivacidad() {
  return (
    <ParaderoPrivacy
      copy={{
        lang: "es",
        eyebrow: "Paradero · Bien público digital de Croma",
        title: "Tu privacidad, en pocas palabras.",
        updated: "Actualizada el 6 de diciembre de 2026.",
        other: { label: "English", href: "/paradero/privacy" },
        sections: [
          { title: "No tienes cuenta", body: "Paradero no pide correo, teléfono, cédula ni nombre. No hay registro ni inicio de sesión." },
          {
            title: "Tu ubicación",
            body: "Solo la usamos con la app abierta y solo si nos das permiso. Antes de salir del teléfono la redondeamos a unos cien metros, y la enviamos a nuestro servidor únicamente para buscar los paraderos cercanos. No la guardamos ni la asociamos a ti.",
          },
          {
            title: "Lo que se queda en tu teléfono",
            body: "Tus paraderos y rutas guardados, sus apodos y tus preferencias de apariencia e idioma viven solo en tu teléfono. Si borras la app, se borran.",
          },
          { title: "Tu tarjeta de transporte", body: "Cuando acercas la tarjeta, la lectura pasa en tu teléfono. Si consultas el saldo con el número, lo enviamos a nuestro servidor solo para traer el saldo, y no lo guardamos. Si decides guardar el número, queda solo en tu teléfono." },
          {
            title: "Reportes",
            body: "Si nos reportas un problema, el texto que escribas se publica en GitHub para que cualquiera pueda seguirlo. Antes de publicarlo ocultamos correos, teléfonos y números de documento. No guardamos quién lo envió. Para limitar el abuso, nuestro servidor cuenta por un rato cuántos reportes llegan desde una misma conexión, solo en memoria.",
          },
          { title: "Errores de la app", body: "Si la app falla, envía a nuestro servidor el mensaje del error, la pantalla en la que pasó, la versión de la app y el sistema del teléfono, y queda en sus registros. No lleva tu ubicación, tu tarjeta ni nada que diga quién eres." },
          { title: "Sin publicidad ni rastreo", body: "Paradero no tiene anuncios, no usa analítica de terceros y no vende ni comparte datos con nadie." },
          {
            title: "De dónde salen los datos",
            body: "Los horarios, las posiciones de los buses y las novedades vienen de los datos abiertos de TransMilenio, a través de Croma. Nuestro servidor los pide en tu nombre, así que TransMilenio no ve tu conexión. Como cualquier servicio en internet, nuestro proveedor de alojamiento puede registrar datos técnicos de las conexiones por un tiempo corto para operar y proteger el servicio.",
          },
          { title: "Código abierto", body: "Todo lo que dice esta página se puede comprobar en el código, publicado con licencia MIT en github.com/croma-labs/paradero." },
          { title: "Preguntas", body: "Escríbenos desde la app con «Reportar un problema o una idea», o abre un issue en github.com/croma-labs/paradero." },
        ],
      }}
    />
  );
}
