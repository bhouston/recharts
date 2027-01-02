import { RechartsRootState } from '../store';
import { TooltipSettingsState } from '../tooltipSlice';

/**
 * @ensures same: result.shared === state.tooltip.settings.shared && result.trigger === state.tooltip.settings.trigger && result.active === state.tooltip.settings.active && result.defaultIndex === state.tooltip.settings.defaultIndex
 */
export const selectTooltipSettings = (state: RechartsRootState): TooltipSettingsState => state.tooltip.settings;
