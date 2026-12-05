'use client'

import { FindSessionsByUserQuery } from '@/gql/graphql'
import { useTranslations } from 'next-intl'
import { CardContainer } from '@/components/ui/elements/CardContainer'
import { getBrowserIcon } from '@/utils/get-browser-icon'
import { SessionModal } from '@/components/features/user/sessions/SessionModal'
import { Button } from '@/components/ui/common/button'
import { useFindSessionsByUserQuery, useRemoveSessionMutation } from '@/graphql/generated/output'
import { toast } from 'sonner'
import { useCurrent } from '@/hooks/useCurrent'
import { ConfirmModal } from '@/components/ui/elements/ConfirmModal'

interface SessionItemProps {
	session: FindSessionsByUserQuery['findSessionsByUser'][0]
	isCurrentSession?: boolean
}

export function SessionItem({ session, isCurrentSession }: SessionItemProps) {
	const t = useTranslations('dashboard.settings.sessions.sessionItem')

	// if (!session || !session.metadata) {
	// 	return null
	// }

	const {refetch} = useFindSessionsByUserQuery()

	const [remove, {loading: isLoadingRemove}] = useRemoveSessionMutation({
		onCompleted() {
			refetch()
			toast.success(t('successMessage'))
		},
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const Icon = getBrowserIcon(session.metadata.device.browser)


	return (
		<CardContainer
			heading={`${session.metadata.device.browser}, ${session.metadata.device.os}`}
			description={`${session.metadata.location.country}, ${session.metadata.location.city}`}
			Icon={Icon}
			rightContent={<div className="flex items-center gap-x-4">
				{!isCurrentSession && (
					<ConfirmModal
						heading={t('confirmModal.heading')}
						message={t('confirmModal.message')}
						onConfirm={() => remove({variables: {id: session.id}})}
					>
						<Button variant='secondary' disabled={isLoadingRemove}>
							{t('deleteButton')}
						</Button>
					</ConfirmModal>
					)}
				<SessionModal session={session}>
					<Button>{t('detailsButton')}</Button>
				</SessionModal>
			</div>}
		/>
	)
}