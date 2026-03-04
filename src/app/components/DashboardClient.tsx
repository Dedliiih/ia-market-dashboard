'use client'

import PriceChart from './PriceChart'
import NewsFeed from './NewsFeed'
import { supabase } from '../api/update/route'
import { useEffect, useState } from 'react'

export default function DashboardClient({
	initialPrices,
	initialNews,
}: {
	initialPrices: any[]
	initialNews: any[]
}) {
	return (
		<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
			<section className="lg:col-span-2">
				<PriceChart data={initialPrices} />
			</section>

			<section className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 h-150 overflow-y-auto">
				<NewsFeed news={initialNews} />
				{initialNews?.length === 0 && (
					<p className="text-slate-500 text-center py-10 italic">
						Esperando nuevas señales del mercado...
					</p>
				)}
			</section>
		</div>
	)
}
