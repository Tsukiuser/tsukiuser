import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Mic } from 'lucide-react';

export function AudioVizPanel() {
  return (
    <div className="p-4 space-y-4">
      <Button variant="secondary" className="w-full">
        <Mic className="mr-2 h-4 w-4" /> Use Microphone Input
      </Button>
      <div className="space-y-2">
        <Label>Sensitivity</Label>
        <Slider defaultValue={[50]} max={100} step={1} />
      </div>
      <div className="space-y-2">
        <Label>Bass Response</Label>
        <Slider defaultValue={[75]} max={100} step={1} />
      </div>
      <div className="space-y-2">
        <Label>Treble Response</Label>
        <Slider defaultValue={[60]} max={100} step={1} />
      </div>
    </div>
  );
}
