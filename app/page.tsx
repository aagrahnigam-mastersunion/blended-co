'use client'

import { useState, useCallback } from 'react'
import { Screen, TransDir, ProfileKey, BookingData } from '@/types'
import HomeScreen from '@/components/screens/HomeScreen'
import WheelScreen from '@/components/screens/WheelScreen'
import ResultScreen from '@/components/screens/ResultScreen'
import BookingScreen from '@/components/screens/BookingScreen'
import QuoteScreen from '@/components/screens/QuoteScreen'
import CatalogueScreen from '@/components/screens/CatalogueScreen'

export default function Page() {
  const [screen,        setScreen]        = useState<Screen>('home')
  const [quizResult,    setQuizResult]    = useState<ProfileKey | null>(null)
  const [quoteData,     setQuoteData]     = useState<BookingData | null>(null)
  const [bookingFrom,   setBookingFrom]   = useState<Screen>('home')
  const [catalogueFrom, setCatalogueFrom] = useState<Screen>('home')
  const [transDir,      setTransDir]      = useState<TransDir>('forward')

  const go = useCallback((s: Screen, dir: TransDir = 'forward') => {
    window.scrollTo(0, 0)
    setTransDir(dir)
    setScreen(s)
  }, [])

  const goBook = (from: Screen) => {
    setBookingFrom(from)
    go('booking')
  }

  const goCatalogue = (from: Screen) => {
    setCatalogueFrom(from)
    go('catalogue')
  }

  return (
    <main className="flex justify-center items-start min-h-screen">
      {screen === 'home' && (
        <HomeScreen
          onQuiz={() => go('quiz')}
          onBook={() => goBook('home')}
          onCatalogue={() => goCatalogue('home')}
          transDir={transDir}
        />
      )}
      {screen === 'quiz' && (
        <WheelScreen
          onBack={() => go('home', 'back')}
          onResult={key => { setQuizResult(key); go('result') }}
          transDir={transDir}
        />
      )}
      {screen === 'result' && quizResult && (
        <ResultScreen
          profileKey={quizResult}
          onBook={() => goBook('result')}
          onRetake={() => go('quiz', 'back')}
          onCatalogue={() => goCatalogue('result')}
          transDir={transDir}
        />
      )}
      {screen === 'catalogue' && (
        <CatalogueScreen
          onBack={() => go(catalogueFrom, 'back')}
          onBook={() => goBook('catalogue')}
          transDir={transDir}
        />
      )}
      {screen === 'booking' && (
        <BookingScreen
          onBack={() => go(bookingFrom, 'back')}
          onQuote={data => { setQuoteData(data); go('quote') }}
          leadSource={bookingFrom === 'result' ? 'quiz_flow' : 'direct'}
          transDir={transDir}
        />
      )}
      {screen === 'quote' && quoteData && (
        <QuoteScreen
          data={quoteData}
          onBack={() => go('booking', 'back')}
          onHome={() => { setQuizResult(null); setQuoteData(null); go('home', 'back') }}
          transDir={transDir}
        />
      )}
    </main>
  )
}
