import { Github } from "@/components/github-icon";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Braces,
  Check,
  Code2,
  Database,
  LockKeyhole,
  Network,
  Package,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { DatabaseArt } from "@/components/database-art";
import {
  InstallCommand,
  QueryExplorer,
  QuickStart,
  StorageDiagram,
} from "@/components/home-interactions";
import { Reveal } from "@/components/motion";
import { REPO, VERSION, RELEASE_URL, SOURCE } from "@/lib/site";

export const metadata = { alternates: { canonical: "/" } };

const features = [
  {
    icon: Code2,
    title: "Go all the way.",
    text: "A pure Go runtime. No CGO toolchain, no C bindings. Cross-compile with the tools you already use.",
    tag: "100% Go",
  },
  {
    icon: ShieldCheck,
    title: "Keep the promises.",
    text: "Row locks, deadlock detection and write-ahead logging keep concurrent writes consistent and durable.",
    tag: "ACID + WAL",
  },
  {
    icon: LockKeyhole,
    title: "Make privacy a primitive.",
    text: "Built-in AES-256-GCM encryption, row-level security policies and audit logging for sensitive workflows.",
    tag: "Security built in",
  },
];
const faqs = [
  [
    "What is CobaltDB?",
    "CobaltDB is an open-source SQL database written in Go. You can embed the engine directly in a Go application or run a standalone server with a MySQL-compatible protocol surface.",
  ],
  [
    "Do I need a C compiler?",
    "No. The database runtime does not require CGO or a C compiler. You can build and cross-compile with the Go toolchain. The Go race detector is a separate development check and may require a CGO toolchain.",
  ],
  [
    "Is it a drop-in replacement for MySQL?",
    "CobaltDB v0.7.0 targets MySQL 8.4 SQL and wire compatibility, tested with clients, ORMs, mysqldump and real application installs. Known differences remain: read-committed isolation, 64-bit INTEGER and FULLTEXT scans, among others. Review the compatibility matrix and validate your workload.",
  ],
  [
    "Is CobaltDB ready for my production workload?",
    "The project describes CobaltDB as a production-oriented, single-node database candidate. Test your workload, recovery process and client compatibility. Replication is not automatic high availability or failover. The production guide explains the operational boundaries.",
  ],
  [
    "Can I use it commercially?",
    "Yes. CobaltDB is available under the MIT license. You can use, modify and distribute it, including in commercial projects, under the terms of that license.",
  ],
];

