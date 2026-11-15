import { useEffect, useState } from 'react'
import { Modal } from 'antd'
import { Plus, ShieldCheck, UsersRound } from 'lucide-react'
import { issueParticipantCode, listParticipantCodes, reactivateParticipantCode, revokeParticipantCode, type ParticipantCode } from '../api/experiments'

export function ParticipantCodes({ experimentId, experimentCode }: { experimentId: string; experimentCode: string }) {
	const [codes, setCodes] = useState<ParticipantCode[] | null>(null)
	const [busy, setBusy] = useState(false)
	const [message, setMessage] = useState('')
	useEffect(() => {
		let active = true
		void listParticipantCodes(experimentId)
			.then((items) => { if (active) setCodes(items) })
			.catch(() => { if (active) setMessage('Could not load codes. Reopen this panel to retry.') })
		return () => { active = false }
	}, [experimentId])

	const issue = async () => {
		setBusy(true)
		setMessage('')
		try {
			const record = await issueParticipantCode(experimentId)
			setCodes((current) => [record, ...(current ?? [])])
			setMessage('Participant code created.')
		} catch {
			setMessage('Could not create the code. Please retry.')
		} finally {
			setBusy(false)
		}
	}

	const setCodeInactive = async (code: string, inactive: boolean) => {
		setBusy(true)
		setMessage('')
		try {
			if (inactive) await revokeParticipantCode(experimentId, code)
			else await reactivateParticipantCode(experimentId, code)
			setCodes((current) => current?.map((record) => record.code === code ? { ...record, revoked: inactive } : record) ?? [])
			setMessage(inactive ? 'Participant code deactivated.' : 'Participant code reactivated.')
		} catch {
			setMessage('Could not update this code. Please retry.')
		} finally {
			setBusy(false)
		}
	}

	return <div className="study-access-panel">
        <p className="access-intro">Use a different participant code for each person.</p>
        <div className="access-experiment-code"><span>Experiment code</span><strong>{experimentCode}</strong></div>
        <div className="access-policy-note">
            <ShieldCheck size={18} aria-hidden="true" />
            <div><strong>How access works</strong>
                <p>After you generate the first code, new participants must use one of the issued codes.</p>
                <p>Existing unfinished sessions can resume with their original code if it is accepted and active.</p>
            </div>
        </div>
        <div className="access-code-actions">
            <h3>Issued codes{codes && <span>{codes.length}</span>}</h3>
            <button type="button" className="primary-button" disabled={!codes || busy} onClick={() => void issue()}><Plus size={15} aria-hidden="true" />{busy ? 'Please wait…' : 'Generate participant code'}</button>
        </div>
        {!codes && !message && <p role="status" className="access-message">Loading participant codes…</p>}
        {codes?.length === 0 && <div className="access-code-empty"><UsersRound size={23} aria-hidden="true" /><strong>No participant codes issued yet.</strong><p>Generate a code above, then share it with one participant.</p></div>}
        {codes && codes.length > 0 && <ul className="access-code-list">
            {codes.map(({ code, revoked }) => <li key={code}>
                <div className="access-issued-code"><code>{code}</code><span className={revoked ? 'is-revoked' : ''}>{revoked ? 'Inactive' : 'Active'}</span></div>
                <button type="button" className="secondary-button" disabled={busy}
                    onClick={() => Modal.confirm({
                        title: revoked ? 'Reactivate this participant code?' : 'Deactivate this participant code?',
                        content: revoked
                            ? 'The participant can use this code again while the study allows access.'
                            : 'This blocks access using this code until it is reactivated. Saved responses are preserved.',
                        onOk: () => setCodeInactive(code, !revoked),
                    })}>{revoked ? 'Reactivate' : 'Deactivate'}</button>
            </li>)}
        </ul>}
        {message && <p role="status" className="access-message">{message}</p>}
    </div>
}
