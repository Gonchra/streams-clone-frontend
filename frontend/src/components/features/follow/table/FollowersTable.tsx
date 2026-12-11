'use client'

import { useTranslations } from 'next-intl'
import { Heading } from '@/components/ui/elements/Heading'
import { useFindMyFollowersQuery } from '@/graphql/generated/output'
import type { ColumnDef } from '@tanstack/react-table'
import { FindMyFollowersQuery } from '@/gql/graphql'
import { DataTableFeatures } from '@/components/ui/elements/DataTable/data-table-features'
import { formatDate } from '@/utils/format-date'
import { DataTable, DataTableSkeleton } from '@/components/ui/elements/DataTable/DataTable'
import { ChannelAvatar } from '@/components/ui/elements/ChannelAvatar'
import { ChannelVerified } from '@/components/ui/elements/ChannelVerified'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from '@/components/ui/common/dropdown-menu'
import { Button } from '@/components/ui/common/button'
import { MoreHorizontal, User } from 'lucide-react'
import Link from 'next/link'

export function FollowersTable() {
	const t = useTranslations('dashboard.followers')

	const {data, loading: isLoadingFollowers} = useFindMyFollowersQuery()
	const followers = data?.findMyFollowers ?? []

	const followersColumns: ColumnDef<DataTableFeatures,FindMyFollowersQuery["findMyFollowers"][0]>[] = [
		{
			accessorKey: 'createdAt',
			header: t('columns.date'),
			cell: ({row}) => formatDate(row.original.createdAt)
		},
		{
			accessorKey: 'follower',
			header: t('columns.user'),
			cell: ({row}) => (
				<div className="flex items-center gap-x-2">
					<ChannelAvatar channel={row.original.follower} size='sm'/>
					<h2>{row.original.follower.username}</h2>
					{row.original.follower.isVerified && <ChannelVerified size='sm'/>}
				</div>
			)
		},
		{
			accessorKey: 'actions',
			header: t('columns.actions'),
			cell: ({row}) => (
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant='ghost' className='size-8 p-0'>
							<MoreHorizontal className='size-4' />
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent side='right'>
						<Link href={`/${row.original.follower.username}`} target='_blank'>
							<DropdownMenuItem>
								<User className='size-4 mr-2'/>
								{t('columns.viewChannel')}
							</DropdownMenuItem>
						</Link>
					</DropdownMenuContent>
				</DropdownMenu>
			)
		}
	]

	return (
		<div className='lg:px-10'>
			<Heading title={t('header.heading')} description={t('header.description')} size='lg' />
			<div className='mt-5'>
				{isLoadingFollowers ? (
					<DataTableSkeleton />
				) : (
					<DataTable columns={followersColumns} data={followers} />
				)}
			</div>
		</div>
	)
}