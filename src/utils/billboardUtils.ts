import React from 'react'

export const IMAGE_WIDTH = 1695
export const IMAGE_HEIGHT = 928
export const ASPECT_RATIO = IMAGE_WIDTH / IMAGE_HEIGHT

export interface BillboardConfig {
  id: string
  label: string
  points: string
  textRotationOffset: number
  fontSize: number
  opacity?: number // Opacity of the overlay (0 to 1)
  imageUrl?: string // Optional image to display inside the polygon
  hideTooltip?: boolean // Option to hide hover tooltip
  hideLabel?: boolean // Option to hide text label on the billboard
  url?: string // Optional link URL (used to open project URLs)
}

export const INITIAL_BILLBOARDS: BillboardConfig[] = [
  {
    id: 'about',
    label: 'About Me',
    points: '798,512 936,512 936,555 799,555',
    textRotationOffset: 0,
    fontSize: 12,
    hideTooltip: true
  },
  {
    id: 'projects',
    label: 'Projects',
    points: '66,178 66,265 305,340 305,269',
    textRotationOffset: -72,
    fontSize: 28,
    hideTooltip: true
  },
  {
    id: 'skills',
    label: 'Tech Stack',
    points: '83,296 84,343 239,382 239,342',
    textRotationOffset: -76,
    fontSize: 11,
    hideTooltip: true
  },
  {
    id: 'contact',
    label: 'Contact',
    points: '1272,591 1272,680 1410,699 1410,588',
    textRotationOffset: -87,
    fontSize: 18,
    hideTooltip: true
  },
  {
    id: 'project_1',
    label: 'Project alpha',
    points: '15,370 142,398 141,519 14,504',
    textRotationOffset: -5,
    fontSize: 10,
    opacity: 1,
    imageUrl: '/projects/placeholder.png',
    hideTooltip: true
  },
  {
    id: 'project_2',
    label: 'Project beta',
    points: '164,431 262,450 262,540 164,530',
    textRotationOffset: -4,
    fontSize: 12,
    opacity: 1,
    imageUrl: '/projects/placeholder.png',
    hideTooltip: true
  },
  {
    id: 'project_3',
    label: 'Project gamma',
    points: '286,430 377,452 377,549 286,538',
    textRotationOffset: -5,
    fontSize: 12,
    opacity: 1,
    imageUrl: '/projects/placeholder.png',
    hideTooltip: true
  },
  {
    id: 'experience',
    label: 'Experience',
    points: '1141,351 1230,321 1229,368 1141,393',
    textRotationOffset: 2,
    fontSize: 11,
    opacity: 1,
    hideTooltip: true
  },
  {
    id: 'worksite',
    label: 'Worksite',
    points: '1306,301 1306,245 1539,155 1539,224',
    textRotationOffset: -109,
    fontSize: 24,
    opacity: 1,
    hideTooltip: true
  },
  {
    id: 'agent',
    label: 'Agent Hologram',
    points: '837,382 835,462 935,460 934,380',
    textRotationOffset: -91,
    fontSize: 14,
    opacity: 1,
    hideTooltip: true,
    hideLabel: true
  },
  {
    id: 'long_billboard',
    label: 'System Status Ticker',
    points: '1285,370 1362,350 1363,525 1285,531',
    textRotationOffset: 4,
    fontSize: 13,
    opacity: 0.9,
    hideTooltip: true
  },
  {
    id: 'writings',
    label: 'Writings',
    points: '1460,548 1578,543 1579,625 1460,623',
    textRotationOffset: 2,
    fontSize: 16,
    opacity: 1,
    hideTooltip: true
  },
  {
    id: 'credentials___certifications',
    label: 'Credentials & Certifications',
    points: '1450,358 1572,329 1573,507 1451,517',
    textRotationOffset: 5,
    fontSize: 12,
    opacity: 1,
    hideTooltip: true
  }
]

// Calculate relative overlay container size and placement to match "background-size: cover"
export const getWrapperStyle = (
  isLaptop: boolean,
  windowWidth: number,
  windowHeight: number
): React.CSSProperties => {
  if (!isLaptop) return {}

  const windowRatio = windowWidth / windowHeight

  if (windowRatio > ASPECT_RATIO) {
    // Window is wider than the background image
    const wrapperHeight = windowWidth / ASPECT_RATIO
    return {
      width: windowWidth,
      height: wrapperHeight,
      top: (windowHeight - wrapperHeight) / 2,
      left: 0,
      position: 'absolute',
    }
  } else {
    // Window is taller than the background image
    const wrapperWidth = windowHeight * ASPECT_RATIO
    return {
      width: wrapperWidth,
      height: windowHeight,
      top: 0,
      left: (windowWidth - wrapperWidth) / 2,
      position: 'absolute',
    }
  }
}

// Calculate the center point and natural slope of any 4-corner polygon points string
export const calculateCenterAndAngle = (pointsStr: string) => {
  const coords = pointsStr.split(' ').map((p) => p.split(',').map(Number))
  if (coords.length !== 4) return { xCenter: 0, yCenter: 0, angleDeg: 0 }

  // Average coordinate points to find center
  const xCenter = (coords[0][0] + coords[1][0] + coords[2][0] + coords[3][0]) / 4
  const yCenter = (coords[0][1] + coords[1][1] + coords[2][1] + coords[3][1]) / 4

  // Top edge tangent angle
  const dx = coords[1][0] - coords[0][0]
  const dy = coords[1][1] - coords[0][1]
  const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI

  return { xCenter, yCenter, angleDeg }
}

// Generate the updated INITIAL_BILLBOARDS JS block for copy-paste
export const getCopyCodeString = (billboards: BillboardConfig[]) => {
  const formatted = billboards
    .map(
      (bb) =>
        `  {
    id: '${bb.id}',
    label: '${bb.label}',
    points: '${bb.points}',
    textRotationOffset: ${bb.textRotationOffset},
    fontSize: ${bb.fontSize}${bb.opacity !== undefined ? `,\n    opacity: ${bb.opacity}` : ''}${bb.imageUrl !== undefined ? `,\n    imageUrl: '${bb.imageUrl}'` : ''}${bb.hideTooltip !== undefined ? `,\n    hideTooltip: ${bb.hideTooltip}` : ''}${bb.hideLabel !== undefined ? `,\n    hideLabel: ${bb.hideLabel}` : ''}
  }`
    )
    .join(',\n')
  return `const INITIAL_BILLBOARDS = [\n${formatted}\n]`
}
