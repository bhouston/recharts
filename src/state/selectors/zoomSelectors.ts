import { RechartsRootState } from '../store';
import { AxisViewport, isFullViewport } from '../../util/zoom/viewport';
import { ZoomDimension, ZoomState } from '../zoomSlice';

/**
 * Selects the whole zoom state. Defaults to the full viewport on both dimensions.
 * @ensures x: Object.is(result.x.startRatio, state.zoom.x.startRatio) && Object.is(result.x.endRatio, state.zoom.x.endRatio)
 * @ensures y: Object.is(result.y.startRatio, state.zoom.y.startRatio) && Object.is(result.y.endRatio, state.zoom.y.endRatio)
 */
export const selectZoom = (state: RechartsRootState): ZoomState => state.zoom;

/**
 * Selects the current viewport for a single dimension.
 */
export const selectAxisViewport = (state: RechartsRootState, dimension: ZoomDimension): AxisViewport =>
  state.zoom[dimension];

/**
 * Returns `true` when the chart is zoomed on either dimension, `false` when fully zoomed out.
 * Useful as a cheap gate before doing any zoom-related work.
 * @ensures full: implies(state.zoom.x.startRatio === 0 && state.zoom.x.endRatio === 1 && state.zoom.y.startRatio === 0 && state.zoom.y.endRatio === 1, !result)
 * @ensures zoomed: implies(state.zoom.x.startRatio >= 0.001 || state.zoom.x.endRatio <= 0.999 || state.zoom.y.startRatio >= 0.001 || state.zoom.y.endRatio <= 0.999, result)
 */
export const selectIsZoomed = (state: RechartsRootState): boolean =>
  !isFullViewport(state.zoom.x) || !isFullViewport(state.zoom.y);

/**
 * The chart-level zoom limits registered by the chart's zoom setup (`<ZoomAndPan />` / the `zoom`
 * prop), or `null` when none registered. Window editors (Brush zoom mode, Minimap) fall back to
 * these when they get no explicit `minZoom`/`maxZoom` props.
 */
export const selectSharedZoomLimits = (state: RechartsRootState) => state.zoomSettings.limits;

/**
 * @ensures result === state.zoomSettings.axis
 */
export const selectSharedZoomAxis = (state: RechartsRootState) => state.zoomSettings.axis;
