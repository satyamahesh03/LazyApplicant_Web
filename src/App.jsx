import React, { useEffect, useRef, useState } from 'react';
import { release } from './config.js';
import '../styles.css';

const github = 'https://github.com/satyamahesh03/LazyApplicant';
const mascot = './assets/mascot-mark.png';
const heroScene = './assets/sleeping-under-tree.png';
const awakeEyes = './assets/sloth-awake-eyes.png';

function SleepZ() {
  return <svg viewBox="0 0 42 48" focusable="false" aria-hidden="true"><path d="M10 8 C16 7 27 7 33 9 C36 10 36 13 33 16 L20 30 C24 29 28 29 32 30 C35 31 36 34 34 37 C33 39 29 39 26 39 L10 40 C7 40 5 38 6 35 C6 33 8 31 10 29 L23 15 C19 15 14 16 10 16 C7 16 5 14 6 11 C6 9 8 8 10 8 Z" fill="currentColor" /></svg>;
}

function isMobileOS() {
  if (typeof navigator === 'undefined') return false;
  return Boolean(navigator.userAgentData?.mobile) || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]');
    document.documentElement.classList.add('motion-ready');
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(node => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -20px 0px' });
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

export function Header({ privacy = false }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const home = privacy ? '/' : '';
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href={privacy ? '/' : '#top'} aria-label="Lazy Applicant, home"><img src={mascot} width="44" height="44" alt="" draggable="false" /><span>Lazy Applicant</span></a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="site-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)}><span /><span /><span /></button>
        <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Main navigation" onClick={() => setOpen(false)}>
          <a href={`${home}#features`}>Features</a><a href={`${home}#install`}>How to install</a><a href={`${home}#faq`}>FAQ</a><a href={github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><div className="footer-credit"><span>Developed by</span><a href="https://www.satyapage.in" target="_blank" rel="noopener noreferrer">www.satyapage.in</a></div><div className="footer-links"><a href={github} target="_blank" rel="noopener noreferrer">GitHub</a><a href="/privacy">Privacy</a></div></div></footer>;
}

const features = [
  { title: 'One master profile', text: 'Keep your personal details, education, experience, skills, and resume together in the extension.' },
  { title: 'Supported form autofill', text: 'Fill recognized application fields and dropdowns from your saved details. Review what was entered before submitting.' },
  { title: 'JD skill matching', text: 'See matched and missing skills from a job description. The percentage shows keyword coverage, not an employer’s official ATS score.', tone: 'feature-blue' },
  { title: 'Optional Cloudflare AI', text: 'Connect your own Cloudflare backend for extra interpretation. Local autofill and keyword matching work without AI setup.' },
  { title: 'Application tracker', text: 'Starting autofill records the company, role, job link, and timestamp in local Chrome extension storage.', tone: 'feature-amber' },
  { title: 'Excel export', text: 'Download your tracker records as an Excel (.xls) file whenever you need a copy.', tone: 'feature-amber' }
];

const faqs = [
  ['How do I install it?', <>Download and extract the ZIP, open <code>chrome://extensions</code>, switch on Developer mode, choose Load unpacked, and select the extracted folder containing <code>manifest.json</code>. Keep that folder in place after installation.</>],
  ['Will it work on every application form?', 'It fills supported fields and dropdowns. Sites and question formats vary, so some fields may need manual input. Review the completed application and submit it yourself.'],
  ['Do I need to set up AI?', 'No. Local autofill and JD keyword matching work without AI configuration. If you want optional AI assistance, connect your own Cloudflare Worker in Master profile. Any AI usage depends on your Cloudflare plan and limits.'],
  ['Where is my profile stored?', 'Your profile, resume, tracker records, and any configured connection token are kept in Chrome’s local extension storage on your device. Chrome local storage is not encrypted, so use a trusted device. This download site does not collect your profile.'],
  ['How do I update the extension?', 'Download the newer ZIP, extract it to a permanent folder, and use Chrome’s extensions page to reload or load the updated unpacked extension. Keep the folder you load; removing or moving it can stop the extension from working.']
];

function CopyAddress() {
  const [state, setState] = useState('Copy');
  async function copy() {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText('chrome://extensions');
      else {
        const input = document.createElement('textarea');
        input.value = 'chrome://extensions'; input.style.position = 'fixed'; input.style.opacity = '0';
        document.body.append(input); input.select();
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
        input.remove();
      }
      setState('Copied!');
    } catch { setState('Copy failed'); }
    window.setTimeout(() => setState('Copy'), 2500);
  }
  return <><div className="copy-row"><code>chrome://extensions</code><button type="button" onClick={copy} aria-label="Copy chrome://extensions">{state}</button></div><span className="sr-only" role="status" aria-live="polite">{state === 'Copied!' ? 'Chrome extensions address copied.' : state === 'Copy failed' ? 'Copy failed. Select and copy the address manually.' : ''}</span></>;
}

const storySteps = [
  { label: '01 / SAVE', title: 'Set up once.', text: 'Add your details, education, experience, skills, and resume to your Master profile.' },
  { label: '02 / FILL', title: 'Move through forms.', text: 'Start autofill on a supported application. The extension fills recognized fields and leaves uncertain answers for you to review.' },
  { label: '03 / TRACK', title: 'Keep your place.', text: 'Starting autofill records the company, role, link, and time. Export your tracker as an Excel (.xls) file when you need it.' }
];

function Story() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const steps = [...document.querySelectorAll('[data-story-index]')];
    let current = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      const boundary = window.innerHeight * .48;
      while (current < steps.length - 1 && steps[current + 1].getBoundingClientRect().top < boundary - 24) current++;
      while (current > 0 && steps[current].getBoundingClientRect().top > boundary + 24) current--;
      setActive(previous => previous === current ? previous : current);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  return <section className="story-section" aria-labelledby="story-title">
    <div className="container story-heading" data-reveal><p className="eyebrow">THE FLOW</p><h2 id="story-title">Your details, ready<br />when you are.</h2><p>Save your details once. Fill supported job applications, match JD skills, and keep track of where you apply.</p></div>
    <div className="container story-grid">
      <div className="story-steps">{storySteps.map((step, index) => <div className={`story-step ${active === index ? 'is-active' : ''}`} data-story-index={index} key={step.label}><span>{step.label}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div>
      <div className="story-visual" aria-label={`Illustrated workflow: ${storySteps[active].title}`}>
        <div className="story-window"><div className="story-window-bar"><div className="window-dots" aria-hidden="true"><i /><i /><i /></div><span>Lazy Applicant</span><span>●</span></div>
          <div className="story-visual-body">
            <div className={`story-screen ${active === 0 ? 'is-active' : ''}`} aria-hidden={active !== 0}><span className="screen-kicker">MASTER PROFILE</span><strong>Your information, in one place.</strong><div className="screen-card"><div className="screen-row"><span>Personal details</span><b>Saved</b></div><div className="screen-row"><span>Education &amp; experience</span><b>Saved</b></div><div className="screen-row"><span>Skills &amp; resume</span><b>Saved</b></div></div></div>
            <div className={`story-screen ${active === 1 ? 'is-active' : ''}`} aria-hidden={active !== 1}><span className="screen-kicker">SUPPORTED APPLICATION</span><strong>Details where they belong.</strong><div className="screen-card"><div className="form-line"><span>Name</span><i /><b>✓</b></div><div className="form-line"><span>Experience</span><i /><b>✓</b></div><div className="form-line"><span>Skills</span><i /><b>✓</b></div></div><small>Review before you submit</small></div>
            <div className={`story-screen ${active === 2 ? 'is-active' : ''}`} aria-hidden={active !== 2}><span className="screen-kicker">APPLICATION TRACKER</span><strong>Every start, accounted for.</strong><div className="screen-card"><div className="tracker-head"><span>COMPANY &amp; ROLE</span><span>TIME</span></div><div className="tracker-line"><i /><i /></div><div className="tracker-line"><i /><i /></div><div className="tracker-line"><i /><i /></div></div><span className="screen-export">↓ Export .xls</span></div>
          </div>
        </div>
        <div className="story-progress" aria-hidden="true">{storySteps.map((step, index) => <span className={active === index ? 'is-active' : ''} key={step.label} />)}</div>
      </div>
    </div>
  </section>;
}

export default function App() {
  useReveal();
  const mobileDevice = isMobileOS();
  const [showDesktopNotice, setShowDesktopNotice] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [clickedAwake, setClickedAwake] = useState(false);
  const wakeTimer = useRef(null);
  useEffect(() => () => window.clearTimeout(wakeTimer.current), []);
  const wakeOnClick = () => {
    window.clearTimeout(wakeTimer.current);
    setClickedAwake(true);
    wakeTimer.current = window.setTimeout(() => setClickedAwake(false), 2600);
  };
  const interactionHandlers = {
    onPointerEnter: event => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') setEngaged(true); },
    onPointerLeave: event => { if (event.pointerType === 'mouse' || event.pointerType === 'pen') setEngaged(false); },
    onFocus: () => { if (!mobileDevice) setEngaged(true); },
    onBlur: () => setEngaged(false)
  };
  return <>
    <Header />
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title"><div className="hero-particles" aria-hidden="true">{Array.from({length:26},(_,i)=><i key={i} style={{'--x':`${(i*37+11)%100}%`,'--y':`${(i*59+9)%100}%`,'--t':`${i%5}s`}}/>)}</div><div className="container hero-grid"><div className="hero-copy"><div className="hero-intro"><p className="eyebrow hero-eyebrow">A quick way to apply</p><h1 id="hero-title">Stop filling<br/><em>Start fulfilling.</em></h1></div><div className="hero-outro"><div className="hero-actions">{mobileDevice ? <button className="button button-primary button-mobile-info" type="button" {...interactionHandlers} onClick={() => { setShowDesktopNotice(true); wakeOnClick(); }}>Download for Chrome <span aria-hidden="true">↗</span></button> : <a className="button button-primary" href="#install" {...interactionHandlers} onClick={wakeOnClick}>Download for Chrome <span aria-hidden="true">↗</span></a>}<a className="hero-link" href={github} target="_blank" rel="noopener noreferrer" {...interactionHandlers} onClick={wakeOnClick}>View on GitHub <span aria-hidden="true">↗</span></a></div>{mobileDevice && showDesktopNotice && <p className="desktop-guidance" role="status">Lazy Applicant is available for desktop Chrome. Open this page on a computer to download and install the extension.</p>}<p className="hero-note">Version {release.version} <span className="note-divider" aria-hidden="true">·</span> Installs through Chrome Developer mode</p><a className="scroll-cue" href="#story-title">Scroll to explore <span aria-hidden="true">↓</span></a></div></div><div className="hero-art"><div className={`mascot-stage ${engaged || clickedAwake ? "is-awake" : ""}`}><img src={heroScene} width="1254" height="1254" alt="Lazy Applicant’s sloth resting under a leafy tree" draggable="false"/><img className="awake-eyes" src={awakeEyes} width="1254" height="1254" alt="" aria-hidden="true" draggable="false"/><div className="tree-leaves" aria-hidden="true"><img className="tree-leaf tree-leaf-left" src={heroScene} width="1254" height="1254" alt="" draggable="false"/><img className="tree-leaf tree-leaf-center" src={heroScene} width="1254" height="1254" alt="" draggable="false"/><img className="tree-leaf tree-leaf-right" src={heroScene} width="1254" height="1254" alt="" draggable="false"/></div><div className="dream-letters" aria-hidden="true"><span><SleepZ /></span><span><SleepZ /></span><span><SleepZ /></span></div><button className="mascot-wake-trigger" type="button" aria-label="Wake up the Lazy Applicant mascot" {...interactionHandlers} onClick={wakeOnClick} /></div></div></div></section>
      <Story/>
      <section className="section features-section" id="features" aria-labelledby="features-title"><div className="container"><div className="section-heading" data-reveal><div><p className="eyebrow">WHAT IT DOES</p><h2 id="features-title">The details, handled.</h2></div><p>Useful tools for the parts of applying that you repeat. You stay in control of every submission.</p></div><div className="features-grid">{features.map((item, i) => <article className={`feature-card ${item.tone || ''}`} data-reveal style={{'--delay':`${(i % 3) * 85}ms`}} key={item.title}><div className="feature-icon" aria-hidden="true">{String(i + 1).padStart(2,'0')}</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
      <section className="section install-section" id="install" aria-labelledby="install-title"><div className="container install-grid"><div className="install-aside" data-reveal><p className="eyebrow">GET STARTED</p><h2 id="install-title">Up and running<br/>in a few steps.</h2><p>Lazy Applicant is installed as an unpacked Chrome extension. Keep its extracted folder in a permanent place so Chrome can continue to load it.</p>{mobileDevice ? <p className="install-desktop-guidance" role="note"><strong>Desktop Chrome required</strong><span>Open this page on a desktop or laptop to download the extension ZIP and follow the installation steps.</span></p> : <a className="text-link" href={release.downloadPath} download>Download extension ZIP <span aria-hidden="true">↗</span></a>}</div><div className="install-panel" data-reveal><ol className="steps"><li><span className="step-num">1</span><div><h3>Download and extract</h3><p>Download the extension ZIP, then extract it into a permanent folder.</p></div></li><li><span className="step-num">2</span><div><h3>Open Chrome extensions</h3><p>Paste this address into Chrome’s address bar:</p><CopyAddress/></div></li><li><span className="step-num">3</span><div><h3>Enable Developer mode</h3><p>Turn on <strong>Developer mode</strong> in the top right of the extensions page.</p></div></li><li><span className="step-num">4</span><div><h3>Load the folder</h3><p>Click <strong>Load unpacked</strong>, then select the extracted folder containing <code>manifest.json</code>.</p></div></li><li><span className="step-num">5</span><div><h3>Complete your profile</h3><p>Open Lazy Applicant and fill out <strong>Master profile</strong>. You’re ready to use it on supported forms.</p></div></li></ol></div></div></section>
      <section className="section release-section" id="updates" aria-labelledby="release-title">
        <div className="container release-grid">
          <div>
            <p className="eyebrow">LATEST RELEASE · {release.version}</p>
            <h2 id="release-title">What’s new in Lazy Applicant</h2>
            <ul>{release.notes.map(note => <li key={note}>{note}</li>)}</ul>
          </div>
          <div className="install-panel">
            <h3>Updating an existing install?</h3>
            <p>Extract the new ZIP and replace the files in the same folder Chrome already loads. Then click <strong>Reload</strong> on the Lazy Applicant card at <code>chrome://extensions</code> to keep your saved profile and tracker.</p>
            {mobileDevice ? <p>Open this page in desktop Chrome to download the ZIP.</p> :
              <a className="text-link" href={release.downloadPath} download>Download v{release.version} <span aria-hidden="true">↗</span></a>}
          </div>
        </div>
      </section>
      <section className="section faq-section" id="faq" aria-labelledby="faq-title"><div className="container faq-grid"><div data-reveal><p className="eyebrow">GOOD TO KNOW</p><h2 id="faq-title">Questions, answered.</h2><p className="faq-lede">A few details to know before you install.</p></div><div className="faq-list" data-reveal>{faqs.map(([question,answer]) => <details key={question}><summary>{question}<span aria-hidden="true"/></summary><p>{answer}</p></details>)}</div></div></section>
    </main>
    <Footer />
  </>;
}
