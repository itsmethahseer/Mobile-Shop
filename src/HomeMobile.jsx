import React from 'react';

export default function HomeMobile() {
  return (
    <>

{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-sm">
<div className="flex justify-between items-center px-margin-mobile h-16 w-full max-w-7xl mx-auto">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim" style={{ fontVariationSettings: `'FILL' 1` }}>bolt</span>
<h1 className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary-fixed-dim">Volt &amp; Valve</h1>
</div>
<div className="flex items-center gap-4">
<button className="hover:opacity-80 transition-opacity active:scale-95 duration-150">
<span className="material-symbols-outlined text-on-surface-variant">search</span>
</button>
<button className="hover:opacity-80 transition-opacity active:scale-95 duration-150">
<span className="material-symbols-outlined text-on-surface-variant">notifications</span>
</button>
</div>
</div>
</header>
<main className="pt-20 pb-32 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto">
{/* Search Bar */}
<section className="mb-lg">
<div className="relative group">
<div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-outline">search</span>
</div>
<input className="w-full h-12 pl-12 pr-4 rounded-xl bg-surface-container-low border-none focus:ring-2 focus:ring-primary focus:bg-surface-container-lowest transition-all placeholder:text-outline/70 font-label-md text-label-md" placeholder="Search premium electronics..." type="text"/>
</div>
</section>
{/* Category Scroll */}
<section className="mb-xl -mx-margin-mobile md:mx-0">
<div className="flex overflow-x-auto hide-scrollbar gap-sm px-margin-mobile md:px-0">
<button className="category-chip-active whitespace-nowrap px-6 py-2 rounded-full font-label-md text-label-md transition-all">All</button>
<button className="bg-surface-container-high text-secondary whitespace-nowrap px-6 py-2 rounded-full font-label-md text-label-md hover:bg-secondary-container/30 transition-all">Phones</button>
<button className="bg-surface-container-high text-secondary whitespace-nowrap px-6 py-2 rounded-full font-label-md text-label-md hover:bg-secondary-container/30 transition-all">Laptops</button>
<button className="bg-surface-container-high text-secondary whitespace-nowrap px-6 py-2 rounded-full font-label-md text-label-md hover:bg-secondary-container/30 transition-all">Audio</button>
<button className="bg-surface-container-high text-secondary whitespace-nowrap px-6 py-2 rounded-full font-label-md text-label-md hover:bg-secondary-container/30 transition-all">Wearables</button>
<button className="bg-surface-container-high text-secondary whitespace-nowrap px-6 py-2 rounded-full font-label-md text-label-md hover:bg-secondary-container/30 transition-all">Gaming</button>
</div>
</section>
{/* Featured Deals Hero */}
<section className="mb-3xl">
<div className="hero-gradient rounded-[24px] overflow-hidden relative min-h-[220px] md:min-h-[340px] flex items-center p-lg md:p-2xl shadow-xl">
<div className="z-10 max-w-lg">
<span className="inline-block bg-on-primary-container text-primary-container px-3 py-1 rounded-full font-label-sm text-label-sm mb-md uppercase tracking-wider">Summer Sale</span>
<h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-white mb-sm">Unleash Next-Gen Performance</h2>
<p className="text-white/80 font-body-md text-body-md mb-lg">Save up to 40% on flagship devices this week only. Precision engineered for your lifestyle.</p>
<button className="bg-white text-primary px-8 py-3 rounded-lg font-label-md text-label-md font-bold hover:scale-105 active:scale-95 transition-all shadow-md">Shop Deals</button>
</div>
{/* Abstract Shader Animation */}
<div className="absolute top-0 right-0 w-1/2 h-full opacity-40 mix-blend-overlay pointer-events-none">

</div>
</div>
</section>
{/* New Arrivals Grid */}
<section>
<div className="flex justify-between items-end mb-lg">
<div>
<h3 className="font-headline-md text-headline-md text-on-surface">New Arrivals</h3>
<p className="font-body-md text-body-md text-on-surface-variant">The latest tech, curated for excellence.</p>
</div>
<button className="text-primary font-label-md text-label-md flex items-center gap-1 hover:underline">
                    View All <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
</button>
</div>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-md md:gap-lg">
{/* Product Card 1 */}
<div className="group bg-surface-container-lowest rounded-[24px] p-4 product-card-shadow border border-outline-variant/30 hover:scale-[1.02] transition-all duration-300">
<div className="aspect-square rounded-2xl bg-surface-container-low mb-md overflow-hidden relative flex items-center justify-center p-4">
<img className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="A premium flagship smartphone with a sleek midnight blue finish, showcasing its triple-lens camera system against a clean, bright minimalist studio background. The lighting is soft and high-key, emphasizing the smooth metallic edges and glass finish of the device, aligning with a high-performance luxury tech aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMmF-dFgDHaK1w7YVxzxgJc1CA7t7idytxJlMaYe7XAvk5X86IVy7K9c279C-uHj6WCO1l7jx3Ia5O4CSdvV0xpURq0nQqZfkbw4F8sYBYOs_ozwUmv-JdOvaAEbFGu4NZXtczm2FgTsskpU5Zm2oeZ--IodMogx5Xb4rONmROqIFwUmAq5-P_VlC9BDgAcA5Hyn_gXzyzAHHEBUZfF3nWl5tx0wtoxMg3XvjY_OhTityy5KbUHmQUUyecbDJ5kmPsnY9ne5PbMw"/>
<div className="absolute top-2 right-2">
<span className="bg-primary/10 text-primary px-2 py-1 rounded-md font-label-sm text-[10px] uppercase">New</span>
</div>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-label-md text-label-md text-on-surface mb-1 truncate">Volt Phone 15 Pro</h4>
<p className="font-headline-md text-headline-md text-primary">$1,099</p>
</div>
<button className="w-10 h-10 bg-primary-container text-white rounded-xl flex items-center justify-center shadow-md hover:bg-primary transition-colors active:scale-90 glow-effect">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
{/* Product Card 2 */}
<div className="group bg-surface-container-lowest rounded-[24px] p-4 product-card-shadow border border-outline-variant/30 hover:scale-[1.02] transition-all duration-300">
<div className="aspect-square rounded-2xl bg-surface-container-low mb-md overflow-hidden relative flex items-center justify-center p-4">
<img className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="Professional grade noise-canceling over-ear headphones in matte sleek charcoal. The product is positioned artistically to show the premium leather ear cushions and textured aluminum headband. Minimalist lighting creates sharp shadows and highlights, conveying technical excellence and premium audio quality in a light-mode setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOMYWwXVnDV90GGTCuZ5FNqsTBbdW2ElXmwD_dQ7Ps4-94Xa2wbS47HYYODxdc37v1alg0kmjVpfBYCS2TTdPl3_8KfGlYClBybDsMa3SLRu-zhiKQ_OmJyBBGB4B9BNLgHj109rNggULIKXvBSrpaxsgMyohklQNFbzGB632eDw6IvLMMrvW-q8zwO3-mfbCC0k3hqLRprGD8gKW-RcLDZJB4a53tl9QYZJ9V6OawJuBjW68sRuzJe3E-glZmXc1pjlJ2q-e7JQ"/>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-label-md text-label-md text-on-surface mb-1 truncate">Valve Studio H1</h4>
<p className="font-headline-md text-headline-md text-primary">$349</p>
</div>
<button className="w-10 h-10 bg-primary-container text-white rounded-xl flex items-center justify-center shadow-md hover:bg-primary transition-colors active:scale-90 glow-effect">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
{/* Product Card 3 */}
<div className="group bg-surface-container-lowest rounded-[24px] p-4 product-card-shadow border border-outline-variant/30 hover:scale-[1.02] transition-all duration-300">
<div className="aspect-square rounded-2xl bg-surface-container-low mb-md overflow-hidden relative flex items-center justify-center p-4">
<img className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="A modern titanium-cased smartwatch with a minimalist white silicone band. The vibrant high-resolution screen displays a futuristic fitness tracking interface. The image is bright and airy with clinical precision in focus, emphasizing the high-tech materials and durable construction of the wearable device." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxwBNlgq1cFN3jcvrBf2_Sf4E36aYwJWyRWWk4dVpIw-qT97Jz1HMNVqs8dsn1U03qLVCZmGGD7UxJ5JtGGkYlCnXo7w683gLTMMQPa8pV4wuD7NdXR_BCqo5aOGEt38bSS_8fmYCFEhHWYPyHsHE-ZDc24p3ABFDGQ9xy62qyCoiMgH9KE77Kt4caOtJWSJ2MEHUxfNUDVSFKvStwsNuCypJuOrM0bvLBqDLwPQPV5rSThsHNh2Zgr2J7gFrrNPRSSGzcHQHpbg"/>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-label-md text-label-md text-on-surface mb-1 truncate">Volt Watch Ultra</h4>
<p className="font-headline-md text-headline-md text-primary">$799</p>
</div>
<button className="w-10 h-10 bg-primary-container text-white rounded-xl flex items-center justify-center shadow-md hover:bg-primary transition-colors active:scale-90 glow-effect">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
{/* Product Card 4 */}
<div className="group bg-surface-container-lowest rounded-[24px] p-4 product-card-shadow border border-outline-variant/30 hover:scale-[1.02] transition-all duration-300">
<div className="aspect-square rounded-2xl bg-surface-container-low mb-md overflow-hidden relative flex items-center justify-center p-4">
<img className="w-full h-full object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110" data-alt="An ultra-slim silver high-performance laptop shown partially open to reveal a crisp edge-to-edge display. The keyboard backlight glows subtly with a neon cyan tint. The scene is lit with sophisticated studio lights that highlight the premium aluminum unibody and precise engineering of the professional computing device." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjUCyyKG7WC_isy6XYMwXcu1-BN8cH1qRRqwmU3SGbcr7FbT2xK6iT6WUUKS8-SgR53BXCLs0xTI9ic_I2_uIhfWwEosvwSnJXtEAxLgYZcvE6lJ-Rhsk5yIpKMJs8e76dfzgD5NbOG5yjB8TZ7S3o24N6ANvXGvCyKEPU3y8jVBu55OPhpRx3eIxnxOpOgqauechAXyW6RsNOu9JlP77Z8iPk2siiuuDpQyRSC8GtJkCnkiKvzxUsttviZVNBZCHI34o9LxbLcg"/>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-label-md text-label-md text-on-surface mb-1 truncate">Valve Book X</h4>
<p className="font-headline-md text-headline-md text-primary">$1,499</p>
</div>
<button className="w-10 h-10 bg-primary-container text-white rounded-xl flex items-center justify-center shadow-md hover:bg-primary transition-colors active:scale-90 glow-effect">
<span className="material-symbols-outlined">add</span>
</button>
</div>
</div>
</div>
</section>
</main>
{/* BottomNavBar */}
<nav className="fixed bottom-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-[0px_-4px_12px_rgba(31,41,55,0.08)]">
<div className="flex justify-around items-center h-20 w-full px-2 pb-safe max-w-7xl mx-auto">
{/* Home (Active) */}
<a className="flex flex-col items-center justify-center text-primary dark:text-primary-fixed-dim bg-primary-container/20 rounded-xl px-4 py-1 scale-102 transition-transform duration-200" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' 1` }}>home</span>
<span className="font-label-sm text-label-sm">Home</span>
</a>
{/* Search */}
<a className="flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed-dim px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined">search</span>
<span className="font-label-sm text-label-sm">Search</span>
</a>
{/* Cart */}
<a className="flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed-dim px-4 py-1 hover:bg-secondary-container/30 transition-colors relative" href="#">
<span className="material-symbols-outlined">shopping_cart</span>
<span className="font-label-sm text-label-sm">Cart</span>
<span className="absolute top-1 right-3 bg-error text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">2</span>
</a>
{/* Profile */}
<a className="flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed-dim px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined">person</span>
<span className="font-label-sm text-label-sm">Profile</span>
</a>
</div>
</nav>
{/* Micro-interactions Script */}


</>
  );
}
