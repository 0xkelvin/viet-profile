import { isPublicSite, sitePath } from '../../publishing';
const competitors = [
  {
    "company": "Embedder",
    "scope": "Schematic/netlist grounding, pin-mux checks, real-board debugging and testing; on-premises and BYOC deployment are advertised.",
    "implication": "The closest broad competitor. Hardware awareness, bench access and private hosting cannot be our entire differentiation.",
    "sources": [
      {
        "label": "Product",
        "url": "https://embedder.com/"
      }
    ]
  },
  {
    "company": "BootLoop",
    "scope": "Firmware generation from design documents, with real-hardware and simulation testing and bench-instrument interaction described in its company profile.",
    "implication": "Also overlaps the complete bring-up loop. Compare against a real task, not a list of AI features.",
    "sources": [
      {
        "label": "Company profile",
        "url": "https://www.ycombinator.com/companies/bootloop"
      }
    ]
  },
  {
    "company": "ByteAsk",
    "scope": "C/C++ build, debugger and test workflows, plus cited hardware reference tools. Its materials advertise local-model and on-premises/air-gapped options.",
    "implication": "Code repair and private deployment are contested. Its documented reference lookups use a hosted corpus, so deployment claims still need component-level checks.",
    "sources": [
      {
        "label": "Company profile",
        "url": "https://www.ycombinator.com/companies/byteask"
      },
      {
        "label": "Reference tools",
        "url": "https://byteask.ai/docs/features"
      },
      {
        "label": "Model options",
        "url": "https://docs.byteask.ai/docs/overview"
      }
    ]
  },
  {
    "company": "Simantic",
    "scope": "Pyrite runs compiled firmware against simulated microcontrollers and peripherals on a workstation or CI runner.",
    "implication": "Potential simulation infrastructure as well as competition for validation budgets. Verify model coverage before making it a dependency.",
    "sources": [
      {
        "label": "Company profile",
        "url": "https://www.ycombinator.com/companies/simantic"
      }
    ]
  },
  {
    "company": "Flux",
    "scope": "Its firmware documentation covers schematic-aware pin mapping, builds, host tests, bring-up plans and updates when board connections change.",
    "implication": "The schematic-to-firmware bridge is already a documented product workflow. Existing-design integration must earn its value.",
    "sources": [
      {
        "label": "Firmware documentation",
        "url": "https://docs.flux.ai/flux/reference/firmware"
      }
    ]
  },
  {
    "company": "atopile",
    "scope": "Advertises code-defined electronics, source-linked agent changes, compiler-enforced design rules and on-premises deployment with approved models.",
    "implication": "An adjacent competitor for design knowledge and checked revisions. Local deployment and traceability alone are not distinctive.",
    "sources": [
      {
        "label": "Product",
        "url": "https://atopile.io/"
      }
    ]
  },
  {
    "company": "JITX",
    "scope": "Local, software-defined electronics with AI-edited design code and an HFSS-backed optimization loop, particularly for high-frequency board design.",
    "implication": "Design-to-simulation loops already exist. Start with a specific MCU board-revision workflow rather than another broad design platform.",
    "sources": [
      {
        "label": "Product",
        "url": "https://www.jitx.com/"
      }
    ]
  },
  {
    "company": "CELUS",
    "scope": "Architecture/component decisions lead to schematics and BOMs; deliverables export to existing ECAD tools, including Altium and KiCad.",
    "implication": "Upstream design automation is established. Interoperate with existing artifacts rather than begin with component selection.",
    "sources": [
      {
        "label": "Output documentation",
        "url": "https://www.celus.io/knowledge/output-files"
      },
      {
        "label": "Design Assistant",
        "url": "https://www.celus.io/news/celus-brings-ai-agents-to-architecture-and-component-decisions-in-electronics-design"
      }
    ]
  },
  {
    "company": "Quilter / DeepPCB",
    "scope": "Both describe AI PCB placement/routing workflows that return results to existing CAD tools.",
    "implication": "PCB layout is a different and heavily developed problem. Evaluate outputs as inputs to our workflow; do not make an autorouter the first build.",
    "sources": [
      {
        "label": "Quilter",
        "url": "https://www.quilter.ai/product"
      },
      {
        "label": "DeepPCB",
        "url": "https://deeppcb.com/help/"
      }
    ]
  },
  {
    "company": "Altium",
    "scope": "Requirements Portal describes AI-assisted requirements, verification planning and links between requirements and design artifacts.",
    "implication": "Even the evidence/traceability idea has incumbent overlap. We need to prove a narrow board-revision result in an existing workflow.",
    "sources": [
      {
        "label": "Requirements",
        "url": "https://www.altium.com/capabilities/requirements"
      },
      {
        "label": "Verification",
        "url": "https://www.altium.com/in/capabilities/requirements/verification-validation"
      }
    ]
  },
  {
    "company": "Cadence",
    "scope": "Allegro X combines existing PCB workflows with AI-assisted placement and routing.",
    "implication": "Compete for a small operational task, not a replacement CAD seat.",
    "sources": [
      {
        "label": "Allegro X",
        "url": "https://www.cadence.com/en_US/home/tools/pcb-design-and-analysis/allegro-x-design-platform.html"
      }
    ]
  },
  {
    "company": "Siemens EDA",
    "scope": "Xpedition describes integrated PCB workflows with AI-assisted design support.",
    "implication": "Assume customers retain their existing EDA environment and its controls.",
    "sources": [
      {
        "label": "Xpedition",
        "url": "https://www.siemens.com/en-us/products/pcb/xpedition/enterprise/"
      }
    ]
  },
  {
    "company": "Zuken",
    "scope": "CR-8000 AIPR describes intelligent automation for PCB placement and routing.",
    "implication": "Another reason to focus on revision diagnosis and revalidation rather than layout automation.",
    "sources": [
      {
        "label": "CR-8000",
        "url": "https://www.zuken.com/us/product/cr-8000/whats-new-in-cr-8000-release-2026/"
      }
    ]
  }
];

