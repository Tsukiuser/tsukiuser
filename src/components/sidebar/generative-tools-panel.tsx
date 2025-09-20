'use client';

import { useState, useTransition } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { getGeneratedPattern, getDesignSuggestions } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Wand2, Lightbulb } from 'lucide-react';

export function GenerativeToolsPanel() {
  const [prompt, setPrompt] = useState('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isPendingPattern, startTransitionPattern] = useTransition();
  const [isPendingSuggestions, startTransitionSuggestions] = useTransition();
  const { toast } = useToast();

  const handleGeneratePattern = () => {
    if (!prompt) return;
    startTransitionPattern(async () => {
      const result = await getGeneratedPattern(prompt);
      if ('error' in result) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      } else {
        setGeneratedImageUrl(result.imageUrl);
      }
    });
  };

  const handleGetSuggestions = () => {
    startTransitionSuggestions(async () => {
      const result = await getDesignSuggestions('A simple rotating cube');
      if ('error' in result) {
        toast({
          title: 'Error',
          description: result.error,
          variant: 'destructive',
        });
      } else {
        setSuggestions(result.suggestions);
      }
    });
  };

  return (
    <div className="p-4 space-y-6">
      <div className="space-y-3">
        <Label htmlFor="pattern-prompt">Generate Pattern from Prompt</Label>
        <div className="flex gap-2">
          <Input
            id="pattern-prompt"
            placeholder="e.g., abstract geometric shapes"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <Button onClick={handleGeneratePattern} disabled={isPendingPattern}>
            <Wand2 className="mr-2 h-4 w-4" />
            {isPendingPattern ? 'Generating...' : 'Generate'}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {generatedImageUrl && (
          <Image
            src={generatedImageUrl}
            alt="Generated pattern"
            width={150}
            height={150}
            className="rounded-md object-cover"
          />
        )}
        {PlaceHolderImages.map((img) => (
          <Image
            key={img.id}
            src={img.imageUrl}
            alt={img.description}
            width={150}
            height={150}
            className="rounded-md object-cover"
            data-ai-hint={img.imageHint}
          />
        ))}
      </div>
      <div className="space-y-3">
        <Label>AI Design Suggestions</Label>
        <Button
          variant="secondary"
          className="w-full"
          onClick={handleGetSuggestions}
          disabled={isPendingSuggestions}
        >
          <Lightbulb className="mr-2 h-4 w-4" />
          {isPendingSuggestions ? 'Getting suggestions...' : 'Suggest Variations'}
        </Button>
        {suggestions.length > 0 && (
          <ul className="text-sm list-disc pl-4 space-y-1 text-muted-foreground">
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
