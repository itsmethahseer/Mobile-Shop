import React from 'react';

export default function ProfileMobile() {
  return (
    <>

{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-margin-mobile">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-[28px]" data-icon="bolt">bolt</span>
<h1 className="font-headline-md text-headline-md font-extrabold tracking-tight text-primary">Volt &amp; Valve</h1>
</div>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity" data-icon="notifications">notifications</button>
</div>
</header>
<main className="pt-24 pb-32 px-margin-mobile max-w-2xl mx-auto">
{/* Profile Header Section */}
<section className="flex flex-col items-center mb-xl">
<div className="relative group">
<div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary-container p-1 bg-surface-container-lowest shadow-sm">
<img className="w-full h-full object-cover rounded-full" data-alt="A professional studio portrait of a modern tech enthusiast with a warm, confident expression. The subject is wearing a high-quality sleek charcoal pullover. The background is a clean, bright minimalist studio with soft blue ambient lighting that matches a premium electronics brand aesthetic. High-key lighting highlights the sharp facial features and the premium texture of the clothing." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLBd9D_tsnq8J9gD8HmOmYmeYzKWmJT7J0Yz9E4606qNs01eLtAjYrkqQ2YuKOcESH20vI80IUIeFqOxDaXzw_Jssi6dyOKDVuj37R4zzjiY8bqyaJjFuj7wUYhZ0oBN-vmHr4h5wUtUbKOWD-ZnGLef7E5SQWvHlOuEJtAapgw0uZ9NKr1AKbOdW_0CPPj9aUko9C-e72vPok9yr40Z8d27S9MT4F-DYUPBljvIxIg-sh_na5Nl0OFBEBtcD_NCPzNmHRuCN_oQ"/>
</div>
<button className="absolute bottom-0 right-0 bg-primary text-on-primary w-8 h-8 rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-transform">
<span className="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
</button>
</div>
<h2 className="mt-md font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Alex Sterling</h2>
<p className="font-label-md text-label-md text-on-surface-variant">alex.sterling@example.com</p>
<div className="mt-sm bg-secondary-container/30 px-3 py-1 rounded-full">
<span className="font-label-sm text-label-sm text-on-secondary-container">Pro Member</span>
</div>
</section>
{/* Stats Bento-ish Row */}
<section className="grid grid-cols-2 gap-md mb-xl">
<div className="bg-surface-container-low p-lg rounded-2xl border border-outline-variant/30 hover:shadow-md transition-shadow">
<p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">Orders</p>
<p className="font-headline-md text-headline-md text-on-surface mt-base">12</p>
</div>
<div className="bg-surface-container-low p-lg rounded-2xl border border-outline-variant/30 hover:shadow-md transition-shadow">
<p className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">Points</p>
<p className="font-headline-md text-headline-md text-primary mt-base">2,450</p>
</div>
</section>
{/* Menu List */}
<section className="space-y-sm">
{/* Item 1: My Orders */}
<button className="w-full flex items-center justify-between p-lg bg-surface-container-lowest rounded-2xl shadow-[0px_4px_12px_rgba(31,41,55,0.08)] group hover:bg-secondary-container/10 transition-all duration-200 border border-transparent hover:border-outline-variant">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="shopping_bag">shopping_bag</span>
</div>
<span className="font-body-md text-body-md text-on-surface font-semibold">My Orders</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</button>
{/* Item 2: Saved Items */}
<button className="w-full flex items-center justify-between p-lg bg-surface-container-lowest rounded-2xl shadow-[0px_4px_12px_rgba(31,41,55,0.08)] group hover:bg-secondary-container/10 transition-all duration-200 border border-transparent hover:border-outline-variant">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="favorite">favorite</span>
</div>
<span className="font-body-md text-body-md text-on-surface font-semibold">Saved Items</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</button>
{/* Item 3: Payment Methods */}
<button className="w-full flex items-center justify-between p-lg bg-surface-container-lowest rounded-2xl shadow-[0px_4px_12px_rgba(31,41,55,0.08)] group hover:bg-secondary-container/10 transition-all duration-200 border border-transparent hover:border-outline-variant">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="payments">payments</span>
</div>
<span className="font-body-md text-body-md text-on-surface font-semibold">Payment Methods</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</button>
{/* Item 4: Shipping Addresses */}
<button className="w-full flex items-center justify-between p-lg bg-surface-container-lowest rounded-2xl shadow-[0px_4px_12px_rgba(31,41,55,0.08)] group hover:bg-secondary-container/10 transition-all duration-200 border border-transparent hover:border-outline-variant">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="location_on">location_on</span>
</div>
<span className="font-body-md text-body-md text-on-surface font-semibold">Shipping Addresses</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</button>
{/* Item 5: Settings */}
<button className="w-full flex items-center justify-between p-lg bg-surface-container-lowest rounded-2xl shadow-[0px_4px_12px_rgba(31,41,55,0.08)] group hover:bg-secondary-container/10 transition-all duration-200 border border-transparent hover:border-outline-variant">
<div className="flex items-center gap-md">
<div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary">
<span className="material-symbols-outlined" data-icon="settings">settings</span>
</div>
<span className="font-body-md text-body-md text-on-surface font-semibold">Settings</span>
</div>
<span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</button>
</section>
{/* Logout Button */}
<section className="mt-2xl">
<button className="w-full flex items-center justify-center gap-sm p-lg border-2 border-error/20 text-error font-body-md font-bold rounded-xl hover:bg-error-container/20 transition-colors active:scale-95 duration-150">
<span className="material-symbols-outlined" data-icon="logout">logout</span>
                Logout
            </button>
</section>
</main>
{/* BottomNavBar */}
<nav className="fixed bottom-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-[0px_-4px_12px_rgba(31,41,55,0.08)] flex justify-around items-center h-20 px-2 pb-safe">
<button className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 transition-colors">
<span className="material-symbols-outlined" data-icon="home">home</span>
<span className="font-label-sm text-label-sm">Home</span>
</button>
<button className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 transition-colors">
<span className="material-symbols-outlined" data-icon="search">search</span>
<span className="font-label-sm text-label-sm">Search</span>
</button>
<button className="flex flex-col items-center justify-center text-secondary px-4 py-1 hover:bg-secondary-container/30 transition-colors">
<span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
<span className="font-label-sm text-label-sm">Cart</span>
</button>
{/* Active Tab: Profile */}
<button className="flex flex-col items-center justify-center text-primary bg-primary-container/20 rounded-xl px-4 py-1 scale-102 transition-transform duration-200">
<span className="material-symbols-outlined" data-icon="person" style={{ fontVariationSettings: `'FILL' 1` }}>person</span>
<span className="font-label-sm text-label-sm">Profile</span>
</button>
</nav>


</>
  );
}
