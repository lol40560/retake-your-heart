import type { StoryNode } from '../../types/game';
import { chapter1Nodes } from './chapter1';
import { chapter2Nodes } from './chapter2';
import { chapter3Nodes } from './chapter3';
import { chapter4Nodes } from './chapter4';
import { chapter5Nodes } from './chapter5';
import { endingNodes } from './endings';

export const ALL_STORY_NODES: StoryNode[] = [
  ...chapter1Nodes,
  ...chapter2Nodes,
  ...chapter3Nodes,
  ...chapter4Nodes,
  ...chapter5Nodes,
  ...endingNodes,
];

export const STORY_NODE_MAP: Record<string, StoryNode> = ALL_STORY_NODES.reduce(
  (acc, node) => {
    acc[node.id] = node;
    return acc;
  },
  {} as Record<string, StoryNode>
);

export const INITIAL_NODE_ID = 'ch1_intro_01';
