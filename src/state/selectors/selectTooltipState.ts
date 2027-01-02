import { RechartsRootState } from '../store';
import { TooltipState } from '../tooltipSlice';

/**
 * @ensures settings: result.settings.shared === state.tooltip.settings.shared && result.settings.trigger === state.tooltip.settings.trigger && result.settings.active === state.tooltip.settings.active && result.settings.defaultIndex === state.tooltip.settings.defaultIndex
 * @ensures axisClick: result.axisInteraction.click.active === state.tooltip.axisInteraction.click.active && result.axisInteraction.click.index === state.tooltip.axisInteraction.click.index && result.axisInteraction.click.graphicalItemId === state.tooltip.axisInteraction.click.graphicalItemId
 * @ensures axisHover: result.axisInteraction.hover.active === state.tooltip.axisInteraction.hover.active && result.axisInteraction.hover.index === state.tooltip.axisInteraction.hover.index && result.axisInteraction.hover.graphicalItemId === state.tooltip.axisInteraction.hover.graphicalItemId
 * @ensures itemClick: result.itemInteraction.click.active === state.tooltip.itemInteraction.click.active && result.itemInteraction.click.index === state.tooltip.itemInteraction.click.index && result.itemInteraction.click.graphicalItemId === state.tooltip.itemInteraction.click.graphicalItemId
 * @ensures itemHover: result.itemInteraction.hover.active === state.tooltip.itemInteraction.hover.active && result.itemInteraction.hover.index === state.tooltip.itemInteraction.hover.index && result.itemInteraction.hover.graphicalItemId === state.tooltip.itemInteraction.hover.graphicalItemId
 * @ensures keyboard: result.keyboardInteraction.active === state.tooltip.keyboardInteraction.active && result.keyboardInteraction.index === state.tooltip.keyboardInteraction.index && result.keyboardInteraction.graphicalItemId === state.tooltip.keyboardInteraction.graphicalItemId
 */
export const selectTooltipState = (state: RechartsRootState): TooltipState => state.tooltip;
