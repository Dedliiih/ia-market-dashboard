'use client'
import {
	AreaChart,
	Area,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
} from 'recharts'

export default function PriceChart({ data }: { data: any[] }) {
	// Formateador para el eje Y (Moneda)
	const formatCurrency = (value: number) =>
		new Intl.NumberFormat('es-CL', {
			style: 'currency',
			currency: 'CLP',
			maximumFractionDigits: 0,
		}).format(value)

	// Formateador para el eje X (Hora)
	const formatTime = (dateStr: string) => {
		const date = new Date(dateStr)
		return date.toLocaleTimeString('es-CL', {
			hour: '2-digit',
			minute: '2-digit',
		})
	}

	return (
		<div className="h-full w-full bg-slate-900 p-6 rounded-xl border border-slate-800 shadow-2xl">
			<div className="flex justify-between items-center mb-6">
				<h2 className="text-slate-400 text-sm font-semibold uppercase tracking-wider">
					Evolución Histórica USD/CLP
				</h2>
			</div>

			<ResponsiveContainer width="100%" height="85%">
				<AreaChart
					data={data}
					margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
				>
					<defs>
						<linearGradient
							id="colorPrice"
							x1="0"
							y1="0"
							x2="0"
							y2="1"
						>
							<stop
								offset="5%"
								stopColor="#3b82f6"
								stopOpacity={0.3}
							/>
							<stop
								offset="95%"
								stopColor="#3b82f6"
								stopOpacity={0}
							/>
						</linearGradient>
					</defs>

					{/* Cuadrícula sutil de fondo */}
					<CartesianGrid
						strokeDasharray="3 3"
						stroke="#1e293b"
						vertical={false}
					/>

					{/* Eje X: Tiempo */}
					<XAxis
						dataKey="created_at"
						tickFormatter={formatTime}
						stroke="#64748b"
						fontSize={12}
						tickLine={false}
						axisLine={false}
						minTickGap={30}
					/>

					{/* Eje Y: Precio (Ajustado al rango de datos) */}
					<YAxis
						dataKey="price"
						domain={['dataMin - 5', 'dataMax + 5']} // Ajuste dinámico para que la línea no toque los bordes
						tickFormatter={formatCurrency}
						stroke="#64748b"
						fontSize={12}
						tickLine={false}
						axisLine={false}
						orientation="right" // Estilo TradingView: precio a la derecha
					/>

					<Area
						type="monotone"
						dataKey="price"
						stroke="#3b82f6"
						strokeWidth={3}
						fillOpacity={1}
						fill="url(#colorPrice)"
						animationDuration={1500}
					/>
				</AreaChart>
			</ResponsiveContainer>
		</div>
	)
}
