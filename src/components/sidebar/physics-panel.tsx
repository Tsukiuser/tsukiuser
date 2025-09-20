import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';

export function PhysicsPanel() {
  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <Label htmlFor="physics-switch">Enable Physics</Label>
        <Switch id="physics-switch" />
      </div>
      <div className="space-y-2">
        <Label>Gravity</Label>
        <Slider defaultValue={[9.8]} max={20} step={0.1} />
      </div>
      <div className="space-y-2">
        <Label>Friction</Label>
        <Slider defaultValue={[0.5]} max={1} step={0.05} />
      </div>
      <div className="space-y-2">
        <Label>Bounciness</Label>
        <Slider defaultValue={[0.7]} max={1} step={0.05} />
      </div>
    </div>
  );
}
