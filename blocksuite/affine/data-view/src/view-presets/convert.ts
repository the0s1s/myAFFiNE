import { createViewConvert } from '../core/view/convert.js';
import { calendarViewModel } from './calendar/index.js';
import { galleryViewModel } from './gallery/index.js';
import { kanbanViewModel } from './kanban/index.js';
import { tableViewModel } from './table/index.js';
import { wallViewModel } from './wall/index.js';

const headerToCalendarCard = (header?: { titleColumn?: string }) => ({
  titleColumnId: header?.titleColumn,
  visiblePropertyIds: [],
});

const calendarCardToHeader = (card?: { titleColumnId?: string }) => ({
  titleColumn: card?.titleColumnId,
});

export const viewConverts = [
  createViewConvert(tableViewModel, kanbanViewModel, data => ({
    filter: data.filter,
    header: data.header,
  })),
  createViewConvert(kanbanViewModel, tableViewModel, data => ({
    filter: data.filter,
    header: data.header,
    groupBy: data.groupBy,
  })),
  createViewConvert(tableViewModel, calendarViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    card: headerToCalendarCard(data.header),
  })),
  createViewConvert(kanbanViewModel, calendarViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    card: headerToCalendarCard(data.header),
  })),
  createViewConvert(calendarViewModel, tableViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: calendarCardToHeader(data.card),
  })),
  createViewConvert(calendarViewModel, kanbanViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: calendarCardToHeader(data.card),
  })),
  createViewConvert(tableViewModel, galleryViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
    layoutMode: 'gallery' as const,
  })),
  createViewConvert(kanbanViewModel, galleryViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
    layoutMode: 'gallery' as const,
  })),
  createViewConvert(galleryViewModel, tableViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
  })),
  createViewConvert(galleryViewModel, kanbanViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
  })),
  createViewConvert(tableViewModel, wallViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
    layoutMode: 'wall' as const,
  })),
  createViewConvert(kanbanViewModel, wallViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
    layoutMode: 'wall' as const,
  })),
  createViewConvert(wallViewModel, tableViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
  })),
  createViewConvert(wallViewModel, kanbanViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
  })),
  createViewConvert(galleryViewModel, wallViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
    layoutMode: 'wall' as const,
  })),
  createViewConvert(wallViewModel, galleryViewModel, data => ({
    filter: data.filter,
    sort: data.sort,
    header: data.header,
    layoutMode: 'gallery' as const,
  })),
];
