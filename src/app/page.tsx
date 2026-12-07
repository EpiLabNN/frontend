import Image from "next/image";
import { study } from "@/data/results";

function Mark() {
  return (
    <span className="mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
      <path d="M3 8h9M8.5 3.5 13 8l-4.5 4.5" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" width="16" height="16">
      <path d="M8 2v8m0 0 3-3m-3 3L5 7M3 13h10" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <div className="section-heading-grid">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function MetricCard({
  value,
  label,
  detail,
  tone,
}: {
  value: string;
  label: string;
  detail: string;
  tone: "lime" | "blue" | "ink";
}) {
  return (
    <article className={`metric-card metric-${tone}`}>
      <p className="metric-label">{label}</p>
      <p className="metric-value">{value}</p>
      <p className="metric-detail">{detail}</p>
    </article>
  );
}

function ComparisonBars({
  label,
  note,
  network,
  baseline,
  improvement,
}: {
  label: string;
  note: string;
  network: number;
  baseline: number;
  improvement: number;
}) {
  const scale = 0.026;
  const networkWidth = `${Math.max(8, (network / scale) * 100)}%`;
  const baselineWidth = `${Math.max(8, (baseline / scale) * 100)}%`;

  return (
    <article className="comparison-card">
      <div className="comparison-header">
        <div>
          <h3>{label}</h3>
          <p>{note}</p>
        </div>
        <span className="improvement-pill">{improvement}% lower MAE</span>
      </div>
      <div className="bar-group">
        <div className="bar-label-row">
          <span>Neural network</span>
          <strong>{network.toFixed(5)}</strong>
        </div>
        <div className="bar-track">
          <span
            className="bar bar-network"
            style={{ width: networkWidth }}
            aria-label={`Neural network MAE ${network.toFixed(5)}`}
          />
        </div>
        <div className="bar-label-row">
          <span>SIR least squares</span>
          <strong>{baseline.toFixed(5)}</strong>
        </div>
        <div className="bar-track">
          <span
            className="bar bar-baseline"
            style={{ width: baselineWidth }}
            aria-label={`SIR least-squares MAE ${baseline.toFixed(5)}`}
          />
        </div>
      </div>
      <p className="bar-unit">Mean absolute error in beta per day · lower is better</p>
    </article>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="EpiLab home">
          <Mark />
          <span>EpiLab</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#method">Method</a>
          <a href="#results">Results</a>
          <a href="#evidence">Evidence</a>
          <a href="#limits">Limits</a>
        </nav>
        <a
          className="header-link"
          href="https://github.com/EpiLabNN"
          target="_blank"
          rel="noreferrer"
        >
          Project repos <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero page-shell">
        <div className="hero-copy">
          <div className="status-line">
            <span className="status-dot" />
            Confirmation complete · 3 held-out seeds
          </div>
          <h1>
            Finding the <span>hidden transmission signal</span> in incomplete
            epidemic reports.
          </h1>
          <p className="hero-lede">
            A compact neural network estimates the daily transmission parameter
            beta from 21 days of partially reported infections, then faces the
            same unseen outbreaks as classical SIR fitting.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#results">
              Explore the results <ArrowIcon />
            </a>
            <a
              className="button button-secondary"
              href="/data/confirmation-summary.json"
            >
              Raw summary <DownloadIcon />
            </a>
          </div>
          <dl className="hero-facts">
            <div>
              <dt>Study window</dt>
              <dd>21 days</dd>
            </div>
            <div>
              <dt>Outbreaks</dt>
              <dd>5,000 / seed</dd>
            </div>
            <div>
              <dt>Primary metric</dt>
              <dd>Beta MAE</dd>
            </div>
          </dl>
        </div>

        <aside className="model-card" aria-label="Selected model overview">
          <div className="model-card-head">
            <span>Selected model</span>
            <span className="model-status">validated</span>
          </div>
          <div className="model-card-body">
            <p className="model-kicker">Feedforward estimator</p>
            <div className="architecture-mini" aria-label="21 to 32 to 1 architecture">
              <div>
                <strong>21</strong>
                <span>daily counts</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>32</strong>
                <span>tanh units</span>
              </div>
              <i aria-hidden="true" />
              <div>
                <strong>1</strong>
                <span>beta estimate</span>
              </div>
            </div>
            <div className="readout">
              <div>
                <span>Learning rate</span>
                <strong>{study.training.learningRate}</strong>
              </div>
              <div>
                <span>Batch size</span>
                <strong>{study.training.batchSize}</strong>
              </div>
              <div>
                <span>Early stop</span>
                <strong>{study.training.patience} epochs</strong>
              </div>
            </div>
          </div>
          <div className="model-card-foot">
            <span>Validation-selected</span>
            <span>Test isolated</span>
          </div>
        </aside>
      </section>

      <section className="metrics page-shell" aria-label="Headline results">
        <MetricCard
          tone="lime"
          label="Standard reporting"
          value={`${study.conditions.standard.improvement}%`}
          detail="lower MAE than SIR least squares"
        />
        <MetricCard
          tone="blue"
          label="Reduced reporting"
          value={`${study.conditions.reduced.improvement}%`}
          detail="lower MAE under reporting mismatch"
        />
        <MetricCard
          tone="ink"
          label="Verification"
          value={`${study.tests.passed}/${study.tests.total}`}
          detail="scientific and integration checks passed"
        />
      </section>

      <section id="method" className="section page-shell">
        <SectionHeading
          eyebrow="01 · Method"
          title="A deliberately small model with a strict data boundary."
          description="The network stays faithful to the proposed architecture. Preprocessing statistics and weights come from training outbreaks; validation chooses settings and stopping points; confirmation tests stay untouched until the configuration is frozen."
        />

        <div className="method-grid">
          <article className="pipeline-card">
            <p className="card-index">Signal path</p>
            <div className="pipeline">
              {study.pipeline.map((step, index) => (
                <div className="pipeline-step" key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="selection-card">
            <p className="card-index">Validation decision</p>
            <p className="selection-score">0.014363</p>
            <p className="selection-label">mean validation MAE</p>
            <div className="selection-rule" />
            <p>
              Nine optimization settings were ranked across seeds 3346–3348.
              Learning rate 0.002 and batch size 32 ranked first, improving the
              initial setting by a modest 0.8% on validation data.
            </p>
            <div className="seed-row">
              <span>Tuning</span>
              <strong>3346 · 3347 · 3348</strong>
            </div>
            <div className="seed-row">
              <span>Confirmation</span>
              <strong>4346 · 4347 · 4348</strong>
            </div>
          </article>
        </div>
      </section>

      <section id="results" className="section section-ink">
        <div className="page-shell">
          <SectionHeading
            eyebrow="02 · Results"
            title="The network clears the goal on every confirmation seed."
            description="Both estimators receive the same 750 held-out outbreaks per seed. The tentative project goal was at least 10% lower MAE than SIR fitting; the selected network reaches 18.7–19.3% on each standard-reporting seed."
          />

          <div className="comparison-grid">
            <ComparisonBars
              label="70% standard reporting"
              note="Estimator and data assumptions aligned"
              network={study.conditions.standard.networkMae}
              baseline={study.conditions.standard.baselineMae}
              improvement={study.conditions.standard.improvement}
            />
            <ComparisonBars
              label="50% reporting sensitivity"
              note="Both estimators retain 70% calibration"
              network={study.conditions.reduced.networkMae}
              baseline={study.conditions.reduced.baselineMae}
              improvement={study.conditions.reduced.improvement}
            />
          </div>

          <div className="seed-table-wrap">
            <div className="table-heading">
              <div>
                <p className="card-index">Confirmation detail</p>
                <h3>Performance remains stable across frozen seeds.</h3>
              </div>
              <span>750 tests / seed</span>
            </div>
            <div className="seed-table" role="table" aria-label="Confirmation results by seed">
              <div className="seed-table-row seed-table-head" role="row">
                <span role="columnheader">Seed</span>
                <span role="columnheader">Best epoch</span>
                <span role="columnheader">Network MAE</span>
                <span role="columnheader">SIR MAE</span>
                <span role="columnheader">Improvement</span>
              </div>
              {study.seedResults.map((result) => (
                <div className="seed-table-row" role="row" key={result.seed}>
                  <strong role="cell">{result.seed}</strong>
                  <span role="cell">{result.bestEpoch}</span>
                  <span role="cell">{result.networkMae.toFixed(5)}</span>
                  <span role="cell">{result.baselineMae.toFixed(5)}</span>
                  <span className="table-positive" role="cell">
                    {result.improvement}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="evidence" className="section page-shell">
        <SectionHeading
          eyebrow="03 · Evidence"
          title="Plots that keep the comparison inspectable."
          description="These representative seed 4346 figures are generated by the reproducible experiment runner. The complete JSON summaries, settings, predictions, histories, and per-seed figures remain the evidence of record."
        />

        <div className="figure-grid">
          <figure className="figure-card figure-wide">
            <div className="figure-meta">
              <span>Held-out estimates</span>
              <span>Seed 4346 · 70%</span>
            </div>
            <Image
              src="/results/seed-4346-beta-estimates.png"
              alt="Scatter plot comparing neural-network and SIR beta estimates with true beta values"
              width={900}
              height={600}
              sizes="(max-width: 900px) 100vw, 66vw"
            />
            <figcaption>
              Estimates follow the identity line, while low-count outbreaks create
              the most visible scatter.
            </figcaption>
          </figure>

          <figure className="figure-card">
            <div className="figure-meta">
              <span>Learning curve</span>
              <span>Best epoch 66</span>
            </div>
            <Image
              src="/results/seed-4346-training-loss.png"
              alt="Training and validation mean squared error by epoch"
              width={900}
              height={600}
              sizes="(max-width: 900px) 100vw, 33vw"
            />
            <figcaption>
              Early stopping restores the lowest-validation-loss checkpoint.
            </figcaption>
          </figure>

          <figure className="figure-card">
            <div className="figure-meta">
              <span>Error distribution</span>
              <span>Seed 4346 · 50%</span>
            </div>
            <Image
              src="/results/seed-4346-reduced-errors.png"
              alt="Histogram comparing absolute beta errors under reduced reporting"
              width={900}
              height={600}
              sizes="(max-width: 900px) 100vw, 33vw"
            />
            <figcaption>
              The network keeps more outbreaks concentrated at lower absolute error.
            </figcaption>
          </figure>
        </div>

        <div className="evidence-links">
          <a href="/data/confirmation-summary.json">
            Confirmation summary <ArrowIcon />
          </a>
          <a href="/data/validation-tuning.json">
            Validation ranking <ArrowIcon />
          </a>
          <a href="/data/run-settings.json">
            Run settings and versions <ArrowIcon />
          </a>
        </div>
      </section>

      <section id="limits" className="section section-soft">
        <div className="page-shell">
          <SectionHeading
            eyebrow="04 · Boundaries"
            title="Useful evidence, with a narrow claim."
            description="The study tests parameter recovery inside a controlled simulator. It does not establish clinical validity, identify disease, forecast policy outcomes, or prove performance on real epidemic data."
          />

          <div className="limits-grid">
            <article className="limit-primary">
              <p className="card-index">Hardest subgroup</p>
              <div className="limit-number">+29.3%</div>
              <h3>higher network error for low-case outbreaks</h3>
              <p>
                Under standard reporting, MAE rises from 0.01396 to 0.01805
                when an outbreak contains at most 20 observed cases. Less signal
                means beta is harder to identify.
              </p>
            </article>
            <div className="limit-list">
              {study.limitations.map((limitation, index) => (
                <article key={limitation.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{limitation.title}</h3>
                    <p>{limitation.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="reproduce page-shell">
        <div>
          <p className="eyebrow">Reproduce the confirmation</p>
          <h2>One frozen config. Three declared seeds.</h2>
        </div>
        <div className="command-card">
          <div className="command-head">
            <span>PowerShell · workspace root</span>
            <span>Python 3.14.7</span>
          </div>
          <code>
            .\venv\Scripts\python.exe run_experiment.py --config
            configs/alan_candidate.json
          </code>
        </div>
      </section>

      <footer>
        <div className="page-shell footer-grid">
          <div>
            <a className="brand brand-footer" href="#top">
              <Mark />
              <span>EpiLab</span>
            </a>
            <p>CS3346A · Group 28 · Fall 2026</p>
          </div>
          <p className="footer-note">
            Synthetic research artifact. Results are not medical or public-health
            guidance.
          </p>
          <a href="#top" className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
