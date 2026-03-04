import Image from 'next/image'
import NewsFeed from './components/NewsFeed'
import PriceChart from './components/PriceChart'
import { supabase } from './api/update/route'
import DashboardClient from './components/DashboardClient'

export default async function Home() {
	const { data: marketData } = await supabase
		.from('market_data')
		.select('*')
		.eq('symbol', 'CLP')
		.order('created_at', { ascending: true })
		.limit(20)

	const { data: newsData } = await supabase
		.from('news_sentiment')
		.select('*')
		.order('created_at', { ascending: false })
		.limit(10)

	const currentPrice = marketData?.[marketData.length - 1]?.price || 0

	return (
		<main className="h-screen w-screen bg-slate-950 text-slate-50 p-6">
			<div className="w-full mx-auto space-y-8 pl-12 pr-12 pt-8 pb-8">
				<header className="flex justify-between items-end">
					<div className="flex flex-col">
						<div className="flex items-center gap-3">
							<div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />{' '}
							<h1 className="text-3xl font-bold">
								Monitor USD/CLP
							</h1>
						</div>
						<p className="text-slate-400 text-sm font-bold">
							Actualizado en tiempo real con IA
						</p>
					</div>
					<div className="text-right">
						<span className="text-slate-400 text-xs uppercase tracking-wider font-semibold">
							Precio Actual
						</span>
						<div className="text-4xl font-mono font-bold text-emerald-400">
							{currentPrice.toLocaleString('es-CL', {
								style: 'currency',
								currency: 'CLP',
								minimumFractionDigits: 2,
							})}
						</div>
					</div>
				</header>

				<DashboardClient
					initialPrices={marketData || []}
					initialNews={newsData || []}
				/>
			</div>
		</main>
	)
}
