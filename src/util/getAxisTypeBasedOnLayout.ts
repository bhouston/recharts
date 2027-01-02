import { AxisDomainTypeInput, AxisType, EvaluatedAxisDomainType, LayoutType } from './types';
import { isCategoricalAxis } from './ChartUtils';

/**
 * This function evaluates the "auto" axis domain type based on the chart layout and axis type.
 * It outputs a definitive axis domain type that can be used for further processing.
 * @ensures explicit: implies(axisDomainType !== 'auto', result === axisDomainType)
 * @ensures unknown: implies(axisDomainType === 'auto' && layout === undefined, result === undefined)
 * @ensures auto: implies(axisDomainType === 'auto' && layout === 'horizontal', result === (axisType === 'xAxis' ? 'category' : 'number'))
 */
export function getAxisTypeBasedOnLayout(
  layout: LayoutType | undefined,
  axisType: AxisType,
  axisDomainType: AxisDomainTypeInput,
): EvaluatedAxisDomainType | undefined {
  if (axisDomainType !== 'auto') {
    return axisDomainType;
  }
  if (layout == null) {
    return undefined;
  }
  return isCategoricalAxis(layout, axisType) ? 'category' : 'number';
}
