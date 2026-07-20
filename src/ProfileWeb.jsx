import React from 'react';

export default function ProfileWeb() {
  return (
    <>

{/* Top Navigation Bar */}
<header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-margin-desktop">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: `'FILL' 1` }}>bolt</span>
<span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">Volt &amp; Valve</span>
</div>
<div className="flex items-center gap-6">
<div className="relative hidden md:block">
<input className="bg-surface-container-low border-none rounded-full py-2 px-10 focus:ring-2 focus:ring-primary w-64 transition-all duration-300" placeholder="Search tech..." type="text"/>
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
</div>
<button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">notifications</button>
<div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold overflow-hidden cursor-pointer">
<img className="w-full h-full object-cover" data-alt="A professional close-up studio portrait of a modern tech entrepreneur in their 30s, wearing a sleek black turtleneck. The lighting is crisp and cool-toned, reflecting a high-end electronics retail aesthetic. The background is a soft, out-of-focus tech showroom with subtle blue and white light accents, emphasizing a premium and innovative mood." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGgS6v81QDeEFNir0QvnchHKCX-G4Pt0cqB21Mr9EzQbHSbaUhzpC_rqrawXkL03t9tuw3ZkMOQoAHGFvq0-HSuG8SvZkL9ct868CUy9FQ20BOoKOl2IJF36_XCJJ3VF1ZbCR3PLCX5EX_Xbu5YdNVzdK8nC4oETX-_Umi0WOIDwlqhE2QQJHwIa5PG68XL0lS9GbUXDmmNtgUqjKXz-IwyYQ2_s_yzJ9sF9UyxeFMfZPIAYGCXlvYRlXcrOGcO4sOZ1gHZqyW2g"/>
</div>
</div>
</header>
<div className="flex pt-16 min-h-screen">
{/* Sidebar Navigation */}
<aside className="w-72 bg-surface-container-lowest fixed h-[calc(100vh-64px)] hidden md:flex flex-col py-lg">
<nav className="flex-1 space-y-1">
<a className="flex items-center gap-4 px-lg py-3 text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#">
<span className="material-symbols-outlined">grid_view</span>
<span className="font-label-md">Dashboard</span>
</a>
<a className="flex items-center gap-4 px-lg py-3 text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#">
<span className="material-symbols-outlined">shopping_bag</span>
<span className="font-label-md">Orders</span>
</a>
<a className="flex items-center gap-4 px-lg py-3 text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#">
<span className="material-symbols-outlined">favorite</span>
<span className="font-label-md">Saved Items</span>
</a>
<a className="flex items-center gap-4 px-lg py-3 text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#">
<span className="material-symbols-outlined">credit_card</span>
<span className="font-label-md">Payments</span>
</a>
<div className="h-px bg-outline-variant/30 my-4 mx-lg"></div>
<a className="flex items-center gap-4 px-lg py-3 active-link transition-all duration-200" href="#">
<span className="material-symbols-outlined" style={{ fontVariationSettings: `'FILL' 1` }}>person</span>
<span className="font-label-md">Profile Settings</span>
</a>
<a className="flex items-center gap-4 px-lg py-3 text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#">
<span className="material-symbols-outlined">location_on</span>
<span className="font-label-md">Addresses</span>
</a>
<a className="flex items-center gap-4 px-lg py-3 text-on-surface-variant hover:bg-surface-container-low transition-all duration-200" href="#">
<span className="material-symbols-outlined">security</span>
<span className="font-label-md">Security</span>
</a>
</nav>
<div className="px-lg mt-auto">
<button className="flex items-center gap-4 w-full px-lg py-3 text-error hover:bg-error-container/20 rounded-xl transition-all duration-200 mb-8">
<span className="material-symbols-outlined">logout</span>
<span className="font-label-md">Sign Out</span>
</button>
</div>
</aside>
{/* Main Content Area */}
<main className="flex-1 md:ml-72 p-margin-desktop">
<div className="max-w-6xl mx-auto">
{/* Welcome Section */}
<div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-xl gap-md">
<div>
<h1 className="font-headline-lg text-headline-lg text-on-surface">Alex Chen</h1>
<p className="text-on-surface-variant font-body-md">Premium Member since Oct 2023 • Seattle, WA</p>
</div>
<div className="flex gap-sm">
<button className="bg-primary text-on-primary px-lg py-2.5 rounded-lg font-label-md hover:scale-[1.02] transition-transform shadow-[0px_4px_12px_rgba(0,74,198,0.2)] flex items-center gap-2">
<span className="material-symbols-outlined text-[20px]">edit</span>
                            Edit Profile
                        </button>
</div>
</div>
{/* Bento Stats Grid */}
<div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-2xl">
<div className="col-span-1 md:col-span-2 bg-primary-container text-on-primary-container p-xl rounded-[24px] shadow-sm relative overflow-hidden group">
<div className="relative z-10">
<span className="font-label-sm uppercase tracking-widest opacity-80">Volt Points Balance</span>
<div className="flex items-baseline gap-2 mt-2">
<span className="font-display-lg text-display-lg">24,850</span>
<span className="material-symbols-outlined text-primary-fixed text-4xl">bolt</span>
</div>
<p className="mt-4 font-body-md opacity-90 max-w-[200px]">You're only 1,150 points away from a $50 tech credit.</p>
</div>
<div className="absolute right-0 top-0 h-full w-48 bg-gradient-to-l from-white/10 to-transparent pointer-events-none"></div>
<span className="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl opacity-10 group-hover:scale-110 transition-transform duration-500">token</span>
</div>
<div className="bg-surface-container-lowest p-lg rounded-[24px] border border-outline-variant/30 shadow-sm card-hover transition-all duration-300">
<div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center text-secondary mb-md">
<span className="material-symbols-outlined">local_shipping</span>
</div>
<h3 className="font-headline-md text-headline-md">12</h3>
<p className="text-on-surface-variant font-label-md">Orders Completed</p>
</div>
<div className="bg-surface-container-lowest p-lg rounded-[24px] border border-outline-variant/30 shadow-sm card-hover transition-all duration-300">
<div className="w-12 h-12 bg-tertiary-container/20 rounded-xl flex items-center justify-center text-tertiary mb-md">
<span className="material-symbols-outlined">star</span>
</div>
<h3 className="font-headline-md text-headline-md">4.9</h3>
<p className="text-on-surface-variant font-label-md">Review Average</p>
</div>
</div>
{/* Main Cards Section */}
<div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
{/* Profile Info & Tech Specs */}
<div className="lg:col-span-2 space-y-lg">
<section className="bg-surface-container-lowest rounded-[24px] border border-outline-variant/30 shadow-sm overflow-hidden">
<div className="px-xl py-lg border-b border-outline-variant/20 flex justify-between items-center">
<h2 className="font-headline-md text-headline-md">Personal Information</h2>
<span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary">more_horiz</span>
</div>
<div className="p-xl space-y-md">
<div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
<div>
<label className="font-label-sm text-on-surface-variant block mb-1">Full Name</label>
<p className="font-body-md text-on-surface py-2 border-b border-surface-container-high">Alex Chen</p>
</div>
<div>
<label className="font-label-sm text-on-surface-variant block mb-1">Email Address</label>
<p className="font-body-md text-on-surface py-2 border-b border-surface-container-high">alex.c@voltvalve.io</p>
</div>
<div>
<label className="font-label-sm text-on-surface-variant block mb-1">Phone Number</label>
<p className="font-body-md text-on-surface py-2 border-b border-surface-container-high">+1 (206) 555-0198</p>
</div>
<div>
<label className="font-label-sm text-on-surface-variant block mb-1">Tech Ecosystem</label>
<div className="flex gap-2 mt-2">
<span className="px-3 py-1 bg-surface-container-low rounded-full text-label-sm text-on-secondary-container">MacOS</span>
<span className="px-3 py-1 bg-surface-container-low rounded-full text-label-sm text-on-secondary-container">Android</span>
<span className="px-3 py-1 bg-surface-container-low rounded-full text-label-sm text-on-secondary-container">IoT Home</span>
</div>
</div>
</div>
</div>
</section>
{/* Recent Orders */}
<section className="bg-surface-container-lowest rounded-[24px] border border-outline-variant/30 shadow-sm overflow-hidden">
<div className="px-xl py-lg border-b border-outline-variant/20 flex justify-between items-center">
<h2 className="font-headline-md text-headline-md">Recent Orders</h2>
<a className="text-primary font-label-md hover:underline" href="#">View All</a>
</div>
<div className="divide-y divide-surface-container-high">
{/* Order Item 1 */}
<div className="p-xl flex items-center justify-between group cursor-pointer hover:bg-surface-container-low transition-colors">
<div className="flex items-center gap-lg">
<div className="w-16 h-16 bg-surface rounded-xl flex items-center justify-center p-2 border border-outline-variant/10 overflow-hidden">
<img className="w-full h-full object-contain" data-alt="A macro studio photograph of a premium mechanical keyboard with translucent keycaps and subtle blue RGB backlighting. The aesthetic is clean, professional, and tech-forward. High-key lighting highlights the matte texture of the frame and the precision of the switches." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQdXeGvay121XZLWh5ZIfkyMf0CuCGTX_ehuF9ezwielQrghcfYIsVDZUtieC9wgliksWWxVgd3nMbl5BqawUQzr1pcYVN6i8KdrlpWsLRezkDCVHk8FP2ozbqH_ofRofGNFs8mvc4w7IULyM3bXA9EbevTA7hSatPrxFnVlAX-cY8kYk_Pk26-yV5yblxygQv15DHp5HNd_dI8EcTpfWe-8R2QsfdOu6GJxBl4KUhau9eP3nCprC_hT1EtZz05brgiZsJtixnoA"/>
</div>
<div>
<h4 className="font-label-md text-on-surface">Hyperion Pro Mechanical Keyboard</h4>
<p className="text-label-sm text-on-surface-variant">Order #VV-98231 • Delivered Oct 12</p>
</div>
</div>
<div className="text-right">
<p className="font-label-md text-on-surface">$249.00</p>
<span className="px-2 py-0.5 bg-secondary-fixed text-on-secondary-fixed-variant rounded text-[10px] uppercase font-bold tracking-wider">Delivered</span>
</div>
</div>
{/* Order Item 2 */}
<div className="p-xl flex items-center justify-between group cursor-pointer hover:bg-surface-container-low transition-colors">
<div className="flex items-center gap-lg">
<div className="w-16 h-16 bg-surface rounded-xl flex items-center justify-center p-2 border border-outline-variant/10 overflow-hidden">
<img className="w-full h-full object-contain" data-alt="A minimalist studio product shot of sleek wireless noise-canceling headphones in matte graphite. They are presented on a white podium with soft shadows and a cool-toned rim light that accentuates their modern, ergonomic curves. The mood is high-performance and sophisticated." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZAiS03awk5Vr9pDDWjLUi8U_RSR9IdQVEIb-NSdh4AaXxgF5MEMtUleik58YQxIeTez_lAaCOdRpdsKV8hB7zKvqBywLfQZ7_B68nLLd5qxvoFsGNGsf6cPNLellZRxP4Fl-FbL2fGlZ8KtZkNOdjVAf33wv32ajrTDY_7FUVTTII7S1yctelxq7QO11jI9ndqxvmm8ag7hhr779X-Huhx9DEah9-UnXOmAYAIHl_uSGZuY09s2yebO-FUlg19iodiZDYDR3F5Q"/>
</div>
<div>
<h4 className="font-label-md text-on-surface">SonicFlow Z-1 Noise Cancelling Headphones</h4>
<p className="text-label-sm text-on-surface-variant">Order #VV-98104 • Delivered Sept 28</p>
</div>
</div>
<div className="text-right">
<p className="font-label-md text-on-surface">$399.00</p>
<span className="px-2 py-0.5 bg-secondary-fixed text-on-secondary-fixed-variant rounded text-[10px] uppercase font-bold tracking-wider">Delivered</span>
</div>
</div>
</div>
</section>
</div>
{/* Sidebar Content: Saved & Payment */}
<div className="space-y-lg">
{/* Preferred Payment */}
<section className="bg-surface-container-lowest rounded-[24px] border border-outline-variant/30 shadow-sm p-xl">
<h2 className="font-headline-md text-headline-md mb-lg">Default Payment</h2>
<div className="bg-gradient-to-br from-primary to-primary-container p-lg rounded-2xl text-white mb-lg shadow-lg relative overflow-hidden">
<div className="flex justify-between items-start relative z-10">
<span className="material-symbols-outlined text-3xl">contactless</span>
<span className="font-label-sm italic opacity-80">PREMIUM CARD</span>
</div>
<div className="mt-8 relative z-10">
<p className="font-label-sm opacity-70 tracking-widest">CARD HOLDER</p>
<p className="font-headline-md text-headline-md mb-2">Alex Chen</p>
<p className="font-body-md tracking-[0.2em]">•••• •••• •••• 4290</p>
</div>
<div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
</div>
<button className="w-full py-2.5 border-2 border-outline-variant rounded-xl font-label-md hover:bg-surface-container-low transition-colors">Manage Payment Methods</button>
</section>
{/* Saved Tech wishlist */}
<section className="bg-surface-container-lowest rounded-[24px] border border-outline-variant/30 shadow-sm p-xl">
<div className="flex justify-between items-center mb-lg">
<h2 className="font-headline-md text-headline-md">Saved Items</h2>
<span className="text-primary font-label-sm">5 Items</span>
</div>
<div className="space-y-md">
<div className="flex items-center gap-md">
<div className="w-12 h-12 bg-surface rounded-lg p-1 border border-outline-variant/10">
<img className="w-full h-full object-contain" data-alt="A ultra-wide curved OLED gaming monitor displayed in a minimalist tech-setup background. The screen shows a vibrant, abstract digital wallpaper with deep blues and purples. The lighting is low-key, emphasizing the thin bezel and the soft glow emanating from the back of the device." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqhFgKtWeACQ_1iJtidTdiq0NaIsMyniWmPG2PKg5ZyP25kN2eIxOa2LbY-IlD_vPH2XgsxyLEN0Z2ycM9_HuaVckCyAUIbgy-UgbfmWUrPGAx3jN_37lRP0O2KRObtC5Pt5uMtIRbO4pq1HOhHFmTs_wGMmVlh03SxmnxLog4HWsWf8sMMChOK8kAp5K8weLZxj3g7STwMtHnYys0yzAltQpWDFVVo90bBjGV0KMUK0pq0J852yx1oXXjgM5Re9hIlZdBBC16XA"/>
</div>
<div className="flex-1">
<p className="font-label-md text-on-surface text-sm truncate">Quantum Ultra Monitor 34"</p>
<p className="text-label-sm text-primary">$1,299.00</p>
</div>
<button className="material-symbols-outlined text-on-surface-variant hover:text-error text-xl">delete</button>
</div>
<div className="flex items-center gap-md">
<div className="w-12 h-12 bg-surface rounded-lg p-1 border border-outline-variant/10">
<img className="w-full h-full object-contain" data-alt="A premium mirrored-finish smartphone in ocean blue, positioned at an angle to show off its polished titanium frame and sophisticated multi-lens camera system. The lighting is crisp and highlights the high-fidelity engineering and luxury material feel of the device." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuq1iuQ7tBFziDvhWirRiE0Fb6Q68AVH6xlWo3jd5l2VrE7EhoaJChiWTfviZ6hoO75U-7Iodcw3xkuJjznoQsuUg44wS4TLuhcYrmiYoGJhdYVt9-HokFwgsfsbvavYbavXDbKW8AshLPhhbOeKuREoB2aBcQfOiQQpMWLPPtoGW6MXw3MAfOKnQXkIt88EpZxsqN2N5CwLBXZ1xpFTYC50TlEaLLlfpsCkyoe9_wqxHvlX1R5Ry964dSR75TNGuFRuhk77XcLA"/>
</div>
<div className="flex-1">
<p className="font-label-md text-on-surface text-sm truncate">Titanium X Pro 256GB</p>
<p className="text-label-sm text-primary">$1,099.00</p>
</div>
<button className="material-symbols-outlined text-on-surface-variant hover:text-error text-xl">delete</button>
</div>
</div>
<button className="w-full mt-lg py-2.5 bg-secondary-container/30 text-on-secondary-container rounded-xl font-label-md hover:bg-secondary-container/50 transition-colors">Go to Wishlist</button>
</section>
</div>
</div>
</div>
</main>
</div>
{/* Micro-interaction Script */}


</>
  );
}
