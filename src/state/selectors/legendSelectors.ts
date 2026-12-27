import { createSelector } from 'reselect';
import sortBy from 'es-toolkit/compat/sortBy';
import type { RechartsRootState } from '../store';
import type { LegendSettings } from '../legendSlice';
import type { LegendPayload } from '../../component/DefaultLegendContent';
import type { Size } from '../../util/types';

/**
 * @ensures same: result.layout === state.legend.settings.layout && result.align === state.legend.settings.align && result.verticalAlign === state.legend.settings.verticalAlign && Object.is(result.offset, state.legend.settings.offset)
 */
export const selectLegendSettings = (state: RechartsRootState): LegendSettings => state.legend.settings;

/**
 * @ensures same: Object.is(result.width, state.legend.size.width) && Object.is(result.height, state.legend.size.height)
 */
export const selectLegendSize = (state: RechartsRootState): Size => state.legend.size;

const selectAllLegendPayload2DArray = (state: RechartsRootState): ReadonlyArray<ReadonlyArray<LegendPayload>> =>
  state.legend.payload;

export const selectLegendPayload: (state: RechartsRootState) => ReadonlyArray<LegendPayload> = createSelector(
  [selectAllLegendPayload2DArray, selectLegendSettings],
  (payloads, { itemSorter }) => {
    const flat = payloads.flat(1);
    return itemSorter ? sortBy(flat, itemSorter) : flat;
  },
);
