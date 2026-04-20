import React from 'react';
import IIcon from '../../General/i-icon';

export type TooltipArrowType = 'default' | 'warning' | 'error';
export type TooltipPlacement = 'top' | 'topLeft' | 'topRight' | 'bottom' | 'bottomLeft' | 'bottomRight' | 'left' | 'leftTop' | 'leftBottom' | 'right' | 'rightTop' | 'rightBottom';

interface TooltipArrowProps {
  /**
   * Arrow visibility - compatible with Ant Design's TooltipProps['arrow']
   * When passed as an object (e.g., { pointAtCenter: true }), treated as true
   */
  arrow?: boolean | { arrowPointAtCenter?: boolean; pointAtCenter?: boolean };
  type?: TooltipArrowType;
  placement?: TooltipPlacement;
}

const getIconName = (type: TooltipArrowType): string => {
  // switch (type) {
  //   case 'warning':
  //     return 'tooltip-arrow-warning';
  //   case 'error':
  //     return 'tooltip-arrow-error';
  //   default:
  //     return 'tooltip-arrow-default';
  // }
  switch (type) {
    case 'warning':
      return '';
    case 'error':
      return 'tooltip-arrow-error';
    default:
      return '';
  }
};

const getRotation = (placement?: TooltipPlacement): number => {
  if (!placement) return 180; // Default: arrow points up (tooltip on bottom)
  
  if (placement.startsWith('top')) return 0;      // Arrow points down
  if (placement.startsWith('bottom')) return 180; // Arrow points up
  if (placement.startsWith('left')) return 270;    // Arrow points right
  if (placement.startsWith('right')) return 90;  // Arrow points left
  
  return 180;
};

const getPositionStyles = (placement?: TooltipPlacement): React.CSSProperties => {
  const base: React.CSSProperties = {
    position: 'absolute',
    width: 16,
    height: 8,
    zIndex: 1,
  };

  if (!placement || placement.startsWith('bottom')) {
    return { ...base, top: -6, left: '50%', transform: 'translateX(-50%)' };
  }
  if (placement.startsWith('top')) {
    return { ...base, bottom: -6, left: '50%', transform: 'translateX(-50%)' };
  }
  if (placement.startsWith('left')) {
    return { ...base, right: -10, top: '50%', transform: 'translateY(-50%)' };
  }
  if (placement.startsWith('right')) {
    return { ...base, left: -10, top: '50%', transform: 'translateY(-50%)' };
  }

  return base;
};

const TooltipArrow: React.FC<TooltipArrowProps> = ({ type = 'default', placement, arrow }) => {
  // Convert object arrow config to boolean (pointAtCenter is not supported)
  const showArrow = typeof arrow === 'object' ? true : Boolean(arrow);
  
  if (!showArrow) return null;

  const iconName = getIconName(type);
  const rotation = getRotation(placement);
  const positionStyles = getPositionStyles(placement);

  return (
    <IIcon
      name={iconName}
      style={{
        ...positionStyles,
        transform: `${positionStyles.transform || ''} rotate(${rotation}deg)`.trim(),
      }}
    />
  );
};

export default TooltipArrow;
