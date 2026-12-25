// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeTabellenRahmen from './src/plugins/rehype-tabellen-rahmen.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.fraghugo.de',
	// Tabellen in einen rollbaren, per Tastatur erreichbaren Rahmen (X06)
	markdown: { rehypePlugins: [rehypeTabellenRahmen] },
	integrations: [
		starlight({
			title: 'frag.hugo Docs',
			description: 'Hilfe-Center der frag.hugo Plattform — Anleitungen für Datenschutz, Website-Sicherheit, NIS2, Lieferkette, KI-Compliance, Schulungen.',
			defaultLocale: 'de',
			locales: {
				root: { label: 'Deutsch', lang: 'de' },
			},
			logo: {
				src: './public/logo-octopus.svg',
				alt: 'frag.hugo Logo',
				replacesTitle: false,
			},
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			head: [
				{
					tag: 'link',
					attrs: { rel: 'preload', href: '/fonts/PlusJakartaSans-latin.woff2', as: 'font', type: 'font/woff2', crossorigin: 'anonymous' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:image', content: 'https://docs.fraghugo.de/og-image.jpg' },
				},
				{
					// Seitenleiste: Die Liste ist über 4.000 px hoch. Starlight klappt alle Bereiche auf, rollt die Leiste beim
					// ersten Aufruf aber nicht zur aktuellen Seite — ab „Website & IT-Sicherheit“ lag sie unter dem sichtbaren
					// Teil (Befund doku-d03-01…05). Liegt der markierte Eintrag außerhalb, rollen wir die Leiste (nicht die
					// Seite) so, dass er im oberen Drittel steht. Eine von Starlight wiederhergestellte Position bleibt, wenn
					// der Eintrag dort schon sichtbar ist.
					tag: 'script',
					content: `document.addEventListener('DOMContentLoaded',function(){var a=document.querySelector('.sidebar-pane a[aria-current="page"]');if(!a)return;var p=a.closest('.sidebar-pane');if(!p||!p.clientHeight)return;var r=a.getBoundingClientRect(),q=p.getBoundingClientRect();if(r.top>=q.top&&r.bottom<=q.bottom)return;p.scrollTop+=r.top-q.top-p.clientHeight/3;});`,
				},
				{
					tag: 'script',
					content: `var _paq=window._paq=window._paq||[];_paq.push(['disableCookies']);_paq.push(['setDoNotTrack',true]);_paq.push(['trackPageView']);_paq.push(['enableLinkTracking']);(function(){var u='//metomo.it-support-hamburg-24x7.de/';_paq.push(['setTrackerUrl',u+'matomo.php']);_paq.push(['setSiteId','6']);function loadMatomo(){var d=document,g=d.createElement('script'),s=d.getElementsByTagName('script')[0];g.async=true;g.src=u+'matomo.js';s.parentNode.insertBefore(g,s);}function scheduleMatomo(){if('requestIdleCallback' in window){requestIdleCallback(loadMatomo,{timeout:3000});}else{setTimeout(loadMatomo,2000);}}if(document.readyState==='complete'){scheduleMatomo();}else{window.addEventListener('load',scheduleMatomo,{once:true});}})();`,
				},
			],
			social: [
				{ icon: 'external', label: 'app.fraghugo.de', href: 'https://app.fraghugo.de' },
				{ icon: 'external', label: 'fraghugo.de', href: 'https://www.fraghugo.de' },
			],
			components: {
				SocialIcons: './src/components/HeaderLinks.astro',
				Footer: './src/components/Footer.astro',
			},
			sidebar: [
				{
					label: 'Erste Schritte',
					items: [
						{ label: 'Übersicht', slug: 'erste-schritte/uebersicht' },
						{ label: 'Was ist neu', slug: 'erste-schritte/was-ist-neu' },
						{ label: 'Konto anlegen', slug: 'erste-schritte/account-erstellen' },
						{ label: 'Startseite und Navigation', slug: 'erste-schritte/dashboard' },
						{ label: 'Einstellungen', slug: 'erste-schritte/einstellungen' },
						{ label: 'Aufgaben in Ihrem Werkzeug', slug: 'erste-schritte/aufgaben-im-werkzeug' },
						{ label: 'Benachrichtigungen', slug: 'erste-schritte/notifications' },
						{ label: 'Upgrade & Tarife', slug: 'erste-schritte/upgrade' },
						{ label: 'Alle Daten herunterladen', slug: 'erste-schritte/datenexport' },
						{ label: 'AV-Vertrag mit frag.hugo', slug: 'erste-schritte/av-vertrag' },
					],
				},
				{
					label: 'KI-Assistent',
					items: [
						{ label: 'Mit Ihrem KI-Assistenten ausfüllen', slug: 'ki-assistent' },
						{ label: 'Schnellstart in zehn Minuten', slug: 'ki-assistent/schnellstart' },
						{ label: 'Claude verbinden', slug: 'ki-assistent/verbinden-claude' },
						{ label: 'ChatGPT verbinden', slug: 'ki-assistent/verbinden-chatgpt' },
						{ label: 'Copilot verbinden', slug: 'ki-assistent/verbinden-copilot' },
						{ label: 'Was der Assistent kann', slug: 'ki-assistent/was-der-assistent-kann' },
						{ label: 'Beispielsätze', slug: 'ki-assistent/beispielsaetze' },
						{ label: 'Protokoll und Rückgängig', slug: 'ki-assistent/protokoll-und-rueckgaengig' },
						{ label: 'Datenschutz', slug: 'ki-assistent/datenschutz' },
					],
				},
				{
					label: 'Datenschutz',
					items: [
						{ label: 'Übersicht', slug: 'datenschutz/uebersicht' },
						{ label: 'Bestandsaufnahme', slug: 'datenschutz/bestandsaufnahme' },
						{ label: 'Verarbeitungsverzeichnis (VVT)', slug: 'datenschutz/vvt' },
						{ label: 'Auftragsverarbeiter (AVV)', slug: 'datenschutz/avv' },
						{ label: 'Erkannte Dienste', slug: 'datenschutz/erkannte-dienste' },
						{ label: 'Datenschutzerklärung', slug: 'datenschutz/dse' },
						{ label: 'TOMs', slug: 'datenschutz/toms' },
						{ label: 'Löschkonzept', slug: 'datenschutz/loeschkonzept' },
						{ label: 'DSFA', slug: 'datenschutz/dsfa' },
						{ label: 'Audits', slug: 'datenschutz/audits' },
						{ label: 'Dokumenten-Vorlagen', slug: 'datenschutz/dokumente' },
						{ label: 'Jahresbericht', slug: 'datenschutz/jahresbericht' },
						{ label: 'Mein Siegel', slug: 'datenschutz/siegel' },
					],
				},
				{
					label: 'Vorfälle & Anfragen',
					items: [
						{ label: 'Übersicht', slug: 'vorfaelle/uebersicht' },
						{ label: 'Datenpannen (72 h)', slug: 'vorfaelle/datenpannen' },
						{ label: 'Betroffenenanfragen (DSAR)', slug: 'vorfaelle/betroffenenanfragen' },
						{ label: 'Public-DSAR-Portal', slug: 'vorfaelle/public-portal' },
						{ label: 'Hinweisgeberschutz', slug: 'vorfaelle/hinweisgeberschutz' },
					],
				},
				{
					label: 'Website & IT-Sicherheit',
					items: [
						{ label: 'Übersicht', slug: 'website-it-sicherheit/uebersicht' },
						{ label: 'Neuer Scan', slug: 'website-it-sicherheit/neuer-scan' },
						{ label: 'Scan-Übersicht', slug: 'website-it-sicherheit/scan-uebersicht' },
						{ label: 'Shop-Check', slug: 'website-it-sicherheit/shop-check' },
						{ label: 'Trust-Badge einbinden', slug: 'website-it-sicherheit/trust-badge' },
						{ label: 'Monitoring', slug: 'website-it-sicherheit/monitoring' },
						{ label: 'Agentur-Bereich', slug: 'website-it-sicherheit/agentur-bereich' },
						{ label: 'Bulk-Scan', slug: 'website-it-sicherheit/bulk-scan' },
						{ label: 'Konkurrenz-Vergleich', slug: 'website-it-sicherheit/konkurrenz-vergleich' },
						{ label: 'API-Zugang', slug: 'website-it-sicherheit/api-zugang' },
					],
				},
				{
					label: 'Lieferkette',
					items: [
						{ label: 'Übersicht', slug: 'lieferkette/uebersicht' },
						{ label: 'Sicherheitsprofil', slug: 'lieferkette/sicherheitsprofil' },
						{ label: 'Sicherheits-Check', slug: 'lieferkette/sicherheits-check' },
						{ label: 'Nachweismappe und Nur-Lese-Link', slug: 'lieferkette/nachweismappe' },
						{ label: 'Fragebögen beantworten', slug: 'lieferkette/fragebogen-beantworten' },
						{ label: 'Mein Score', slug: 'lieferkette/mein-score' },
						{ label: 'Self-Assessment', slug: 'lieferkette/self-assessment' },
						{ label: 'Auftraggeber-Dashboard', slug: 'lieferkette/dashboard' },
						{ label: 'Profile lesen (Auftraggeber)', slug: 'lieferkette/fuer-auftraggeber-profile' },
						{ label: 'Zulieferer verwalten', slug: 'lieferkette/zulieferer' },
						{ label: 'Eigene Fragen', slug: 'lieferkette/eigene-fragen' },
						{ label: 'Berichte', slug: 'lieferkette/reports' },
						{ label: 'Schnittstelle (REST-API)', slug: 'lieferkette/schnittstelle' },
					],
				},
				{
					label: 'ISMS / NIS2',
					items: [
						{ label: 'Übersicht', slug: 'isms-nis2/uebersicht' },
						{ label: 'Fahrplan zur ISO 27001', slug: 'isms-nis2/fahrplan-iso-27001' },
						{ label: 'Hugo NIS2 Basis', slug: 'isms-nis2/nis2-basis' },
						{ label: 'Asset-Register', slug: 'isms-nis2/asset-register' },
						{ label: 'Schutzbedarf', slug: 'isms-nis2/schutzbedarf' },
						{ label: 'Risiko-Register', slug: 'isms-nis2/risiko-register' },
						{ label: 'Maßnahmen', slug: 'isms-nis2/massnahmen' },
						{ label: 'Richtlinien', slug: 'isms-nis2/richtlinien' },
						{ label: 'NIS2-Vorfälle', slug: 'isms-nis2/nis2-vorfaelle' },
						{ label: 'ISMS-Reports', slug: 'isms-nis2/isms-reports' },
						{ label: 'NIS2-Dashboard', slug: 'isms-nis2/nis2-dashboard' },
						{ label: 'BSI-Registrierung', slug: 'isms-nis2/bsi-registrierung' },
						{ label: 'Schulung der Geschäftsleitung', slug: 'isms-nis2/gf-schulung' },
					],
				},
				{
					label: 'Hersteller & CRA',
					items: [
						{ label: 'Übersicht', slug: 'hersteller-cra/uebersicht' },
						{ label: 'Hersteller-Check', slug: 'hersteller-cra/hersteller-check' },
						{ label: 'Produktregister', slug: 'hersteller-cra/produktregister' },
						{ label: 'SBOM-Import', slug: 'hersteller-cra/sbom-import' },
						{ label: 'Meldung erstellen', slug: 'hersteller-cra/meldung-erstellen' },
						{ label: 'Bereitschaft', slug: 'hersteller-cra/bereitschaft' },
						{ label: 'Richtlinien, CVD & security.txt', slug: 'hersteller-cra/richtlinien-cvd-security-txt' },
						{ label: 'Fristen', slug: 'hersteller-cra/fristen' },
						{ label: 'Prozessnachweis', slug: 'hersteller-cra/prozessnachweis' },
					],
				},
				{
					label: 'Arbeitsschutz',
					items: [
						{ label: 'Übersicht', slug: 'arbeitsschutz' },
						{ label: 'Modulkatalog', slug: 'arbeitsschutz/modulkatalog' },
						{ label: 'Mitarbeiter anlegen & zuweisen', slug: 'arbeitsschutz/mitarbeiter-anlegen-zuweisen' },
						{ label: 'Unterweisung durchführen', slug: 'arbeitsschutz/unterweisung-durchfuehren' },
						{ label: 'Abschlusstest & Zertifikat', slug: 'arbeitsschutz/abschlusstest-zertifikat' },
						{ label: 'Nachweis-Dossier', slug: 'arbeitsschutz/nachweis-dossier' },
						{ label: 'Jahres-Erinnerung', slug: 'arbeitsschutz/jahres-erinnerung' },
						{ label: 'KI-Erklärvideos', slug: 'arbeitsschutz/ki-videos' },
						{ label: 'Gefährdungsbeurteilung erstellen', slug: 'arbeitsschutz/gefaehrdungsbeurteilung-verknuepfung' },
						{ label: 'Rechtliche Hinweise', slug: 'arbeitsschutz/rechtliche-hinweise' },
					],
				},
				{
					label: 'KI-Compliance',
					items: [
						{ label: 'Übersicht', slug: 'ki-compliance/uebersicht' },
						{ label: 'KI-Register', slug: 'ki-compliance/ki-register' },
						{ label: 'Schatten-KI-Radar', slug: 'ki-compliance/schatten-ki-radar' },
						{ label: 'Klassifizierung', slug: 'ki-compliance/klassifizierung' },
						{ label: 'KI-Dokumente', slug: 'ki-compliance/ki-dokumente' },
						{ label: 'FRIA (Grundrechte, Art. 27)', slug: 'ki-compliance/fria' },
					],
				},
				{
					label: 'Schulungen',
					items: [
						{ label: 'Übersicht', slug: 'schulungen/uebersicht' },
						{ label: 'Hugo Learn', slug: 'schulungen/hugo-learn' },
						{ label: 'Sprachen für Mitarbeitende', slug: 'schulungen/sprachen' },
						{ label: 'Fortschritt im Blick', slug: 'schulungen/uebersicht-schulungen' },
						{ label: 'Mitarbeiter verwalten', slug: 'schulungen/mitarbeiter' },
						{ label: 'Phishing-Simulation', slug: 'schulungen/phishing-simulation' },
						{ label: 'Anruf-Drills', slug: 'schulungen/anruf-drills' },
						{ label: 'Unterweisungs-Baukasten (KI)', slug: 'schulungen/unterweisungs-baukasten' },
						{ label: 'Personal-Abgleich', slug: 'schulungen/personal-abgleich' },
						{ label: 'Personio verbinden', slug: 'schulungen/personio' },
						{ label: 'Microsoft 365 verbinden', slug: 'schulungen/m365-integration' },
						{ label: 'Ihre Beschäftigten schulen', slug: 'schulungen/beschaeftigte-schulen' },
					],
				},
				{
					label: 'Hugo Phish (Phishing-Simulation)',
					items: [
						{ label: 'Übersicht', slug: 'hugo-phish/uebersicht' },
						{ label: 'Schnellstart', slug: 'hugo-phish/schnellstart' },
						{ label: 'Zustellbarkeit einrichten', slug: 'hugo-phish/zustellbarkeit' },
						{ label: 'Probelauf mit bis zu 4 Personen', slug: 'hugo-phish/probelauf' },
						{ label: 'Jahresprogramm', slug: 'hugo-phish/programm' },
						{ label: 'Betriebsrat & Datenschutz', slug: 'hugo-phish/betriebsrat' },
						{ label: 'Berichte & Nachweis', slug: 'hugo-phish/berichte' },
						{ label: 'Meldebutton (Outlook)', slug: 'hugo-phish/meldebutton' },
						{ label: 'Häufige Fragen', slug: 'hugo-phish/faq' },
					],
				},
				{
					// GOAL-HUGO-PRUEFT P29, freigeschaltet mit P31 (25.11.2026).
					label: 'Hugo prüft (Betrug erkennen)',
					items: [
						{ label: 'Einrichten', slug: 'hugo-prueft/einrichten' },
						{ label: 'Mail an Hugo weiterleiten', slug: 'hugo-prueft/mail-weiterleiten' },
						{ label: 'Chef-Anruf-Bestätigung', slug: 'hugo-prueft/chef-anruf' },
						{ label: 'Datenschutz', slug: 'hugo-prueft/datenschutz' },
					],
				},
				{
					label: 'Für Schulen & Träger',
					items: [
						{ label: 'Übersicht', slug: 'schulen/uebersicht' },
						{ label: 'Meine Schule (Träger)', slug: 'schulen/meine-schule' },
						{ label: 'Mitarbeiter per CSV importieren', slug: 'schulen/csv-import' },
						{ label: 'Klassen & Schüler-Unterweisungen', slug: 'schulen/klassen-schueler' },
						{ label: 'Barrierefreiheit (BITV 2.0)', slug: 'schulen/barrierefreiheit' },
					],
				},
				{
					label: 'Beratung & Add-Ons',
					items: [
						{ label: 'Übersicht', slug: 'beratung/uebersicht' },
						{ label: 'Beratungsstunden & Add-Ons', slug: 'beratung/beratung-und-add-ons' },
						{ label: 'Reifegrad-Check', slug: 'beratung/reifegrad-check' },
					],
				},
				{
					label: 'Für Mitarbeiter',
					items: [
						{ label: 'Übersicht', slug: 'fuer-mitarbeiter/uebersicht' },
						{ label: 'Schulung machen', slug: 'fuer-mitarbeiter/schulung-machen' },
						{ label: 'Anruf-Drill machen', slug: 'fuer-mitarbeiter/anruf-drill' },
						{ label: 'Quiz bestehen', slug: 'fuer-mitarbeiter/quiz-bestehen' },
						{ label: 'Zertifikat holen', slug: 'fuer-mitarbeiter/zertifikat' },
						{ label: 'Datenpanne melden', slug: 'fuer-mitarbeiter/datenpanne-melden' },
					],
				},
				{
					label: 'Für Partner (Systemhäuser)',
					items: [
						{ label: 'Übersicht', slug: 'partner/uebersicht' },
						{ label: 'Empfehlungs-Programm', slug: 'partner/empfehlungs-programm' },
						{ label: 'Kunden registrieren', slug: 'partner/kunden-registrieren' },
						{ label: 'Awareness: Kunden anlegen', slug: 'partner/awareness-kunden-anlegen' },
						{ label: 'Awareness: Verkaufsleitfaden', slug: 'partner/awareness-verkaufsleitfaden' },
						{ label: 'Awareness: Zustellung einrichten', slug: 'partner/awareness-zustellung' },
						{ label: 'Awareness: Support-Fälle', slug: 'partner/awareness-support' },
					],
				},
				{
					label: 'FAQ',
					items: [
						{ label: 'Preise & Abrechnung', slug: 'faq/preise' },
						{ label: 'Datenschutz & Sicherheit', slug: 'faq/datenschutz' },
						{ label: 'Technische Fragen', slug: 'faq/technik' },
						{ label: 'Hersteller & CRA', slug: 'faq/hersteller-cra' },
					],
				},
			],
		}),
	],
});