export default function Home() {
  return (
    <main id="main">
      <section className="hero-stage" aria-label="Introducing CobaltDB">
        <div className="hero container">
          <div className="hero-copy">
            <a className="release-badge" href={RELEASE_URL}>
              <span className="badge-dot" />
              <strong>v{VERSION}</strong>
              <span>MySQL 8.4. Built for disk.</span>
              <ArrowRight size={13} />
            </a>
            <h1>
              Small footprint.
              <br />
              <span>Serious database.</span>
            </h1>
            <p className="hero-description">
              All the database you need.
              <br />
              Right where your application lives.
            </p>
            <p className="hero-detail">
              A modern SQL database written in Go. Embed it in your app or run
              it as a MySQL 8.4-compatible server. Disk-paged storage, pure Go.
            </p>
            <div className="hero-buttons">
              <Link className="button primary" href="/docs/getting-started/">
                Start building
                <ArrowRight size={17} />
              </Link>
              <a
                className="button secondary"
                href={REPO}
                target="_blank"
                rel="noreferrer"
              >
                <Github size={18} />
                Explore the source
                <ArrowUpRight size={14} />
              </a>
            </div>
            <InstallCommand />
            <div className="hero-proof">
              <span>
                <Check size={13} />
                Open source · MIT
              </span>
              <span>
                <Check size={13} />
                Zero CGO
              </span>
              <span>
                <Check size={13} />
                Yours to build on
              </span>
            </div>
          </div>
          <DatabaseArt />
        </div>
      </section>
      <div className="capability-strip">
        <div className="container">
          <span className="strip-intro">
            SMALL BY DESIGN.
            <br />
            <strong>COMPLETE BY NATURE.</strong>
          </span>
          {[
            { icon: Database, title: "SQL + JSON" },
            { icon: ShieldCheck, title: "ACID transactions" },
            { icon: Code2, title: "Pure Go" },
            { icon: LockKeyhole, title: "Built-in encryption" },
            { icon: Network, title: "MySQL 8.4" },
          ].map((item) => (
            <span className="strip-item" key={item.title}>
              <item.icon size={18} />
              {item.title}
            </span>
          ))}
        </div>
      </div>
      <section className="section container" id="features">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">BUILT FOR THE WAY YOU BUILD</span>
              <h2>
                Less infrastructure.
                <br />
                More possibility.
              </h2>
            </div>
            <p>
              Your database should move your application forward.
              <br className="desktop-break" /> A capable engine, without the
              operational weight.
            </p>
          </div>
        </Reveal>
        <div className="feature-grid">
          <Reveal className="feature-architecture">
            <div>
              <span className="feature-number">01 / THE ENGINE</span>
              <h3>
                Powerful at the core.
                <br />
                Simple at the edges.
              </h3>
              <p>
                4 KiB disk pages, checksums and a bounded page cache.
                <br />
                One cohesive engine you can run your way.
              </p>
              <Link href="/docs/architecture/" className="text-link">
                Look under the hood
                <ArrowRight size={15} />
              </Link>
            </div>
            <StorageDiagram />
          </Reveal>
          {features.map((feature, i) => (
            <Reveal
              className="feature-card"
              key={feature.title}
              delay={i * 0.07}
            >
              <div className="feature-icon">
                <feature.icon size={22} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
              <span className="feature-tag">
                {feature.tag}
                <ArrowUpRight size={13} />
              </span>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section quick-section" id="quickstart">
        <div className="container">
          <Reveal>
            <QuickStart />
          </Reveal>
        </div>
      </section>
      <section className="section container">
        <Reveal>
          <QueryExplorer />
        </Reveal>
      </section>
      <section className="section performance-section" id="benchmarks">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  DESIGNED TO KEEP MEMORY IN CHECK
                </span>
                <h2>
                  More data on disk.
                  <br />
                  Less pressure on memory.
                </h2>
              </div>
              <p>
                Tables live on disk, not in the Go heap.
                <br />
                Cache pages. Stream results. Spill large working sets.
              </p>
            </div>
            <div className="benchmark-grid">
              <div className="benchmark-card">
                <span className="benchmark-label">
                  <Zap size={17} />
                  1M ROWS · STREAMED SELECT
                </span>
                <div className="benchmark-number">
                  83<span>MB</span>
                </div>
                <p>Peak RSS · streamed SELECT</p>
                <div className="benchmark-bars">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
              <div className="benchmark-card">
                <span className="benchmark-label">
                  <Braces size={17} />
                  DEFAULT · BUFFER POOL
                </span>
                <div className="benchmark-number">
                  128<span>MiB</span>
                </div>
                <p>32,768 cached pages by default</p>
                <div className="benchmark-spark">
                  <svg viewBox="0 0 300 36" fill="none" aria-hidden="true">
                    <path
                      d="M0 28h22l10-8 15 4 15-12 17 7 17-9 18 8 17-7 19 4 20-9 17 7 20-6 17 5 18-8 17 4 22-7 19 6"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M0 35h300"
                      stroke="currentColor"
                      strokeOpacity=".2"
                    />
                  </svg>
                </div>
              </div>
              <div className="benchmark-card">
                <span className="benchmark-label">
                  <Blocks size={17} />
                  STORAGE · PAGE SIZE
                </span>
                <div className="benchmark-number">
                  4<span>KiB</span>
                </div>
                <p>Checksummed storage pages</p>
                <div className="benchmark-foot">
                  <span className="status-dot" />
                  Disk-paged by design.
                </div>
              </div>
            </div>
            <div className="benchmark-method">
              <div>
                <strong>Context matters. Here’s ours.</strong>
                <p>
                  The v0.7.0 repository reports 83 MB peak server RSS while
                  streaming a SELECT over 1M rows, compared with 881 MB before
                  paged storage. Cache and page sizes are configuration
                  defaults, not speed measurements. RSS varies with workload,
                  configuration and environment.
                </p>
              </div>
              <a
                className="text-link"
                href={`${SOURCE}/README.md#storage-and-memory`}
              >
                Read the methodology
                <ArrowUpRight size={15} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <section className="section container deployment-section">
        <Reveal>
          <div className="section-heading">
            <div>
              <span className="eyebrow">YOUR APP. YOUR ARCHITECTURE.</span>
              <h2>
                One engine.
                <br />
                Two ways to make it yours.
              </h2>
            </div>
            <p>
              Start with the deployment that fits.
              <br />
              Keep the same SQL foundation.
            </p>
          </div>
          <div className="deployment-grid">
            <div className="deployment-card">
              <span className="deployment-label">
                <Code2 size={18} />
                EMBEDDED
              </span>
              <h3>
                Inside your process.
                <br />
                Out of your way.
              </h3>
              <p>
                Import the Go engine and open a database. An ideal starting
                point for local tools, desktop apps, edge services and
                self-contained applications.
              </p>
              <div className="deployment-visual">
                <span>Your Go application</span>
                <div>
                  <Package size={20} />
                  <strong>CobaltDB</strong>
                  <span>app.db</span>
                </div>
              </div>
              <Link href="/docs/getting-started/" className="text-link">
                Build with embedded
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="deployment-card">
              <span className="deployment-label">
                <Network size={18} />
                STANDALONE
              </span>
              <h3>
                A familiar connection.
                <br />A fresh foundation.
              </h3>
              <p>
                Use MySQL 8.4 clients and familiar ORMs. The upstream release
                compares drivers, mysqldump and application workloads against
                MySQL 8.4; check the documented differences for your deployment.
              </p>
              <div className="deployment-visual server-visual">
                <div className="client-tags">
                  <span>Go</span>
                  <span>Python</span>
                  <span>Node.js</span>
                  <span>Java</span>
                </div>
                <ArrowDown size={22} />
                <div>
                  <Database size={20} />
                  <strong>CobaltDB server</strong>
                  <span>:3307</span>
                </div>
              </div>
              <Link href="/docs/server/" className="text-link">
                Connect to the server
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
          <div className="compatibility-note">
            <ShieldCheck size={17} />
            <span>
              MySQL 8.4 compatibility, with documented differences. Check the{" "}
              <a href={`${SOURCE}/docs/MYSQL_COMPATIBILITY.md`}>
                tested client matrix
                <ArrowUpRight size={12} />
              </a>{" "}
              for your workflow.
            </span>
          </div>
        </Reveal>
      </section>
      <section className="section container faq-section">
        <div>
          <span className="eyebrow">A FEW GOOD QUESTIONS</span>
          <h2>
            Before you
            <br />
            dive in.
          </h2>
          <p>Still curious? The source is open.</p>
          <a href={`${REPO}/issues`} className="text-link">
            Start a conversation
            <ArrowUpRight size={15} />
          </a>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <details key={q}>
              <summary>
                <span className="faq-number">0{i + 1}</span>
                {q}
                <span className="faq-plus">+</span>
              </summary>
              <p>
                {a}
                {i === 3 && (
                  <>
                    {" "}
                    <Link href="/docs/production/">
                      Read the production guide →
                    </Link>
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </section>
      <section className="cta-section">
        <div className="container">
          <div className="cta-mark" aria-hidden="true">{`{ }`}</div>
          <Reveal>
            <span className="eyebrow">OPEN SOURCE. OPEN POSSIBILITIES.</span>
            <h2>
              Your next great thing
              <br />
              starts with a simple import.
            </h2>
            <div className="cta-buttons">
              <Link href="/docs/getting-started/" className="button white">
                Let’s build something
                <ArrowRight size={17} />
              </Link>
              <a href={REPO} className="button ghost">
                <Github size={18} />
                Star on GitHub
                <ArrowUpRight size={15} />
              </a>
            </div>
            <p>Pure Go. MIT licensed. Built for your ideas.</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
