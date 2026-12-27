import { noInteraction, TooltipIndex, TooltipInteractionState, TooltipState } from '../../tooltipSlice';
import { TooltipEventType } from '../../../util/types';
import { TooltipTrigger } from '../../../chart/types';

/**
 * @ensures axisClick: implies(tooltipEventType === 'axis' && trigger === 'click', result !== undefined && result.active === tooltipState.axisInteraction.click.active && result.index === tooltipState.axisInteraction.click.index && result.graphicalItemId === tooltipState.axisInteraction.click.graphicalItemId)
 * @ensures axisHover: implies(tooltipEventType === 'axis' && trigger !== 'click', result !== undefined && result.active === tooltipState.axisInteraction.hover.active && result.index === tooltipState.axisInteraction.hover.index && result.graphicalItemId === tooltipState.axisInteraction.hover.graphicalItemId)
 * @ensures itemClick: implies(tooltipEventType !== 'axis' && trigger === 'click', result !== undefined && result.active === tooltipState.itemInteraction.click.active && result.index === tooltipState.itemInteraction.click.index && result.graphicalItemId === tooltipState.itemInteraction.click.graphicalItemId)
 * @ensures itemHover: implies(tooltipEventType !== 'axis' && trigger !== 'click', result !== undefined && result.active === tooltipState.itemInteraction.hover.active && result.index === tooltipState.itemInteraction.hover.index && result.graphicalItemId === tooltipState.itemInteraction.hover.graphicalItemId)
 */
function chooseAppropriateMouseInteraction(
  tooltipState: TooltipState,
  tooltipEventType: TooltipEventType,
  trigger: TooltipTrigger,
): TooltipInteractionState | undefined {
  if (tooltipEventType === 'axis') {
    if (trigger === 'click') {
      return tooltipState.axisInteraction.click;
    }
    return tooltipState.axisInteraction.hover;
  }
  if (trigger === 'click') {
    return tooltipState.itemInteraction.click;
  }
  return tooltipState.itemInteraction.hover;
}

/**
 * @ensures result === (tooltipInteractionState.index !== null && tooltipInteractionState.index !== undefined)
 */
function hasBeenActivePreviously(tooltipInteractionState: TooltipInteractionState): boolean {
  return tooltipInteractionState.index != null;
}

export const combineTooltipInteractionState = (
  tooltipState: TooltipState,
  tooltipEventType: TooltipEventType | undefined,
  trigger: TooltipTrigger,
  defaultIndex: TooltipIndex | undefined,
): TooltipInteractionState => {
  if (tooltipEventType == null) {
    return noInteraction;
  }
  const appropriateMouseInteraction = chooseAppropriateMouseInteraction(tooltipState, tooltipEventType, trigger);

  if (appropriateMouseInteraction == null) {
    return noInteraction;
  }

  if (appropriateMouseInteraction.active) {
    return appropriateMouseInteraction;
  }

  if (tooltipState.keyboardInteraction.active) {
    return tooltipState.keyboardInteraction;
  }

  if (tooltipState.syncInteraction.active && tooltipState.syncInteraction.index != null) {
    return tooltipState.syncInteraction;
  }

  const activeFromProps = tooltipState.settings.active === true;

  if (hasBeenActivePreviously(appropriateMouseInteraction)) {
    if (activeFromProps) {
      return {
        ...appropriateMouseInteraction,
        active: true,
      };
    }
  } else if (defaultIndex != null) {
    return {
      active: true,
      coordinate: undefined,
      dataKey: undefined,
      index: defaultIndex,
      graphicalItemId: undefined,
    };
  }

  return {
    ...noInteraction,
    coordinate: appropriateMouseInteraction.coordinate,
  };
};
