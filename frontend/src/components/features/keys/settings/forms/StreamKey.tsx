'use client'

import { useTranslations } from 'next-intl'
import { CardContainer } from '@/components/ui/elements/CardContainer'
import { Input } from '@/components/ui/common/input'
import { CopyButton } from '@/components/ui/elements/CopyButton'
import { useState } from 'react'
import { Button } from '@/components/ui/common/button'
import { Eye, EyeOff } from 'lucide-react'

interface StreamKeyProps {
	value: string | null
}

export function StreamKey({value}: StreamKeyProps) {
	const t = useTranslations('dashboard.keys.key')

	const [isShow, setIsShow] = useState(false)

	const Icon = isShow ? Eye : EyeOff

	return (
		<CardContainer heading={t('heading')}>
			<div className="flex w-full items-center gap-x-4">
				<Input
					value={value || ''}
					disabled
					placeholder={t('heading')}
					type={isShow ? 'text' : 'password'}
				/>
				<CopyButton value={value} />
				<Button variant='ghost' size='lgIcon' onClick={() => setIsShow(!isShow)}>
					<Icon className='size-5' />
				</Button>
			</div>
		</CardContainer>
	)
}