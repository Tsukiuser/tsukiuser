import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { GenerativeToolsPanel } from './generative-tools-panel';
import { EffectsPanel } from './effects-panel';
import { AnimationPanel } from './animation-panel';
import { PhysicsPanel } from './physics-panel';
import { AudioVizPanel } from './audio-viz-panel';
import { Logo } from '@/components/icons';

export function ControlPanel() {
  return (
    <div className="flex flex-col h-full">
      <div className="p-4 flex items-center gap-3 border-b border-border">
        <Logo className="h-6 w-6 text-primary" />
        <h2 className="text-lg font-semibold font-headline">Controls</h2>
      </div>
      <ScrollArea className="flex-1">
        <Accordion type="multiple" defaultValue={['generative-tools']} className="w-full">
          <AccordionItem value="generative-tools">
            <AccordionTrigger className="px-4">Generative Design</AccordionTrigger>
            <AccordionContent>
              <GenerativeToolsPanel />
            </AccordionContent>
          </AccordionItem>
          <Separator />
          <AccordionItem value="real-time-effects">
            <AccordionTrigger className="px-4">Real-time Effects</AccordionTrigger>
            <AccordionContent>
              <EffectsPanel />
            </AccordionContent>
          </AccordionItem>
          <Separator />
          <AccordionItem value="animation-sequencer">
            <AccordionTrigger className="px-4">Animation Sequencer</AccordionTrigger>
            <AccordionContent>
              <AnimationPanel />
            </AccordionContent>
          </AccordionItem>
          <Separator />
          <AccordionItem value="physics-engine">
            <AccordionTrigger className="px-4">Physics Engine</AccordionTrigger>
            <AccordionContent>
              <PhysicsPanel />
            </AccordionContent>
          </AccordionItem>
          <Separator />
          <AccordionItem value="audio-visualization">
            <AccordionTrigger className="px-4">Audio Visualization</AccordionTrigger>
            <AccordionContent>
              <AudioVizPanel />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>
    </div>
  );
}
