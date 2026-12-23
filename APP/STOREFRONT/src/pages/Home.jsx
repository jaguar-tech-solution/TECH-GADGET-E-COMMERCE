import { useMemo, useState } from "react"
import {
  ArrowRight,
  Check,
  ChevronRight,
  Headphones,
  Heart,
  Laptop,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Truck,
  Watch,
  X,
  Zap,
} from "lucide-react"
import { Link } from "react-router-dom"

const categories = [
  { name: "All gear", icon: Zap },
  { name: "Audio", icon: Headphones },
  { name: "Wearables", icon: Watch },
  { name: "Phones", icon: Smartphone },
  { name: "Computing", icon: Laptop },
]

const products = [
  {
    name: "Studio Pro Headphones",
    category: "Audio",
    detail: "Wireless noise cancelling",
    price: 249,
    rating: "4.9",
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Over-ear wireless headphones",
    imageStyle: "bg-amber-50",
  },
  {
    name: "Pulse Smartwatch",
    category: "Wearables",
    detail: "Your day, in perfect sync",
    price: 189,
    rating: "4.8",
    badge: "NEW ARRIVAL",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Minimal smartwatch with a dark strap",
    imageStyle: "bg-slate-50",
  },
  {
    name: "Everyday Earbuds",
    category: "Audio",
    detail: "Big sound. Tiny case.",
    price: 99,
    rating: "4.7",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Compact wireless earbuds",
    imageStyle: "bg-cyan-50",
  },
  {
    name: "Ultra Slim Laptop",
    category: "Computing",
    detail: "Power to go further",
    price: 1199,
    rating: "4.9",
    badge: "STAFF PICK",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Slim laptop open on a desk",
    imageStyle: "bg-blue-50",
  },
  {
    name: "Pocket Pro Phone",
    category: "Phones",
    detail: "A little more everything",
    price: 899,
    rating: "4.8",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Modern smartphone",
    imageStyle: "bg-slate-50",
  },
  {
    name: "Soundwave Speaker",
    category: "Audio",
    detail: "Room-filling, anywhere",
    price: 139,
    rating: "4.6",
    badge: "",
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=85",
    imageAlt: "Portable wireless speaker",
    imageStyle: "bg-amber-50",
  },
]

const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price)

