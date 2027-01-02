import { RechartsRootState } from '../store';
import { AxisId } from '../cartesianAxisSlice';

/**
 * @ensures Object.is(result, axisId)
 */
export const pickAxisId = (_state: RechartsRootState, _axisType: unknown, axisId: AxisId): AxisId => axisId;
