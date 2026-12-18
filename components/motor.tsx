'use client';
/* Marzas Labs — "Del laboratorio a producción"
   Todo lo que no es movimiento funciona sin GSAP; las escenas solo se montan
   con movimiento permitido. */
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    __marzasMotor?: boolean;
  }
}

const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => c.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = document) => [...c.querySelectorAll<T>(s)];

export default function Motor() {
  useEffect(() => {
    const raiz = document.documentElement;
    const ac = new AbortController();
    const signal = ac.signal;
    let refrescar = () => {};
    window.__marzasMotor = true;

    /* Meta Pixel: evento Lead en clics de WhatsApp */
    document.addEventListener('click', (e) => {
      const el = e.target as Element;
      if (el.closest?.('a[href*="wa.me"], a[href*="api.whatsapp.com"]') && typeof window.fbq === 'function') window.fbq('track', 'Lead');
    }, { signal });

    /* Hallazgos */
    $$('.pista-btn').forEach((b) => b.addEventListener('click', () => {
      const abrir = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(abrir));
      document.getElementById(b.getAttribute('aria-controls')!)?.classList.toggle('abierto', abrir);
    }, { signal }));

    /* Filtros del archivo */
    const fichas = $$<HTMLLIElement>('.ficha');
    const filtros = $$<HTMLButtonElement>('.filtros button');
    filtros.forEach((b) => b.addEventListener('click', () => {
      filtros.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      const f = b.dataset.f!;
      fichas.forEach((li) => { li.hidden = f !== 'all' && !li.dataset.cat!.split(' ').includes(f); });
      refrescar();
    }, { signal }));
    $$('.ficha details').forEach((d) => d.addEventListener('toggle', () => refrescar(), { signal }));

    /* Visor de videos y fotos */
    const visor = $<HTMLDialogElement>('#visor');
    const marco = $('#visor-marco')!;
    const mini = $('#visor-mini')!;
    const titulo = $('#visor-t')!;
    const urlVideo = (v: string) => {
      const [k, id] = v.split(':');
      return k === 'vm'
        ? `https://player.vimeo.com/video/${id}?autoplay=1&title=0&byline=0&portrait=0`
        : `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    };
    document.addEventListener('click', (e) => {
      const a = (e.target as Element).closest?.<HTMLElement>('[data-video], [data-gallery]');
      if (!a || !visor || typeof visor.showModal !== 'function') return;
      e.preventDefault();
      marco.replaceChildren();
      mini.replaceChildren();
      const nombre = a.dataset.title || '';
      if (a.dataset.video) {
        marco.className = 'visor-marco video';
        const f = document.createElement('iframe');
        f.src = urlVideo(a.dataset.video);
        f.title = nombre;
        f.allow = 'autoplay; fullscreen; picture-in-picture';
        f.allowFullscreen = true;
        marco.append(f);
      } else {
        const fotos = a.dataset.gallery!.split('|').filter(Boolean);
        marco.className = 'visor-marco';
        const grande = new Image();
        grande.src = fotos[0];
        grande.alt = nombre;
        marco.append(grande);
        if (fotos.length > 1) fotos.forEach((src, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Foto ${i + 1} de ${fotos.length}`);
          if (!i) b.setAttribute('aria-current', 'true');
          const t = new Image();
          t.src = src;
          t.alt = '';
          b.append(t);
          b.addEventListener('click', () => {
            grande.src = src;
            [...mini.children].forEach((c) => c.removeAttribute('aria-current'));
            b.setAttribute('aria-current', 'true');
          });
          mini.append(b);
        });
      }
      titulo.textContent = nombre;
      visor.showModal();
    }, { signal });
    if (visor) {
      $('#visor-cerrar')!.addEventListener('click', () => visor.close(), { signal });
      visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); }, { signal });
      visor.addEventListener('close', () => { marco.replaceChildren(); mini.replaceChildren(); }, { signal });
    }

    /* Indicador de niveles y guía: avanza por nivel, no por píxel */
    const niveles = $$('main > section.nivel');
    const enlaces = $$('.indicador a');
    const guia = $('.guia')!;
    const indicador = $('.indicador')!;
    const donde = $('#donde');
    let nivelActual = -1;
    let tonoActual = -1;
    const num = $('#serv-num');
    const servicios = $$('.servicio');
    let pendiente = false;
    const marcar = () => {
      pendiente = false;
      const y = scrollY;
      const ojo = y + 2;
      const tops = niveles.map((s) => s.getBoundingClientRect().top + y);
      let i = 0;
      tops.forEach((t, j) => { if (t <= ojo) i = j; });
      if (y + innerHeight >= document.documentElement.scrollHeight - 4) i = niveles.length - 1;
      enlaces.forEach((a, j) => (j === i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
      if (donde && i !== nivelActual) {
        nivelActual = i;
        donde.textContent = `${enlaces[i].querySelector('.num')!.textContent} · ${enlaces[i].querySelector('.nom')!.textContent}`;
      }
      /* la cabecera toma el color del nivel que tiene debajo */
      let k = 0;
      tops.forEach((t, j) => { if (t <= y + 34) k = j; });
      if (k !== tonoActual) {
        tonoActual = k;
        const sec = niveles[k];
        const cs = getComputedStyle(sec);
        const oscuro = sec.id === 'salto';
        /* en la raíz: cabecera e indicador comparten el tono */
        raiz.style.setProperty('--hf', oscuro ? '#0B0B0D' : cs.getPropertyValue('--f').trim());
        raiz.style.setProperty('--ht', oscuro ? '#F3F1EC' : cs.getPropertyValue('--t').trim());
      }
      const f = i < niveles.length - 1 ? Math.min(1, Math.max(0, (ojo - tops[i]) / (tops[i + 1] - tops[i]))) : 0;
      const paso = enlaces[1].getBoundingClientRect().top - enlaces[0].getBoundingClientRect().top;
      guia.style.transform = `translateY(${(i + f) * paso}px)`;
      indicador.style.setProperty('--avance', String((i + f) / (niveles.length - 1)));
      enlaces.forEach((a, j) => a.toggleAttribute('data-hecho', j < i));
      /* número de servicio que acompaña la lista */
      if (num) {
        const banda = innerHeight * 0.45;
        const activo = servicios.find((li) => { const b = li.getBoundingClientRect(); return b.top <= banda && b.bottom > banda; });
        if (activo && num.textContent !== activo.dataset.n) num.textContent = activo.dataset.n!;
      }
    };
    let cuadro = 0;
    const pedir = () => { if (!pendiente) { pendiente = true; cuadro = requestAnimationFrame(marcar); } };
    addEventListener('scroll', pedir, { passive: true, signal });
    addEventListener('resize', pedir, { signal });
    marcar();

    /* ---------- Movimiento ---------- */
    gsap.registerPlugin(ScrollTrigger);
    let t: ReturnType<typeof setTimeout>;
    refrescar = () => { clearTimeout(t); t = setTimeout(() => { ScrollTrigger.refresh(); marcar(); }, 120); };

    const mm = gsap.matchMedia();
    mm.add({ mueve: '(prefers-reduced-motion: no-preference)', medio: '(min-width: 1024px)', amplio: '(min-width: 1200px)' }, (ctx) => {
      const { mueve, medio, amplio } = ctx.conditions as { mueve: boolean; medio: boolean; amplio: boolean };
      if (!mueve) { raiz.classList.remove('anim', 'ancho'); return; }
      raiz.classList.add('anim');
      raiz.classList.toggle('ancho', medio);
      const vh = () => innerHeight / 100;
      const limpiar: (() => void)[] = [];

      /* 00 · fotos del archivo a distintas velocidades (bajo 1200 px van en bandas quietas: no tapan los botones) */
      if (amplio) $$('#top [data-vel]').forEach((el) => gsap.to(el, {
        y: () => -Number(el.dataset.vel) * vh(), ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true },
      }));
      gsap.to('#top .portada', {
        y: () => 14 * vh(), ease: 'none',
        scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true },
      });

      /* 01 · recorrido de lado (desde 1024 px; debajo es un carrusel táctil) */
      if (medio) {
        const sec = $('#viaje')!;
        const pista = $('#pista')!;
        const largo = () => pista.scrollWidth - innerWidth;
        const medir = () => { sec.style.height = `${largo() + innerHeight}px`; };
        medir();
        ScrollTrigger.addEventListener('refreshInit', medir);
        const viaje = gsap.to(pista, {
          x: () => -largo(), ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
        });
        $$('.hallazgo .foto img', pista).forEach((img) => gsap.fromTo(img, { xPercent: -6 }, {
          xPercent: 6, ease: 'none',
          scrollTrigger: { trigger: img.closest('.hallazgo'), containerAnimation: viaje, start: 'left right', end: 'right left', scrub: true },
        }));
        $$('.anio', pista).forEach((a) => gsap.fromTo(a, { x: 160 }, {
          x: -40, ease: 'none',
          scrollTrigger: { trigger: a, containerAnimation: viaje, start: 'left right', end: 'right left', scrub: true },
        }));
        /* con teclado: llevar a la vista la tarjeta que recibe el foco */
        const alFoco = (e: FocusEvent) => {
          const item = (e.target as Element).closest<HTMLElement>('#pista > *');
          const st = viaje.scrollTrigger;
          if (!item || !st) return;
          const p = Math.min(1, Math.max(0, (item.offsetLeft - innerWidth * 0.3) / largo()));
          scrollTo({ top: st.start + p * (st.end - st.start), behavior: 'instant' });
        };
        pista.addEventListener('focusin', alFoco);
        limpiar.push(() => { ScrollTrigger.removeEventListener('refreshInit', medir); pista.removeEventListener('focusin', alFoco); sec.style.height = ''; });
      }

      /* 02 · el salto: el negro tapa el papel y la frase sube desde la máscara */
      gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '#salto', start: 'top 70%', end: 'bottom bottom', scrub: 0.4 },
      })
        .fromTo('#salto .capa', { clipPath: 'circle(0% at 50% 55%)' }, { clipPath: 'circle(78% at 50% 55%)', duration: 0.32 }, 0)
        .fromTo('#salto .linea > span', { yPercent: 115 }, { yPercent: 0, duration: 0.14, stagger: 0.08 }, 0.24)
        .fromTo('#salto .pie', { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.62)
        .to({}, { duration: 0.25 }, 0.75);

      /* 03 · cada sitio crece desde un cuadro */
      $$('.obra .marco').forEach((m) => {
        gsap.fromTo(m, { clipPath: 'inset(9% 9% 9% 9% round 24px)' }, {
          clipPath: 'inset(0% 0% 0% 0% round 8px)', ease: 'none',
          scrollTrigger: { trigger: m, start: 'top 92%', end: 'top 40%', scrub: 0.4 },
        });
        const img = m.querySelector('img');
        if (img) gsap.fromTo(img, { yPercent: -6 }, {
          yPercent: 6, ease: 'none',
          scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      /* 05 · la barra recorre las cinco fases */
      const caja = $('#fases')!;
      const fases = $$('.fase', caja);
      const eje = medio ? 'scaleX' : 'scaleY';
      const encender = (p: number) => fases.forEach((f, i) => f.classList.toggle('on', p >= i / fases.length));
      gsap.fromTo('#fases .barra', { [eje]: 0 }, {
        [eje]: 1, ease: 'none',
        scrollTrigger: {
          trigger: caja, start: 'top 75%', end: 'bottom 55%', scrub: 0.4,
          onUpdate: (s) => encender(s.progress), onRefresh: (s) => encender(s.progress),
        },
      });
      limpiar.push(() => fases.forEach((f) => f.classList.remove('on')));

      /* 06 · fotos que llegan alrededor del título final */
      if (amplio) $$('#contact [data-vel]').forEach((el) => gsap.fromTo(el, { y: () => Number(el.dataset.vel) * vh() }, {
        y: 0, ease: 'none',
        scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'center center', scrub: 0.4, invalidateOnRefresh: true },
      }));

      /* Entradas de texto: una vez */
      $$('.entra').forEach((el) => gsap.to(el, {
        autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }));

      ScrollTrigger.refresh();
      return () => { limpiar.forEach((fn) => fn()); raiz.classList.remove('anim', 'ancho'); };
    });

    document.fonts?.ready.then(() => { if (!signal.aborted) refrescar(); });
    addEventListener('load', () => refrescar(), { signal });

    return () => {
      ac.abort();
      cancelAnimationFrame(cuadro);
      clearTimeout(t);
      mm.revert();
    };
  }, []);

  return null;
}
