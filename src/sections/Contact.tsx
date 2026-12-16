import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { FiAlertCircle, FiCheck, FiCheckCircle, FiCopy, FiLoader, FiMail, FiMapPin, FiSend } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "../components/Reveal";
import { handleSpotlightMove } from "../hooks";
import { SITE } from "../data/site";
import "./Contact.css";

type Status = "idle" | "sending" | "success" | "error";
type Fields = { email: string; asunto: string; mensaje: string };

const EMPTY: Fields = { email: "", asunto: "", mensaje: "" };
const MAX_MESSAGE = 1000;

function validate(data: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  if (!data.email.trim()) errors.email = "Ingresá tu email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "El formato del email no es válido.";
  if (!data.asunto.trim()) errors.asunto = "Contame de qué se trata.";
  if (!data.mensaje.trim()) errors.mensaje = "El mensaje no puede estar vacío.";
  else if (data.mensaje.trim().length < 10) errors.mensaje = "Escribí al menos 10 caracteres.";
  return errors;
}

export default function Contact() {
  const [data, setData] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  // Campo trampa para bots: los humanos no lo ven
  const [honeypot, setHoneypot] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const next = { ...data, [name]: value };
    setData(next);
    if (touched[name as keyof Fields]) setErrors(validate(next));
  };

  const onBlur = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(data));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(data);
    setErrors(found);
    setTouched({ email: true, asunto: true, mensaje: true });
    if (Object.keys(found).length > 0) return;
    if (honeypot) {
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(SITE.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("success");
      setData(EMPTY);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const fieldClass = (name: keyof Fields) => `field ${touched[name] && errors[name] ? "invalid" : ""}`;

  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="contact-grid">
          <Reveal className="contact-info">
            <span className="section-eyebrow">05. contacto</span>
            <h2 className="section-title">
              ¿Tenés un proyecto <span className="gradient-text">en&nbsp;mente?</span>
            </h2>
            <p className="section-subtitle">
              Si te interesa mi trabajo, tenés una propuesta o querés charlar sobre un proyecto, escribime. Te
              respondo a la brevedad.
            </p>

            <div className="contact-cards">
              <div className="contact-card spotlight" onMouseMove={handleSpotlightMove}>
                <span className="contact-card-icon">
                  <FiMail />
                </span>
                <div className="contact-card-text">
                  <span className="contact-card-label">Email</span>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
                <button className="copy-btn" onClick={copyEmail} aria-label="Copiar email">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "ok" : "copy"}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      style={{ display: "flex" }}
                    >
                      {copied ? <FiCheck /> : <FiCopy />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>

              <div className="contact-card">
                <span className="contact-card-icon">
                  <FiMapPin />
                </span>
                <div className="contact-card-text">
                  <span className="contact-card-label">Ubicación</span>
                  <span>{SITE.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-socials">
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FaLinkedin /> LinkedIn
              </a>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <FaGithub /> GitHub
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="form-wrapper">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  className="form-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  role="status"
                >
                  <motion.span
                    className="form-success-icon"
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                  >
                    <FiCheckCircle />
                  </motion.span>
                  <h3>¡Mensaje enviado!</h3>
                  <p>Gracias por escribirme. Te voy a responder a la brevedad.</p>
                  <button className="btn btn-ghost" onClick={() => setStatus("idle")}>
                    Enviar otro mensaje
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate exit={{ opacity: 0 }}>
                  <div className={fieldClass("email")}>
                    <label htmlFor="email">Tu email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="nombre@correo.com"
                      value={data.email}
                      onChange={onChange}
                      onBlur={onBlur}
                      aria-invalid={!!(touched.email && errors.email)}
                      aria-describedby="email-error"
                    />
                    <span id="email-error" className="error-message">
                      {touched.email && errors.email}
                    </span>
                  </div>

                  <div className={fieldClass("asunto")}>
                    <label htmlFor="asunto">Asunto</label>
                    <input
                      id="asunto"
                      name="asunto"
                      type="text"
                      placeholder="Propuesta de proyecto"
                      value={data.asunto}
                      onChange={onChange}
                      onBlur={onBlur}
                      aria-invalid={!!(touched.asunto && errors.asunto)}
                      aria-describedby="asunto-error"
                    />
                    <span id="asunto-error" className="error-message">
                      {touched.asunto && errors.asunto}
                    </span>
                  </div>

                  <div className={fieldClass("mensaje")}>
                    <label htmlFor="mensaje">
                      Mensaje
                      <span className="char-count">
                        {data.mensaje.length}/{MAX_MESSAGE}
                      </span>
                    </label>
                    <textarea
                      id="mensaje"
                      name="mensaje"
                      rows={6}
                      maxLength={MAX_MESSAGE}
                      placeholder="Hola Lautaro, quería contarte sobre…"
                      value={data.mensaje}
                      onChange={onChange}
                      onBlur={onBlur}
                      aria-invalid={!!(touched.mensaje && errors.mensaje)}
                      aria-describedby="mensaje-error"
                    />
                    <span id="mensaje-error" className="error-message">
                      {touched.mensaje && errors.mensaje}
                    </span>
                  </div>

                  <input
                    type="text"
                    name="website"
                    className="hp-field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    aria-hidden="true"
                  />

                  {status === "error" && (
                    <p className="form-error" role="alert">
                      <FiAlertCircle /> No se pudo enviar el mensaje. Probá de nuevo o escribime directo a{" "}
                      <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
                    </p>
                  )}

                  <button type="submit" className="btn btn-primary submit-btn" disabled={status === "sending"}>
                    {status === "sending" ? (
                      <>
                        <FiLoader className="spin" /> Enviando…
                      </>
                    ) : (
                      <>
                        Enviar mensaje <FiSend />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
