"use client"

import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table"

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/common/table"

import { features, type DataTableFeatures } from "./data-table-features"
import { useTranslations } from 'next-intl'
import { Card } from '@/components/ui/common/card'
import { Loader } from 'lucide-react'

interface DataTableProps<TData extends RowData> {
	columns: ColumnDef<DataTableFeatures, TData>[]
	data: TData[]
}

export function DataTable<TData extends RowData>({
																	 columns,
																	 data,
																 }: DataTableProps<TData>) {
	const t = useTranslations('components.dataTable')

	const table = useTable({
		features,
		data,
		columns,
	})

	return (
		<div className="overflow-hidden rounded-lg border">
			<Table>
				<TableHeader>
					{table.getHeaderGroups().map((headerGroup) => (
						<TableRow key={headerGroup.id}>
							{headerGroup.headers.map((header) => {
								return (
									<TableHead key={header.id}>
										{header.isPlaceholder ? null : (
											<table.FlexRender header={header} />
										)}
									</TableHead>
								)
							})}
						</TableRow>
					))}
				</TableHeader>
				<TableBody>
					{table.getRowModel().rows?.length ? (
						table.getRowModel().rows.map((row) => (
							<TableRow
								key={row.id}
								data-state={row.getIsSelected() && "selected"}
							>
								{row.getVisibleCells().map((cell) => (
									<TableCell key={cell.id}>
										<table.FlexRender cell={cell} />
									</TableCell>
								))}
							</TableRow>
						))
					) : (
						<TableRow>
							<TableCell colSpan={columns.length} className="h-24 text-center">
								{t('notFound')}
							</TableCell>
						</TableRow>
					)}
				</TableBody>
			</Table>
		</div>
	)
}

export function DataTableSkeleton() {
	return (
		<div className="max-w-screen-2xl mx-auto w-full mb-10">
			<Card className='mt-6 flex h-125 w-full items-center justify-center'>
				<Loader className='animate-spin size-8 text-muted-foreground'/>
			</Card>
		</div>
	)
}