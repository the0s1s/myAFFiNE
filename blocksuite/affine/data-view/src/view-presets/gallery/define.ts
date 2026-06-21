import type { FilterGroup } from '../../core/filter/types.js';
import type { Sort } from '../../core/sort/types.js';
import { type BasicViewDataType, viewType } from '../../core/view/data-view.js';
import { GallerySingleView } from './gallery-view-manager.js';

export const galleryViewType = viewType('gallery');

export type GalleryLayoutMode = 'gallery' | 'wall';

export type GalleryViewColumn = {
  id: string;
  hide?: boolean;
};

export type GalleryViewBaseData = {
  columns: GalleryViewColumn[];
  filter: FilterGroup;
  sort?: Sort;
  header: {
    titleColumn?: string;
    iconColumn?: string;
    coverColumn?: string;
  };
  layoutMode: GalleryLayoutMode;
};

export type GalleryViewData = BasicViewDataType<
  typeof galleryViewType.type,
  GalleryViewBaseData
>;

export const galleryViewModel = galleryViewType.createModel<GalleryViewData>({
  defaultName: 'Gallery View',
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
      layoutMode: 'gallery',
    };
  },
});