function Home() {
  const [activeCategory, setActiveCategory] = useState("All gear")
  const [search, setSearch] = useState("")
  const [cartCount, setCartCount] = useState(0)
  const [favorites, setFavorites] = useState([])
  const [menuOpen, setMenuOpen] = useState(false)

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLowerCase()

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All gear" || product.category === activeCategory
      const matchesSearch =
        !query ||
        `${product.name} ${product.category} ${product.detail}`
          .toLowerCase()
          .includes(query)

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  function toggleFavorite(productName) {
    setFavorites((current) =>
      current.includes(productName)
        ? current.filter((name) => name !== productName)
        : [...current, productName],
    )
  }

  return (
    <div className="min-h-screen bg-page font-sans text-ink">
      <div className="bg-navy-900 px-lg py-sm text-center text-supporting text-white">
        <p>
          Good gear, better days. <span className="mx-xs text-cyan-200">·</span>
          Free shipping on orders over $75
        </p>
      </div>

      <header className="sticky top-0 z-header border-b border-border bg-surface">
        <div className="mx-auto flex h-storefront-header max-w-storefront items-center gap-lg px-lg md:px-xl desktop:px-2xl">
          <Link
            to="/"
            className="shrink-0 text-xl font-bold tracking-tight text-brand-primary"
            aria-label="Digigadget home"
          >
            digi<span className="text-blue-600">gadget</span>
            <span className="text-cyan-500">.</span>
          </Link>

          <nav className="hidden items-center gap-xl text-supporting font-medium text-ink-secondary laptop:flex">
            <a className="transition-colors hover:text-ink" href="#shop">
              Shop
            </a>
            <a className="transition-colors hover:text-ink" href="#categories">
              Categories
            </a>
            <a className="transition-colors hover:text-ink" href="#why-us">
              Why us
            </a>
          </nav>

          <form
            className="ml-auto hidden w-full max-w-sm items-center rounded-md border border-border bg-surface-subtle px-md focus-within:border-focus-ring focus-within:ring-2 focus-within:ring-focus-ring tablet:flex"
            role="search"
            onSubmit={(event) => {
              event.preventDefault()
              document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })
            }}
          >
            <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
            <input
              aria-label="Search products"
              className="h-11 w-full bg-transparent px-md text-supporting text-ink outline-none placeholder:text-ink-muted"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search gadgets..."
              type="search"
              value={search}
            />
            <span className="hidden rounded-sm border border-border bg-surface px-xs py-0.5 text-label text-ink-muted desktop:inline">
              /
            </span>
          </form>

          <div className="ml-auto flex items-center gap-sm tablet:ml-0">
            <Link
              className="hidden min-h-touch-min items-center rounded-md px-md text-supporting font-semibold text-ink transition-colors hover:bg-surface-subtle laptop:flex"
              to="/auth"
            >
              Sign in
            </Link>
            <button
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative inline-flex h-touch-min w-touch-min items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-subtle"
              type="button"
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-action-secondary-bg px-1 text-label font-bold text-action-secondary-text">
                {cartCount}
              </span>
            </button>
            <button
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-touch-min w-touch-min items-center justify-center rounded-md text-ink transition-colors hover:bg-surface-subtle laptop:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-border bg-surface px-lg py-md laptop:hidden">
            <div className="mx-auto flex max-w-storefront flex-col">
              <a className="rounded-md px-md py-md text-supporting font-medium hover:bg-surface-subtle" href="#shop" onClick={() => setMenuOpen(false)}>
                Shop
              </a>
              <a className="rounded-md px-md py-md text-supporting font-medium hover:bg-surface-subtle" href="#categories" onClick={() => setMenuOpen(false)}>
                Categories
              </a>
              <a className="rounded-md px-md py-md text-supporting font-medium hover:bg-surface-subtle" href="#why-us" onClick={() => setMenuOpen(false)}>
                Why us
              </a>
              <Link className="rounded-md px-md py-md text-supporting font-semibold text-blue-600 hover:bg-surface-subtle" to="/auth">
                Sign in
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section className="mx-auto max-w-storefront px-lg pt-xl md:px-xl md:pt-2xl desktop:px-2xl">
          <div className="relative isolate overflow-hidden rounded-xl bg-navy-900 px-xl py-3xl text-white shadow-lg sm:px-2xl md:px-3xl md:py-4xl">
            <div className="pointer-events-none absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-blue-600/25 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-1/4 -z-10 h-48 w-48 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="relative grid items-center gap-2xl md:grid-cols-2 md:gap-3xl">
              <div className="max-w-xl">
                <div className="mb-lg inline-flex items-center gap-sm rounded-full border border-white/15 bg-white/10 px-md py-xs text-label font-semibold uppercase tracking-wide text-cyan-200">
                  <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                  Meet your next favorite thing
                </div>
                <h1 className="text-display font-bold text-white">
                  A little more{" "}
                  <span className="text-cyan-200">wow</span> in your everyday.
                </h1>
                <p className="mt-lg max-w-lg text-body leading-relaxed text-white/75">
                  Thoughtful tech, picked for the way you live. Find the gear
                  that makes every day work a little better.
                </p>
                <div className="mt-xl flex flex-wrap items-center gap-md">
                  <a
                    className="inline-flex min-h-touch-min items-center justify-center gap-sm rounded-md bg-action-secondary-bg px-xl text-button font-semibold text-action-secondary-text shadow-sm transition-colors duration-normal ease-standard hover:bg-action-secondary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
                    href="#shop"
                  >
                    Explore the collection
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <span className="flex items-center gap-xs text-supporting text-white/70">
                    <Star className="h-4 w-4 fill-amber-200 text-amber-200" aria-hidden="true" />
                    Loved by 12,000+ gadget people
                  </span>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute inset-8 rounded-full bg-cyan-500/20 blur-3xl" />
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-md shadow-lg">
                  <img
                    alt="Premium over-ear headphones in a warm studio"
                    className="aspect-product w-full rounded-lg object-cover"
                    src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1200&q=90"
                  />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-lg border border-white/20 bg-navy-950/85 p-md text-white backdrop-blur-md">
                    <div>
                      <p className="text-label font-semibold uppercase tracking-wide text-cyan-200">
                        Sound, reimagined
                      </p>
                      <p className="mt-xs text-supporting font-semibold">
                        Studio Pro Headphones
                      </p>
                    </div>
                    <span className="text-subheading font-bold">$249</span>
                  </div>
                </div>
                <div className="absolute -left-4 top-8 hidden items-center gap-sm rounded-lg bg-surface px-md py-sm text-ink shadow-md sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-status-success-bg text-status-success-text">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-supporting font-semibold">Quality, guaranteed</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Shop by category"
          className="mx-auto max-w-storefront px-lg py-3xl md:px-xl desktop:px-2xl"
          id="categories"
        >
          <div className="mb-xl flex items-end justify-between gap-lg">
            <div>
              <p className="text-label font-semibold uppercase tracking-wide text-blue-600">
                Find your thing
              </p>
              <h2 className="mt-xs text-section-heading font-bold text-ink">
                Shop by category
              </h2>
            </div>
            <a
              className="hidden items-center gap-xs text-supporting font-semibold text-ink-link transition-colors hover:text-ink-link-hover sm:inline-flex"
              href="#shop"
            >
              Browse everything
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="grid grid-cols-2 gap-md sm:grid-cols-3 laptop:grid-cols-5">
            {categories.map(({ name, icon: Icon }) => (
              <button
                aria-pressed={activeCategory === name}
                className={`group flex min-h-24 items-center gap-md rounded-lg border px-lg py-md text-left transition-all duration-normal ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 ${
                  activeCategory === name
                    ? "border-brand-primary bg-brand-primary text-white shadow-sm"
                    : "border-border bg-surface text-ink hover:border-blue-600/40 hover:bg-blue-50"
                }`}
                key={name}
                onClick={() => {
                  setActiveCategory(name)
                  document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })
                }}
                type="button"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md transition-colors ${
                    activeCategory === name
                      ? "bg-white/10 text-cyan-200"
                      : "bg-surface-subtle text-blue-600 group-hover:bg-white"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-supporting font-semibold">{name}</span>
              </button>
            ))}
          </div>
        </section>

        <section
          className="mx-auto max-w-storefront px-lg pb-4xl md:px-xl desktop:px-2xl"
          id="shop"
        >
          <div className="mb-xl flex flex-wrap items-end justify-between gap-lg">
            <div>
              <p className="text-label font-semibold uppercase tracking-wide text-blue-600">
                Curated for you
              </p>
              <h2 className="mt-xs text-section-heading font-bold text-ink">
                The good stuff
              </h2>
            </div>
            <label className="flex w-full items-center gap-sm rounded-md border border-border bg-surface px-md tablet:hidden">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
              <input
                aria-label="Search products"
                className="h-11 w-full bg-transparent text-supporting text-ink outline-none placeholder:text-ink-muted"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search gadgets..."
                type="search"
                value={search}
              />
            </label>
            <p className="hidden text-supporting text-ink-secondary sm:block">
              {visibleProducts.length} handpicked{" "}
              {visibleProducts.length === 1 ? "favorite" : "favorites"}
            </p>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-lg sm:grid-cols-2 laptop:grid-cols-3 desktop:grid-cols-4">
              {visibleProducts.map((product) => {
                const isFavorite = favorites.includes(product.name)

                return (
                  <article
                    className="group overflow-hidden rounded-lg border border-border bg-surface shadow-sm transition-all duration-normal ease-standard hover:-translate-y-1 hover:shadow-md"
                    key={product.name}
                  >
                    <div className={`relative overflow-hidden ${product.imageStyle}`}>
                      <img
                        alt={product.imageAlt}
                        className="aspect-product w-full object-cover transition-transform duration-slow ease-standard group-hover:scale-105"
                        loading="lazy"
                        src={product.image}
                      />
                      {product.badge && (
                        <span className="absolute left-md top-md rounded-sm bg-surface px-sm py-xs text-label font-semibold tracking-wide text-ink shadow-sm">
                          {product.badge}
                        </span>
                      )}
                      <button
                        aria-label={`${isFavorite ? "Remove from" : "Add to"} favorites: ${product.name}`}
                        aria-pressed={isFavorite}
                        className={`absolute right-md top-md flex h-touch-min w-touch-min items-center justify-center rounded-full bg-surface opacity-95 shadow-sm backdrop-blur transition-colors hover:text-status-error-text ${
                          isFavorite ? "text-status-error-text" : "text-ink-secondary"
                        }`}
                        onClick={() => toggleFavorite(product.name)}
                        type="button"
                      >
                        <Heart
                          className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <div className="p-lg">
                      <div className="flex items-center justify-between gap-sm">
                        <p className="text-label font-semibold uppercase tracking-wide text-ink-muted">
                          {product.category}
                        </p>
                        <span className="inline-flex items-center gap-xs text-label font-medium text-ink-secondary">
                          <Star className="h-3.5 w-3.5 fill-amber-600 text-amber-600" aria-hidden="true" />
                          {product.rating}
                        </span>
                      </div>
                      <h3 className="mt-sm text-subheading font-semibold text-ink">
                        {product.name}
                      </h3>
                      <p className="mt-xs text-supporting text-ink-secondary">
                        {product.detail}
                      </p>
                      <div className="mt-lg flex items-center justify-between gap-sm">
                        <span className="text-subheading font-bold text-ink">
                          {formatPrice(product.price)}
                        </span>
                        <button
                          className="inline-flex min-h-touch-min items-center gap-xs rounded-md bg-action-primary-bg px-md text-supporting font-semibold text-action-primary-text transition-colors duration-fast hover:bg-action-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2"
                          onClick={() => setCartCount((count) => count + 1)}
                          type="button"
                        >
                          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                          Add
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-surface px-lg py-4xl text-center">
              <Search className="mx-auto h-8 w-8 text-ink-muted" aria-hidden="true" />
              <h3 className="mt-md text-subheading font-semibold text-ink">
                No gadgets found
              </h3>
              <p className="mt-xs text-supporting text-ink-secondary">
                Try a different search or choose another category.
              </p>
              <button
                className="mt-lg rounded-md px-lg py-md text-supporting font-semibold text-ink-link hover:text-ink-link-hover"
                onClick={() => {
                  setSearch("")
                  setActiveCategory("All gear")
                }}
                type="button"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>

        <section className="border-y border-border bg-surface" id="why-us">
          <div className="mx-auto grid max-w-storefront gap-xl px-lg py-2xl sm:grid-cols-3 md:px-xl desktop:px-2xl">
            <div className="flex items-center gap-md">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-supporting font-semibold text-ink">Fast, free shipping</h3>
                <p className="mt-xs text-label text-ink-secondary">On every order over $75</p>
              </div>
            </div>
            <div className="flex items-center gap-md">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-cyan-50 text-cyan-500">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-supporting font-semibold text-ink">Quality you can trust</h3>
                <p className="mt-xs text-label text-ink-secondary">Only gear we'd use ourselves</p>
              </div>
            </div>
            <div className="flex items-center gap-md">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-green-50 text-green-600">
                <Check className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-supporting font-semibold text-ink">Easy 30-day returns</h3>
                <p className="mt-xs text-label text-ink-secondary">Love it or send it back</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-navy-950 text-white">
        <div className="mx-auto flex max-w-storefront flex-col gap-lg px-lg py-xl sm:flex-row sm:items-center sm:justify-between md:px-xl desktop:px-2xl">
          <Link
            className="text-lg font-bold tracking-tight"
            to="/"
            aria-label="Digigadget home"
          >
            digi<span className="text-cyan-200">gadget</span>
            <span className="text-cyan-500">.</span>
          </Link>
          <p className="text-label text-white/60">
            Good gear for wherever life takes you. © {new Date().getFullYear()} Digigadget.
          </p>
          <Link
            className="inline-flex items-center gap-xs text-supporting font-medium text-white/80 transition-colors hover:text-white"
            to="/auth"
          >
            Your account
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </div>
  )
}

export default Home
