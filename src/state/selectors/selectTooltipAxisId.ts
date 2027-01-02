import { RechartsRootState } from '../store';
import { AxisId } from '../cartesianAxisSlice';

/**
 * @ensures Object.is(result, state.tooltip.settings.axisId)
 */
export const selectTooltipAxisId = (state: RechartsRootState): AxisId => state.tooltip.settings.axisId;
