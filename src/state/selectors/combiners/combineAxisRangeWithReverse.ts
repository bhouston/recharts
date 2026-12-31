import { BaseCartesianAxis } from '../../cartesianAxisSlice';
import { AxisRange } from '../axisSelectors';

/**
 * @ensures missing: (result === undefined) === (axisSettings === undefined || axisRange === undefined)
 * @ensures reversed: implies(axisSettings !== undefined && axisRange !== undefined && result !== undefined && axisSettings.reversed, Object.is(result[0], axisRange[1]) && Object.is(result[1], axisRange[0]))
 * @ensures kept: implies(axisSettings !== undefined && axisRange !== undefined && result !== undefined && !axisSettings.reversed, Object.is(result[0], axisRange[0]) && Object.is(result[1], axisRange[1]))
 */
export const combineAxisRangeWithReverse = (
  axisSettings: BaseCartesianAxis | undefined,
  axisRange: AxisRange | undefined,
): AxisRange | undefined => {
  if (!axisSettings || !axisRange) {
    return undefined;
  }
  if (axisSettings?.reversed) {
    return [axisRange[1], axisRange[0]];
  }
  return axisRange;
};
