'use client'

import { useTranslations } from 'next-intl'
import { useCurrent } from '@/hooks/useCurrent'
import { useForm } from 'react-hook-form'
import {
	changeNotificationsSettingsSchema,
	TypeChangeNotificationsSettingsSchema
} from '@/schemas/user/change-notifications-settings.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useChangeNotificationSettingsMutation } from '@/graphql/generated/output'
import { ToggleCard, ToggleCardSkeleton } from '@/components/ui/elements/ToggleCard'
import { Form, FormField } from '@/components/ui/common/form'
import { toast } from 'sonner'

export function ChangeNotificationsSettingsForm() {
	const t = useTranslations('dashboard.settings.notifications')

	const { isLoadingProfile, user, refetch } = useCurrent()

	const [change, {loading: isLoadingChange}] = useChangeNotificationSettingsMutation({
		onCompleted(data) {
			refetch()
			toast.success(t('successMessage'))

			if(data.changeNotificationSettings.telegramAuthToken) {
				window.open(`https://t.me/streams_general_bot?start=${data.changeNotificationSettings.telegramAuthToken}`, '_blank')
			}
		},
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const form = useForm<TypeChangeNotificationsSettingsSchema>({
		resolver: zodResolver(changeNotificationsSettingsSchema),
		values: {
			siteNotifications: user?.notificationSettings?.siteNotifications ?? false,
			telegramNotifications: user?.notificationSettings?.telegramNotifications ?? false
		}
	})

	const onChange = (field: keyof TypeChangeNotificationsSettingsSchema, value: boolean) => {
		form.setValue(field, value)

		change({variables: {
			data: {...form.getValues(), [field]: value}
			}})
	}

	return isLoadingProfile ? (
			Array.from({length: 2}).map((_, index) => (
				<ToggleCardSkeleton key={index} />
			))
		) : (
		<Form {...form}>
			<FormField
				control={form.control}
				render={({field}) => (
					<ToggleCard
						heading={t('siteNotifications.heading')}
						description={t('siteNotifications.description')}
						value={field.value}
						onChange={(value) => onChange('siteNotifications', value)}
						isDisabled={isLoadingChange}
					/>
				)}
				name='siteNotifications'
			/>

			<FormField
				control={form.control}
				render={({field}) => (
					<ToggleCard
						heading={t('telegramNotifications.heading')}
						description={t('telegramNotifications.description')}
						value={field.value}
						onChange={(value) => onChange('telegramNotifications', value)}
						isDisabled={isLoadingChange}
					/>
				)}
				name='telegramNotifications'
			/>
		</Form>
	)
}