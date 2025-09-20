import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';

export function EffectsPanel() {
  return (
    <div className="p-4 space-y-4">
      <div className="space-y-2">
        <Label>Bloom</Label>
        <Slider defaultValue={[0.5]} max={1} step={0.1} />
      </div>
      <div className="space-y-2">
        <Label>Chromatic Aberration</Label>
        <Slider defaultValue={[0.2]} max={1} step={0.1} />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="vignette-switch">Vignette</Label>
        <Switch id="vignette-switch" />
      </div>
      <div className="flex items-center justify-between">
        <Label htmlFor="pixelation-switch">Pixelation</Label>
        <Switch id="pixelation-switch" />
      </div>
    </div>
  );
}
