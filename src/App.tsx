import { useEffect, useState, type ReactNode } from 'react';

import { cn } from '@site/src/utils/twUtils';

import BrainAnimation from './animations/BrainAnimation';
import HomepageHeroVisual from './animations/HomepageHeroVisual';
import HomepageRightAnimation from './animations/HomepageRight';
import HowAnimation from './animations/HowAnimation';
import IndexFeatureEtlAnimation from './animations/IndexFeatureEtlAnimation';
import IndexFeatureHybridSearchAnimation from './animations/IndexFeatureHybridSearchAnimation';
import IndexFeatureUnifiedAgentAnimation from './animations/IndexFeatureUnifiedAgentAnimation';
import IndexHeroBgAnimation from './animations/IndexHeroBgAnimation';
import IndexSolutionEquityInvestmentResearchAnimation from './animations/IndexSolutionEquityInvestmentResearchAnimation';
import IndexSolutionLegalPrecedentAnalysisAnimation from './animations/IndexSolutionLegalPrecedentAnalysisAnimation';
import IndexSolutionManufacturingMaintenanceSupportAnimation from './animations/IndexSolutionManufacturingMaintenanceSupportAnimation';
import KnowledgeCompilationAnimation from './animations/KnowledgeCompilationAnimation';
import ThreadsBackground from './animations/ThreadsBackground';

const PRIMARY_COLOR: [number, number, number] = [0, 0.745, 0.706];

function Card({
  title,
  description,
  children,
  className,
  wide = false,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <article
      className={cn(
        'flex flex-col rounded-xl border border-component bg-standard p-5 shadow-sm',
        wide && 'lg:col-span-2',
        className,
      )}
    >
      <header className="mb-3">
        <h2 className="m-0 text-lg font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm text-secondary">{description}</p>}
      </header>
      <div className="flex flex-1 items-center justify-center">{children}</div>
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="min-h-screen px-6 py-10 lg:px-12">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="m-0 text-2xl font-bold">SVG Animations Gallery</h1>
          <p className="mt-1 text-sm text-secondary">
            Animated SVG compositions migrated from the RAGFlow docs homepage.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          className="cursor-pointer rounded-md border border-component px-4 py-2 text-sm hover:bg-hover-overlay"
        >
          {theme === 'light' ? 'Switch to Dark' : 'Switch to Light'}
        </button>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card
          title="Hero Background"
          description="IndexHeroBgAnimation — drifting starfield with glowing grid."
          wide
        >
          <div className="relative isolate h-[360px] w-full overflow-hidden rounded-lg bg-standard">
            <IndexHeroBgAnimation />
          </div>
        </Card>

        <Card
          title="Homepage Hero Visual"
          description="HomepageHeroVisual — animated SVG hero illustration."
          wide
        >
          <HomepageHeroVisual className="w-full max-w-[780px]" />
        </Card>

        <Card
          title="Knowledge Compilation"
          description="KnowledgeCompilationAnimation — continuous knowledge compilation pipeline."
          wide
        >
          <KnowledgeCompilationAnimation className="aspect-video w-full max-h-[420px]" />
        </Card>

        <Card
          title="ETL for AI Data"
          description="IndexFeatureEtlAnimation — ingestion, parsing and indexing flow."
        >
          <IndexFeatureEtlAnimation className="aspect-video w-full max-h-[300px]" />
        </Card>

        <Card
          title="High-Precision Hybrid Search"
          description="IndexFeatureHybridSearchAnimation — vector, full-text and tensor retrieval."
        >
          <IndexFeatureHybridSearchAnimation className="aspect-video w-full max-h-[300px]" />
        </Card>

        <Card
          title="Unified AI Agent Orchestration"
          description="IndexFeatureUnifiedAgentAnimation — RAG, tools and MCPs orchestrated by an agent."
        >
          <IndexFeatureUnifiedAgentAnimation className="aspect-video w-full max-h-[300px]" />
        </Card>

        <Card
          title="Homepage Right Flow"
          description="HomepageRight — sources compiled into an agent-native database."
        >
          <HomepageRightAnimation />
        </Card>

        <Card
          title="How It Works"
          description="HowAnimation — document parsing pipeline with traveling pulses."
        >
          <HowAnimation className="aspect-video w-full max-h-[340px]" />
        </Card>

        <Card
          title="Equity Investment Research"
          description="IndexSolutionEquityInvestmentResearchAnimation — multi-agent research workflow."
          wide
        >
          <IndexSolutionEquityInvestmentResearchAnimation className="aspect-video w-full max-h-[460px]" />
        </Card>

        <Card
          title="Legal Precedent Analysis"
          description="IndexSolutionLegalPrecedentAnalysisAnimation — structured precedent analysis."
          wide
        >
          <IndexSolutionLegalPrecedentAnalysisAnimation className="aspect-video w-full max-h-[460px]" />
        </Card>

        <Card
          title="Manufacturing Maintenance Support"
          description="IndexSolutionManufacturingMaintenanceSupportAnimation — maintenance guidance workflow."
          wide
        >
          <IndexSolutionManufacturingMaintenanceSupportAnimation className="aspect-video w-full max-h-[460px]" />
        </Card>

        <Card
          title="Brain Animation"
          description="BrainAnimation — rotating CSS 3D cube over a bouncing isometric stack."
        >
          <div className="h-[520px] w-full max-w-[320px]">
            <BrainAnimation className="size-full" />
          </div>
        </Card>

        <Card
          title="Threads Background"
          description="ThreadsBackground — WebGL animated thread lines."
        >
          <div className="relative h-[320px] w-full overflow-hidden rounded-lg">
            <ThreadsBackground
              color={PRIMARY_COLOR}
              amplitude={0.8}
              distance={0}
              fixedLeftEdge={false}
              className="absolute inset-0 size-full opacity-90"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}