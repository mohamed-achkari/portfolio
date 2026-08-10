"use client";

import {
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { projectById, type Project } from "./project-data";

const systemLayers = [
  {
    name: "Interface",
    short: "01",
    description: "Make the problem understandable and the next action obvious.",
  },
  {
    name: "Services",
    short: "02",
    description: "Turn product decisions into reliable application behavior.",
  },
  {
    name: "Data",
    short: "03",
    description: "Give information structure, contracts and a durable home.",
  },
  {
    name: "Infrastructure",
    short: "04",
    description: "Deploy, operate and connect the system in the real world.",
  },
  {
    name: "Intelligence",
    short: "05",
    description: "Apply AI where it makes a useful workflow materially better.",
  },
  {
    name: "Networks",
    short: "06",
    description: "Reason about routes, trust, isolation and distributed behavior.",
  },
] as const;

const runtimeStages = [
  {
    title: "Code submission",
    detail: "The editor sends source code and the selected language to the backend.",
    state: "request accepted",
  },
  {
    title: "Language resolution",
    detail: "The backend chooses the relevant interpreted or compiled execution path.",
    state: "runtime selected",
  },
  {
    title: "Temporary container",
    detail: "A language-specific Docker environment is created for the request.",
    state: "environment isolated",
  },
  {
    title: "Compile when required",
    detail: "Java, C and C++ take a compilation path; Python can proceed directly.",
    state: "artifact prepared",
  },
  {
    title: "Sandboxed execution",
    detail: "The submitted program runs inside the temporary environment.",
    state: "process running",
  },
  {
    title: "Output capture",
    detail: "Standard output and execution information are collected by the service.",
    state: "output captured",
  },
  {
    title: "Timeout handling",
    detail: "Execution limits keep a long-running process from continuing indefinitely.",
    state: "limit enforced",
  },
  {
    title: "Container cleanup",
    detail: "The temporary runtime is removed after the result is returned.",
    state: "resources released",
  },
] as const;

type DialogState = {
  project: Project;
  rect: DOMRect;
  trigger: HTMLButtonElement;
};

type DialogStyle = CSSProperties & {
  "--source-top": string;
  "--source-right": string;
  "--source-bottom": string;
  "--source-left": string;
};

function Arrow({ compact = false }: { compact?: boolean }) {
  return (
    <span className={compact ? "arrow arrow-compact" : "arrow"} aria-hidden="true">
      <span>→</span>
    </span>
  );
}

function ProjectAction({
  project,
  onOpen,
  label = "Open project notes",
  className = "project-action",
}: {
  project: Project;
  onOpen: (project: Project, event: MouseEvent<HTMLButtonElement>) => void;
  label?: string;
  className?: string;
}) {
  return (
    <button
      aria-label={`${label} for ${project.title}`}
      className={className}
      type="button"
      onClick={(event) => onOpen(project, event)}
    >
      <span>{label}</span>
      <Arrow compact />
    </button>
  );
}

function SystemTrace() {
  const [activeLayer, setActiveLayer] = useState(0);
  const layerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleLayerKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = systemLayers.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;

    if (next === null) return;
    event.preventDefault();
    setActiveLayer(next);
    layerRefs.current[next]?.focus();
  };

  return (
    <div
      className="system-visual"
      role="group"
      aria-label="Interactive map of a complete software system"
    >
      <div className="system-terminal system-input">
        <span>Input</span>
        <strong>A difficult problem</strong>
      </div>

      <div className="system-layers" role="radiogroup" aria-label="System layers">
        {systemLayers.map((layer, index) => (
          <button
            className={activeLayer === index ? "system-layer is-active" : "system-layer"}
            key={layer.name}
            type="button"
            role="radio"
            aria-checked={activeLayer === index}
            tabIndex={activeLayer === index ? 0 : -1}
            ref={(node) => {
              layerRefs.current[index] = node;
            }}
            onPointerEnter={() => setActiveLayer(index)}
            onFocus={() => setActiveLayer(index)}
            onClick={() => setActiveLayer(index)}
            onKeyDown={(event) => handleLayerKeyDown(event, index)}
          >
            <span className="system-layer-index">{layer.short}</span>
            <span className="system-layer-name">{layer.name}</span>
            <span className="system-layer-node" aria-hidden="true" />
          </button>
        ))}
      </div>

      <div className="system-readout" aria-live="polite">
        <span>{systemLayers[activeLayer].name}</span>
        <p>{systemLayers[activeLayer].description}</p>
      </div>

      <div className="system-terminal system-output">
        <span>Output</span>
        <strong>A working system</strong>
      </div>
    </div>
  );
}

