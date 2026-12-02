import { PropsWithChildren } from 'react'
import { CardContainer } from '@/components/ui/elements/CardContainer'
import { Switch } from '@/components/ui/common/switch'
import { Skeleton } from '@/components/ui/common/skeleton'

interface ToggleCardProps {
	heading: string
	description: string
	isDisabled?: boolean
	value: boolean
	onChange: (value: boolean) => void
}

export function ToggleCard({
										heading,
										description,
										isDisabled,
										value,
										onChange,
										children
									}: PropsWithChildren<ToggleCardProps>) {

	return <CardContainer heading={heading}
	                      description={description}
	                      rightContent={
									 <Switch
										 checked={value}
			                      onCheckedChange={onChange}
			                      disabled={isDisabled}
									 />
								 }
	/>
}

export function ToggleCardSkeleton() {
	return <Skeleton className="mt-6 h-20 w-full" />
}