import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, Square, Plus } from 'lucide-react';

export function AnimationPanel() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center gap-2">
        <Button size="icon" variant="outline">
          <Play className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline">
          <Pause className="h-4 w-4" />
        </Button>
        <Button size="icon" variant="outline">
          <Square className="h-4 w-4" />
        </Button>
      </div>
      <div className="space-y-2">
        <Label>Timeline</Label>
        <Slider defaultValue={[25]} max={100} step={1} />
      </div>
      <Button variant="secondary" className="w-full">
        <Plus className="mr-2 h-4 w-4" /> Add Keyframe
      </Button>
    </div>
  );
}
