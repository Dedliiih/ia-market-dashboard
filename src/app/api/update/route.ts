import { InferenceClient } from '@huggingface/inference'
import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'
import Parser from 'rss-parser'

const hf = new InferenceClient(process.env.HUGGINGFACE_TOKEN)

export const supabase = createClient(
	process.env.NEXT_PUBLIC_SUPABASE_URL!,
	process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
)

const parser = new Parser()

export async function GET(request: Request) {
	const { searchParams } = new URL(request.url)
	const authHeader = request.headers.get('authorization')

	if (authHeader !== `Bearer ${process.env.CRON_SECRET_TOKEN}`) {
		return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
	}

	try {
		const clpPrice = await updateMarketData()
		await saveNewsToDatabase()

		return NextResponse.json({
			success: true,
			price: clpPrice,
			message:
				'Pipeline executed successfully: Pricing data updated and news sentiment analysis completed.',
			timestamp: new Date().toISOString(),
		})
	} catch (error) {
		return NextResponse.json(
			{ error: 'Failed to get data' },
			{ status: 500 },
		)
	}
}

async function updateMarketData() {
	const API_KEY = process.env.EXCHANGERATE_API_KEY
	const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`

	const response = await fetch(url)
	const data = await response.json()

	const clpPrice = data.conversion_rates.CLP

	const { error } = await supabase
		.from('market_data')
		.insert({ symbol: 'CLP', price: clpPrice })

	if (error) throw error

	return clpPrice
}

async function fetchNews() {
	try {
		const url = `https://news.google.com/rss/search?q=dolar+peso+chileno+when:1d&hl=es-419&gl=CL&ceid=CL:es-419`
		const feed = await parser.parseURL(url)

		const news = feed.items.slice(0, 5).map((item) => ({
			title: item.title,
			link: item.link,
			pubDate: item.pubDate,
			source: item.source,
		}))

		return news
	} catch (error) {
		throw new Error('Failed to fetch news')
	}
}

async function saveNewsToDatabase() {
	const news = await fetchNews()

	for (const art of news) {
		const cleanTitle = art.title?.split(' - ')[0] || 'No title'

		try {
			const output = await hf.textClassification({
				model: 'lxyuan/distilbert-base-multilingual-cased-sentiments-student',
				inputs: cleanTitle,
				provider: 'hf-inference',
			})

			const topSentiment = output[0]

			const { error } = await supabase.from('news_sentiment').insert({
				title: cleanTitle,
				sentiment_label: topSentiment.label,
				confidence_score: topSentiment.score,
				asset_symbol: 'USDCLP',
				created_at: art.pubDate
					? new Date(art.pubDate).toISOString()
					: new Date().toISOString(),
			})

			if (error) {
				console.error('Error saving news to database:', error)
			}
		} catch (error) {
			console.error('Error classifying news:', error)
		}
	}
}
