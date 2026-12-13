'use client';

import { useState } from 'react';
import { SlidersHorizontal, Sparkles } from 'lucide-react';
import { HeroBenchmarkSlider } from '@/components/HeroBenchmarkSlider';
import { StackRecommenderWidget } from '@/components/StackRecommenderWidget';

const TABS = [
  { id: 'costs', label: 'Compare costs', icon: SlidersHorizontal, panel: HeroBenchmarkSlider },
  { id: 'stack', label: 'Find my stack', icon: Sparkles, panel: StackRecommenderWidget },
];

export function WorkloadTabs() {
  const [active, setActive] = useState(TABS[0].id);

  return (
    <div className="mt-8">
      <div className="mx-auto flex w-fit gap-1 rounded-full border border-[#E4DFD9] bg-[#F7F5F2] p-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-[14px] font-semibold transition-colors ${
              active === tab.id ? 'bg-[#201515] text-white' : 'text-[#36302E] hover:text-[#FF4F00]'
            }`}
          >
            <tab.icon className="h-4 w-4" aria-hidden="true" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Both panels stay mounted so switching tabs keeps what you entered. */}
      {TABS.map((tab) => (
        <div key={tab.id} hidden={active !== tab.id} className="mx-auto mt-6 max-w-5xl">
          <tab.panel />
        </div>
      ))}
    </div>
  );
}
