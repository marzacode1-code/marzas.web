/* Recorrido de lado, filtros e índice del archivo, generados desde data/lab.ts. */
import { Fragment } from 'react';
import { filtros, medidas, pista, proyectos, type Proyecto } from '@/data/lab';

const porNombre = new Map(proyectos.map((p) => [p.h3, p]));

export function Flecha() {
  return (
    <svg className="flecha" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
  );
}

function Mas({ className, grosor }: { className?: string; grosor: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
  );
}

function Foto({ p }: { p: Proyecto }) {
  if (!p.img) return null;
  const clave = p.img.split('/').pop()!.replace(/\.[^.]+$/, '');
  const [w, h] = medidas[clave];
  return <img src={p.img} alt={p.alt} width={w} height={h} loading="lazy" />;
}

/** Enlace que abre el visor (video o fotos); sin JavaScript abre la fuente en otra pestaña. */
function Medio({ p, className, children }: { p: Proyecto; className: string; children: React.ReactNode }) {
  if (p.video) {
    const [k, id] = p.video.split(':');
    const href = k === 'vm' ? `https://vimeo.com/${id}` : `https://www.youtube.com/watch?v=${id}`;
    return <a href={href} target="_blank" rel="noopener" data-video={p.video} data-title={p.title} className={className}>{children}</a>;
  }
  if (p.gallery) {
    return <a href={p.gallery.split('|')[0]} target="_blank" rel="noopener" data-gallery={p.gallery} data-title={p.title} className={className}>{children}</a>;
  }
  return null;
}

function textoMedio(p: Proyecto) {
  if (p.video) return 'Ver video';
  const n = p.gallery!.split('|').length;
  return n > 1 ? `Ver fotos (${n})` : 'Ver foto';
}

const tieneMedio = (p: Proyecto) => Boolean(p.video || p.gallery);

export function Pista() {
  let anio: string | null = null;
  let n = 0;
  return pista.map(({ nombre, t, dato }) => {
    const p = porNombre.get(nombre)!;
    const nuevoAnio = p.year !== anio;
    anio = p.year;
    const id = dato ? `dato-${++n}` : null;
    return (
      <Fragment key={nombre}>
        {nuevoAnio && <span className="anio" aria-hidden="true">{p.year}</span>}
        <article className="hallazgo" data-t={t}>
          <div className="foto">
            <Foto p={p} />
            {id && (
              <>
                <button className="pista-btn" type="button" aria-expanded="false" aria-controls={id}><span className="sr">Hallazgo: {p.h3}</span><Mas grosor="2.4" /></button>
                <p className="dato" id={id}><b>Hallazgo {n} de 5</b>{dato}</p>
              </>
            )}
          </div>
          <p className="meta suave">{p.year} · {p.badge}</p>
          <h3>{p.h3}</h3>
          <p className="quien suave">{p.who}</p>
          {tieneMedio(p) ? (
            <Medio p={p} className="ver">{textoMedio(p)} <Flecha /></Medio>
          ) : p.link ? (
            <a href={p.link.href} target="_blank" rel="noopener" className="ver">{p.link.text} <Flecha /></a>
          ) : null}
        </article>
      </Fragment>
    );
  });
}

export function Filtros() {
  return filtros.map(({ code, label }) => {
    const n = code === 'all' ? proyectos.length : proyectos.filter((p) => p.cat.split(' ').includes(code)).length;
    return <button key={code} type="button" data-f={code} aria-pressed={code === 'all' ? 'true' : 'false'}>{label}<span className="c">{n}</span></button>;
  });
}

export function Fichas() {
  return proyectos.map((p) => (
    <li key={p.h3} className="ficha" data-cat={p.cat}>
      <details>
        <summary><span className="a">{p.year}</span><span className="n">{p.h3}</span><span className="q suave">{p.who}</span><span className="k suave">{p.badge}</span><Mas className="mas" grosor="2" /></summary>
        <div className={p.img ? 'ficha-cuerpo' : 'ficha-cuerpo sin-foto'}>
          <Foto p={p} />
          <div>
            <p className="suave">{p.p}</p>
            <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="acciones">
              {tieneMedio(p) && <Medio p={p} className="btn btn-accion">{textoMedio(p)}</Medio>}
              {p.link && <a href={p.link.href} target="_blank" rel="noopener" className="btn btn-linea">{p.link.text} <Flecha /></a>}
            </div>
          </div>
        </div>
      </details>
    </li>
  ));
}
