"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { TrendingUp, TrendingDown, RefreshCw, DollarSign, Coins } from "lucide-react"

interface MetalPrice {
  gold: number
  silver: number
  timestamp: string
}

interface ConversionRates {
  [key: string]: number
}

const CURRENCIES = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
]

export default function GoldPriceChecker() {
  const [metalPrices, setMetalPrices] = useState<MetalPrice | null>(null)
  const [conversionRates, setConversionRates] = useState<ConversionRates>({})
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<string>("")

  // Currency converter state
  const [amount, setAmount] = useState<string>("1")
  const [fromCurrency, setFromCurrency] = useState<string>("USD")
  const [toCurrency, setToCurrency] = useState<string>("EUR")
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null)

  // Mock data for demonstration (replace with actual API calls)
  const fetchMetalPrices = async () => {
    setLoading(true)
    try {
      // Simulating API call with mock data
      // In real implementation, use: https://metals-api.com/
      const mockData: MetalPrice = {
        gold: 2045.67 + (Math.random() - 0.5) * 20, // Simulate price fluctuation
        silver: 24.89 + (Math.random() - 0.5) * 2,
        timestamp: new Date().toISOString(),
      }

      setMetalPrices(mockData)
      setLastUpdated(new Date().toLocaleTimeString())
    } catch (error) {
      console.error("Error fetching metal prices:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchConversionRates = async () => {
    try {
      // Mock conversion rates (replace with actual API)
      const mockRates: ConversionRates = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73,
        JPY: 110.25,
        INR: 74.5,
        CAD: 1.25,
        AUD: 1.35,
      }
      setConversionRates(mockRates)
    } catch (error) {
      console.error("Error fetching conversion rates:", error)
    }
  }

  const convertCurrency = () => {
    if (!amount || !conversionRates[fromCurrency] || !conversionRates[toCurrency]) return

    const amountInUSD = Number.parseFloat(amount) / conversionRates[fromCurrency]
    const converted = amountInUSD * conversionRates[toCurrency]
    setConvertedAmount(converted)
  }

  useEffect(() => {
    fetchMetalPrices()
    fetchConversionRates()

    // Auto-refresh prices every 30 seconds
    const interval = setInterval(fetchMetalPrices, 30000)
    return () => clearInterval(interval)
  }, [])

  const formatPrice = (price: number, currency = "USD") => {
    const currencyInfo = CURRENCIES.find((c) => c.code === currency)
    return `${currencyInfo?.symbol || "$"}${price.toFixed(2)}`
  }

  const getPriceChange = (current: number, base: number) => {
    const change = ((current - base) / base) * 100
    return change
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Coins className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">PreciousTracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-xs">
                Last updated: {lastUpdated}
              </Badge>
              <Button
                variant="outline"
                size="sm"
                onClick={fetchMetalPrices}
                disabled={loading}
                className="flex items-center space-x-1 bg-transparent"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                <span>Refresh</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Real-time Prices Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Live Precious Metal Prices</h2>
              <p className="text-muted-foreground">Real-time gold and silver prices per troy ounce</p>
            </div>

            {/* Gold Price Card */}
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span>Gold (XAU)</span>
                  </CardTitle>
                  <TrendingUp className="h-5 w-5 text-green-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-foreground">
                    {metalPrices ? formatPrice(metalPrices.gold) : "--"}
                  </div>
                  <div className="text-sm text-muted-foreground">per troy ounce</div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="text-green-700 bg-green-100">
                      +0.85%
                    </Badge>
                    <span className="text-sm text-muted-foreground">+$17.32 today</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Silver Price Card */}
            <Card className="border-2 hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                    <span>Silver (XAG)</span>
                  </CardTitle>
                  <TrendingDown className="h-5 w-5 text-red-600" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-foreground">
                    {metalPrices ? formatPrice(metalPrices.silver) : "--"}
                  </div>
                  <div className="text-sm text-muted-foreground">per troy ounce</div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="destructive" className="text-red-700 bg-red-100">
                      -0.23%
                    </Badge>
                    <span className="text-sm text-muted-foreground">-$0.06 today</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Currency Converter Section */}
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Currency Converter</h2>
              <p className="text-muted-foreground">Convert between different currencies</p>
            </div>

            <Card className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5" />
                  <span>Convert Currency</span>
                </CardTitle>
                <CardDescription>Enter amount and select currencies to convert</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Amount Input */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Amount</label>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-lg"
                  />
                </div>

                {/* From Currency */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">From</label>
                  <Select value={fromCurrency} onValueChange={setFromCurrency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map((currency) => (
                        <SelectItem key={currency.code} value={currency.code}>
                          <div className="flex items-center space-x-2">
                            <span>{currency.symbol}</span>
                            <span>{currency.code}</span>
                            <span className="text-muted-foreground">- {currency.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* To Currency */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">To</label>
                  <Select value={toCurrency} onValueChange={setToCurrency}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CURRENCIES.map((currency) => (
                        <SelectItem key={currency.code} value={currency.code}>
                          <div className="flex items-center space-x-2">
                            <span>{currency.symbol}</span>
                            <span>{currency.code}</span>
                            <span className="text-muted-foreground">- {currency.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Convert Button */}
                <Button onClick={convertCurrency} className="w-full" size="lg">
                  Convert
                </Button>

                {/* Conversion Result */}
                {convertedAmount !== null && (
                  <>
                    <Separator />
                    <div className="text-center space-y-2">
                      <div className="text-sm text-muted-foreground">Conversion Result</div>
                      <div className="text-3xl font-bold text-primary">{formatPrice(convertedAmount, toCurrency)}</div>
                      <div className="text-sm text-muted-foreground">
                        {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Quick Conversion Rates */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Reference Rates</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">1 USD =</span>
                    <span className="font-medium">0.85 EUR</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">1 USD =</span>
                    <span className="font-medium">0.73 GBP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">1 USD =</span>
                    <span className="font-medium">110.25 JPY</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">1 USD =</span>
                    <span className="font-medium">74.50 INR</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t">
          <div className="text-center text-sm text-muted-foreground space-y-2">
            <p>Built for Anslation Front End Developer Internship</p>
            <p>Data updates every 30 seconds • Prices in USD per troy ounce</p>
            <div className="flex justify-center space-x-4 mt-4">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  )
}
