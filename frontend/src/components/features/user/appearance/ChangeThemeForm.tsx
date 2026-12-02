'use client'

import { useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useForm } from 'react-hook-form'
import { changeThemeSchema, TypeChangeThemeSchema } from '@/schemas/user/change-theme.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { Form, FormField, FormItem } from '@/components/ui/common/form'
import { ToggleCard } from '@/components/ui/elements/ToggleCard'

export function ChangeThemeForm() {
	const t = useTranslations('dashboard.settings.appearance.theme')

	const { theme, setTheme } = useTheme()

	const form = useForm<TypeChangeThemeSchema>({
		resolver: zodResolver(changeThemeSchema),
		values: {
			theme: theme === 'dark' ? 'dark' : 'light'
		}
	})

	const onChange = (value: boolean) => {
		const newTheme = value ? 'dark' : 'light'

		setTheme(newTheme)
		form.setValue('theme', newTheme)
		toast.success(t('successMessage'))
	}

	return (
		<Form {...form}>
			<FormField control={form.control} render={({ field }) => (
				<ToggleCard
					heading={t('heading')}
					description={t('description')}
					value={field.value === 'dark'}
					onChange={onChange}
				/>
			)} name="theme" />
		</Form>
	)
}