import { RechartsRootState } from '../store';
import { TooltipEventType } from '../../util/types';
import { useAppSelector } from '../hooks';
import { SharedTooltipSettings } from '../tooltipSlice';

/**
 * @ensures result === state.options.defaultTooltipEventType
 */
export const selectDefaultTooltipEventType = (state: RechartsRootState): TooltipEventType =>
  state.options.defaultTooltipEventType;
/**
 * @ensures missing: (result === undefined) === (state.options.validateTooltipEventTypes === undefined)
 */
export const selectValidateTooltipEventTypes = (
  state: RechartsRootState,
): ReadonlyArray<TooltipEventType> | undefined => state.options.validateTooltipEventTypes;

/**
 * @ensures unset: implies(shared === undefined || validateTooltipEventTypes === undefined, result === defaultTooltipEventType)
 * @ensures axis: implies(shared === true && validateTooltipEventTypes !== undefined, result === (validateTooltipEventTypes.includes('axis') ? 'axis' : defaultTooltipEventType))
 * @ensures item: implies(shared === false && validateTooltipEventTypes !== undefined, result === (validateTooltipEventTypes.includes('item') ? 'item' : defaultTooltipEventType))
 */
export function combineTooltipEventType(
  shared: SharedTooltipSettings,
  defaultTooltipEventType: TooltipEventType,
  validateTooltipEventTypes: ReadonlyArray<TooltipEventType> | undefined,
): TooltipEventType {
  if (shared == null) {
    return defaultTooltipEventType;
  }
  const eventType = shared ? 'axis' : 'item';
  if (validateTooltipEventTypes == null) {
    return defaultTooltipEventType;
  }
  return validateTooltipEventTypes.includes(eventType) ? eventType : defaultTooltipEventType;
}

/**
 * @ensures unset: implies(shared === undefined || state.options.validateTooltipEventTypes === undefined, result === state.options.defaultTooltipEventType)
 */
export function selectTooltipEventType(state: RechartsRootState, shared: SharedTooltipSettings): TooltipEventType {
  const defaultTooltipEventType = selectDefaultTooltipEventType(state);
  const validateTooltipEventTypes = selectValidateTooltipEventTypes(state);
  return combineTooltipEventType(shared, defaultTooltipEventType, validateTooltipEventTypes);
}

export function useTooltipEventType(shared: SharedTooltipSettings): TooltipEventType | undefined {
  return useAppSelector(state => selectTooltipEventType(state, shared));
}
