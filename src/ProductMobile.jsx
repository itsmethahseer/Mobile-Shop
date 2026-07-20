import React from 'react';

export default function ProductMobile() {
  return (
    <>

{/* Top App Bar */}
<header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm flex justify-between items-center px-margin-mobile h-16 w-full">
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-primary hover:opacity-80 transition-opacity cursor-pointer active:scale-95 duration-150" data-icon="arrow_back">arrow_back</span>
<span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">Volt &amp; Valve</span>
</div>
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity cursor-pointer active:scale-95 duration-150" data-icon="share">share</span>
<span className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity cursor-pointer active:scale-95 duration-150" data-icon="favorite">favorite</span>
</div>
</header>
<main className="pt-16 pb-32 max-w-7xl mx-auto md:px-margin-desktop">
{/* Image Gallery Cluster */}
<section className="w-full md:grid md:grid-cols-12 md:gap-lg md:mt-lg">
{/* Main Display */}
<div className="relative w-full aspect-square md:col-span-8 bg-surface-container-low overflow-hidden rounded-none md:rounded-[24px] shadow-[0px_4px_12px_rgba(31,41,55,0.08)] group">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A high-fidelity studio shot of a sleek, titanium-bodied smartphone with a massive edge-to-edge OLED display. The phone is floating against a minimalist white background with soft, diffused professional lighting. The reflection on the screen shows a vibrant, high-contrast wallpaper of electric blue and neon cyan waves. The overall aesthetic is clean, premium, and futuristic." id="main-image" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLYmgUUz4X4aLWrrV5qPrySkmjb0U5PKCACJkkO2TRs59raGtCfLRLSC7DPSmSCxTiKZWDHyHCpiCUe86j0Mh6dEHGeadbG4qEMW71xy2kPA4OJBFqt87Zv6Xn2Zv1HWrb9kNawNjrH5cGWw_nJhag1jD_EO-GqRE1B4CgoT_iyvvKzusZ8h0nIARWCIwVByxeawt_9u-xtMbXRyVhMwspFfbdC2LRAEtE9AsyBib7Loa5etPOV5lHMBrONR0nB3yviLI84558EQ"/>
<div className="absolute bottom-md left-1/2 -translate-x-1/2 flex gap-xs md:hidden">
<div className="w-2 h-2 rounded-full bg-primary"></div>
<div className="w-2 h-2 rounded-full bg-outline-variant"></div>
<div className="w-2 h-2 rounded-full bg-outline-variant"></div>
</div>
</div>
{/* Thumbnail Sidebar (Desktop) */}
<div className="hidden md:flex md:col-span-4 flex-col gap-md">
<div className="aspect-square bg-surface-container-low rounded-[24px] overflow-hidden cursor-pointer active-thumb shadow-sm hover:shadow-md transition-shadow">
<img className="w-full h-full object-cover" data-alt="Close-up macro photography of the camera module of a premium smartphone. The three large lenses are arranged vertically, reflecting a soft blue light. The housing is made of brushed titanium with precision-milled edges, emphasizing high-performance engineering and luxury craftsmanship." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNJwEPdq0UuesAtoUYaM7e879rfpIL2F7NBSBWU3z37U63KFVTOnd1QoZ255xQLjBrM0VCdkUQvuknK8irkedH6WmCrme_Pzw5XNQXTRCY-Cey4UIkF8yzeJ8DTXSHz4ungYdqCShrPjhJ8ypnwXZJIwCZYEeO7weYojSfCNYcN9coVJNtjXtL0YA6QMzcd4x8_MW_ti0dGL06vYbkxBcOz9nmF4KSJX6SwYHXROd1ywKyqZHPg5fJAGdpIXmwpKWugIfvCV1oww"/>
</div>
<div className="aspect-square bg-surface-container-low rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow">
<img className="w-full h-full object-cover" data-alt="The side profile of an ultra-slim high-end smartphone showcasing a minimalist button layout and a polished metallic frame. The background is a clean, bright studio setting that highlights the phone's thinness and high-quality build materials. Subtle highlights catch the curved edge of the screen." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsk86yx4EHuoOuUOPtOKQVcIauiGoa19X5IZAnMK-sDGNkgNvqik9O9L556lc8pGCz7fzDDpd_QFJA2ZJjG3YK3xVYhryB9-YpfkkZjbCVtRJco4gUrs5nIQVykaZ_GiAbA2W-CWaa6Frtd74lls2Rgjz9mx5DeCkZ7LZTwRPUy6y88XQ6dz8YNlx3NmKtDMMs5WSJc1yl3U0J0PBru1oxnYxV5rrBB-1eSOkDEOKSfT6uaIIk9sYfcnZcmUm6lXCvLwFaYlKGqg"/>
</div>
<div className="aspect-square bg-surface-container-low rounded-[24px] overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-shadow">
<img className="w-full h-full object-cover" data-alt="A lifestyle shot of a premium smartphone held in a hand against a modern architectural background. The screen displays a complex data visualization dashboard with electric blue accents, conveying the power and utility of the device in a professional setting. The lighting is bright and natural." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmKFNa6zMGbPzpw-wEz3WQMXY6REuh1e892hnRsjhIfY-fsZFXZRz5trpjTJOYbvIn8Df8opIKbvI3BCpchbcIRE_jk1Ef1OLCin9gT5UdQGeYZxv63DMr3XN1wiXoJKpZFvHm-QjK-TdqKDTO-NpWTrtvEWsZ4kJrrBCU-UEOjHVrqOCI3Ztme_5uqbIbrj_k_Cl_tj6HLiqJJbqZNbk-r2lFkrgkS6whsvK5MsRtzUzyh122qm7kpXkuy1AHeGS6dxeupE250w"/>
</div>
</div>
</section>
{/* Product Information Canvas */}
<section className="px-margin-mobile mt-lg md:grid md:grid-cols-12 md:gap-xl">
<div className="md:col-span-7">
{/* Title and Price */}
<div className="flex flex-col gap-xs">
<span className="font-label-md text-label-md text-primary tracking-widest uppercase">Apex Series</span>
<h1 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Volt &amp; Valve Apex Pro 5</h1>
<div className="flex items-baseline gap-sm mt-xs">
<span className="font-display-lg text-display-lg text-on-surface">$1,299.00</span>
<span className="font-body-md text-body-md text-outline line-through">$1,449.00</span>
</div>
</div>
{/* Rating */}
<div className="flex items-center gap-sm mt-md">
<div className="flex text-primary">
<span className="material-symbols-outlined filled-icon" data-icon="star" style={{ fontVariationSettings: `'FILL' 1` }}>star</span>
<span className="material-symbols-outlined filled-icon" data-icon="star" style={{ fontVariationSettings: `'FILL' 1` }}>star</span>
<span className="material-symbols-outlined filled-icon" data-icon="star" style={{ fontVariationSettings: `'FILL' 1` }}>star</span>
<span className="material-symbols-outlined filled-icon" data-icon="star" style={{ fontVariationSettings: `'FILL' 1` }}>star</span>
<span className="material-symbols-outlined" data-icon="star_half">star_half</span>
</div>
<span className="font-label-md text-label-md text-on-surface-variant">4.8 (1,240 Reviews)</span>
</div>
{/* Description */}
<div className="mt-xl">
<h3 className="font-headline-md text-headline-md text-on-surface mb-sm">Unrivaled Innovation</h3>
<p className="font-body-md text-body-md text-on-surface-variant leading-relaxed">
                        Experience the pinnacle of mobile technology. The Apex Pro 5 features our most advanced 144Hz Pro-Motion display, the revolutionary Ion-X chip for lightning-fast processing, and a professional-grade triple-lens system that redefines mobile photography. Encased in aerospace-grade titanium, it’s not just a phone—it’s a masterpiece of precision engineering.
                    </p>
</div>
{/* Status Chip */}
<div className="mt-lg flex gap-sm">
<div className="inline-flex items-center px-md py-xs rounded-full bg-tertiary-container/10 text-tertiary-container border border-tertiary-container/20">
<span className="material-symbols-outlined text-[18px] mr-1" data-icon="check_circle">check_circle</span>
<span className="font-label-sm text-label-sm uppercase tracking-wider">In Stock</span>
</div>
<div className="inline-flex items-center px-md py-xs rounded-full bg-secondary-container/10 text-on-secondary-container border border-outline-variant">
<span className="material-symbols-outlined text-[18px] mr-1" data-icon="local_shipping">local_shipping</span>
<span className="font-label-sm text-label-sm uppercase tracking-wider">Free Shipping</span>
</div>
</div>
</div>
{/* Bento Specifications Grid */}
<div className="md:col-span-5 mt-xl md:mt-0 flex flex-col gap-md">
<h3 className="font-headline-md text-headline-md text-on-surface">Technical Specs</h3>
<div className="grid grid-cols-1 gap-md">
{/* Spec Card: Battery */}
<div className="p-lg bg-surface-container-low rounded-[24px] border border-outline-variant flex items-center gap-lg hover:shadow-md transition-shadow">
<div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[32px]" data-icon="battery_charging_full">battery_charging_full</span>
</div>
<div>
<span className="block font-label-md text-label-md text-on-surface-variant">Battery Life</span>
<span className="block font-headline-md text-headline-md text-on-surface">48 Hours</span>
<p className="font-label-sm text-label-sm text-outline mt-xs">5,500mAh + 120W Charging</p>
</div>
</div>
{/* Spec Card: Camera */}
<div className="p-lg bg-surface-container-low rounded-[24px] border border-outline-variant flex items-center gap-lg hover:shadow-md transition-shadow">
<div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[32px]" data-icon="photo_camera">photo_camera</span>
</div>
<div>
<span className="block font-label-md text-label-md text-on-surface-variant">Camera System</span>
<span className="block font-headline-md text-headline-md text-on-surface">200MP Triple</span>
<p className="font-label-sm text-label-sm text-outline mt-xs">8K Video &amp; Pro-Raw Mode</p>
</div>
</div>
{/* Spec Card: Display */}
<div className="p-lg bg-surface-container-low rounded-[24px] border border-outline-variant flex items-center gap-lg hover:shadow-md transition-shadow">
<div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined text-[32px]" data-icon="screenshot_region">screenshot_region</span>
</div>
<div>
<span className="block font-label-md text-label-md text-on-surface-variant">Display Technology</span>
<span className="block font-headline-md text-headline-md text-on-surface">6.8" OLED</span>
<p className="font-label-sm text-label-sm text-outline mt-xs">144Hz Variable Refresh</p>
</div>
</div>
</div>
</div>
</section>
{/* Detailed Spec Table */}
<section className="px-margin-mobile mt-3xl mb-xl">
<h3 className="font-headline-md text-headline-md text-on-surface mb-lg">Complete Specifications</h3>
<div className="flex flex-col gap-0 border-t border-surface-container-highest">
<div className="flex justify-between py-md border-b border-surface-container-highest">
<span className="font-label-md text-label-md text-on-secondary-fixed-variant">Processor</span>
<span className="font-body-md text-body-md text-on-surface">Ion-X Neural Architecture (4nm)</span>
</div>
<div className="flex justify-between py-md border-b border-surface-container-highest">
<span className="font-label-md text-label-md text-on-secondary-fixed-variant">Memory</span>
<span className="font-body-md text-body-md text-on-surface">16GB LPDDR5X RAM</span>
</div>
<div className="flex justify-between py-md border-b border-surface-container-highest">
<span className="font-label-md text-label-md text-on-secondary-fixed-variant">Storage Options</span>
<span className="font-body-md text-body-md text-on-surface">256GB / 512GB / 1TB NVMe</span>
</div>
<div className="flex justify-between py-md border-b border-surface-container-highest">
<span className="font-label-md text-label-md text-on-secondary-fixed-variant">Water Resistance</span>
<span className="font-body-md text-body-md text-on-surface">IP68 (Up to 6m for 30 min)</span>
</div>
<div className="flex justify-between py-md border-b border-surface-container-highest">
<span className="font-label-md text-label-md text-on-secondary-fixed-variant">Weight</span>
<span className="font-body-md text-body-md text-on-surface">212g (Titanium Build)</span>
</div>
</div>
</section>
</main>
{/* Sticky Bottom CTA */}
<div className="fixed bottom-0 left-0 w-full z-50 bg-surface/80 backdrop-blur-md px-margin-mobile py-md border-t border-surface-container-highest md:border-none">
<div className="max-w-7xl mx-auto flex items-center justify-between gap-md">
<div className="hidden md:flex flex-col">
<span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Total Price</span>
<span className="font-headline-md text-headline-md text-on-surface font-bold">$1,299.00</span>
</div>
<div className="flex-1 md:flex-none flex gap-md">
<button className="flex-1 md:w-48 h-14 bg-secondary-container/20 border-2 border-secondary text-on-secondary-container font-label-md text-label-md rounded-xl flex items-center justify-center gap-sm hover:bg-secondary-container/30 transition-all active:scale-95">
<span className="material-symbols-outlined" data-icon="compare_arrows">compare_arrows</span>
                    Compare
                </button>
<button className="flex-[2] md:w-64 h-14 bg-primary text-on-primary font-label-md text-label-md rounded-xl flex items-center justify-center gap-sm shadow-[0px_4px_12px_rgba(0,74,198,0.2)] hover:scale-[1.02] active:scale-95 transition-all">
<span className="material-symbols-outlined filled-icon" data-icon="shopping_cart" style={{ fontVariationSettings: `'FILL' 1` }}>shopping_cart</span>
                    Add to Cart
                </button>
</div>
</div>
</div>
{/* Micro-interaction Script */}


</>
  );
}
