/**
 * @module components/shared/ParticleBackground
 * @description Fondo interactivo de partículas que responde al movimiento del ratón.
 *
 * Inspirado en el estilo visual de Google Antigravity, con partículas flotantes
 * que se conectan entre sí cuando están cerca y reaccionan al cursor del usuario.
 *
 * Características:
 * - Mayor densidad de partículas con tamaños variados
 * - Líneas de conexión con degradado de color basado en distancia
 * - Efecto de repulsión/atracción al mover el ratón con inercia
 * - Estrellas pulsantes (partículas más grandes que brillan)
 * - Colores del esquema corporativo (azul + morado + índigo)
 * - Compatible con modo oscuro
 * - Optimizado con requestAnimationFrame
 */

"use client";

import React from "react";

/** Configuración de una partícula individual */
interface Particula {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radio: number;
  /** Color HSL de la partícula */
  color: string;
  /** Opacidad base de la partícula */
  opacidad: number;
  /** Fase de la oscilación senoidal (movimiento orgánico) */
  fase: number;
  /** Velocidad de oscilación de la opacidad */
  velPulso: number;
  /** Es una partícula "estrella" (más grande, con pulso) */
  esEstrella: boolean;
}

/** Configuración del componente */
interface ParticleBackgroundProps {
  /** Número de partículas (por defecto: 65) */
  cantidad?: number;
  /** Activar conexiones entre partículas cercanas */
  conectar?: boolean;
  /** Distancia máxima para conectar partículas (px) */
  distanciaConexion?: number;
  /** Radio de influencia del cursor (px) */
  radioCursor?: number;
  /** Clase CSS adicional */
  className?: string;
}

/**
 * Componente de fondo de partículas interactivas.
 * Se renderiza como un canvas que ocupa todo su contenedor padre.
 */
export function ParticleBackground({
  cantidad = 65,
  conectar = true,
  distanciaConexion = 160,
  radioCursor = 150,
  className = "",
}: ParticleBackgroundProps) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const particulasRef = React.useRef<Particula[]>([]);
  const mouseRef = React.useRef({ x: -1000, y: -1000, activo: false });
  const animRef = React.useRef<number>(0);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    /** Ajustar el tamaño del canvas al contenedor */
    const ajustarTamaño = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    /** Crear una partícula con posición y velocidad aleatorias */
    const crearParticula = (): Particula => {
      const rect = canvas.getBoundingClientRect();
      // Paleta ampliada: azules, índigos y morados corporativos
      const colores = [
        "210, 80%, 60%",  // Azul principal
        "225, 75%, 55%",  // Azul-índigo
        "240, 70%, 55%",  // Índigo
        "260, 70%, 60%",  // Morado
        "275, 65%, 55%",  // Morado profundo
        "240, 60%, 65%",  // Índigo suave
        "200, 70%, 50%",  // Azul cian
        "280, 60%, 50%",  // Violeta
      ];
      const esEstrella = Math.random() < 0.08; // 8% de las partículas son estrellas
      return {
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radio: esEstrella ? Math.random() * 3 + 2.5 : Math.random() * 2 + 0.8,
        color: colores[Math.floor(Math.random() * colores.length)],
        opacidad: esEstrella ? 0.5 : Math.random() * 0.4 + 0.1,
        fase: Math.random() * Math.PI * 2,
        velPulso: Math.random() * 0.02 + 0.008,
        esEstrella,
      };
    };

    /** Inicializar partículas */
    const inicializarParticulas = () => {
      particulasRef.current = Array.from({ length: cantidad }, crearParticula);
    };

    /** Ciclo de animación principal */
    const animar = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const particulas = particulasRef.current;
      const mouse = mouseRef.current;
      const t = Date.now() * 0.001; // Tiempo en segundos

      // Actualizar y dibujar cada partícula
      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];

        // Movimiento orgánico: velocidad base + oscilación senoidal personalizada
        p.x += p.vx + Math.sin(t * 0.8 + p.fase) * 0.2;
        p.y += p.vy + Math.cos(t * 0.6 + p.fase * 1.3) * 0.15;

        // Rebote suave en los bordes
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        // Interacción con el cursor: repulsión con inercia
        if (mouse.activo) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < radioCursor) {
            const fuerza = (1 - dist / radioCursor) * 1.2;
            p.x += (dx / dist) * fuerza;
            p.y += (dy / dist) * fuerza;
          }
        }

        // Opacidad pulsante para estrellas
        let opacidadActual = p.opacidad;
        if (p.esEstrella) {
          opacidadActual = p.opacidad * (0.6 + 0.4 * Math.sin(t * 2 + p.fase));
        }

        // Dibujar partícula
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.color}, ${opacidadActual})`;
        ctx.fill();

        // Glow externo (más pronunciado en estrellas)
        const glowMultiplier = p.esEstrella ? 4 : 3;
        const glowOpacity = p.esEstrella ? opacidadActual * 0.25 : opacidadActual * 0.12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio * glowMultiplier, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.color}, ${glowOpacity})`;
        ctx.fill();
      }

      // Dibujar conexiones entre partículas cercanas con degradado de color
      if (conectar) {
        for (let i = 0; i < particulas.length; i++) {
          for (let j = i + 1; j < particulas.length; j++) {
            const dx = particulas[i].x - particulas[j].x;
            const dy = particulas[i].y - particulas[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < distanciaConexion) {
              const opacidad = (1 - dist / distanciaConexion) * 0.15;
              const gradient = ctx.createLinearGradient(
                particulas[i].x, particulas[i].y,
                particulas[j].x, particulas[j].y
              );
              gradient.addColorStop(0, `hsla(${particulas[i].color}, ${opacidad})`);
              gradient.addColorStop(1, `hsla(${particulas[j].color}, ${opacidad})`);
              ctx.beginPath();
              ctx.moveTo(particulas[i].x, particulas[i].y);
              ctx.lineTo(particulas[j].x, particulas[j].y);
              ctx.strokeStyle = gradient;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }

      // Efecto glow multicolor alrededor del cursor
      if (mouse.activo) {
        const gradientCursor = ctx.createRadialGradient(
          mouse.x, mouse.y, 0,
          mouse.x, mouse.y, radioCursor * 1.2
        );
        gradientCursor.addColorStop(0, "hsla(260, 70%, 60%, 0.06)");
        gradientCursor.addColorStop(0.5, "hsla(230, 70%, 60%, 0.03)");
        gradientCursor.addColorStop(1, "hsla(260, 70%, 60%, 0)");
        ctx.fillStyle = gradientCursor;
        ctx.fillRect(0, 0, w, h);
      }

      animRef.current = requestAnimationFrame(animar);
    };

    // Event listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        activo: true,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current.activo = false;
    };

    const handleResize = () => {
      ajustarTamaño();
      inicializarParticulas();
    };

    // Inicializar
    ajustarTamaño();
    inicializarParticulas();
    animar();

    // Registrar eventos
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
    };
  }, [cantidad, conectar, distanciaConexion, radioCursor]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-auto absolute inset-0 ${className}`}
      aria-hidden="true"
    />
  );
}
