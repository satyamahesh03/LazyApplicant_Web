import React, { useEffect } from 'react';
import { Header, Footer } from './App.jsx';

export default function Privacy() {
  useEffect(() => {
    document.title = 'Privacy — Lazy Applicant';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'How Lazy Applicant stores and uses extension data.');
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', 'Privacy — Lazy Applicant');
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', 'How Lazy Applicant stores and uses extension data.');
  }, []);
  return <>
    <Header privacy/>
    <main id="main" className="privacy-main"><div className="privacy-hero"><div className="container"><p className="eyebrow">YOUR DATA</p><h1>Privacy</h1><p>Last updated December 10, 2026</p></div></div><div className="privacy-content">
      <h2>What the extension stores</h2><p>Lazy Applicant saves the master profile you provide, your chosen resume, tracker records, and any optional AI connection settings in Chrome’s local extension storage on your device. Chrome local storage is not encrypted. Removing the extension clears its local storage, so use it on a trusted device.</p>
      <h2>How it works on application pages</h2><p>When you start autofill, the extension uses saved profile details to fill supported fields on the current page and saves the company, role, job link, and timestamp to the local application tracker. The application website can receive values entered into its fields. You review and submit applications yourself. JD keyword matching runs when you choose to scan a job description; the percentage is keyword coverage, not an employer’s ATS score.</p>
      <h2>Optional AI connection</h2><p>Local filling and keyword matching do not require an AI server. If you enable Cloudflare AI and connect your own Worker, the extension sends relevant job description text, field labels, supplied dropdown choices, and certain saved values used for interpretation to your configured backend. Your Cloudflare account credentials stay outside the extension. See the <a href="https://github.com/satyamahesh03/LazyApplicant/blob/main/docs/PRIVACY.md" target="_blank" rel="noopener noreferrer">full privacy policy</a> for the precise data categories and handling details.</p>
      <h2>This download website</h2><p>This website uses Vercel Web Analytics to measure visits and page views without analytics cookies. Visitor identifiers reset daily, so these statistics do not identify the same person across different days. The website does not collect your profile, resume, tracker records, or AI credentials. See <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel’s analytics privacy information</a> for details. The site links to GitHub and the developer’s website; those sites have their own policies.</p>
    </div></main>
    <Footer/>
  </>;
}
