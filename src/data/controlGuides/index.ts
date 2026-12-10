import { inputGuides } from './input.ts';
import { layoutGuides } from './layout.ts';
import { navigationGuides } from './navigation.ts';
import { feedbackGuides } from './feedback.ts';
import { visualGuides } from './visuals.ts';
import { platformGuides, xamlGuides } from './platform.ts';
import type { GuideGroup } from './types.ts';

export const controlGuides: GuideGroup = {
  ...inputGuides,
  ...layoutGuides,
  ...navigationGuides,
  ...feedbackGuides,
  ...visualGuides,
  ...platformGuides,
  ...xamlGuides,
};
