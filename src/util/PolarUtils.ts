import type { float64 } from '@verifyscript/core';
import { ChartOffsetInternal, RelativePointer, Coordinate, PolarViewBoxRequired, RangeObj } from './types';

export const RADIAN = Math.PI / 180;

/**
 * @ensures zero: implies(angle === 0, result === 0)
 * @ensures half: implies(angle === 180, result === Math.PI)
 * @ensures sign: implies(angle >= 0, result >= 0)
 * @ensures finite: implies(Math.abs(angle) <= 1000000, Number.isFinite(result))
 */
export const degreeToRadian = (angle: float64) => (angle * Math.PI) / 180;

/**
 * @ensures zero: implies(angleInRadian === 0, result === 0)
 * @ensures half: implies(angleInRadian === Math.PI, result === 180)
 * @ensures sign: implies(angleInRadian >= 0, result >= 0)
 */
export const radianToDegree = (angleInRadian: float64) => (angleInRadian * 180) / Math.PI;

/**
 * @requires Number.isFinite(angle)
 * @ensures center: implies(radius === 0 && cx > 0 && cy > 0, result.x === cx && result.y === cy)
 */
export const polarToCartesian = (cx: number, cy: number, radius: number, angle: number): Coordinate => ({
  x: cx + Math.cos(-RADIAN * angle) * radius,
  y: cy + Math.sin(-RADIAN * angle) * radius,
});

/**
 * @ensures positive: result >= 0 || Number.isNaN(result)
 */
export const getMaxRadius = (
  width: number,
  height: number,
  offset: ChartOffsetInternal = {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: 0,
    height: 0,
    brushBottom: 0,
  },
) =>
  Math.min(
    Math.abs(width - (offset.left || 0) - (offset.right || 0)),
    Math.abs(height - (offset.top || 0) - (offset.bottom || 0)),
  ) / 2;

/**
 * @ensures positive: result >= 0 || Number.isNaN(result)
 */
const distanceBetweenPoints = (point: Coordinate, anotherPoint: Coordinate) => {
  const { x: x1, y: y1 } = point;
  const { x: x2, y: y2 } = anotherPoint;

  return Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2);
};

const getAngleOfPoint = ({ x, y }: Coordinate, { cx, cy }: PolarViewBoxRequired) => {
  const radius = distanceBetweenPoints({ x, y }, { x: cx, y: cy });

  if (radius <= 0) {
    return { radius, angle: 0 };
  }

  const cos = (x - cx) / radius;
  let angleInRadian = Math.acos(cos);

  if (y > cy) {
    angleInRadian = 2 * Math.PI - angleInRadian;
  }

  return { radius, angle: radianToDegree(angleInRadian), angleInRadian };
};

/**
 * @ensures start: Object.is(result.startAngle, startAngle - Math.min(Math.floor(startAngle / 360), Math.floor(endAngle / 360)) * 360)
 * @ensures end: Object.is(result.endAngle, endAngle - Math.min(Math.floor(startAngle / 360), Math.floor(endAngle / 360)) * 360)
 */
const formatAngleOfSector = ({
  startAngle,
  endAngle,
}: PolarViewBoxRequired): { readonly startAngle: float64; readonly endAngle: float64 } => {
  const startCnt = Math.floor(startAngle / 360);
  const endCnt = Math.floor(endAngle / 360);
  const min = Math.min(startCnt, endCnt);

  return {
    startAngle: startAngle - min * 360,
    endAngle: endAngle - min * 360,
  };
};

/**
 * @ensures turns: Object.is(result, angle + Math.min(Math.floor(startAngle / 360), Math.floor(endAngle / 360)) * 360)
 */
const reverseFormatAngleOfSector = (angle: float64, { startAngle, endAngle }: PolarViewBoxRequired): float64 => {
  const startCnt = Math.floor(startAngle / 360);
  const endCnt = Math.floor(endAngle / 360);
  const min = Math.min(startCnt, endCnt);

  return angle + min * 360;
};

export const inRangeOfSector = (
  { relativeX: x, relativeY: y }: RelativePointer,
  viewBox: PolarViewBoxRequired,
): RangeObj | null => {
  const { radius, angle } = getAngleOfPoint({ x, y }, viewBox);
  const { innerRadius, outerRadius } = viewBox;

  if (radius < innerRadius || radius > outerRadius) {
    return null;
  }

  if (radius === 0) {
    return null;
  }

  const { startAngle, endAngle } = formatAngleOfSector(viewBox);
  let formatAngle = angle;
  let inRange;

  if (startAngle <= endAngle) {
    while (formatAngle > endAngle) {
      formatAngle -= 360;
    }
    while (formatAngle < startAngle) {
      formatAngle += 360;
    }
    inRange = formatAngle >= startAngle && formatAngle <= endAngle;
  } else {
    while (formatAngle > startAngle) {
      formatAngle -= 360;
    }
    while (formatAngle < endAngle) {
      formatAngle += 360;
    }
    inRange = formatAngle >= endAngle && formatAngle <= startAngle;
  }

  if (inRange) {
    return { ...viewBox, radius, angle: reverseFormatAngleOfSector(formatAngle, viewBox) };
  }

  return null;
};
