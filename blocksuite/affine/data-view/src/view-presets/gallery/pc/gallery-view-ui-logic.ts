import type { InsertToPosition } from '@blocksuite/affine-shared/utils';
import { css } from '@emotion/css';
import { html, nothing, type TemplateResult } from 'lit';
import { repeat } from 'lit/directives/repeat.js';

import {
  createUniComponentFromWebComponent,
  renderUniLit,
} from '../../../core/index.js';
import {
  DataViewUIBase,
  DataViewUILogicBase,
} from '../../../core/view/data-view-base.js';
import type { GallerySingleView } from '../gallery-view-manager.js';

export class GalleryViewUILogic extends DataViewUILogicBase<GallerySingleView> {
  ui?: GalleryViewUI;

  private get readonly() {
    return this.view.readonly$.value;
  }

  clearSelection = () => {
    this.setSelection(undefined);
  };

  addRow = (position: InsertToPosition) => {
    if (this.readonly) {
      return;
    }
    const rowId = this.view.addCard(position);
    if (rowId) {
      this.root.openDetailPanel({
        view: this.view,
        rowId,
      });
    }
    this.ui?.requestUpdate();
    return rowId;
  };

  openCard = (rowId: string) => {
    this.root.openDetailPanel({
      view: this.view,
      rowId,
    });
  };

  focusFirstCell = () => {};

  showIndicator = () => false;

  hideIndicator = () => {};

  moveTo = () => {};

  renderer = createUniComponentFromWebComponent(GalleryViewUI);
}

export class GalleryViewUI extends DataViewUIBase<GalleryViewUILogic> {
  override connectedCallback(): void {
    super.connectedCallback();
    this.logic.ui = this;
    this.classList.add(galleryViewStyle);
    this.dataset['testid'] = 'dv-gallery-view';
  }

  override disconnectedCallback(): void {
    if (this.logic.ui === this) {
      this.logic.ui = undefined;
    }
    super.disconnectedCallback();
  }

  private renderCardCell(
    rowId: string,
    propertyId: string,
    name: string
  ): TemplateResult | typeof nothing {
    const value = this.logic.view.cellGetOrCreate(rowId, propertyId)
      .stringValue$.value;
    if (!value) {
      return nothing;
    }
    return html`<div class="${galleryCardCellStyle}">
      <span class="${galleryCardCellNameStyle}">${name}</span>
      <span class="${galleryCardCellValueStyle}">${value}</span>
    </div>`;
  }

  private renderCard(rowId: string): TemplateResult {
    const view = this.logic.view;
    const titleColumn = view.getHeaderTitle();
    const titleText = titleColumn
      ? (view.cellGetOrCreate(rowId, titleColumn.id).stringValue$.value ?? '')
      : '';
    const cellProperties = view.detailProperties$.value
      .filter(property => property.id !== titleColumn?.id)
      .slice(0, 4);
    return html`
      <div
        class="${galleryCardStyle}"
        data-testid="dv-gallery-card"
        @click="${() => this.logic.openCard(rowId)}"
      >
        <div class="${galleryCardTitleStyle}">${titleText || 'Untitled'}</div>
        ${cellProperties.map(property =>
          this.renderCardCell(rowId, property.id, property.name$.value)
        )}
      </div>
    `;
  }

  override render(): TemplateResult {
    const view = this.logic.view;
    const rows = view.rows$.value;
    const layoutMode = view.data$.value?.layoutMode ?? 'gallery';
    const containerClass =
      layoutMode === 'wall' ? galleryWallStyle : galleryGridStyle;
    return html`
      ${this.logic.headerWidget
        ? renderUniLit(this.logic.headerWidget, {
            dataViewLogic: this.logic,
          })
        : nothing}
      <div class="${containerClass}">
        ${repeat(
          rows,
          row => row.rowId,
          row => this.renderCard(row.rowId)
        )}
      </div>
    `;
  }
}

const galleryViewStyle = css({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
});

const galleryGridStyle = css({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
  gap: '16px',
  padding: '4px',
});

const galleryWallStyle = css({
  columnWidth: '220px',
  columnGap: '16px',
  padding: '4px',
  '& > *': {
    breakInside: 'avoid',
    marginBottom: '16px',
    display: 'inline-block',
    width: '100%',
  },
});

const galleryCardStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
  border: '1px solid var(--affine-border-color)',
  borderRadius: '8px',
  padding: '12px',
  cursor: 'pointer',
  backgroundColor: 'var(--affine-background-primary-color)',
  boxShadow: '0px 2px 3px 0px rgba(0, 0, 0, 0.05)',
  transition: 'background-color 100ms ease-in-out',
  '&:hover': {
    backgroundColor: 'var(--affine-hover-color)',
  },
});

const galleryCardTitleStyle = css({
  fontSize: 'var(--affine-font-sm)',
  fontWeight: 600,
  color: 'var(--affine-text-primary-color)',
  wordBreak: 'break-word',
});

const galleryCardCellStyle = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
});

const galleryCardCellNameStyle = css({
  fontSize: 'var(--affine-font-xs)',
  color: 'var(--affine-text-secondary-color)',
});

const galleryCardCellValueStyle = css({
  fontSize: 'var(--affine-font-xs)',
  color: 'var(--affine-text-primary-color)',
  wordBreak: 'break-word',
});

declare global {
  interface HTMLElementTagNameMap {
    'affine-data-view-gallery': GalleryViewUI;
  }
}
