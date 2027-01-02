import { createSelector } from 'reselect';
import { RechartsRootState } from '../store';
import { selectChartOffsetInternal } from './selectChartOffsetInternal';
import { selectMargin } from './containerSelectors';
import { isNumber } from '../../util/DataUtils';
import { BrushSettings } from '../brushSlice';

/**
 * @ensures box: Object.is(result.x, state.brush.x) && Object.is(result.y, state.brush.y) && Object.is(result.width, state.brush.width) && Object.is(result.height, state.brush.height)
 * @ensures padding: Object.is(result.padding.top, state.brush.padding.top) && Object.is(result.padding.right, state.brush.padding.right) && Object.is(result.padding.bottom, state.brush.padding.bottom) && Object.is(result.padding.left, state.brush.padding.left)
 */
export const selectBrushSettings = (state: RechartsRootState): BrushSettings => state.brush;

export type BrushDimensions = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export const selectBrushDimensions: (state: RechartsRootState) => BrushDimensions = createSelector(
  [selectBrushSettings, selectChartOffsetInternal, selectMargin],
  (brushSettings, offset, margin): BrushDimensions => ({
    height: brushSettings.height,
    x: isNumber(brushSettings.x) ? brushSettings.x as number : offset.left,
    y: isNumber(brushSettings.y)
      ? brushSettings.y as number
      : offset.top + offset.height + offset.brushBottom - (margin?.bottom || 0),
    width: isNumber(brushSettings.width) ? brushSettings.width as number : offset.width,
  }),
);
