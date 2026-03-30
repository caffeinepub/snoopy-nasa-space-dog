import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Toaster } from "@/components/ui/sonner";
import {
  CheckCircle,
  Copy,
  Menu,
  Rocket,
  Shield,
  Star,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { SiTelegram, SiX } from "react-icons/si";
import { toast } from "sonner";
import { useActor } from "./hooks/useActor";

const SOL_CA = "7LiXn3k8ZS2QYsHVJGdUudgrwiczo6iMtxUbt8e2j8kyww";
const ETH_CA = "0x091Bb71a2123575cf85dD9ad6fbDe81E7A426096";
const X_URL = "https://x.com/snoopynasadog";
const TG_URL = "https://t.me/snoopynasa";
const UNISWAP_URL = `https://app.uniswap.org/#/swap?outputCurrency=${ETH_CA}&chain=mainnet`;

interface TokenStats {
  priceUsd: string;
  marketCap: number;
  volume24h: number;
  liquidity: number;
}

function formatNumber(num: number): string {
  if (num >= 1_000_000_000) return `$${(num / 1_000_000_000).toFixed(2)}B`;
  if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `$${(num / 1_000).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-xs font-mono text-white/80 hover:text-white"
      data-ocid="copy.button"
    >
      {copied ? (
        <CheckCircle className="w-3.5 h-3.5 text-green-400" />
      ) : (
        <Copy className="w-3.5 h-3.5" />
      )}
      {label || (copied ? "Copied!" : "Copy")}
    </button>
  );
}

function Marquee({
  items,
  speed = "normal",
}: { items: string[]; speed?: "normal" | "slow" }) {
  // Repeat 4x for seamless loop — use stable compound key without array index
  const repeated = [
    ...items.map((item) => `${item}|0`),
    ...items.map((item) => `${item}|1`),
    ...items.map((item) => `${item}|2`),
    ...items.map((item) => `${item}|3`),
  ];
  return (
    <div className="marquee-wrapper">
      <div
        className={speed === "slow" ? "marquee-track-slow" : "marquee-track"}
      >
        {repeated.map((key) => (
          <span
            key={key}
            className="px-4 py-1.5 text-sm font-semibold tracking-wider"
          >
            {key.split("|")[0]}
          </span>
        ))}
      </div>
    </div>
  );
}

function Nav({
  mobileOpen,
  setMobileOpen,
}: { mobileOpen: boolean; setMobileOpen: (v: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Tokenomics", href: "#tokenomics" },
    { label: "Buy", href: "#buy" },
    { label: "Roadmap", href: "#roadmap" },
    { label: "Community", href: "#community" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#050510]/95 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a
              href="#hero"
              className="flex items-center gap-2"
              data-ocid="nav.link"
            >
              <span className="text-2xl">🐕</span>
              <span className="font-orbitron font-bold text-lg text-white tracking-wider">
                SNOOPY
              </span>
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-white/70 hover:text-white text-sm font-medium transition-colors hover:text-[#ff3333]"
                  data-ocid="nav.link"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social + mobile */}
            <div className="flex items-center gap-3">
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                data-ocid="nav.link"
              >
                <SiX className="w-4 h-4" />
              </a>
              <a
                href={TG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[#0088cc] transition-colors"
                data-ocid="nav.link"
              >
                <SiTelegram className="w-4 h-4" />
              </a>
              <button
                type="button"
                className="md:hidden text-white p-1"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle menu"
                data-ocid="nav.toggle"
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#050510]/98 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          data-ocid="nav.modal"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white p-2"
            onClick={() => setMobileOpen(false)}
            data-ocid="nav.close_button"
          >
            <X className="w-6 h-6" />
          </button>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-orbitron text-2xl text-white hover:text-[#ff3333] transition-colors"
              onClick={() => setMobileOpen(false)}
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-6 mt-4">
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-white"
              data-ocid="nav.link"
            >
              <SiX className="w-6 h-6" />
            </a>
            <a
              href={TG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-[#0088cc]"
              data-ocid="nav.link"
            >
              <SiTelegram className="w-6 h-6" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#050510]"
    >
      <div className="star-field" />

      {/* Radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#ff3333]/5 blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ff3333]/30 bg-[#ff3333]/10 text-[#ff3333] text-sm font-semibold">
          <span className="live-dot w-2 h-2 rounded-full bg-[#ff3333] inline-block" />
          NASA × PEANUTS × CRYPTO
        </div>

        {/* Hero image */}
        <div className="mb-8 flex justify-center">
          <img
            src="/assets/uploads/img_4152-019d3c85-d894-713d-81da-1708b3c759be-1.jpeg"
            alt="Snoopy NASA Space Dog"
            className="animate-float w-64 h-64 sm:w-80 sm:h-80 object-contain drop-shadow-[0_0_40px_rgba(255,51,51,0.4)] rounded-2xl"
          />
        </div>

        {/* Headline */}
        <h1 className="font-orbitron font-black text-4xl sm:text-6xl lg:text-7xl text-white mb-4 text-glow-red leading-tight">
          THE SPACE DOG
          <br />
          HAS LANDED 🚀
        </h1>

        <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
          The beagle who dreamed of the stars is now immortalized on-chain.
          NASA’s Silver Snoopy Award mascot — pure dog-space nostalgia pump.
          🐕‍🦺
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href={UNISWAP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
            data-ocid="hero.primary_button"
          >
            <Button className="w-full sm:w-auto bg-[#ff3333] hover:bg-[#cc2222] text-white font-orbitron font-bold px-8 py-3 text-base glow-red border-0 h-auto">
              <Rocket className="w-4 h-4 mr-2" /> Buy on Uniswap
            </Button>
          </a>
          <a
            href={TG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto"
            data-ocid="hero.secondary_button"
          >
            <Button
              variant="outline"
              className="w-full sm:w-auto border-[#0088cc]/50 text-[#0088cc] hover:bg-[#0088cc]/10 hover:text-[#0088cc] font-orbitron font-bold px-8 py-3 text-base h-auto bg-transparent"
            >
              <SiTelegram className="w-4 h-4 mr-2" /> Join Telegram
            </Button>
          </a>
        </div>

        {/* CA display */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm flex-wrap justify-center">
            <span className="text-white/40 text-xs font-medium uppercase tracking-wider">
              SOL CA:
            </span>
            <span className="font-mono text-xs text-white/80 break-all">
              {SOL_CA}
            </span>
            <CopyButton text={SOL_CA} />
          </div>
          <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm flex-wrap justify-center">
            <span className="text-white/40 text-xs font-medium uppercase tracking-wider">
              ETH CA:
            </span>
            <span className="font-mono text-xs text-white/80 break-all">
              {ETH_CA}
            </span>
            <CopyButton text={ETH_CA} />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  );
}

function TokenomicsSection() {
  const [stats, setStats] = useState<TokenStats | null>(null);
  const [loading, setLoading] = useState(true);
  const { actor } = useActor();

  const fetchStats = useCallback(async () => {
    try {
      let data: TokenStats | null = null;
      try {
        if (actor) {
          const raw = await actor.getTokenStats("solana", SOL_CA);
          const parsed = JSON.parse(raw);
          const pair = parsed?.pairs?.[0] || parsed;
          data = {
            priceUsd: pair?.priceUsd || "0",
            marketCap: pair?.marketCap || pair?.fdv || 0,
            volume24h: pair?.volume?.h24 || 0,
            liquidity: pair?.liquidity?.usd || 0,
          };
        } else {
          throw new Error("no actor");
        }
      } catch {
        const resp = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${SOL_CA}`,
        );
        const parsed = await resp.json();
        const pair = parsed?.pairs?.[0];
        if (pair) {
          data = {
            priceUsd: pair?.priceUsd || "0",
            marketCap: pair?.marketCap || pair?.fdv || 0,
            volume24h: pair?.volume?.h24 || 0,
            liquidity: pair?.liquidity?.usd || 0,
          };
        }
      }
      if (data) setStats(data);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [actor]);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, [fetchStats]);

  const statCards = [
    {
      label: "Price",
      value: stats ? `$${Number.parseFloat(stats.priceUsd).toFixed(8)}` : null,
      icon: <TrendingUp className="w-5 h-5" />,
      color: "#ffd700",
    },
    {
      label: "Market Cap",
      value: stats ? formatNumber(stats.marketCap) : null,
      icon: <Star className="w-5 h-5" />,
      color: "#ff3333",
    },
    {
      label: "24h Volume",
      value: stats ? formatNumber(stats.volume24h) : null,
      icon: <Zap className="w-5 h-5" />,
      color: "#ffd700",
    },
    {
      label: "Liquidity",
      value: stats ? formatNumber(stats.liquidity) : null,
      icon: <Shield className="w-5 h-5" />,
      color: "#ff3333",
    },
  ];

  const extraStats = [
    { label: "Total Supply", value: "1,000,000,000" },
    { label: "Buy Tax", value: "0%" },
    { label: "Sell Tax", value: "0%" },
  ];

  return (
    <section id="tokenomics" className="relative py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#ff3333]/20 text-[#ff3333] border-[#ff3333]/30 font-orbitron">
            LIVE DATA
          </Badge>
          <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-red mb-4">
            TOKENOMICS
          </h2>
          <div className="flex items-center justify-center gap-2 text-white/50 text-sm">
            <span className="live-dot w-2 h-2 rounded-full bg-green-400 inline-block" />
            Live from DexScreener
          </div>
        </div>

        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12"
          data-ocid="tokenomics.section"
        >
          {statCards.map((card, i) => (
            <div
              key={card.label}
              className="space-card rounded-2xl border border-white/10 bg-[#0d1025] p-6 text-center"
              data-ocid={`tokenomics.card.${i + 1}`}
            >
              <div
                className="flex justify-center mb-3"
                style={{ color: card.color }}
              >
                {card.icon}
              </div>
              <div className="text-white/50 text-xs font-medium uppercase tracking-wider mb-2">
                {card.label}
              </div>
              {loading ? (
                <Skeleton
                  className="h-7 w-full bg-white/10"
                  data-ocid="tokenomics.loading_state"
                />
              ) : (
                <div
                  className="font-orbitron font-bold text-lg"
                  style={{ color: card.color }}
                >
                  {card.value || "—"}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {extraStats.map((item, i) => (
            <div
              key={item.label}
              className="space-card rounded-xl border border-white/5 bg-[#0d1025]/60 p-5 text-center"
              data-ocid={`tokenomics.item.${i + 1}`}
            >
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">
                {item.label}
              </div>
              <div className="font-orbitron text-xl font-bold text-[#ffd700]">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChartSection() {
  return (
    <section id="chart" className="py-16 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl text-white mb-2">
            LIVE CHART
          </h2>
          <p className="text-white/50 text-sm">Powered by DEX Screener</p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/10">
          <iframe
            src={`https://dexscreener.com/solana/${SOL_CA}?embed=1&theme=dark`}
            className="w-full h-[400px] sm:h-[600px]"
            title="DEX Screener Chart"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}

function UniswapSection() {
  return (
    <section id="swap" className="py-16 bg-[#050510]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="font-orbitron font-black text-3xl sm:text-4xl text-white mb-2">
            SWAP NOW
          </h2>
          <p className="text-white/50 text-sm">
            Trade SNOOPY directly on Uniswap
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0d1025]">
          <iframe
            src={`https://app.uniswap.org/#/swap?outputCurrency=${ETH_CA}&chain=mainnet`}
            className="w-full h-[500px]"
            title="Uniswap Swap"
            allow="clipboard-write"
          />
        </div>
      </div>
    </section>
  );
}

function HowToBuySection() {
  const steps = [
    {
      num: "01",
      icon: "🦊",
      title: "Create a Wallet",
      desc: "Download MetaMask for ETH or Phantom for Solana. Store your seed phrase safely — never share it.",
    },
    {
      num: "02",
      icon: "💰",
      title: "Get ETH or SOL",
      desc: "Purchase ETH or SOL on Coinbase, Binance, or any major exchange. Transfer to your wallet.",
    },
    {
      num: "03",
      icon: "🔄",
      title: "Go to a DEX",
      desc: "Visit Uniswap (ETH) or Raydium/Jupiter (SOL). Connect your wallet to get started.",
    },
    {
      num: "04",
      icon: "🚀",
      title: "Swap for SNOOPY",
      desc: "Paste the contract address below, set slippage to 1–3%, and confirm your swap. Welcome aboard!",
    },
  ];

  return (
    <section id="buy" className="py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#ffd700]/20 text-[#ffd700] border-[#ffd700]/30 font-orbitron">
            HOW TO BUY
          </Badge>
          <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-red mb-4">
            JOIN THE MISSION
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, i) => (
            <div
              key={step.num}
              className="space-card rounded-2xl border border-white/10 bg-[#0d1025] p-6"
              data-ocid={`buy.item.${i + 1}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="font-orbitron text-[#ff3333] text-xs font-bold">
                  {step.num}
                </span>
                <span className="text-3xl">{step.icon}</span>
              </div>
              <h3 className="font-orbitron font-bold text-white text-base mb-2">
                {step.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#ff3333]/20 bg-[#ff3333]/5 p-6 sm:p-8">
          <h3 className="font-orbitron font-bold text-white text-center text-lg mb-6">
            Contract Addresses
          </h3>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-[#ff3333] font-orbitron text-xs font-bold uppercase tracking-wider min-w-[50px]">
                SOL
              </span>
              <span className="font-mono text-xs text-white/80 flex-1 break-all">
                {SOL_CA}
              </span>
              <CopyButton text={SOL_CA} />
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <span className="text-[#ffd700] font-orbitron text-xs font-bold uppercase tracking-wider min-w-[50px]">
                ETH
              </span>
              <span className="font-mono text-xs text-white/80 flex-1 break-all">
                {ETH_CA}
              </span>
              <CopyButton text={ETH_CA} />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
            <a
              href={UNISWAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="buy.primary_button"
            >
              <Button className="w-full sm:w-auto bg-[#ff3333] hover:bg-[#cc2222] text-white font-orbitron font-bold h-auto py-3 px-6">
                <Rocket className="w-4 h-4 mr-2" /> Buy on Uniswap
              </Button>
            </a>
            <a
              href={`https://jup.ag/swap/SOL-${SOL_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="buy.secondary_button"
            >
              <Button
                variant="outline"
                className="w-full sm:w-auto border-[#ffd700]/40 text-[#ffd700] hover:bg-[#ffd700]/10 font-orbitron font-bold h-auto py-3 px-6 bg-transparent"
              >
                🪐 Buy on Jupiter
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section id="about" className="py-24 bg-[#050510] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#ff3333]/5 rounded-full blur-[120px]" />
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-[#ff3333]/20 text-[#ff3333] border-[#ff3333]/30 font-orbitron">
            ORIGIN STORY
          </Badge>
          <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-red">
            THE STORY OF SNOOPY
          </h2>
        </div>
        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-white/80 text-lg leading-relaxed text-center">
            Born from the imagination of Charles Schulz in the 1950s, Snoopy
            dreamed of the stars long before mankind reached them. When NASA
            needed a mascot for their Silver Snoopy Award — given to crew and
            contractors for excellence in flight safety — there was only one
            choice.
          </p>
          <div className="my-10 p-8 rounded-2xl border border-[#ffd700]/20 bg-[#ffd700]/5 text-center">
            <p className="font-orbitron text-[#ffd700] text-xl font-bold text-glow-gold leading-relaxed">
              “The little beagle who stared at the moon from his doghouse, now
              immortalized in the cosmos.”
            </p>
          </div>
          <p className="text-white/80 text-lg leading-relaxed text-center">
            SNOOPY isn’t just a token. It’s a tribute to dreaming big, to the
            dogs who look up at the stars and imagine what could be. From the
            pages of Peanuts comics to the Apollo missions, from the doghouse to
            the moon — this is the story of the most famous space dog in
            history.
          </p>
        </div>
      </div>
    </section>
  );
}

function LoreSection() {
  return (
    <section id="lore" className="py-24 bg-[#080818] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ff3333]/5 rounded-full blur-[100px]" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <Badge className="mb-4 bg-[#ff3333]/20 text-[#ff3333] border-[#ff3333]/30 font-orbitron">
              LORE & NARRATIVE
            </Badge>
            <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-red mb-6">
              NASA’S MOST
              <br />
              BELOVED MASCOT
            </h2>
            <div className="space-y-5 text-white/70 text-base leading-relaxed">
              <p>
                Since 1968, NASA has awarded the Silver Snoopy Award to
                employees, contractors, and team members who demonstrate
                exceptional dedication to safety and mission success. The award
                features — you guessed it — Snoopy himself, in a full astronaut
                suit.
              </p>
              <p>
                The connection between Snoopy and NASA runs deep. During the
                Apollo era, Charles Schulz’s beloved beagle was the official
                safety mascot for the space program. Apollo 10’s lunar module
                was even named “Snoopy” — a tribute to the little dog who always
                reached for the sky.
              </p>
              <p>
                Today, SNOOPY token carries that torch. A meme coin built on
                nostalgia, space dreams, and the timeless spirit of a dog who
                refused to stop dreaming.
              </p>
            </div>
            <div className="mt-8 p-5 rounded-xl border border-[#ff3333]/30 bg-[#ff3333]/5">
              <p className="font-orbitron text-[#ff3333] font-bold text-lg text-glow-red">
                “Pure dog-space nostalgia pump. 🐕‍🦺🚀”
              </p>
            </div>
          </div>
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#ff3333]/20 to-transparent blur-2xl" />
              <img
                src="/assets/uploads/img_4152-019d3c85-d894-713d-81da-1708b3c759be-1.jpeg"
                alt="Snoopy NASA Mascot"
                className="relative w-full max-w-md rounded-2xl border border-[#ff3333]/20 shadow-[0_0_60px_rgba(255,51,51,0.2)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface TweetCardProps {
  handle: string;
  name: string;
  content: string;
  views: string;
  time: string;
  avatar: string;
}

function TweetCard({
  handle,
  name,
  content,
  views,
  time,
  avatar,
}: TweetCardProps) {
  return (
    <div className="space-card rounded-2xl border border-white/10 bg-[#0d1025] p-6">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#ff3333] to-[#ffd700] flex items-center justify-center text-white font-bold text-base flex-shrink-0">
          {avatar}
        </div>
        <div>
          <div className="font-bold text-white text-sm">{name}</div>
          <div className="text-white/40 text-xs">{handle}</div>
        </div>
        <SiX className="w-4 h-4 text-white/30 ml-auto" />
      </div>
      <p className="text-white/85 text-sm leading-relaxed mb-4">{content}</p>
      <div className="flex items-center gap-4 text-white/30 text-xs border-t border-white/5 pt-4">
        <span>👁 {views} views</span>
        <span>·</span>
        <span>{time}</span>
      </div>
    </div>
  );
}

function CommunitySection() {
  const tweets: TweetCardProps[] = [
    {
      handle: "@snoopynasadog",
      name: "SNOOPY NASA Space Dog",
      content:
        "Did you know NASA has been using Snoopy as their official safety mascot since 1968? The Silver Snoopy Award is one of the highest honors in the space program — and now the little beagle is on-chain. 🐕🚀 This story hit 26 MILLION views and counting. #SNOOPY #NASA",
      views: "26.4M",
      time: "Viral post",
      avatar: "🐕",
    },
    {
      handle: "@spacehistoryfan",
      name: "Space History 🚀",
      content:
        "NASA literally named Apollo 10’s lunar module ‘Snoopy’ after the Peanuts dog. Charles Schulz’s beagle has been intertwined with the US space program for over 50 years. The SNOOPY token story is the most based thing in crypto right now.",
      views: "8.2M",
      time: "2 days ago",
      avatar: "🛸",
    },
    {
      handle: "@cryptodogfather",
      name: "Crypto Dog Father",
      content:
        "The NASA × Snoopy × Crypto narrative is genuinely insane. This has real viral potential. Astronaut dog. Silver Snoopy Award. 60 years of space history. Now a meme coin. The stars aligned. 🌟 I’m in. $SNOOPY",
      views: "4.1M",
      time: "5 days ago",
      avatar: "🌙",
    },
  ];

  return (
    <section id="community" className="py-24 bg-[#050510]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#ffd700]/20 text-[#ffd700] border-[#ffd700]/30 font-orbitron">
            GOING VIRAL
          </Badge>
          <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-gold mb-4">
            THE VIRAL MOMENT
          </h2>
          <p className="text-white/60 text-xl font-semibold">
            26 Million Views & Counting 🔥
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {tweets.map((tweet) => (
            <TweetCard key={tweet.handle} {...tweet} />
          ))}
        </div>

        <div className="text-center">
          <p className="text-white/50 text-sm mb-6">
            Join thousands who discovered SNOOPY through the viral NASA story.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="community.primary_button"
            >
              <Button className="bg-black hover:bg-black/80 text-white font-orbitron border border-white/20 h-auto py-3 px-6">
                <SiX className="w-4 h-4 mr-2" /> Follow on X
              </Button>
            </a>
            <a
              href={TG_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="community.secondary_button"
            >
              <Button className="bg-[#0088cc] hover:bg-[#0077bb] text-white font-orbitron h-auto py-3 px-6">
                <SiTelegram className="w-4 h-4 mr-2" /> Join Telegram
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoadmapSection() {
  const phases = [
    {
      phase: "Phase 1",
      status: "complete",
      title: "Liftoff 🚀",
      items: [
        "Token launch on Solana & Ethereum",
        "Community building & initial marketing",
        "Website & social channels live",
        "First 10,000 holders",
      ],
    },
    {
      phase: "Phase 2",
      status: "active",
      title: "Orbit 🛸",
      items: [
        "CEX listings applications",
        "Partnership announcements",
        "Viral marketing campaign",
        "100,000 holders milestone",
      ],
    },
    {
      phase: "Phase 3",
      status: "upcoming",
      title: "Moon Mission 🌕",
      items: [
        "Major exchange listing",
        "Influencer partnerships",
        "1,000,000 holders",
        "Trending on all platforms",
      ],
    },
    {
      phase: "Phase 4",
      status: "future",
      title: "Beyond 🌌",
      items: [
        "Space-themed NFT collection",
        "SNOOPY merchandise",
        "NASA collaboration talks",
        "Global recognition",
      ],
    },
  ];

  const statusConfig: Record<
    string,
    { color: string; label: string; bg: string }
  > = {
    complete: { color: "#22c55e", label: "✅ Complete", bg: "#22c55e" },
    active: { color: "#ff3333", label: "🔴 In Progress", bg: "#ff3333" },
    upcoming: { color: "#ffd700", label: "⭐ Upcoming", bg: "#ffd700" },
    future: { color: "#6366f1", label: "🔮 Future", bg: "#6366f1" },
  };

  return (
    <section id="roadmap" className="py-24 bg-[#080818]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#ff3333]/20 text-[#ff3333] border-[#ff3333]/30 font-orbitron">
            MISSION PLAN
          </Badge>
          <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-red mb-4">
            ROADMAP
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {phases.map((phase, i) => {
            const cfg = statusConfig[phase.status];
            return (
              <div
                key={phase.phase}
                className="space-card rounded-2xl border bg-[#0d1025] p-6"
                style={{ borderColor: `${cfg.bg}30` }}
                data-ocid={`roadmap.item.${i + 1}`}
              >
                <div className="mb-4">
                  <div
                    className="font-orbitron text-xs font-bold mb-1"
                    style={{ color: cfg.color }}
                  >
                    {phase.phase}
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-lg">
                    {phase.title}
                  </h3>
                  <span
                    className="inline-block mt-2 text-xs px-2 py-1 rounded-full"
                    style={{ backgroundColor: `${cfg.bg}20`, color: cfg.color }}
                  >
                    {cfg.label}
                  </span>
                </div>
                <ul className="space-y-2">
                  {phase.items.map((item) => (
                    <li
                      key={item}
                      className="text-white/60 text-sm flex items-start gap-2"
                    >
                      <span
                        style={{ color: cfg.color }}
                        className="mt-0.5 flex-shrink-0"
                      >
                        ▸
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const faqs = [
    {
      id: "what-is",
      q: "What is SNOOPY token?",
      a: "SNOOPY is a meme coin inspired by NASA’s official safety mascot — the beloved Peanuts beagle Snoopy. It’s available on both Solana and Ethereum networks, celebrating the historic connection between Charles Schulz’s character and the US space program.",
    },
    {
      id: "how-to-buy",
      q: "How do I buy SNOOPY?",
      a: "You can buy SNOOPY on Uniswap (Ethereum) or Jupiter/Raydium (Solana). Create a wallet (MetaMask for ETH, Phantom for SOL), fund it with ETH or SOL, then swap for SNOOPY using the contract addresses above.",
    },
    {
      id: "is-safe",
      q: "Is SNOOPY safe?",
      a: "SNOOPY has a 0/0 tax (no buy or sell tax). Always do your own research before investing in any cryptocurrency. The contract addresses are publicly verifiable on-chain.",
    },
    {
      id: "contract",
      q: "What is the contract address?",
      a: `Solana: ${SOL_CA}\n\nEthereum: ${ETH_CA}`,
    },
    {
      id: "trade",
      q: "Where can I trade SNOOPY?",
      a: "SNOOPY can be traded on Uniswap (ETH), Jupiter, and Raydium (SOL). The DEX Screener chart above shows real-time price data and trading activity.",
    },
    {
      id: "silver-snoopy",
      q: "What is the Silver Snoopy Award?",
      a: "The Silver Snoopy Award is NASA’s highest honor for flight safety and mission success. Given since 1968 to employees and contractors who demonstrate exceptional commitment, it features Snoopy in a space suit — the same beagle from Peanuts comics.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#050510]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#ff3333]/20 text-[#ff3333] border-[#ff3333]/30 font-orbitron">
            FAQ
          </Badge>
          <h2 className="font-orbitron font-black text-4xl sm:text-5xl text-white text-glow-red">
            QUESTIONS?
          </h2>
        </div>

        <Accordion
          type="single"
          collapsible
          className="space-y-3"
          data-ocid="faq.section"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.id}
              value={faq.id}
              className="rounded-xl border border-white/10 bg-[#0d1025] px-6 overflow-hidden"
              data-ocid={`faq.item.${i + 1}`}
            >
              <AccordionTrigger className="font-orbitron font-semibold text-white text-sm py-5 hover:text-[#ff3333] hover:no-underline [&[data-state=open]]:text-[#ff3333]">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-white/60 text-sm leading-relaxed pb-5 whitespace-pre-line">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#030308] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🐕</span>
            <span className="font-orbitron font-black text-2xl text-white text-glow-red">
              SNOOPY
            </span>
          </div>

          <p className="font-orbitron text-[#ff3333] text-sm font-semibold">
            To the moon and beyond 🚀
          </p>

          <div className="flex items-center gap-4">
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-all"
              data-ocid="footer.link"
            >
              <SiX className="w-4 h-4" />
            </a>
            <a
              href={TG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#0088cc]/20 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#0088cc] transition-all"
              data-ocid="footer.link"
            >
              <SiTelegram className="w-4 h-4" />
            </a>
            <a
              href={`https://dexscreener.com/solana/${SOL_CA}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#00ff88]/10 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#00ff88] transition-all text-xs font-bold"
              data-ocid="footer.link"
            >
              📊
            </a>
          </div>

          <div className="text-center space-y-1">
            <p className="text-white/30 text-xs font-mono">
              SOL: {SOL_CA.slice(0, 20)}...{SOL_CA.slice(-8)}
            </p>
            <p className="text-white/30 text-xs font-mono">
              ETH: {ETH_CA.slice(0, 20)}...{ETH_CA.slice(-8)}
            </p>
          </div>

          <div className="section-divider w-full" />

          <p className="text-white/20 text-xs text-center max-w-2xl">
            SNOOPY token is a meme coin with no intrinsic value or financial
            return expectation. Trading cryptocurrencies carries significant
            risk. Not financial advice. Always DYOR.
          </p>

          <p className="text-white/30 text-xs">
            © {year}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/60 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050510]">
      <Toaster position="top-right" />
      <Nav mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <main>
        <HeroSection />

        {/* Marquee 1 */}
        <div className="py-3 bg-[#ff3333] border-y border-[#cc0000]">
          <Marquee
            items={[
              "🚀 SNOOPY NASA SPACE DOG 🐕",
              "⭐ NASA SPACE DOG ⭐",
              "🌙 TO THE MOON 🌙",
              "🐕 SNOOPY X NASA 🐕",
            ]}
          />
        </div>

        {/* Marquee 2 */}
        <div className="py-2 bg-[#0d0d1a] border-b border-white/5">
          <Marquee
            items={[
              "🗑️ TrashCan 🗑️",
              "♻️ TrashCan ♻️",
              "🗑️ TrashCan 🗑️",
              "🚮 TrashCan 🚮",
            ]}
            speed="slow"
          />
        </div>

        <TokenomicsSection />
        <div className="section-divider" />
        <ChartSection />
        <div className="section-divider" />
        <UniswapSection />
        <div className="section-divider" />
        <HowToBuySection />
        <div className="section-divider" />
        <StorySection />
        <div className="section-divider" />
        <LoreSection />
        <div className="section-divider" />
        <CommunitySection />
        <div className="section-divider" />
        <RoadmapSection />
        <div className="section-divider" />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
