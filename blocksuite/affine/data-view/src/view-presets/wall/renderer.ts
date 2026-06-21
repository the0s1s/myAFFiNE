// Wall reuses the gallery PC component, so make sure its custom element is
// registered even when the wall renderer is loaded on its own.
import '../gallery/pc/effect.js';

import { createIcon } from '../../core/utils/uni-icon.js';
import type { DataViewUILogicBaseConstructor } from '../../core/view/data-view-base.js';
import { GalleryViewUILogic } from '../gallery/pc/gallery-view-ui-logic.js';
import { wallViewModel } from './define.js';

export const wallViewMeta = wallViewModel.createMeta({
  icon: createIcon('LayoutIcon'),
  pcLogic: () =>
    GalleryViewUILogic as unknown as DataViewUILogicBaseConstructor,
});
