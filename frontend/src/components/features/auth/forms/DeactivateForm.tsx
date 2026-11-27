'use client'

import { useTranslations } from 'next-intl'
import { useAuth } from '@/hooks/useAuth'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { toast } from 'sonner'
import { AuthWrapper } from '@/components/features/auth/AuthWrapper'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/common/form'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/common/input-otp'
import { Input } from '@/components/ui/common/input'
import Link from 'next/link'
import { Button } from '@/components/ui/common/button'
import { deactivateSchema, TypeDeactivateSchema } from '@/schemas/auth/deactivate.schema'
import { useDeactivateAccountMutation } from '@/graphql/generated/output'

export function DeactivateForm() {
	const t = useTranslations('auth.deactivate')
	const { exit } = useAuth()

	const router = useRouter()

	const [isShowConfirm, setIsShowConfirm] = useState(false)

	const form = useForm<TypeDeactivateSchema>({
		resolver: zodResolver(deactivateSchema),
		defaultValues: {
			email: '',
			password: ''
		}
	})

	const [deactivate, { loading: isLoadingDeactivate }] = useDeactivateAccountMutation({
		onCompleted(data) {
			if (data.deactivateAccount.message) {
				setIsShowConfirm(true)
			} else {
				exit()
				toast.success(t('successMessage'))
				router.push('/')
			}
		},
		onError() {
			toast.error(t('errorMessage'))
		}
	})

	const { isValid } = form.formState

	const onSubmit = (data: TypeDeactivateSchema) => {
		deactivate({ variables: { data } })
	}

	return (
		<AuthWrapper
			heading={t('heading')}
			backButtonLabel={t('backButtonLabel')}
			backButtonHref="/dashboard/settings"
		>
			<Form
				{...form}
			>
				<form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-y-3">
					{isShowConfirm ? (
						<FormField control={form.control} render={({ field }) => (
							<FormItem>
								<FormLabel>
									{t('pinLabel')}
								</FormLabel>
								<FormControl>
									<InputOTP maxLength={6} {...field}>
										<InputOTPGroup>
											<InputOTPSlot index={0} />
											<InputOTPSlot index={1} />
											<InputOTPSlot index={2} />
											<InputOTPSlot index={3} />
											<InputOTPSlot index={4} />
											<InputOTPSlot index={5} />
										</InputOTPGroup>
									</InputOTP>
								</FormControl>
								<FormDescription>
									{t('pinDescription')}
								</FormDescription>
							</FormItem>
						)} name="pin" />
					) : (
						<>
							<FormField control={form.control} render={({ field }) => (
								<FormItem>
									<FormLabel>
										{t('emailLabel')}
									</FormLabel>
									<FormControl>
										<Input placeholder="john.doe@example.com" {...field} disabled={isLoadingDeactivate} />
									</FormControl>
									<FormDescription>
										{t('emailDescription')}
									</FormDescription>
								</FormItem>
							)} name="email" />
							<FormField control={form.control} render={({ field }) => (
								<FormItem>
									<FormLabel>
										{t('passwordLabel')}
									</FormLabel>
									<FormControl>
										<Input placeholder="********" type="password" {...field} disabled={isLoadingDeactivate} />
									</FormControl>
									<FormDescription>
										{t('passwordDescription')}
									</FormDescription>
								</FormItem>
							)} name="password" />
						</>
					)}
					<Button className="mt-2 w-full mb-1" disabled={!isValid || isLoadingDeactivate} type="submit">
						{t('submitButton')}
					</Button>
				</form>
			</Form>
		</AuthWrapper>
	)
}