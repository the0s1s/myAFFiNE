import { type BasicViewDataType, viewType } from '../../core/view/data-view.js';
import type { GalleryViewBaseData } from '../gallery/define.js';
import { GallerySingleView } from '../gallery/gallery-view-manager.js';

export const wallViewType = viewType('wall');

// Wall shares the gallery view's data shape; it only differs in its default
// layout mode (masonry columns instead of a uniform grid).
export type WallViewData = BasicViewDataType<
  typeof wallViewType.type,
  GalleryViewBaseData
>;

export const wallViewModel = wallViewType.createModel<WallViewData>({
  defaultName: 'Wall View',
  dataViewManager: GallerySingleView,
  defaultData: viewManager => {
    const columns = viewManager.dataSource.properties$.value;
    return {
      columns: columns.map(id => ({ id })),
      filter: {
        type: 'group',
        op: 'and',
        conditions: [],
      },
      header: {
        titleColumn: columns.find(
          id => viewManager.dataSource.propertyTypeGet(id) === 'title'
        ),
        iconColumn: 'type',
      },
      layoutMode: 'wall',
    };
  },
});
