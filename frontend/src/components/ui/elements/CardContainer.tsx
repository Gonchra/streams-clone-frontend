import { PropsWithChildren, type ReactNode } from 'react'
import { Card } from '@/components/ui/common/card'
import { LucideIcon } from 'lucide-react'
import { IconType } from 'react-icons'

interface CardContainerProps {
	heading: string
	description?: string
	Icon?: IconType | LucideIcon
	rightContent?: ReactNode
}

export function CardContainer({heading, description, rightContent, children, Icon} : PropsWithChildren<CardContainerProps>) {

	return (
		<Card className='p-4'>
			<div className="flex items-center justify-between">
				<div className='flex items-center gap-x-4'>
					{Icon && (
						<div className='rounded-full bg-foreground p-2.5'>
							<Icon className='size-7' fill='fill-primary'/>
						</div>
					)}
					<div className="space-y-1">
						<h2 className='font-semibold tracking-wide'>{heading}</h2>
						{description && (
							<p className="max-w-4xl text-sm text-muted-foreground">{description}</p>
						)}
					</div>
				</div>
				{rightContent && <div>{rightContent}</div>}
			</div>
			{children && <div className='mt-4'>{children}</div>}
		</Card>
	)
}