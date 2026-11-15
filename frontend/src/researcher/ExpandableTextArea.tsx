import { useState, type ComponentProps } from 'react'
import { Modal } from 'antd'
import { Maximize2 } from 'lucide-react'

type Props = ComponentProps<'textarea'> & { label: string }

export function ExpandableTextArea({ label, ...props }: Props) {
	const [expanded, setExpanded] = useState(false)
	const { id: inlineId, ...dialogProps } = props
	return (
		<div className="expandable-text">
			<textarea {...props} id={inlineId} aria-label={label} />
			<button type="button" className="secondary-button" onClick={() => setExpanded(true)}>
				<Maximize2 size={14} aria-hidden="true" /> Expand editor
			</button>
			{expanded && (
				<Modal open centered width="min(1200px, 94vw)" title={label}
					onCancel={() => setExpanded(false)} footer={
						<button type="button" className="primary-button" onClick={() => setExpanded(false)}>Done</button>
					}>
					<textarea {...dialogProps} className="expanded-text-area" aria-label={label} autoFocus />
				</Modal>
			)}
		</div>
	)
}