function RouteLab() {
  const [step, setStep] = useState(1);
  const routeNodes = [
    { name: "Client", note: "requests a target hop count" },
    { name: "Entry", note: "selects a suitable next node" },
    { name: "Relay", note: "continues the route progressively" },
    { name: "Exit", note: "connects to the public internet" },
    { name: "Destination", note: "sees the exit connection" },
  ];

  const descriptions = [
    "The client starts with a desired route depth.",
    "The entry node receives the request and selects a next participant.",
    "A relay continues construction without the client prescribing the full path.",
    "The final selected node becomes the exit.",
    "The destination receives traffic from the exit, not directly from the client.",
  ];

  const advance = () => setStep((current) => Math.min(current + 1, routeNodes.length));

  return (
    <div className="route-lab">
      <div className="route-lab-head">
        <div>
          <span className="diagram-label">Interactive research model</span>
          <h3>Construct the route one decision at a time.</h3>
        </div>
        <div className="route-controls">
          <button
            type="button"
            aria-disabled={step === routeNodes.length}
            onClick={step === routeNodes.length ? undefined : advance}
          >
            {step === routeNodes.length ? "Route complete" : "Add next hop"}
            <span aria-hidden="true">＋</span>
          </button>
          <button className="route-reset" type="button" onClick={() => setStep(1)}>
            Reset
          </button>
        </div>
      </div>

      <div className="route-canvas" aria-hidden="true">
        {[0, 1, 2, 3].map((edge) => (
          <span
            className={step > edge + 1 ? `route-edge edge-${edge + 1} is-drawn` : `route-edge edge-${edge + 1}`}
            key={edge}
          />
        ))}
        {routeNodes.map((node, index) => (
          <div
            className={index < step ? `route-node node-${index + 1} is-active` : `route-node node-${index + 1}`}
            key={node.name}
          >
            <span className="route-node-number">{String(index + 1).padStart(2, "0")}</span>
            <strong>{node.name}</strong>
            <small>{node.note}</small>
          </div>
        ))}
      </div>

      <ol className="route-text-equivalent">
        {routeNodes.map((node, index) => (
          <li
            aria-current={index === step - 1 ? "step" : undefined}
            className={index < step ? "is-active" : ""}
            key={node.name}
          >
            <strong>{node.name}:</strong> {node.note}
          </li>
        ))}
      </ol>

      <p className="route-live" aria-live="polite">
        Step {step} of {routeNodes.length}. {descriptions[step - 1]}
      </p>
      <p className="research-caveat">
        This visualization explains an explored architecture. It does not claim that anonymity,
        traffic-analysis resistance or exit-node risk has been solved.
      </p>
    </div>
  );
}