export const metadata = { title: isPublicSite ? 'Embedded AI — market and project research' : 'Embedded AI — private market and project brief', robots: {index:false,follow:false} };
const external={target:'_blank',rel:'noopener noreferrer'};
export default function EmbeddedResearch(){return <main className="research-page wrap">
<nav className="research-nav" aria-label="Research navigation"><a href={sitePath('/#embedded-ai')}>Viet Mai’s portfolio</a><span>{isPublicSite ? 'Research notes · 12 December 2026' : 'Private research draft · 12 December 2026'}</span></nav>
<header className="research-hero"><p className="eyebrow">AI-Native Embedded &amp; Hardware Engineering</p><h1>Start with a board revision.<br/><em>Earn the bigger platform.</em></h1><p>My recommendation is to test an assistant for board revisions and bring-up: explain what changed, propose the affected firmware and test updates, then connect the result to reviewable bench evidence.</p><p className="research-note">This is a strategic recommendation, not proof of an unserved market or an implemented product. Competitor scope below comes from first-party product material and company profiles; no hands-on competitive benchmark was performed.</p></header>
<section><h2>What the research changes</h2><p>The initial brief treated the hardware-to-firmware bridge and private deployment as open gaps. Both already have serious competition. <a href="https://embedder.com/" {...external}>Embedder</a> describes schematic grounding, real-board debugging and on-premises deployment. <a href="https://docs.flux.ai/flux/reference/firmware" {...external}>Flux</a> documents schematic-aware firmware and board-revision updates. <a href="https://www.ycombinator.com/companies/byteask" {...external}>ByteAsk</a> advertises private deployment options, and <a href="https://atopile.io/" {...external}>atopile</a> advertises on-premises, checked design changes.</p><div className="research-callout">Private deployment is a design requirement to validate. Hardware awareness is necessary. Neither is enough, by itself, to explain why someone should choose this project.</div><p className="research-note">Do not infer that an advertised local model makes every retrieval tool, telemetry path, license check or dependency work offline. ByteAsk’s <a href="https://byteask.ai/docs/features" {...external}>reference-tool documentation</a>, for example, describes a hosted corpus. A genuinely disconnected deployment needs end-to-end verification.</p></section>
<section><h2>The competitor map</h2><div className="research-table-wrap"><table className="research-table"><caption>Reported product scope as reviewed on 12 December 2026. The implication column is our interpretation.</caption><thead><tr><th scope="col">Company</th><th scope="col">What its sources describe</th><th scope="col">What it means for this project</th></tr></thead><tbody>{competitors.map(c=><tr key={c.company}><td>{c.company}</td><td><p className="scope-copy">{c.scope}</p>{c.sources.map(s=><a key={s.url} href={s.url} {...external}>{s.label}</a>)}</td><td>{c.implication}</td></tr>)}</tbody></table></div></section>
<section><h2>A focused entry point to test</h2><p><strong>The proposed first customer:</strong> a small embedded product team or engineering design house managing repeated board revisions and variants. The likely user is the firmware or bring-up engineer; the likely buyer is the engineering lead. This is a customer hypothesis to validate in interviews.</p><div className="research-callout">Draft proposition: “Help me understand what this board revision changes, update the affected firmware and checks, and show the evidence I need for bring-up.”</div><p>The potential value is a repeatable result in the team’s existing CAD, repository and bench workflow. It must be demonstrably better than an engineer using a general coding agent and normal tools. We have not established that advantage yet.</p><div className="research-two"><div><h3>Use the experience already available</h3><p>Viet Mai’s embedded systems work gives him a practical starting point for evaluating real board changes, firmware setup and debugging. An existing lab-access project such as Neo Control could later be an adapter where approved; that is not an implemented agent integration.</p></div><div><h3>Start as an engineering engagement</h3><p>Offer a scoped revision review and bring-up evidence package first. Use the same workflow internally on successive cases. Productize the parts that repeat after an engineering lead finds enough value to bring a second revision or commission a pilot.</p></div></div></section>
<section><h2>The first proof: one board, one revision, one interface</h2><ol><li><strong>Take versioned inputs.</strong> Choose a design Viet Mai owns or has permission to use: before/after KiCad files, BOM, exact part documentation, existing Zephyr configuration and a known-good baseline. Start with one MCU family and one I²C or SPI interface.</li><li><strong>Create an impact report.</strong> Use structured design data and deterministic checks to trace changed nets and pins to affected configuration and tests. Link findings to design and datasheet evidence; label missing or ambiguous facts.</li><li><strong>Propose reviewable changes.</strong> Produce a candidate Zephyr overlay/configuration diff and a targeted bring-up checklist. Keep human review of the change explicit.</li><li><strong>Run the appropriate checks.</strong> Capture the build, available simulation checks and relevant real-board observations. A successful build is not evidence that rail voltage, wiring, bus timing or the assembled board is correct.</li><li><strong>Investigate a known fault.</strong> Test whether the workflow distinguishes a supported configuration mistake from missing or contradictory bench evidence. It should identify the next measurement when the cause cannot be established.</li><li><strong>Return an evidence package.</strong> State what changed, what was run, what failed or passed, and what remains untested. Compare engineer review effort and fault findings with the manual and existing-agent baseline.</li></ol><p className="research-note"><a href="https://docs.kicad.org/master/en/cli/cli.html" {...external}>KiCad’s CLI</a> documents structured exports and checking commands, while <a href="https://docs.zephyrproject.org/latest/build/dts/bindings-intro.html" {...external}>Zephyr’s bindings</a> validate declared node properties during the build. Pin the actual tool versions before implementing an adapter. These are useful building blocks, not proof of the physical circuit.</p></section>
<section><h2>Scope boundaries that keep the first build testable</h2><div className="research-two"><div><h3>Include first</h3><ul><li>Read-only design ingestion and source-linked findings.</li><li>A small set of typed pin, connection and configuration rules.</li><li>Existing build/test tools and captured bench evidence.</li><li>A local CLI with adapters for the chosen workflow.</li><li>Explicit unknowns and an engineer-review step.</li></ul></div><div><h3>Keep for later research</h3><ul><li>Altium import paths and additional MCU families.</li><li>Yocto BSP generation and broad Linux bring-up.</li><li>Wider simulator and instrument coverage.</li><li>Model-provider and fully disconnected deployment validation.</li><li>A new CAD editor, autorouter or general-purpose hardware simulator.</li></ul></div></div><p>Hardware debugging belongs in the project from the start, but as supported diagnostic questions tied to observations. Do not describe it as autonomous diagnosis of arbitrary electrical faults. Simulations only establish behavior covered by their models.</p></section>
<section><h2>A proposed four-week validation sequence</h2><ol><li><strong>Week 1 — discover the repeated pain.</strong> Interview five firmware or hardware engineers. Ask for their latest board revision, what broke, how they established the cause, which tools they used and what they would need to trust a report. Secure permission for representative cases before using them.</li><li><strong>Week 2 — implement one vertical slice.</strong> Choose one revision case and produce the source-linked impact map, candidate configuration patch and test plan. Reuse existing agents and tools where they are sufficient.</li><li><strong>Week 3 — compare against a baseline.</strong> Use known changes and faults, including an unsupported case. Record incorrect conclusions, missed changes, engineer review time and the measurements still needed. Compare with the same engineer’s current workflow.</li><li><strong>Week 4 — test repeat use.</strong> Have engineers review the evidence package and ask whether they would use it on a second revision or commission a scoped pilot. Expand only if the incremental value and integration effort justify it.</li></ol><p className="research-note">This is a proposed experiment schedule, not a delivery promise. No outreach, customer commitment or benchmark run has happened as part of this research.</p></section>
<section><h2>What would make this worth continuing?</h2><ul><li>Useful findings trace back to the actual board revision and exact documentation.</li><li>The selected known changes and faults are caught without unsupported claims about the rest of the board.</li><li>Engineering review and revalidation become meaningfully easier than the existing workflow.</li><li>A team wants to bring a second case or pay for a scoped evaluation.</li></ul><p>If existing tools perform the task equally well, integration takes longer than the work it saves, or teams cannot share even a permissioned evaluation case, revise the offering before building a platform. Possible defensibility would come from validated regression packs, dependable adapters and reusable customer-specific engineering rules—not from claiming a generic AI agent or local hosting is unique.</p></section>
<footer className="research-foot">Work in progress. This brief combines Viet Mai’s new direction, the recovered earlier design–simulation–test theme and current primary-source market research. The separate morning thread was not available in full. <a href={sitePath('/#review')}>Return to copy and evidence review</a>.</footer>
</main>}
