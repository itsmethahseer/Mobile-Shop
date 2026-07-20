import React from 'react';

export default function CartWeb() {
  return (
    <>

{/* TopAppBar Shell */}
<header className="fixed top-0 w-full z-50 bg-surface/80 glass-nav shadow-sm h-16 flex justify-between items-center px-margin-desktop">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[28px]" data-icon="bolt">bolt</span>
<span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">Volt &amp; Valve</span>
</div>
{/* Desktop Nav Items */}
<nav className="hidden md:flex items-center gap-8">
<a className="font-label-md text-label-md text-secondary hover:opacity-80 transition-opacity" href="#">Home</a>
<a className="font-label-md text-label-md text-secondary hover:opacity-80 transition-opacity" href="#">Search</a>
<a className="font-label-md text-label-md text-primary font-bold transition-opacity" href="#">Cart</a>
<a className="font-label-md text-label-md text-secondary hover:opacity-80 transition-opacity" href="#">Profile</a>
</nav>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity" data-icon="notifications">notifications</button>
<button className="md:hidden material-symbols-outlined text-on-surface-variant" data-icon="menu">menu</button>
</div>
</header>
<main className="pt-24 pb-32 px-margin-mobile md:px-margin-desktop max-w-[1440px] mx-auto min-h-screen">
<div className="flex flex-col lg:flex-row gap-8 items-start">
{/* Left Side: Cart Items */}
<section className="w-full lg:w-[65%] space-y-6">
<div className="flex items-baseline justify-between mb-8">
<h1 className="font-headline-lg text-headline-lg text-on-surface">Shopping Cart</h1>
<span className="font-label-md text-label-md text-secondary">3 Items</span>
</div>
{/* Product Card 1 */}
<div className="bg-surface-container-lowest rounded-[24px] p-6 border border-outline-variant premium-shadow flex flex-col sm:flex-row gap-6 transition-transform duration-200 hover:scale-[1.005]">
<div className="w-full sm:w-40 h-40 bg-surface-container-low rounded-xl overflow-hidden flex items-center justify-center p-4">
<img className="w-full h-full object-contain" data-alt="A high-end professional mirrorless camera with a large optical lens, finished in matte black with brushed titanium accents. The camera is centered in a brightly lit, minimalist studio setting with soft neutral shadows and electric blue highlights reflecting off the glass lens elements, matching a premium electronics brand aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOwqFnMSwYXb6k6bxd-sIQzPiIaK9xYCFCAokZa7hdPgr3qyKy4Lj_qK2wAjr76G7qPaXMWNJl7HVEunj_d_IpNlFEQ9diLpHM_fb1lxrn51YZrIb-s7Nwh41zCouNxq4iOuM_2Gb2FOP8C24ol1BkmeTR5Y6UNlQMPkfWxeHCtnMB8T_XH_gUEXdE8xLbzLDuwZ9Z6tyNOIw3uC0eIH3V4640GSqJyZfsqbgZx-83_-FPuj6HWLBNygP0zrJBkALguBXIiogKAw"/>
</div>
<div className="flex-1 flex flex-col justify-between">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-headline-md text-on-surface mb-1">Lumix S5II Hybrid Camera</h3>
<p className="font-label-md text-label-md text-secondary">Tech Specs: 24.2MP | Phase Hybrid AF</p>
</div>
<span className="font-headline-md text-headline-md font-bold text-primary">$1,999.00</span>
</div>
<div className="flex items-center justify-between mt-4 sm:mt-0">
<div className="flex items-center bg-surface-container-low rounded-full px-4 py-2 gap-4">
<button className="material-symbols-outlined text-primary hover:scale-110 active:scale-95 transition-transform" data-icon="remove">remove</button>
<span className="font-label-md text-label-md w-4 text-center">1</span>
<button className="material-symbols-outlined text-primary hover:scale-110 active:scale-95 transition-transform" data-icon="add">add</button>
</div>
<button className="text-error font-label-md text-label-md flex items-center gap-1 hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-sm" data-icon="delete">delete</span>
                                Remove
                            </button>
</div>
</div>
</div>
{/* Product Card 2 */}
<div className="bg-surface-container-lowest rounded-[24px] p-6 border border-outline-variant premium-shadow flex flex-col sm:flex-row gap-6 transition-transform duration-200 hover:scale-[1.005]">
<div className="w-full sm:w-40 h-40 bg-surface-container-low rounded-xl overflow-hidden flex items-center justify-center p-4">
<img className="w-full h-full object-contain" data-alt="Ergonomically designed noise-canceling headphones in a sleek charcoal gray finish. The headphones are presented floating against a clean white background with subtle volumetric lighting and vibrant electric blue neon accents along the ear-cup edges. High-fidelity textures and professional studio lighting emphasize the premium quality of the electronics." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIcFraUgK7RO4_gDShY14pRFCkdurRzXsXGUk7Xd8t28OZvSJOkXxYM6zIxN895EBMSX7h0U9Ucycvtz25QxnCAxOyt3D0AdDKzq1hy96T2760lr0VNfm_O1nbWypN91-Qv09HQT3oHOXOT6uza5Xotv44C0FccENTEM9IBon_VWUCQHeCvrNXD6iqJn-WqJ2fJ7gVB2HaOm9H_KHgwqmRSkhei7IQ231zk67qa0JJkRn8K_lchnZGOWp71FBsyrtqa6kofOjSHg"/>
</div>
<div className="flex-1 flex flex-col justify-between">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-headline-md text-on-surface mb-1">Sonic-X Elite ANC Headphones</h3>
<p className="font-label-md text-label-md text-secondary">Color: Sleek Charcoal</p>
</div>
<span className="font-headline-md text-headline-md font-bold text-primary">$349.00</span>
</div>
<div className="flex items-center justify-between mt-4 sm:mt-0">
<div className="flex items-center bg-surface-container-low rounded-full px-4 py-2 gap-4">
<button className="material-symbols-outlined text-primary hover:scale-110 active:scale-95 transition-transform" data-icon="remove">remove</button>
<span className="font-label-md text-label-md w-4 text-center">1</span>
<button className="material-symbols-outlined text-primary hover:scale-110 active:scale-95 transition-transform" data-icon="add">add</button>
</div>
<button className="text-error font-label-md text-label-md flex items-center gap-1 hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-sm" data-icon="delete">delete</span>
                                Remove
                            </button>
</div>
</div>
</div>
{/* Product Card 3 */}
<div className="bg-surface-container-lowest rounded-[24px] p-6 border border-outline-variant premium-shadow flex flex-col sm:flex-row gap-6 transition-transform duration-200 hover:scale-[1.005]">
<div className="w-full sm:w-40 h-40 bg-surface-container-low rounded-xl overflow-hidden flex items-center justify-center p-4">
<img className="w-full h-full object-contain" data-alt="A modern high-capacity portable power bank with multiple USB-C ports, featuring a translucent industrial design that shows high-tech internal circuitry. The device is placed on a white marble surface under bright daylight with soft shadows and a glowing blue LED status indicator, reflecting the clean tech aesthetic of a premium mobile accessories brand." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhR5ZnAG0y_rraYLryiYiVhGBxvHuQBPcyIevChsWIL6iAADRzeiEhw8Y3gnBUoIi1Tm8ySKJ73XMO3e_iZnbP4WxjCI14I7x3XDfk9U0vcabT_e79Sx7AdBfs8LFoOqUwDaMpDs_XYkhDp1c9aphKWABbOAA3yvng8-BlXzYV_4fDGV1J4jGGVjRnXjw42v-0KYvhGQA6msI-qYgLsRTWsKLLAFthzdYnXUtV5R0JcqSL795kfBeri8SgJZgg4Ueies5gCSMQZg"/>
</div>
<div className="flex-1 flex flex-col justify-between">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-headline-md text-on-surface mb-1">Volt-Mag Pro Power Bank</h3>
<p className="font-label-md text-label-md text-secondary">Capacity: 20,000 mAh</p>
</div>
<span className="font-headline-md text-headline-md font-bold text-primary">$89.00</span>
</div>
<div className="flex items-center justify-between mt-4 sm:mt-0">
<div className="flex items-center bg-surface-container-low rounded-full px-4 py-2 gap-4">
<button className="material-symbols-outlined text-primary hover:scale-110 active:scale-95 transition-transform" data-icon="remove">remove</button>
<span className="font-label-md text-label-md w-4 text-center">2</span>
<button className="material-symbols-outlined text-primary hover:scale-110 active:scale-95 transition-transform" data-icon="add">add</button>
</div>
<button className="text-error font-label-md text-label-md flex items-center gap-1 hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-sm" data-icon="delete">delete</span>
                                Remove
                            </button>
</div>
</div>
</div>
</section>
{/* Right Side: Order Summary */}
<aside className="w-full lg:w-[35%] sticky top-24">
<div className="bg-surface-container rounded-[24px] p-8 border border-outline-variant overlay-shadow space-y-8">
<h2 className="font-headline-md text-headline-md text-on-surface">Order Summary</h2>
<div className="space-y-4">
<div className="flex justify-between font-label-md text-label-md text-secondary">
<span>Subtotal (4 items)</span>
<span>$2,526.00</span>
</div>
<div className="flex justify-between font-label-md text-label-md text-secondary">
<span>Shipping</span>
<span className="text-primary font-bold">FREE</span>
</div>
<div className="flex justify-between font-label-md text-label-md text-secondary">
<span>Estimated Tax</span>
<span>$151.56</span>
</div>
{/* Divider */}
<div className="h-[1px] bg-outline-variant my-6"></div>
<div className="flex justify-between items-baseline">
<span className="font-headline-md text-headline-md text-on-surface">Total</span>
<span className="font-display-lg text-display-lg text-primary">$2,677.56</span>
</div>
</div>
<div className="space-y-4 pt-4">
<button className="w-full bg-primary text-on-primary font-label-md text-label-md py-4 rounded-lg btn-primary-glow hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex justify-center items-center gap-2">
                            Proceed to Checkout
                            <span className="material-symbols-outlined" data-icon="arrow_forward">arrow_forward</span>
</button>
<div className="bg-white/50 p-4 rounded-xl border border-outline-variant/50">
<div className="flex items-center gap-3 text-secondary mb-2">
<span className="material-symbols-outlined text-primary" data-icon="verified">verified</span>
<span className="font-label-sm text-label-sm">Secure Transaction</span>
</div>
<p className="font-label-sm text-label-sm text-secondary-fixed-variant leading-relaxed">
                                Your payment is encrypted and handled through our enterprise-grade security partners.
                            </p>
</div>
</div>
<div className="pt-2">
<button className="w-full flex items-center justify-center gap-2 font-label-md text-label-md text-primary hover:underline transition-all">
<span className="material-symbols-outlined" data-icon="local_offer">local_offer</span>
                            Apply Promo Code
                        </button>
</div>
</div>
{/* Secondary Quick Help Card */}
<div className="mt-6 p-6 bg-surface-container-lowest rounded-[24px] border border-outline-variant flex items-center gap-4">
<div className="w-12 h-12 bg-secondary-container rounded-full flex items-center justify-center">
<span className="material-symbols-outlined text-on-secondary-container" data-icon="support_agent">support_agent</span>
</div>
<div>
<p className="font-label-md text-label-md text-on-surface">Need help with your order?</p>
<a className="font-label-sm text-label-sm text-primary hover:underline" href="#">Contact Expert Support</a>
</div>
</div>
</aside>
</div>
</main>
{/* BottomNavBar (Hidden on Desktop, Visible on Mobile) */}
<nav className="md:hidden fixed bottom-0 w-full z-50 bg-surface/80 glass-nav shadow-[0px_-4px_12px_rgba(31,41,55,0.08)] flex justify-around items-center h-20 px-2 pb-safe">
<a className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined" data-icon="home">home</span>
<span className="font-label-sm text-label-sm">Home</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined" data-icon="search">search</span>
<span className="font-label-sm text-label-sm">Search</span>
</a>
<a className="flex flex-col items-center justify-center text-primary bg-primary-container/20 rounded-xl px-4 py-1 scale-102 transition-transform duration-200" href="#">
<span className="material-symbols-outlined" data-icon="shopping_cart" style={{ fontVariationSettings: `'FILL' 1` }}>shopping_cart</span>
<span className="font-label-sm text-label-sm">Cart</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined" data-icon="person">person</span>
<span className="font-label-sm text-label-sm">Profile</span>
</a>
</nav>


</>
  );
}
