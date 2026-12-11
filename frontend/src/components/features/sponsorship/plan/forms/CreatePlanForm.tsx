'use client'

import { useTranslations } from 'next-intl'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/common/dialog'
import { Button } from '@/components/ui/common/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/common/form'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/common/select'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createPlanSchema, TypeCreatePlanSchema } from '@/schemas/plan/create-plan.schema'
import {
	useCreateSponsorshipPlanMutation,
	useFindMySponsorshipPlansQuery,
	useFindMySponsorsQuery
} from '@/graphql/generated/output'
import { useCurrent } from '@/hooks/useCurrent'
import { toast } from 'sonner'
import { Input } from '@/components/ui/common/input'
import { Textarea } from '@/components/ui/common/textarea'

export function CreatePlanForm() {
	const t = useTranslations('dashboard.plans.createForm')
	const [isOpen, setIsOpen] = useState(false)

	const {refetch} = useFindMySponsorshipPlansQuery()

	const form = useForm<TypeCreatePlanSchema>({
		resolver: zodResolver(createPlanSchema),
		defaultValues: {
			title: '',
			description: '',
			price: 0
		}
	})

	const [create, {loading: isLoadingCreate}] = useCreateSponsorshipPlanMutation({
		onCompleted() {
			setIsOpen(false)
			form.reset()
			refetch()
			toast.success(t('successMessage'))
		},
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const {isValid} = form.formState

	const onSubmit = (data: TypeCreatePlanSchema) => {
		create({variables: {data}})
	}

	return (
		<Dialog onOpenChange={setIsOpen} open={isOpen}>
			<DialogTrigger asChild>
				<Button>{t('trigger')}</Button>
			</DialogTrigger>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>{t('heading')}</DialogTitle>
				</DialogHeader>
				<Form
					{...form}
				>
					<form
						className='space-y-6'
						onSubmit={form.handleSubmit(onSubmit)}
					>
						<FormField
							control={form.control}
							render={({field}) => (
								<FormItem>
									<FormLabel>{t('titleLabel')}</FormLabel>
									<FormControl>
										<Input
											placeholder={t('titlePlaceholder')}
											disabled={isLoadingCreate}
											{...field}
										/>
									</FormControl>
									<FormDescription>
										{t('titleDescription')}
									</FormDescription>
								</FormItem>
							)}
							name='title'
						/>
						<FormField
							control={form.control}
							render={({field}) => (
								<FormItem>
									<FormLabel>{t('descriptionLabel')}</FormLabel>
									<FormControl>
										<Textarea
											placeholder={t('descriptionPlaceholder')}
											disabled={isLoadingCreate}
											{...field}
										/>
									</FormControl>
									<FormDescription>
										{t('descriptionDescription')}
									</FormDescription>
								</FormItem>
							)}
							name='description'
						/>
						<FormField
							control={form.control}
							render={({field}) => (
								<FormItem>
									<FormLabel>{t('priceLabel')}</FormLabel>
									<FormControl>
										<Input
											placeholder={t('priceLabel')}
											disabled={isLoadingCreate}
											{...field}
											type='number'
										/>
									</FormControl>
									<FormDescription>
										{t('priceDescription')}
									</FormDescription>
								</FormItem>
							)}
							name='price'
						/>
						<div className="flex justify-end">
							<Button disabled={!isValid || isLoadingCreate}>
								{t('submitButton')}
							</Button>
						</div>
					</form>
				</Form>
			</DialogContent>
		</Dialog>
	)
}