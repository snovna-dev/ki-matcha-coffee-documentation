import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function Icon({name, size = 22}) {
  const common = {fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round'};
  const paths = {
    book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z"/><path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20M8 7h8M8 11h7"/></>,
    box: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9M8 5.25l8 4.5"/></>,
    truck: <><path d="M3 6h11v10H3zM14 9h3l4 4v3h-7z"/><circle cx="7" cy="17" r="2"/><circle cx="18" cy="17" r="2"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-2 7-2 9h16c0-2-2-2-2-9M10 20a2 2 0 0 0 4 0"/></>,
    download: <><path d="M12 3v12m-4-4 4 4 4-4M4 17v3h16v-3"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    leaf: <><path d="M20 4C10 4 4 8 4 15a5 5 0 0 0 5 5c7 0 11-6 11-16Z"/><path d="M5 19c3-4 6-7 11-10"/></>,
    mobile: <><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 5h4M11 19h2"/></>,
    sync: <><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.5 8.5A7 7 0 0 1 18 7l2 5M4 12l2 5a7 7 0 0 0 12.5-1.5"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" {...common}>{paths[name]}</svg>;
}

const guides = [
  {icon: 'book', eyebrow: 'Comienza aquí', title: 'Primeros pasos', text: 'Instala la aplicación, inicia sesión y conoce el panel principal.', to: '/manual/primeros-pasos', link: 'Ver primeros pasos'},
  {icon: 'truck', eyebrow: 'Abastecimiento', title: 'Proveedores y compras', text: 'Mantén tus proveedores al día y registra cada compra recibida.', to: '/manual/proveedores', link: 'Consultar proveedores'},
  {icon: 'box', eyebrow: 'Inventario', title: 'Stock y disponibilidad', text: 'Consulta existencias, lotes y la disponibilidad de tus artículos.', to: '/manual/stock-y-alertas', link: 'Revisar inventario'},
  {icon: 'sync', eyebrow: 'Continuidad', title: 'Sincronización', text: 'Conoce qué puedes hacer sin conexión y cómo revisar lo pendiente.', to: '/manual/sincronizacion-y-modo-sin-conexion', link: 'Conocer el proceso'},
];

function DashboardPreview() {
  return <div className={styles.preview} aria-label="Ilustración del panel de la aplicación">
    <div className={styles.previewTop}>
      <div className={styles.previewBrand}><span className={styles.previewLeaf}><Icon name="leaf" size={18}/></span><span>Ki Matcha<br/><small>Coffee</small></span></div>
      <span className={styles.previewCircle}>K</span>
    </div>
    <div className={styles.previewBody}>
      <span className={styles.previewEyebrow}>TU ESPACIO DE TRABAJO</span>
      <strong>Panel de control</strong>
      <p>Todo lo que necesitas, en un solo lugar.</p>
      <div className={styles.previewGrid}>
        <div><span><Icon name="box" size={19}/></span><b>Productos<br/>e insumos</b></div>
        <div><span><Icon name="truck" size={19}/></span><b>Proveedores<br/>y compras</b></div>
        <div><span><Icon name="leaf" size={19}/></span><b>Stock y<br/>disponibilidad</b></div>
        <div><span><Icon name="bell" size={19}/></span><b>Niveles<br/>y alertas</b></div>
      </div>
      <div className={styles.previewStatus}><Icon name="check" size={15}/> Información sincronizada</div>
    </div>
  </div>;
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  const apkUrl = useBaseUrl('/descargas/ki-matcha-coffee.apk');
  const apkAvailable = siteConfig.customFields.apkAvailable;

  return <Layout title="Inicio" description="Manual y descarga de la aplicación Ki Matcha Coffee">
    <main>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className={styles.kicker}><Icon name="leaf" size={16}/> TU GUÍA DE USO</div>
            <h1>Tu inventario,<br/><em>bajo control.</em></h1>
            <p>Todo lo que necesitas saber para usar Ki Matcha Coffee y acompañar cada paso de tu operación.</p>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} to="/manual/introduccion">Explorar el manual</Link>
              <a className={styles.secondaryButton} href="#descarga"><Icon name="download" size={18}/> Descargar app</a>
            </div>
            <div className={styles.heroNote}><span className={styles.noteIcon}><Icon name="check" size={14}/></span> Una guía práctica para tu día a día</div>
          </div>
          <div className={styles.heroArtwork}><div className={styles.orbOne}/><div className={styles.orbTwo}/><DashboardPreview/><div className={styles.floatLabel}><span><Icon name="leaf" size={20}/></span><div><b>Diseñado para tu equipo</b><small>Información en un solo lugar</small></div></div></div>
        </div>
      </section>

      <section className={styles.guideSection}>
        <div className={styles.sectionHeader}>
          <div><span className={styles.sectionKicker}>ENCUENTRA LO QUE NECESITAS</span><h2>Una guía para cada momento</h2></div>
          <p>Explora los procesos principales y aprende a realizar tus tareas con claridad.</p>
        </div>
        <div className={styles.guideGrid}>
          {guides.map((guide) => <article className={styles.guideCard} key={guide.title}>
            <div className={styles.guideIcon}><Icon name={guide.icon}/></div>
            <span className={styles.cardEyebrow}>{guide.eyebrow}</span>
            <h3>{guide.title}</h3><p>{guide.text}</p>
            <Link to={guide.to} className={styles.cardLink}>{guide.link}</Link>
          </article>)}
        </div>
        <div className={styles.allGuides}><Link to="/manual/introduccion">Ver todo el manual</Link></div>
      </section>

      <section className={styles.downloadSection}>
        <div className={styles.downloadCopy}>
          <span className={styles.sectionKicker}>KI MATCHA COFFEE PARA ANDROID</span>
          <Heading as="h2" id="descarga">Lleva tu inventario contigo.</Heading>
          <p>Descarga la aplicación en tu dispositivo Android y consulta tu información donde la necesites.</p>
          {apkAvailable ? <a className={styles.downloadButton} href={apkUrl} download="ki-matcha-coffee.apk"><Icon name="download" size={19}/> Descargar APK para Android</a>
            : <button className={styles.downloadButton} type="button" disabled><Icon name="download" size={19}/> Descarga disponible pronto</button>}
          <p className={styles.downloadHint}>{apkAvailable ? 'Abre el archivo descargado y sigue las indicaciones de instalación de Android.' : 'La aplicación aún no está disponible para descargar desde esta página.'}</p>
          <Link to="/manual/primeros-pasos">Ver instrucciones de instalación</Link>
        </div>
        <div className={styles.downloadIllustration} aria-hidden="true"><div className={styles.phone}><Icon name="mobile" size={46}/><span><Icon name="leaf" size={30}/></span><b>Ki Matcha</b><small>COFFEE</small></div><div className={styles.smallCircle}><Icon name="check" size={22}/></div></div>
      </section>
    </main>
  </Layout>;
}
