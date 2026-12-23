import Shell from '@/components/shell';
import { Github, Globe } from 'lucide-react';
import taskflowImg from '@/asset/taskflow.png';
import zapierImg from '@/asset/zapier.png';
import healthcheckImg from '@/asset/healthcheck.png';
import imsImg from '@/asset/ims.png';
import docsAgentImg from '@/asset/docs-agent.png';
import macStyleImg from '@/asset/mac-style.png';
import agenticRagImg from '@/asset/agentic-rag.png';
import kubePlaygroundImg from '@/asset/kube-playground.png';

const arts = [
  'linear-gradient(135deg, var(--c1), var(--c3))',
  'radial-gradient(circle at 30% 30%, var(--c2), var(--c0) 70%)',
  'repeating-linear-gradient(45deg, var(--c1) 0, var(--c1) 12px, var(--c0) 12px, var(--c0) 24px)',
  'linear-gradient(200deg, var(--c0), var(--c2))',
  'linear-gradient(120deg, var(--c2), var(--c4))',
  'radial-gradient(circle at 70% 20%, var(--c3), var(--c1) 60%)',
  'repeating-linear-gradient(90deg, var(--c0) 0, var(--c0) 10px, var(--c2) 10px, var(--c2) 20px)',
  'linear-gradient(315deg, var(--c1), var(--c4))',
];

const projects = [
  { name: 'Agentic RAG — Self-Correcting LangGraph Pipeline', desc: 'Agentic RAG state graph with LangGraph and Groq: routes queries, grades Pinecone KB retrieval, falls back to Tavily web search, rewrites weak queries, and guards against hallucinations.', tags: ['Python', 'LangGraph', 'Groq', 'Pinecone', 'Tavily'], github: 'https://github.com/Raj-nandan/agentic-rag', live: 'https://github.com/Raj-nandan/agentic-rag', image: agenticRagImg, art: arts[0] },
  { name: 'Mac Style — Rust Windows Notch, Dock & Genie', desc: 'Pure-Rust Windows desktop companion built on Win32, Direct2D, D3D11, and DirectComposition: Dynamic Island notch with media/timer, magnified Dock with taskbar guard, and GPU Genie Effect.', tags: ['Rust', 'Win32', 'Direct2D', 'Direct3D 11', 'DirectComposition'], github: 'https://github.com/Raj-nandan/mac-style', live: 'https://github.com/Raj-nandan/mac-style', image: macStyleImg, art: arts[1] },
  { name: 'TaskFlow — Distributed Background-Job System', desc: 'Async job platform: API queues report jobs in ms; workers process and store results in MinIO with signed URLs. Atomic claims, idempotency, tenant isolation, k6 load tests, full observability.', tags: ['Java 21', 'Spring Boot', 'PostgreSQL', 'RabbitMQ', 'MinIO'], github: 'https://github.com/Raj-nandan/Taskflow', live: 'https://taskflow.architecture.rajnandan.online/', image: taskflowImg, art: arts[2] },
  { name: 'Zapier Monorepo — Workflow Automation Engine', desc: 'Zapier-style automation: triggers, chained actions, templating, OAuth connections, run history/replay, dashboard analytics, idempotent webhooks, Kafka outbox.', tags: ['TypeScript', 'Node.js', 'PostgreSQL', 'Kafka', 'Redis'], github: 'https://github.com/Raj-nandan/zapier-monorepo', live: 'https://github.com/Raj-nandan/zapier-monorepo',image: zapierImg, art: arts[3] },
  { name: 'IMS — Incident Management System', desc: 'Event-driven IMS: high-throughput signal ingestion via Redis Streams, debouncing/dedup, incident state machine with mandatory RCA, real-time SSE dashboard, polyglot persistence.', tags: ['NestJS', 'TypeScript', 'Redis', 'PostgreSQL', 'MongoDB'], github: 'https://github.com/Raj-nandan/incident-management-system', live: 'https://github.com/Raj-nandan/incident-management-system', image: imsImg, art: arts[4] },
  { name: 'docs-agent — SDLC Doc Generator', desc: 'CLI agent turning a project brief into a full SDLC doc set (BRD→QA). Ollama writes; Jev (OpenRouter) makes typed decisions with confidence thresholds; guardrails and audit log.', tags: ['Node.js', 'TypeScript', 'Ollama', 'OpenRouter', 'CLI'], github: 'https://github.com/Raj-nandan/docs-agent', live: 'https://github.com/Raj-nandan/docs-agent', image: docsAgentImg, art: arts[5] },
  { name: 'HealthCheck — API Observability Stack', desc: 'Observability pipeline simulating a chaotic API: chaos generator, Prometheus metrics, Loki logs, Grafana dashboards. Dockerized.', tags: ['Node.js', 'Prometheus', 'Loki', 'Grafana', 'Docker'], github: 'https://github.com/Raj-nandan/HealthCheck', live: 'https://github.com/Raj-nandan/HealthCheck', image: healthcheckImg, art: arts[6] },
  
  
  { name: 'Kube Playground — Interactive Kubernetes Lab', desc: 'Observable K8s lab: Fastify microservices, Istio mesh, HPA autoscaling, and in-cluster k6 load Jobs. Control API streams pod lifecycles, topology, and live metrics via SSE to a Next.js UI.', tags: ['Kubernetes', 'Fastify', 'Next.js', 'Istio', 'k6'], github: 'https://github.com/Raj-nandan/kube-playground', live: 'https://github.com/Raj-nandan/kube-playground', image: kubePlaygroundImg, art: arts[7] },
];

export default function ProjectsPage() {
  return (
    <Shell>
      <section className="reveal border-t px-5 py-9" style={{ borderColor: 'var(--line)' }}>
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[20px] font-semibold tracking-[-0.01em]">Projects</h2>
          
        </div>
        <p className="reveal mb-3.5 text-sm" style={{ color: 'var(--sub)' }}>
          All projects — repos on github.com/Raj-nandan.
        </p>
        <div className="flex flex-wrap gap-4">
          {projects.map((p) => (
            <article key={p.name} className="card">
              <div className="thumb">
                {p.image ? (
                  <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-fit" />
                ) : (
                  <>
                    <div className="thumb-art" style={{ background: p.art }} />
                    <span
                      className="absolute bottom-3 left-3 rounded-md border px-2 py-0.5 text-[11px]"
                      style={{ backgroundColor: 'var(--bg)', borderColor: 'var(--line)', fontFamily: "var(--font-sans)", color: 'var(--muted)' }}
                    >
                      [SCREENSHOT]
                    </span>
                  </>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-2.5 p-[18px]">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-semibold">{p.name}</h3>
                  
                </div>
                <p className="text-sm leading-[1.6]" style={{ color: 'var(--body)' }}>{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md border px-2 py-0.5 text-[11px]" style={{ backgroundColor: 'var(--soft)', borderColor: 'var(--line)', fontFamily: "var(--font-sans)", color: 'var(--body)' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-1.5">
                  <a className="lnk" href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                    <Github className="h-4 w-4" />
                  </a>
                  <a className="lnk" href={p.live} target="_blank" rel="noopener noreferrer" aria-label="Live site" title="Live">
                    <Globe className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Shell>
  );
}