import { ArrowUpRight, ArrowDownRight, Minus } from 'lucide-react'

export default function NewsFeed({ news }: { news: any[] }) {
	return (
		<div className="space-y-4">
			<h3 className="text-xl font-bold text-white mb-6">
				Sentimiento del Mercado
			</h3>
			{news.map((item) => (
				<div
					key={item.id}
					className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 flex justify-between items-center"
				>
					<div>
						<p className="text-slate-200 font-medium leading-tight">
							{item.title}
						</p>
						<span className="text-xs text-slate-500">
							{new Date(item.created_at).toLocaleTimeString()}
						</span>
					</div>
					<div
						className={`ml-4 px-3 py-1 rounded-full font-bold flex items-center gap-1 
            ${
				item.sentiment_label === 'positive'
					? 'bg-emerald-500/10 text-emerald-400'
					: item.sentiment_label === 'negative'
						? 'bg-rose-500/10 text-rose-400'
						: 'bg-slate-500/10 text-slate-400'
			}`}
					>
						{item.sentiment_label === 'positive' ? (
							<ArrowUpRight size={14} />
						) : item.sentiment_label === 'negative' ? (
							<ArrowDownRight size={14} />
						) : (
							<Minus size={14} />
						)}
						{Math.round(item.confidence_score * 100)}%
					</div>
				</div>
			))}
		</div>
	)
}
