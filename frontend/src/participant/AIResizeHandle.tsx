import { useRef } from 'react'

const MIN_WIDTH = 30
const MAX_WIDTH = 60

export function AIResizeHandle({ width, panelId, onResize }: {
	width: number
	panelId: string
	onResize: (width: number) => void
}) {
	const drag = useRef<{ pointerId: number; x: number; width: number; layoutWidth: number } | null>(null)

	const resize = (next: number) => onResize(Math.round(Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next))))

	return (
		<div
			className="ai-resize-handle"
			role="separator"
			tabIndex={0}
			aria-label="Resize AI assistant"
			aria-controls={panelId}
			aria-orientation="vertical"
			aria-valuemin={MIN_WIDTH}
			aria-valuemax={MAX_WIDTH}
			aria-valuenow={width}
			aria-valuetext={width + '%'}
			title="Drag to resize the AI assistant"
			onPointerDown={(event) => {
				if (!event.isPrimary || event.button !== 0) return
				const layout = event.currentTarget.closest('.adjustable-ai-split')
				const layoutWidth = layout?.getBoundingClientRect().width
				if (!layoutWidth) return
				event.preventDefault()
				event.currentTarget.focus({ preventScroll: true })
				event.currentTarget.setPointerCapture(event.pointerId)
				drag.current = { pointerId: event.pointerId, x: event.clientX, width, layoutWidth }
			}}
			onPointerMove={(event) => {
				const start = drag.current
				if (start?.pointerId === event.pointerId)
					resize(start.width + (start.x - event.clientX) / start.layoutWidth * 100)
			}}
			onLostPointerCapture={() => { drag.current = null }}
			onKeyDown={(event) => {
				const step = event.shiftKey ? 5 : 1
				switch (event.key) {
					case 'ArrowLeft': resize(width + step); break
					case 'ArrowRight': resize(width - step); break
					case 'Home': resize(MIN_WIDTH); break
					case 'End': resize(MAX_WIDTH); break
					default: return
				}
				event.preventDefault()
			}}
		>
			<span aria-hidden="true" />
		</div>
	)
}
