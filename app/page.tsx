import { Apple, ArrowDownToLine, Braces, CodeXml, Film, FolderOpen, Github, Layers, Laptop, Terminal } from "lucide-react";
import Image from "next/image";
import { sitePath } from "./site-path";

const repo = "https://github.com/amin-khodajoo/zorrito-site";
const release = repo + "/releases/tag/v2.0.1";
const asset = (filename: string) => repo + "/releases/download/v2.0.1/" + filename;

const platforms = [
  { name: "Windows", Icon: Laptop, note: "Run the setup wizard to install Zorrito.", downloads: [
    { arch: "x64", size: "38 MB", format: "EXE", file: "Zorrito-2.0.1-Windows-x64-Setup.exe" },
  ] },
  { name: "macOS", Icon: Apple, note: "Choose your Mac’s chip. The packages are unsigned and have been inspected but not run on a Mac.", downloads: [
    { arch: "Apple Silicon", size: "48 MB", format: "PKG", file: "Zorrito-2.0.1-macOS-AppleSilicon.pkg" },
    { arch: "Intel", size: "50 MB", format: "PKG", file: "Zorrito-2.0.1-macOS-Intel.pkg" },
  ] },
  { name: "Linux", Icon: Terminal, note: "Open the package in your Debian or Ubuntu software installer.", downloads: [
    { arch: "x64", size: "35 MB", format: "DEB", file: "zorrito_2.0.1_amd64.deb" },
  ] },
];

const features = [
  { title: "Compose a request", Icon: CodeXml, text: "Set a method, URL, headers, body and auth. Use environment variables for values that change between setups." },
  { title: "Inspect what came back", Icon: Braces, text: "Read the response body and headers, then check status, timing and size in the same workspace." },
  { title: "Keep repeatable work", Icon: FolderOpen, text: "Save drafts to collections and organize related requests in workspaces." },
];
const protocols = ["HTTP", "GraphQL", "gRPC", "SOAP", "WebSocket", "SSE"];

function Brand() {
  return <a className="brand" href="#" aria-label="Zorrito home"><Image src={sitePath("/zorrito.png")} alt="" width={35} height={35} />Zorrito</a>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top"><div className="wrap nav-row">
        <Brand />
        <nav aria-label="Main navigation"><a href="#demo">Demo</a><a href="#download">Download</a><a className="github" href={repo} aria-label="Zorrito on GitHub"><Github size={19} aria-hidden="true" /></a></nav>
      </div></header>
      <main id="main">
        <section className="hero"><div className="wrap hero-grid">
          <div className="pitch">
            <p className="eyebrow"><span aria-hidden="true">~/</span> DESKTOP API CLIENT <span className="version">v2.0.1</span></p>
            <h1>Make the request.<br /><span>See the response.</span></h1>
            <p className="lede">A desktop API client for exploring endpoints, inspecting responses, and keeping your requests organized.</p>
            <div className="actions"><a className="button primary" href="#download"><ArrowDownToLine size={17} />Download Zorrito</a><a className="button secondary" href="#demo"><Film size={17} />Watch demo</a></div>
            <p className="support">Windows · macOS · Linux</p>
          </div>
          <figure className="app-window">
            <div className="frame-bar"><span className="dots" aria-hidden="true"><i /><i /><i /></span><span>zorrito / request workspace</span><Terminal size={15} aria-hidden="true" /></div>
            <Image className="screenshot" src={sitePath("/request-workspace.png")} alt="Zorrito request workspace with a GET request and JSON response" width={1280} height={820} preload />
            <figcaption className="frame-foot"><span><span className="ok-dot" /> 200 OK</span><span>RESPONSE BODY · JSON</span></figcaption>
          </figure>
        </div></section>
        <section className="protocol-row" aria-label="Supported protocols"><div className="wrap protocol-inner">
          <span className="eyebrow"><Layers size={15} aria-hidden="true" /> PROTOCOLS</span>
          <ul>{protocols.map((protocol) => <li key={protocol}>{protocol}</li>)}</ul>
        </div></section>
        <section className="wrap section" id="demo">
          <div className="section-heading"><p className="eyebrow"><span aria-hidden="true">~/</span> WALKTHROUGH</p><h2>See Zorrito in action.</h2><p>Send your first request, read the response, and save it for later.</p></div>
          <div className="demo-grid">
            <div className="player"><video controls playsInline preload="none" poster={sitePath("/demo/poster.png")} aria-label="Zorrito 2.0.1 walkthrough">
              <source src={sitePath("/demo/zorrito-demo.mp4")} type="video/mp4" />
              <track kind="captions" src={sitePath("/demo/captions.vtt")} srcLang="en" label="English" default />
              <a href={sitePath("/demo/zorrito-demo.mp4")}>Download the walkthrough</a>
            </video></div>
            <div className="features">{features.map(({ title, Icon, text }) => <article key={title}><Icon size={20} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
          </div>
        </section>
        <section className="release-section" id="download"><div className="wrap section">
          <div className="section-heading"><p className="eyebrow"><span aria-hidden="true">~/</span> RELEASE 2.0.1</p><h2>Download Zorrito.</h2><p>Choose the installer for your operating system.</p></div>
          <div className="platforms">{platforms.map(({ name, Icon, note, downloads }) => <article className="platform" key={name}>
            <Icon className="platform-icon" size={26} aria-hidden="true" /><h3>{name}</h3><p>{note}</p>
            <ul>{downloads.map(({ arch, size, format, file }) => <li key={file}><a href={asset(file)} aria-label={`Download Zorrito for ${name} ${arch}, ${format}`}><ArrowDownToLine size={17} aria-hidden="true" /><strong>{arch}</strong><span>{format} · {size}</span></a></li>)}</ul>
          </article>)}</div>
          <div className="release-links"><a href={release}>GitHub Release</a><a href={asset("SHA256SUMS.txt")}>SHA-256 checksums</a></div>
        </div></section>
      </main>
      <footer><div className="wrap footer-row"><Brand /><span>Desktop API client</span><a href={repo}><Github size={18} aria-hidden="true" /> GitHub</a></div></footer>
    </>
  );
}
