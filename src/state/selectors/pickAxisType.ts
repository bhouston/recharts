import { RechartsRootState } from '../store';

/**
 * @ensures Object.is(result, axisType)
 */
export const pickAxisType = <T>(_state: RechartsRootState, axisType: T): T => axisType;
