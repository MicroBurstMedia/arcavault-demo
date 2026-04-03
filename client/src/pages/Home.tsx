import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Shield,
  Lock,
  Zap,
  TrendingUp,
  CheckCircle2,
  Globe,
  Fingerprint,
  Smartphone,
  BarChart3,
  Users,
  Award,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoDialogOpen, setDemoDialogOpen] = useState(false);
  const [signupDialogOpen, setSignupDialogOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">ArcaVault</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </a>
            <a href="#security" className="text-sm font-medium hover:text-primary transition-colors">
              Security
            </a>
            <a href="#compliance" className="text-sm font-medium hover:text-primary transition-colors">
              Compliance
            </a>
            <a href="#dashboard" className="text-sm font-medium hover:text-primary transition-colors">
              Dashboard
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Dialog open={demoDialogOpen} onOpenChange={setDemoDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" size="sm">
                  Book Demo
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Book a Demo</DialogTitle>
                  <DialogDescription>
                    Schedule a personalized demo with our institutional specialists
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="your@company.com" />
                  </div>
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input id="company" placeholder="Your company" />
                  </div>
                  <Button className="w-full">Schedule Demo</Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog open={signupDialogOpen} onOpenChange={setSignupDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm">Get Started</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Your Wallet</DialogTitle>
                  <DialogDescription>
                    Join thousands of institutions securing their digital assets
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="signup-email">Email</Label>
                    <Input id="signup-email" type="email" placeholder="your@company.com" />
                  </div>
                  <div>
                    <Label htmlFor="signup-password">Password</Label>
                    <Input id="signup-password" type="password" placeholder="••••••••" />
                  </div>
                  <Button className="w-full">Create Wallet</Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-card p-4 space-y-3">
            <a href="#features" className="block text-sm font-medium hover:text-primary">
              Features
            </a>
            <a href="#security" className="block text-sm font-medium hover:text-primary">
              Security
            </a>
            <a href="#compliance" className="block text-sm font-medium hover:text-primary">
              Compliance
            </a>
            <a href="#dashboard" className="block text-sm font-medium hover:text-primary">
              Dashboard
            </a>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1">
                Demo
              </Button>
              <Button size="sm" className="flex-1">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="w-fit bg-accent text-accent-foreground hover:bg-accent">
                Enterprise-Grade Security
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Institutional Crypto Custody Reimagined
              </h1>
              <p className="text-lg text-muted-foreground">
                ArcaVault delivers best-in-class multifactor authentication and robust digital asset protection for businesses, contractors, vendors, and institutional investors.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Dialog open={signupDialogOpen} onOpenChange={setSignupDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" className="gap-2">
                      Get Started <ArrowRight className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                </Dialog>
                <Dialog open={demoDialogOpen} onOpenChange={setDemoDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="lg" variant="outline">
                      Book a Demo
                    </Button>
                  </DialogTrigger>
                </Dialog>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative h-96 md:h-full min-h-96">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663099904760/R367oCrihUFke2NHBdWLEY/hero-3fa-security-BqUE3YLmDUetxYYrKstG3o.webp"
                alt="3-Factor Authentication Security"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-12 md:py-16 border-y border-border bg-card/50">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">95%</div>
              <p className="text-sm text-muted-foreground mt-2">
                Crypto Market Cap Covered
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">10K+</div>
              <p className="text-sm text-muted-foreground mt-2">
                Coins & Tokens Supported
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">27+</div>
              <p className="text-sm text-muted-foreground mt-2">
                Blockchain Networks
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary">100%</div>
              <p className="text-sm text-muted-foreground mt-2">
                Cold Storage Security
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Enterprise Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools designed for institutional-grade asset management and compliance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Multi-Blockchain */}
            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Globe className="h-5 w-5 text-primary" />
                      Multi-Blockchain Support
                    </CardTitle>
                    <CardDescription>
                      Access 27+ blockchain networks
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">
                  Seamlessly manage assets across Bitcoin, Ethereum, Solana, Polygon, and 23+ other major blockchains with unified portfolio tracking.
                </p>
              </CardContent>
            </Card>

            {/* Web3 Integration */}
            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  Web3 Integration
                </CardTitle>
                <CardDescription>
                  DeFi & dApp connectivity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">
                  Connect to your favorite DeFi platforms and Web3 applications using MetaMask or WalletConnect. Send, swap, purchase, or sell crypto with ease.
                </p>
              </CardContent>
            </Card>

            {/* Compliance */}
            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Compliance Standards
                </CardTitle>
                <CardDescription>
                  KYC/AML & Regulatory Ready
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">
                  Built-in KYC/AML procedures, customer verification, and suspicious activity reporting to meet regulatory requirements across jurisdictions.
                </p>
              </CardContent>
            </Card>

            {/* Transaction Monitoring */}
            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Transaction Monitoring
                </CardTitle>
                <CardDescription>
                  Real-time tracking & alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground">
                  Advanced transaction monitoring with real-time alerts, detailed audit trails, and comprehensive reporting for compliance and risk management.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Security Features */}
      <section id="security" className="py-20 md:py-28 bg-card/50 border-y border-border">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Military-Grade Security
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Three layers of protection for your digital assets
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Biometric */}
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Fingerprint className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Biometric Authentication</h3>
              <p className="text-muted-foreground">
                Your unique fingerprint or facial recognition ensures only you can access your wallet
              </p>
            </div>

            {/* PIN */}
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Lock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Secure PIN Protection</h3>
              <p className="text-muted-foreground">
                A PIN known only to you adds an additional layer of security to every transaction
              </p>
            </div>

            {/* Hardware */}
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Smartphone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold">Hardware Encryption</h3>
              <p className="text-muted-foreground">
                Your private keys are encrypted on a secure element embedded in your ArcaVault Card
              </p>
            </div>
          </div>

          {/* Cold Storage */}
          <div className="mt-16 grid md:grid-cols-2 gap-8 items-center">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663099904760/R367oCrihUFke2NHBdWLEY/cold-storage-visual-CGA2iAdabVi2rnbNTT2ZgZ.webp"
              alt="Cold Storage Wallet"
              className="rounded-2xl w-full"
            />
            <div className="p-8 md:p-12 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">Cold Storage Wallet</h3>
                <p className="text-muted-foreground">
                  Your digital assets remain safe in cold storage and are always just a tap away. No cables, dongles, passwords, or Bluetooth required. The ArcaVault Card and App work seamlessly together to provide the most secure custody solution available.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Air-gapped security architecture</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Offline private key storage</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Tamper-proof hardware design</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance & Regulatory */}
      <section id="compliance" className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Compliance & Regulatory
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built for institutional requirements and regulatory standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Regulatory Framework</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">KYC/AML Compliance</p>
                    <p className="text-sm text-muted-foreground">
                      Know Your Customer and Anti-Money Laundering procedures
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Transaction Monitoring</p>
                    <p className="text-sm text-muted-foreground">
                      Real-time monitoring and suspicious activity reporting
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Audit Trails</p>
                    <p className="text-sm text-muted-foreground">
                      Complete transaction history and compliance documentation
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold">Security Certifications</h3>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663099904760/R367oCrihUFke2NHBdWLEY/compliance-badges-n2YumJhjfyJxKTSQHkoLuD.webp"
                alt="Security Certifications"
                className="rounded-2xl w-full max-w-md"
              />
            </div>
          </div>

          {/* Use Cases */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Banking & Fintech
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Secure custody for digital asset services and institutional banking solutions
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  Crypto Exchanges
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Reduce false declines and enhance security for exchange operations
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5 text-primary" />
                  Gaming & Casinos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Loyalty programs and brand engagement with secure digital asset management
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Mock Dashboard */}
      <section id="dashboard" className="py-20 md:py-28 bg-card/50 border-y border-border">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Institutional Dashboard
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete visibility and control over your digital assets
            </p>
          </div>

          <div className="space-y-6">
            {/* Dashboard Mockup */}
            <Card className="border-primary/20 overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663099904760/R367oCrihUFke2NHBdWLEY/dashboard-mockup-7Y6u36wx3sHRLf4aGu9vcD.webp"
                alt="Institutional Dashboard"
                className="w-full h-auto"
              />
            </Card>
            
            {/* Portfolio Overview */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Portfolio Overview</CardTitle>
                <CardDescription>
                  Real-time asset allocation and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-sm text-muted-foreground">Total Balance</p>
                    <p className="text-2xl font-bold mt-2">$2,847,500</p>
                    <p className="text-xs text-primary mt-1">+12.5% this month</p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-sm text-muted-foreground">Bitcoin Holdings</p>
                    <p className="text-2xl font-bold mt-2">2.45 BTC</p>
                    <p className="text-xs text-muted-foreground mt-1">~$98,200</p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-sm text-muted-foreground">Ethereum Holdings</p>
                    <p className="text-2xl font-bold mt-2">15.8 ETH</p>
                    <p className="text-xs text-muted-foreground mt-1">~$47,400</p>
                  </div>
                  <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                    <p className="text-sm text-muted-foreground">Stablecoins</p>
                    <p className="text-2xl font-bold mt-2">$500,000</p>
                    <p className="text-xs text-muted-foreground mt-1">USDC, USDT</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Transactions */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  Last 5 transactions with compliance status
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "Received", amount: "5.2 BTC", from: "Institutional Partner A", time: "2 hours ago", status: "Verified" },
                    { type: "Sent", amount: "2.1 ETH", to: "DeFi Protocol", time: "6 hours ago", status: "Confirmed" },
                    { type: "Received", amount: "$250,000 USDC", from: "Vendor Payment", time: "1 day ago", status: "Verified" },
                    { type: "Sent", amount: "0.5 BTC", to: "Cold Storage", time: "2 days ago", status: "Confirmed" },
                    { type: "Received", amount: "1,000 USDT", from: "Treasury", time: "3 days ago", status: "Verified" },
                  ].map((tx, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-background rounded-lg border border-border">
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{tx.type}</p>
                        <p className="text-xs text-muted-foreground">
                          {tx.type === "Received" ? `from ${tx.from}` : `to ${tx.to}`}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">{tx.amount}</p>
                        <Badge variant="outline" className="text-xs mt-1">
                          {tx.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Asset Distribution */}
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle>Asset Distribution</CardTitle>
                <CardDescription>
                  Portfolio allocation across cryptocurrencies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Bitcoin", percentage: 35, color: "bg-primary" },
                    { name: "Ethereum", percentage: 25, color: "bg-accent" },
                    { name: "Stablecoins", percentage: 30, color: "bg-primary/60" },
                    { name: "Other Assets", percentage: 10, color: "bg-muted" },
                  ].map((asset, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{asset.name}</span>
                        <span className="text-muted-foreground">{asset.percentage}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className={`h-full ${asset.color}`}
                          style={{ width: `${asset.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Business Value Propositions */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built for Business
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tailored solutions for different institutional needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg">For Contractors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Accept crypto payments securely with instant settlement and compliance tracking
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Multi-currency support</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Instant settlement</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Tax reporting ready</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg">For Vendors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Manage vendor payments and treasury operations with institutional-grade security
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Team management</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Approval workflows</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Audit trails</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-primary/20 hover:border-primary/40 transition-colors">
              <CardHeader>
                <CardTitle className="text-lg">For Investors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Secure custody for institutional portfolios with advanced reporting
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Portfolio analytics</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Risk management</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>Compliance reports</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-primary to-accent text-primary-foreground">
        <div className="container text-center space-y-8">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Secure Your Digital Assets?
          </h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Join thousands of institutions and businesses protecting their crypto with ArcaVault
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Dialog open={signupDialogOpen} onOpenChange={setSignupDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" variant="secondary" className="gap-2">
                  Create Your Wallet <ArrowRight className="h-4 w-4" />
                </Button>
              </DialogTrigger>
            </Dialog>
            <Dialog open={demoDialogOpen} onOpenChange={setDemoDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
                  Schedule a Demo
                </Button>
              </DialogTrigger>
            </Dialog>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-6 w-6 rounded-lg bg-primary flex items-center justify-center">
                  <Shield className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-bold">ArcaVault</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Institutional-grade crypto custody for the modern enterprise
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2026 ArcaVault. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
              <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
