import React from 'react';

export default function CartMobile() {
  return (
    <>

{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 glass-nav shadow-sm h-16 flex justify-between items-center px-margin-mobile md:px-margin-desktop">
<div className="flex items-center gap-md">
<span className="material-symbols-outlined text-primary text-headline-md">bolt</span>
<h1 className="font-headline-md text-headline-md font-extrabold tracking-tight text-primary">Volt & Valve</h1>
</div>
<div className="flex items-center gap-md">
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity">notifications</button>
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity md:hidden">menu</button>
</div>
</header>
<main className="pt-24 px-margin-mobile md:px-margin-desktop max-w-7xl mx-auto w-full">
<div className="flex flex-col lg:flex-row gap-lg">
{/* Cart Items Section */}
<div className="flex-grow space-y-md">
<div className="flex items-center justify-between mb-lg">
<h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">Your Cart</h2>
<span className="font-label-md text-label-md text-secondary">3 Items</span>
</div>
{/* Product Card 1 */}
<div className="cart-item-card bg-surface-container-lowest p-md rounded-[24px] border border-outline-variant flex gap-md items-center">
<div className="w-24 h-24 md:w-32 md:h-32 bg-surface-container rounded-xl overflow-hidden flex-shrink-0">
<img className="w-full h-full object-contain p-xs" data-alt="A high-end, minimalist smartphone in a sleek charcoal black finish, showcased on a clean white studio background with soft ambient lighting. The device features a large bezel-less display and premium metallic edges, reflecting a modern tech aesthetic with precision engineering and high-fidelity detail. The composition is centered with generous white space." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJNmcxEezLYRXa2FndhJwzBacscCH9cuysUZDVSyWQbdHNZ0cfaPwnNYlOl48pvT_hrlpMqdWl5Ar3f2BLz1ZdzrGImbMt7K-Basr9ZMioghJMBhgJosRxs7y_EVx2zHIGKrJ8orTUv370YkLHh9qkyRsx_DZ-b7OIIkm73JEWuC4eMHvwR2tfTrRO8HZg5aJ6aesjt5MkPLfXJoBBdey0ze4ZN7FpJIlZVlCgWO0k8NZ5p7nvnj2YofywhrHx5hP1tLHSdzEMdg"/>
</div>
<div className="flex-grow flex flex-col justify-between h-full">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-body-lg font-semibold text-on-surface">Volt X1 Pro</h3>
<p className="font-label-md text-label-md text-secondary mt-1">256GB, Obsidian Black</p>
</div>
<button className="material-symbols-outlined text-outline hover:text-error transition-colors">delete</button>
</div>
<div className="flex justify-between items-center mt-lg">
<div className="flex items-center bg-surface-container rounded-full px-2 py-1">
<button className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-highest rounded-full transition-colors">-</button>
<span className="px-4 font-label-md text-label-md font-bold">1</span>
<button className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-highest rounded-full transition-colors">+</button>
</div>
<span className="font-headline-md text-headline-md text-primary">$1,099.00</span>
</div>
</div>
</div>
{/* Product Card 2 */}
<div className="cart-item-card bg-surface-container-lowest p-md rounded-[24px] border border-outline-variant flex gap-md items-center">
<div className="w-24 h-24 md:w-32 md:h-32 bg-surface-container rounded-xl overflow-hidden flex-shrink-0">
<img className="w-full h-full object-contain p-xs" data-alt="A pair of premium over-ear headphones with a matte silver finish and luxurious leather ear cushions, presented in a minimalist tech-retail style. The lighting is soft and diffused, highlighting the elegant curves and high-tech materials of the product. The scene is set in a pristine white environment that emphasizes clarity, innovation, and a professional audio experience." src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-M65KtrPdrKGECK_9HCXfSRyEkuupSsw7aITk54qugJFttUVEAUj3wemMTnrSRSmu7xh9EXa8gNd27kRVZXzu-dp1AhRfAaAz94XXSzsM20diCqdJrQbnjmXJLBZmhVghVV4O16ix4XjY0Yr4l7X6jWTvBhaxUPxzRV0j7RvSppyoeq1o4c5IzCHieEFd2P_KxZDUMAndy_iFLDQWYgpQuyihObNT6JeJmVD9zSsHszh2V6Z-VgO8MH23dSIKRubN7DjgEoHw-A"/>
</div>
<div className="flex-grow flex flex-col justify-between h-full">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-body-lg font-semibold text-on-surface">Valve Sonic ANC</h3>
<p className="font-label-md text-label-md text-secondary mt-1">Silver Mist</p>
</div>
<button className="material-symbols-outlined text-outline hover:text-error transition-colors">delete</button>
</div>
<div className="flex justify-between items-center mt-lg">
<div className="flex items-center bg-surface-container rounded-full px-2 py-1">
<button className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-highest rounded-full transition-colors">-</button>
<span className="px-4 font-label-md text-label-md font-bold">1</span>
<button className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-highest rounded-full transition-colors">+</button>
</div>
<span className="font-headline-md text-headline-md text-primary">$349.00</span>
</div>
</div>
</div>
{/* Product Card 3 */}
<div className="cart-item-card bg-surface-container-lowest p-md rounded-[24px] border border-outline-variant flex gap-md items-center">
<div className="w-24 h-24 md:w-32 md:h-32 bg-surface-container rounded-xl overflow-hidden flex-shrink-0">
<img className="w-full h-full object-contain p-xs" data-alt="A cutting-edge smartwatch with a vibrant circular neon display and a surgical-grade stainless steel casing, shown on a pure white background. The strap is a high-performance silicone in deep navy. High-key lighting captures the reflections on the glass and metal, emphasizing its premium build and technical sophistication in a clean, modern electronics catalogue style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCezFx0jxKCvnu_rN4F94PJqYshcqwh9ytOoPgxzPtRtV2wICI1HY6TWG3ngGqM0o9xBwl7kZrtCjIYKb9IaPiZx80qgaVifTMTRkd3WDeXAA82Y9ZUFqvMYV3SqrvkrVtdSmB73MES9B8X59p_Wdck2H-F-3VajSoBkd9nsjhBGiMB5wB67KimfnsjOI3iOEUpEXuI4oyrbUaVOQxGFfGJu4SC-CbQ-jMp9M2bPrvmC5Mn8XU67jAOaILjK7VZCOkUn312ERbstw"/>
</div>
<div className="flex-grow flex flex-col justify-between h-full">
<div className="flex justify-between items-start">
<div>
<h3 className="font-headline-md text-body-lg font-semibold text-on-surface">Volt Gear Gen 5</h3>
<p className="font-label-md text-label-md text-secondary mt-1">44mm, Navy Blue</p>
</div>
<button className="material-symbols-outlined text-outline hover:text-error transition-colors">delete</button>
</div>
<div className="flex justify-between items-center mt-lg">
<div className="flex items-center bg-surface-container rounded-full px-2 py-1">
<button className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-highest rounded-full transition-colors">-</button>
<span className="px-4 font-label-md text-label-md font-bold">2</span>
<button className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container-highest rounded-full transition-colors">+</button>
</div>
<span className="font-headline-md text-headline-md text-primary">$598.00</span>
</div>
</div>
</div>
</div>
{/* Order Summary Sidebar (Desktop) */}
<aside className="hidden lg:block w-96 sticky top-24 h-fit">
<div className="bg-surface-container-low p-lg rounded-[32px] border border-outline-variant shadow-sm">
<h3 className="font-headline-md text-headline-md mb-lg">Summary</h3>
<div className="space-y-md">
<div className="flex justify-between text-body-md">
<span className="text-secondary">Subtotal</span>
<span className="text-on-surface font-semibold">$2,046.00</span>
</div>
<div className="flex justify-between text-body-md">
<span className="text-secondary">Tax (8%)</span>
<span className="text-on-surface font-semibold">$163.68</span>
</div>
<div className="flex justify-between text-body-md border-b border-outline-variant pb-md">
<span className="text-secondary">Shipping</span>
<span className="text-tertiary-container font-semibold">Free</span>
</div>
<div className="flex justify-between pt-md">
<span className="font-headline-md text-headline-md">Total</span>
<span className="font-headline-md text-headline-md text-primary">$2,209.68</span>
</div>
</div>
<button className="w-full mt-lg bg-primary text-on-primary py-4 rounded-xl font-headline-md hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-[0px_4px_12px_rgba(31,41,55,0.15)] flex items-center justify-center gap-sm">
                        Proceed to Checkout
                        <span className="material-symbols-outlined">arrow_forward</span>
</button>
<div className="mt-md flex items-center justify-center gap-xs text-secondary">
<span className="material-symbols-outlined text-[16px]">lock</span>
<span className="font-label-sm text-label-sm">Secure 256-bit SSL Payment</span>
</div>
</div>
</aside>
</div>
</main>
{/* Bottom Checkout Bar (Mobile & Tablet) */}
<div className="lg:hidden fixed bottom-20 left-0 w-full glass-nav p-margin-mobile z-40 border-t border-outline-variant/30 shadow-[0px_-4px_12px_rgba(31,41,55,0.08)]">
<div className="max-w-2xl mx-auto flex flex-col gap-md">
<div className="flex justify-between items-center">
<div className="flex flex-col">
<span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Total Amount</span>
<span className="font-headline-md text-headline-md text-primary">$2,209.68</span>
</div>
<div className="text-right">
<span className="font-label-sm text-label-sm text-tertiary-container block">Free Shipping Included</span>
</div>
</div>
<button className="w-full bg-primary text-on-primary py-4 rounded-xl font-headline-md hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg flex items-center justify-center gap-sm">
                Proceed to Checkout
                <span className="material-symbols-outlined">shopping_cart_checkout</span>
</button>
</div>
</div>
{/* BottomNavBar */}
<nav className="fixed bottom-0 w-full z-50 glass-nav shadow-[0px_-4px_12px_rgba(31,41,55,0.08)] h-20 flex justify-around items-center px-2 pb-safe">
<a className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">home</span>
<span className="font-label-sm text-label-sm">Home</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">search</span>
<span className="font-label-sm text-label-sm">Search</span>
</a>
<a className="flex flex-col items-center justify-center text-primary bg-primary-container/20 rounded-xl px-4 py-1 scale-102 transition-transform duration-200" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' 1` }}>shopping_cart</span>
<span className="font-label-sm text-label-sm">Cart</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 rounded-xl transition-colors" href="#">
<span className="material-symbols-outlined">person</span>
<span className="font-label-sm text-label-sm">Profile</span>
</a>
</nav>


</>
  );
}
