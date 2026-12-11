'use client'

import { useTranslations } from 'next-intl'
import { useCurrent } from '@/hooks/useCurrent'
import { useChangeChatSettingsMutation } from '@/graphql/generated/output'
import { toast } from 'sonner'
import { changeChatSettingsSchema, TypeChangeChatSettingsSchema } from '@/schemas/stream/change-chat-settings.schema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ToggleCard, ToggleCardSkeleton } from '@/components/ui/elements/ToggleCard'
import { Form, FormField } from '@/components/ui/common/form'
import { Heading } from '@/components/ui/elements/Heading'

export function ChangeChatSettings() {
	const t = useTranslations('dashboard.chat')

	const { isLoadingProfile, user } = useCurrent()

	const [change, {loading: isLoadingChange}] = useChangeChatSettingsMutation({
		onCompleted() {
			toast.success(t('successMessage'))
		},
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const form = useForm<TypeChangeChatSettingsSchema>({
		resolver: zodResolver(changeChatSettingsSchema),
		values: {
			isChatEnabled: user?.stream?.isChatEnabled ?? false,
			isChatFollowersOnly: user?.stream?.isChatFollowersOnly ?? false,
			isChatPremiumFollowersOnly: user?.stream?.isChatPremiumFollowersOnly ?? false
		}
	})

	const onChange = (field: keyof TypeChangeChatSettingsSchema, value: boolean) => {
		form.setValue(field, value)

		change({variables: {
				data: {...form.getValues(), [field]: value}
			}})
	}

	return (
		<div className="lg:px-10">
			<Heading title={t('header.heading')} description={t('header.description')} />
			<div className="mt-3 space-y-6">
				{isLoadingProfile ? (
					Array.from({length: 3}).map((_, index) => (
						<ToggleCardSkeleton key={index} />
					))
				) : (
					<Form {...form}>
						<FormField
							control={form.control}
							render={({field}) => (
								<ToggleCard
									heading={t('isChatEnabled.heading')}
									description={t('isChatEnabled.description')}
									value={field.value}
									onChange={(value) => onChange('isChatEnabled', value)}
									isDisabled={isLoadingChange}
								/>
							)}
							name='isChatEnabled'
						/>
						<FormField
							control={form.control}
							render={({field}) => (
								<ToggleCard
									heading={t('isChatFollowersOnly.heading')}
									description={t('isChatFollowersOnly.description')}
									value={field.value}
									onChange={(value) => onChange('isChatFollowersOnly', value)}
									isDisabled={isLoadingChange}
								/>
							)}
							name='isChatFollowersOnly'
						/>
						<FormField
							control={form.control}
							render={({field}) => (
								<ToggleCard
									heading={t('isChatPremiumFollowersOnly.heading')}
									description={t('isChatPremiumFollowersOnly.description')}
									value={field.value}
									onChange={(value) => onChange('isChatPremiumFollowersOnly', value)}
									isDisabled={isLoadingChange}
								/>
							)}
							name='isChatPremiumFollowersOnly'
						/>
					</Form>
				)}
			</div>
		</div>
	)
}