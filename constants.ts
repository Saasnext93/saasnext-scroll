
import { LevelData } from './types';

export const LEVELS: LevelData[] = [
  {
    id: 'spark',
    title: 'The Spark',
    description: 'Every great journey begins with a single, glowing idea amidst the darkness of the unknown.',
    color: 'from-purple-900/40 to-blue-900/40',
    image: 'https://images.unsplash.com/photo-1464802686167-b939a6910659?q=80&w=2000'
  },
  {
    id: 'block',
    title: 'The Fog of Doubt',
    description: 'Resistance arises. The creative block manifests as jagged peaks and heavy mists.',
    color: 'from-gray-900 to-indigo-950',
    image: 'https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?q=80&w=2000'
  },
  {
    id: 'flow',
    title: 'Ocean of Flow',
    description: 'The barrier breaks. Ideas rush forward like a tide, carrying you into the deep blue of execution.',
    color: 'from-blue-600/30 to-teal-900/40',
    image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?q=80&w=2000'
  },
  {
    id: 'mastery',
    title: 'The Golden City',
    description: 'A masterpiece is born. A monuments of persistence stands tall in the light of completion.',
    color: 'from-amber-600/30 to-orange-950/40',
    image: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2000'
  }
];

export const WORLD_WIDTH_VH = 500; // The total width of the horizontal world in VH units equivalent to scroll