function RuntimeLifecycle() {
  const [activeStage, setActiveStage] = useState(0);
  const itemRefs = useRef<Array<HTMLLIElement | null>>([]);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listRef = useRef<HTMLOListElement>(null);

  const handleStageKeyDown = (
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = runtimeStages.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? Math.min(index + 1, last)
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? Math.max(index - 1, 0)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;

    if (next === null) return;
    event.preventDefault();
    setActiveStage(next);
    buttonRefs.current[next]?.focus();
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          if (listRef.current?.contains(document.activeElement)) return;
          const index = Number((visible.target as HTMLElement).dataset.stage);
          if (Number.isFinite(index)) setActiveStage(index);
        }
      },
      { rootMargin: "-34% 0px -46%", threshold: [0.2, 0.55, 0.8] },
    );

    itemRefs.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="runtime-story">
      <div className="runtime-monitor">
        <div className="runtime-monitor-top">
          <span>Execution lifecycle</span>
          <span>{String(activeStage + 1).padStart(2, "0")} / 08</span>
        </div>
        <div className="runtime-state">
          <span className="runtime-pulse" aria-hidden="true" />
          <strong>{runtimeStages[activeStage].state}</strong>
        </div>
        <div className="runtime-object">
          <span>submission.py</span>
          <span aria-hidden="true">→</span>
          <span>container_tmp</span>
          <span aria-hidden="true">→</span>
          <span>result</span>
        </div>
        <div className="runtime-progress" aria-hidden="true">
          {runtimeStages.map((stage, index) => (
            <span className={index <= activeStage ? "is-active" : ""} key={stage.title} />
          ))}
        </div>
      </div>

      <ol
        className="runtime-stages"
        ref={listRef}
        role="radiogroup"
        aria-label="Execution lifecycle stages; use arrow keys to change stage"
        aria-orientation="vertical"
      >
        {runtimeStages.map((stage, index) => (
          <li
            className={activeStage === index ? "is-active" : ""}
            data-stage={index}
            key={stage.title}
            role="presentation"
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
          >
            <button
              type="button"
              role="radio"
              aria-checked={activeStage === index}
              tabIndex={activeStage === index ? 0 : -1}
              ref={(node) => {
                buttonRefs.current[index] = node;
              }}
              onFocus={() => setActiveStage(index)}
              onClick={() => setActiveStage(index)}
              onKeyDown={(event) => handleStageKeyDown(event, index)}
            >
              <span className="runtime-index">{String(index + 1).padStart(2, "0")}</span>
              <span>
                <strong>{stage.title}</strong>
                <small>{stage.detail}</small>
                <small className="runtime-stage-state">State: {stage.state}</small>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ProjectDialog({
  state,
  open,
  onRequestClose,
  onExited,
}: {
  state: DialogState;
  open: boolean;
  onRequestClose: () => void;
  onExited: () => void;
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const exitTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { project, rect, trigger } = state;

  const style: DialogStyle = {
    "--source-top": `${Math.max(0, rect.top)}px`,
    "--source-right": `${Math.max(0, window.innerWidth - rect.right)}px`,
    "--source-bottom": `${Math.max(0, window.innerHeight - rect.bottom)}px`,
    "--source-left": `${Math.max(0, rect.left)}px`,
  };

  useLayoutEffect(() => {
    const scrollY = window.scrollY;
    const body = document.body;
    const background = [
      document.querySelector<HTMLElement>("main"),
      document.querySelector<HTMLElement>(".site-nav"),
      document.querySelector<HTMLElement>(".skip-link"),
    ].filter((element): element is HTMLElement => element !== null);
    const previous = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
    };
    const backgroundState = background.map((element) => ({
      element,
      inert: element.inert,
      ariaHidden: element.getAttribute("aria-hidden"),
    }));

    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    background.forEach((element) => {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    });
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onRequestClose();
        return;
      }

      if (event.key !== "Tab" || !shellRef.current) return;
      const focusable = Array.from(
        shellRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([hidden]), a[href]:not([hidden]), input:not([disabled]):not([hidden]), select:not([disabled]):not([hidden]), textarea:not([disabled]):not([hidden]), [contenteditable="true"]:not([hidden]), [tabindex]:not([tabindex="-1"]):not([hidden])',
        ),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!shellRef.current.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      if (exitTimer.current) window.clearTimeout(exitTimer.current);
      document.removeEventListener("keydown", onKeyDown);
      backgroundState.forEach(({ element, inert, ariaHidden }) => {
        element.inert = inert;
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      });
      body.style.overflow = previous.overflow;
      body.style.position = previous.position;
      body.style.top = previous.top;
      body.style.width = previous.width;
      window.scrollTo(0, scrollY);
      trigger.focus({ preventScroll: true });
    };
  }, [onRequestClose, trigger]);

  useEffect(() => {
    if (!open) {
      const shell = shellRef.current;
      const transitionTimes = shell
        ? getComputedStyle(shell).transitionDuration.split(",").map((value) => {
            const time = Number.parseFloat(value);
            return value.trim().endsWith("ms") ? time : time * 1000;
          })
        : [440];
      const exitDelay = Math.max(...transitionTimes, 0) + 80;
      exitTimer.current = setTimeout(onExited, exitDelay);
    }
    return () => {
      if (exitTimer.current) clearTimeout(exitTimer.current);
    };
  }, [onExited, open]);

  return (
    <div
      className="project-dialog"
      data-open={open ? "true" : "false"}
      ref={shellRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${project.id}-dialog-title`}
      style={style}
    >
      <div className={`dialog-chrome dialog-${project.id}`}>
        <div className="dialog-scroll">
          <div className="dialog-toolbar">
            <span>
              {project.number} / {project.kind}
            </span>
            <button ref={closeRef} type="button" onClick={onRequestClose}>
              <span>Close</span>
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <header className="dialog-hero">
            <p>{project.title}</p>
            <h2 id={`${project.id}-dialog-title`}>{project.headline}</h2>
            <div className="dialog-lead">
              <span>System note</span>
              <p>{project.detailLead}</p>
            </div>
          </header>

          <div className="dialog-sections">
            {project.detailSections.map((section, index) => (
              <article key={section.title}>
                <span>
                  {String(index + 1).padStart(2, "0")} / {section.label}
                </span>
                <h3>{section.title}</h3>
                <p>{section.body}</p>
              </article>
            ))}
          </div>

          <div className="dialog-stack">
            <div>
              <span>Technical range</span>
              <h3>The tools support the system.</h3>
            </div>
            <ul>
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>

          <footer className="dialog-conclusion">
            <span>Throughline</span>
            <p>{project.closingNote}</p>
            <button type="button" onClick={onRequestClose}>
              Return to the work <span aria-hidden="true">↑</span>
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const openingFrames = useRef<number[]>([]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-inview");
        });
      },
      { rootMargin: "0px 0px -10%", threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  useEffect(
    () => () => {
      openingFrames.current.forEach((frame) => window.cancelAnimationFrame(frame));
    },
    [],
  );

  const openProject = (project: Project, event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    openingFrames.current.forEach((frame) => window.cancelAnimationFrame(frame));
    openingFrames.current = [];
    setDialogOpen(false);
    setDialog({ project, rect, trigger: event.currentTarget });
    const firstFrame = window.requestAnimationFrame(() => {
      const secondFrame = window.requestAnimationFrame(() => {
        openingFrames.current = [];
        setDialogOpen(true);
      });
      openingFrames.current.push(secondFrame);
    });
    openingFrames.current.push(firstFrame);
  };

  const closeDialog = useCallback(() => {
    openingFrames.current.forEach((frame) => window.cancelAnimationFrame(frame));
    openingFrames.current = [];
    setDialogOpen(false);
  }, []);
  const clearDialog = useCallback(() => setDialog(null), []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <nav className="site-nav" aria-label="Primary navigation">
        <a className="nav-mark" href="#top" aria-label="Mohamed Achkari Begdouri, back to top">
          <span>M</span>
          <span className="nav-mark-line" aria-hidden="true" />
          <span>AB</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a className="nav-approach" href="#approach">Approach</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-eyebrow hero-reveal">
              <span>Mohamed Achkari Begdouri</span>
              <span>Software Engineer · Morocco</span>
            </div>
            <div className="hero-title-mask">
              <h1 id="hero-title">
                I follow difficult problems <em>through every layer.</em>
              </h1>
            </div>

            <div className="hero-portrait">
              <span className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
              <span className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
              <div className="hero-portrait-drift">
                <div className="hero-portrait-frame">
                  {/* This supplied portrait is a ready-to-serve static asset; no runtime optimizer is needed. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/mohamed-portrait.png"
                    alt="Mohamed Achkari Begdouri"
                    width={904}
                    height={904}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                  />
                  <span className="portrait-signal" aria-hidden="true" />
                </div>
              </div>
            </div>

            <p className="hero-deck hero-reveal">
              Across real-business work, SaaS products and technical research, I move from
              interface and services to data, infrastructure, AI and networks—whatever the
              problem needs.
            </p>
            <div className="hero-actions hero-reveal">
              <a className="primary-link" href="#work">
                Trace the work <Arrow />
              </a>
              <a className="text-link" href="#approach">
                How I work
              </a>
            </div>
          </div>

          <div className="hero-system hero-reveal">
            <SystemTrace />
          </div>

          <div className="hero-foot hero-reveal" aria-hidden="true">
            <span>Problem</span>
            <span className="hero-foot-line" />
            <span>Working system</span>
          </div>
        </section>

        <section className="work-intro" id="work" aria-labelledby="work-title">
          <div className="work-intro-index reveal">Selected work / 01—05</div>
          <div className="work-intro-copy reveal">
            <h2 id="work-title">The work is the evidence.</h2>
            <p>
              Five projects. Five different systems. One recurring habit: understand the
              problem before choosing the technology.
            </p>
          </div>
        </section>

        <section
          className="project golden-project"
          id="golden-sweet"
          aria-labelledby="golden-title"
        >
          <div className="project-rule reveal" />
          <header className="project-header reveal">
            <div className="project-number">
              <span>01</span>
              <span>Real-business partnership</span>
            </div>
            <h2 id="golden-title">Golden Sweet</h2>
          </header>

          <div className="golden-editorial reveal">
            <div className="golden-copy">
              <p className="project-thesis">A website became ongoing technical ownership.</p>
              <p>{projectById["golden-sweet"].summary}</p>
              <ProjectAction project={projectById["golden-sweet"]} onOpen={openProject} />
            </div>

            <div
              className="golden-loop"
              role="group"
              aria-label="Golden Sweet technical partnership progression"
            >
              {[
                ["Discover", "Dietary categories, product information, Arabic + English"],
                ["Reach", "SEO, Google Maps and WhatsApp touchpoints"],
                ["Operate", "Hosting, monitoring, maintenance and ownership"],
                ["Evolve", "Direction toward AI-assisted product discovery"],
              ].map(([title, body], index) => (
                <article key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
              <span className="golden-thread" aria-hidden="true" />
            </div>
          </div>

          <div className="golden-note reveal">
            <span>Evolution, not a finish line</span>
            <p>
              The AI assistant is presented as a next direction for navigating structured
              product information—not as deployed medical guidance.
            </p>
          </div>
        </section>

        <section
          className="project workflow-project"
          id="coworkflow"
          aria-labelledby="workflow-title"
        >
          <header className="workflow-header reveal">
            <div className="project-number">
              <span>02</span>
              <span>Connected production system</span>
            </div>
            <div>
              <h2 id="workflow-title">coWorkflow</h2>
              <p>The interface is only the visible edge.</p>
            </div>
          </header>

          <div className="workflow-map reveal">
            <div className="workflow-rail" aria-hidden="true" />
            {[
              ["01", "Typed interface", "React · Next.js · TypeScript"],
              ["02", "Validation + identity", "Zod · React Hook Form · Passport.js"],
              ["03", "Application services", "API routes · TanStack Query"],
              ["04", "Relational data", "PostgreSQL · Drizzle ORM · Supabase"],
              ["05", "Storage + schedules", "Cloudflare R2 · Cron jobs"],
              ["06", "Production", "Visualization · Vercel deployment"],
            ].map(([number, title, detail]) => (
              <article key={number}>
                <span>{number}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </div>
                <span className="workflow-node" aria-hidden="true" />
              </article>
            ))}
          </div>

          <div className="workflow-bottom reveal">
            <p>
              One product, connected across every production layer. No invented dashboard
              statistics—just the architecture that makes the interface possible.
            </p>
            <ProjectAction
              project={projectById.coworkflow}
              onOpen={openProject}
              className="project-action project-action-light"
            />
          </div>
        </section>

        <section
          className="project dvpn-project"
          id="dvpn"
          aria-labelledby="dvpn-title"
        >
          <div className="dvpn-head reveal">
            <div className="project-number">
              <span>03</span>
              <span>Decentralized VPN research</span>
            </div>
            <h2 id="dvpn-title">How much of a route should any one participant know?</h2>
            <div className="dvpn-summary">
              <p>{projectById.dvpn.summary}</p>
              <ProjectAction project={projectById.dvpn} onOpen={openProject} label="Read the research notes" />
            </div>
          </div>

          <div className="reveal">
            <RouteLab />
          </div>

          <div className="dvpn-questions reveal">
            <div>
              <span>Trust boundary</span>
              <p>A participant should not need the complete route to forward traffic.</p>
            </div>
            <div>
              <span>Selection tension</span>
              <p>Latency, bandwidth, reliability and reputation compete with privacy goals.</p>
            </div>
            <div>
              <span>Open risk</span>
              <p>Exit responsibility, abuse and traffic fingerprinting remain hard questions.</p>
            </div>
          </div>
        </section>

        <section
          className="project runtime-project"
          id="code-execution"
          aria-labelledby="runtime-title"
        >
          <header className="runtime-header reveal">
            <div className="project-number">
              <span>04</span>
              <span>Code Execution Platform · Containerized runtime</span>
            </div>
            <h2 id="runtime-title">Run is a lifecycle, not a button.</h2>
            <div>
              <p>{projectById["code-execution"].summary}</p>
              <ProjectAction project={projectById["code-execution"]} onOpen={openProject} />
            </div>
          </header>

          <RuntimeLifecycle />
        </section>

        <section
          className="project falcon-project"
          id="falcon-wings"
          aria-labelledby="falcon-title"
        >
          <div className="falcon-layout">
            <div className="falcon-copy reveal">
              <div className="project-number">
                <span>05</span>
                <span>Falcon Wings · Custom-printing business · Tangier</span>
              </div>
              <h2 id="falcon-title">A digital front door for physical production.</h2>
              <p>{projectById["falcon-wings"].summary}</p>
              <ProjectAction project={projectById["falcon-wings"]} onOpen={openProject} />
            </div>

            <div className="print-spread reveal" aria-hidden="true">
              <div className="print-sheet print-sheet-back">
                <span>FALCON</span>
                <span>WINGS</span>
              </div>
              <div className="print-sheet print-sheet-front">
                <span className="crop crop-a" />
                <span className="crop crop-b" />
                <span className="crop crop-c" />
                <span className="crop crop-d" />
                <div className="registration-mark">
                  <i />
                  <i />
                  <i />
                </div>
                <span className="print-kicker">CUSTOM PRINTING · TANGIER</span>
                <strong>From screen<br />to print.</strong>
                <span className="print-sequence">Browse / Understand / Contact</span>
              </div>
            </div>
          </div>

          <ol className="falcon-journey reveal">
            <li><span>01</span><strong>Browse the work</strong><p>Gallery and service presentation</p></li>
            <li><span>02</span><strong>Understand the process</strong><p>Structure and production explanation</p></li>
            <li><span>03</span><strong>Start a conversation</strong><p>Responsive WhatsApp contact path</p></li>
          </ol>
        </section>

        <section className="approach-section" id="approach" aria-labelledby="approach-title">
          <div className="approach-intro reveal">
            <span>Operating range</span>
            <h2 id="approach-title">The stack follows the problem.</h2>
            <p>
              Interface, backend, data, infrastructure, networks and AI appear as parts of
              systems—not as a wall of technology logos.
            </p>
          </div>

          <div className="range-map reveal">
            {[
              ["Interface", "React · Next.js · TypeScript", "Golden Sweet / coWorkflow"],
              ["Services", "Node.js · Express · Spring Boot", "coWorkflow / Code Execution"],
              ["Data", "PostgreSQL · MongoDB · Supabase", "Application systems"],
              ["Infrastructure", "Docker · Vercel · Cloudflare R2 · AWS", "Operate + deploy"],
              ["Networks", "Routing · virtual networks · trust", "DVPN research"],
              ["Intelligence", "AI assistants · semantic discovery · ML", "Useful integration"],
            ].map(([title, tools, evidence], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{tools}</p>
                <small>{evidence}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="background-section" aria-labelledby="background-title">
          <div className="background-statement reveal">
            <span>Beyond implementation</span>
            <h2 id="background-title">Quality is part of the architecture.</h2>
          </div>
          <div className="background-columns reveal">
            <article>
              <span>Software quality</span>
              <p>
                Mohamed is pursuing a Master’s degree in Software Quality at the Faculty of
                Sciences of Tétouan, Université Abdelmalek Essaâdi, extending practical work
                with maintainability, validation, reliability and structured engineering.
              </p>
            </article>
            <article>
              <span>Ownership beyond code</span>
              <p>
                During the 2025–2026 academic year, he served as President of the InfoM4th
                Computer Science Club, coordinating teams, university stakeholders, speakers,
                sponsors and technical programs.
              </p>
            </article>
            <article>
              <span>Cloud foundation</span>
              <p>
                AWS Academy Cloud Foundations complements hands-on deployment work with IAM,
                EC2, VPC, cloud networking, security and architecture concepts.
              </p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-line reveal" aria-hidden="true"><span /></div>
          <div className="contact-main reveal">
            <span>Next system</span>
            <h2 id="contact-title">Bring the problem that crosses layers.</h2>
            <p>Open to serious software-engineering roles and thoughtful technical collaborations.</p>
          </div>
          <div className="contact-meta reveal">
            <p>
              <strong>Contact details pending.</strong>
              No email address or professional profile was supplied, so no channel has been invented.
            </p>
            <a href="#work">Review selected work <span aria-hidden="true">↑</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer reveal">
        <span>Mohamed Achkari Begdouri</span>
        <span>Software Engineer · Morocco</span>
        <span>Portfolio / 2026</span>
      </footer>

      {dialog ? (
        <ProjectDialog
          state={dialog}
          open={dialogOpen}
          onRequestClose={closeDialog}
          onExited={clearDialog}
        />
      ) : null}
    </>
  );
}
