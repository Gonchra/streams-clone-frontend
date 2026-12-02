'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Form, FormField } from '@/components/ui/common/form'
import { changeLanguageSchema, TypeChangeLanguageSchema } from '@/schemas/user/change-language.schema'
import { useTransition } from 'react'
import { CardContainer } from '@/components/ui/elements/CardContainer'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/common/select'
import { setLanguage } from '@/libs/i18n/language'
import { toast } from 'sonner'

const languages = {
	ru: 'Русский',
	en: 'English'
}

export function ChangeLanguageForm() {
	const t = useTranslations('dashboard.settings.appearance.language')

	const [isPending, startTransition] = useTransition()
	const locale = useLocale()

	const form = useForm<TypeChangeLanguageSchema>({
		resolver: zodResolver(changeLanguageSchema),
		values: {
			language: locale as TypeChangeLanguageSchema['language']
		}
	})

	const onSubmit = (data: TypeChangeLanguageSchema) => {
		startTransition(async () => {
			try {
				await setLanguage(data.language)
				toast.success(t('successMessage'))
			} catch(err) {
				toast.success(t('successMessage'))
			}
		})
	}

	return (
		<CardContainer
			heading={t('heading')}
			description={t('description')}
			rightContent={
				<Form {...form}>
						<FormField
							control={form.control}
							render={({ field }) => (
								<Select onValueChange={value => {
									field.onChange(value)
									form.handleSubmit(onSubmit)()
								}}
								        value={field.value}
								>
									<SelectTrigger className="w-45">
										<SelectValue placeholder={t('selectPlaceholder')} />
									</SelectTrigger>
									<SelectContent>
										{Object.entries(languages).map(([code, name]) => (
											<SelectItem value={code} key={code} disabled={isPending}>
												{name}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							)}
							name="language"
						/>
				</Form>
			}
		/>
	)
}