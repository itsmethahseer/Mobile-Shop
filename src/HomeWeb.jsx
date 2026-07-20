import React from 'react';

export default function HomeWeb() {
  return (
    <>

{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-sm">
<div className="flex justify-between items-center px-margin-desktop h-16 w-full max-w-[1440px] mx-auto">
<div className="flex items-center gap-4">
<span className="material-symbols-outlined text-primary text-headline-md">bolt</span>
<h1 className="font-headline-md text-headline-md font-bold tracking-tight text-primary">Volt &amp; Valve</h1>
</div>
<nav className="hidden md:flex items-center gap-8">
<a className="font-label-md text-label-md text-primary transition-opacity hover:opacity-80 active:scale-95 duration-150" href="#">Home</a>
<a className="font-label-md text-label-md text-on-surface-variant transition-opacity hover:opacity-80" href="#">Explore</a>
<a className="font-label-md text-label-md text-on-surface-variant transition-opacity hover:opacity-80" href="#">Categories</a>
<a className="font-label-md text-label-md text-on-surface-variant transition-opacity hover:opacity-80" href="#">Support</a>
</nav>
<div className="flex items-center gap-6">
<div className="hidden lg:flex items-center bg-surface-container px-4 py-2 rounded-full w-64 transition-all focus-within:ring-2 focus-within:ring-primary">
<span className="material-symbols-outlined text-on-surface-variant text-sm mr-2">search</span>
<input className="bg-transparent border-none focus:ring-0 text-label-md w-full p-0" placeholder="Search tech..." type="text"/>
</div>
<button className="relative hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-on-surface-variant">shopping_cart</span>
<span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">3</span>
</button>
<button className="hover:opacity-80 transition-opacity">
<span className="material-symbols-outlined text-on-surface-variant">notifications</span>
</button>
<div className="w-8 h-8 rounded-full bg-secondary-fixed-dim flex items-center justify-center overflow-hidden border border-outline-variant">
<span className="material-symbols-outlined text-secondary">person</span>
</div>
</div>
</div>
</header>
<main className="pt-16 pb-24 md:pb-0">
{/* Hero Section: Summer Sale */}
<section className="px-margin-desktop py-lg">
<div className="max-w-[1440px] mx-auto relative rounded-3xl overflow-hidden h-[500px] flex items-center group">
<div className="absolute inset-0 z-0">
<div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="A cinematic, high-fidelity photo of a pair of professional grade studio headphones resting on a minimalist white marble desk. The lighting is bright and airy with soft blue accents, reflecting a high-end light-mode retail aesthetic. The composition is sleek and balanced, highlighting the technical precision and clean geometry of the device." style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAtt7Lic17mptglBQmEkCEYCCTogqYKsMlUkqJoQp3BlbRHZdXp578UpsxjtfL7Xq70HU_X8XjDAvcCLhFC1RUF5iGVpl1dv4pzKdgjlc0glMyyINCkoVLByPAOlzd9-h-nJx7-vTOJU4ZYxjBuLlP8N3OvBikV9fNUmbHVV8ZnU-keMbCIydUF0f0Kwm1DZ0hxF2VIIflb6XF_S-Lb4bkGJaY7YwItJk1-wKpeP0HGoFivc2-9jA6bTTXMUlyemWx521Dxo1zF9g')` }}></div>
<div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent"></div>
</div>
<div className="relative z-10 px-3xl max-w-2xl">
<span className="inline-block px-4 py-1 rounded-full bg-primary-fixed text-on-primary-fixed-variant font-label-sm text-label-sm mb-md tracking-wider uppercase">Summer Tech Festival</span>
<h2 className="font-display-lg text-display-lg text-on-surface mb-md">Future Sounds, <br/><span className="text-primary">Present Prices.</span></h2>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-xl max-w-lg">Experience acoustic perfection with our new summer collection. Up to 40% off on flagship audio gear and smart peripherals.</p>
<div className="flex gap-4">
<button className="bg-primary text-white px-lg py-md rounded-lg font-label-md text-label-md primary-glow transition-all flex items-center gap-2">
                            Shop The Collection
                            <span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
<button className="border-2 border-outline text-on-surface px-lg py-md rounded-lg font-label-md text-label-md hover:bg-surface-container transition-colors">
                            View Catalog
                        </button>
</div>
</div>
</div>
</section>
{/* Category Horizontal Nav */}
<section className="px-margin-desktop py-md">
<div className="max-w-[1440px] mx-auto flex items-center justify-between border-b border-surface-container-high pb-4 overflow-x-auto hide-scrollbar gap-8">
<div className="flex items-center gap-8 whitespace-nowrap">
<button className="flex flex-col items-center gap-2 text-primary group">
<div className="w-12 h-12 rounded-2xl bg-primary-container/10 flex items-center justify-center transition-colors group-hover:bg-primary-container/20">
<span className="material-symbols-outlined">laptop_mac</span>
</div>
<span className="font-label-sm text-label-sm">Computers</span>
</button>
<button className="flex flex-col items-center gap-2 text-on-surface-variant group">
<div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center transition-colors group-hover:bg-surface-container-high">
<span className="material-symbols-outlined">smartphone</span>
</div>
<span className="font-label-sm text-label-sm">Mobile</span>
</button>
<button className="flex flex-col items-center gap-2 text-on-surface-variant group">
<div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center transition-colors group-hover:bg-surface-container-high">
<span className="material-symbols-outlined">headphones</span>
</div>
<span className="font-label-sm text-label-sm">Audio</span>
</button>
<button className="flex flex-col items-center gap-2 text-on-surface-variant group">
<div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center transition-colors group-hover:bg-surface-container-high">
<span className="material-symbols-outlined">watch</span>
</div>
<span className="font-label-sm text-label-sm">Wearables</span>
</button>
<button className="flex flex-col items-center gap-2 text-on-surface-variant group">
<div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center transition-colors group-hover:bg-surface-container-high">
<span className="material-symbols-outlined">videogame_asset</span>
</div>
<span className="font-label-sm text-label-sm">Gaming</span>
</button>
</div>
<div className="flex gap-2">
<button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined text-sm">chevron_left</span>
</button>
<button className="w-10 h-10 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container transition-colors">
<span className="material-symbols-outlined text-sm">chevron_right</span>
</button>
</div>
</div>
</section>
{/* New Arrivals Bento Grid */}
<section className="px-margin-desktop py-3xl">
<div className="max-w-[1440px] mx-auto">
<div className="flex justify-between items-end mb-xl">
<div>
<h3 className="font-headline-lg text-headline-lg text-on-surface mb-2">New Arrivals</h3>
<p className="font-body-md text-on-surface-variant">The latest engineering marvels in the palm of your hand.</p>
</div>
<a className="text-primary font-label-md flex items-center gap-1 hover:underline" href="#">
                        View All New Tech <span className="material-symbols-outlined text-sm">arrow_outward</span>
</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-gutter h-[800px]">
{/* Large Feature Card */}
<div className="md:col-span-2 md:row-span-2 bg-surface-container-low rounded-[24px] overflow-hidden border border-surface-container-high bento-card p-xl flex flex-col relative group">
<div className="relative z-10">
<span className="bg-primary text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">Featured</span>
<h4 className="font-headline-md text-headline-md mt-lg mb-2">Lumina Pro Display</h4>
<p className="text-on-surface-variant max-w-xs mb-lg">32-inch 8K Retina OLED with 120Hz ProMotion.</p>
<span className="font-headline-md text-primary">$1,899.00</span>
</div>
<div className="flex-grow flex items-center justify-center relative">
<div className="w-full h-80 bg-contain bg-center bg-no-repeat transition-transform duration-500 group-hover:scale-110" data-alt="A professional ultra-wide 8K computer monitor showing a stunning abstract vibrant wallpaper. The monitor has thin bezels and a sleek titanium stand. Set against a clean, bright studio background with soft ambient lighting and blue glows, emphasizing a premium, modern electronics shopping experience." style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuD_lOKL2B79qPOBhMoq8WaU2sUaAGDfrSL07-36UC0zP9Kjx53g8f5ukAAGfSPQKBkcgusNqgF2L11vTg9ec-rhdayU7NtYjpjDIdXMvrtE098K2OvrxZRF87RDRnlfOu0ff4A6jBrk6544I0x0SJuq3IzZw8W_HisU7G32ElHt8xIK9dx-UIT8qz0-K9Xs6dM1rBqDQ0WcGyhrbX8jLlIIM20kRfdww_7Kt7pWqqH217_GjGes59NVY35CVjVbwsJGP0J8wsQrMQ')` }}></div>
</div>
<button className="absolute bottom-xl right-xl w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-105 transition-transform">
<span className="material-symbols-outlined">add_shopping_cart</span>
</button>
</div>
{/* Medium Horizontal Card */}
<div className="md:col-span-2 bg-white rounded-[24px] overflow-hidden border border-surface-container-high bento-card p-lg flex flex-row items-center gap-lg group">
<div className="flex-1">
<span className="text-on-secondary-container bg-secondary-container px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">Pre-Order</span>
<h4 className="font-headline-md text-headline-md mt-4 mb-2">Volt Core X</h4>
<p className="text-on-surface-variant text-sm mb-4">Unmatched processing power for the elite.</p>
<span className="font-label-md text-primary">$2,499.00</span>
</div>
<div className="w-48 h-48 rounded-2xl bg-surface-container-low flex items-center justify-center p-md">
<div className="w-full h-full bg-contain bg-center bg-no-repeat group-hover:scale-105 transition-transform" data-alt="A high-performance transparent gaming PC case showing glowing blue LED components and intricate liquid cooling pipes. The aesthetic is clean tech-minimalist with a focus on internal engineering and precision lighting. High-key light-mode photography." style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDq4Ml7gQYLJh--atgmQzQjBsw3GQH_l4XG5r55EQtW0XbtkwF_QKSFtM4scPu4_pNcn9lUkmKyFJMeIN6Vehznmy0bZGUr4eCyFJnPET4H0IAZxMIC9VEbBDG9guRGtwZdeSx-xY42IQ_og1z-qTcPm6B2nqVxGCAm1zrsidsNEm1xJJ3VlEev0TysbapnFq2nfIcC1WQHcl9H7mJg6Eqr83DD-E8whz7PxCaRs7lF1Ga2Uk7eL88EWsTsGSBwd2dScD4KbNgr8Q')` }}></div>
</div>
</div>
{/* Small Card 1 */}
<div className="bg-white rounded-[24px] overflow-hidden border border-surface-container-high bento-card p-lg flex flex-col group">
<div className="h-32 w-full flex items-center justify-center mb-md">
<div className="w-full h-full bg-contain bg-center bg-no-repeat group-hover:scale-105 transition-transform" data-alt="A sleek minimalist mechanical keyboard with silver aluminum frame and white keycaps. Subtle blue backlighting illuminates the keys. Top-down view on a light gray surface, emphasizing symmetry and tech-forward design." style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDx_aZt7ToH_ekV0yvQmE_lKYdolNHVXNgdtFN4Q5hK2l6P6K8Elnuz60YkNCYeV3vfSSD8yAhL5aENnrI9BUwUxgbK5Ap31ZPK0oGlBYG7ZEhPfAfkjPyWF0TBUd82-2N4_l6Z4KM6p7DQ0wX4HwsyLeEBI1C6Dg1rnjfwa7z4ib_u61P7uMGmhU8hBIbfzQWN-WCn95BYP28p6ytqSeRJg1wmLOilyiOMZ3brdOcNTE10p2OsADIjeH7TaRQ6njz9X5vPmS7K8g')` }}></div>
</div>
<h4 className="font-label-md text-label-md text-on-surface mb-1">ClickMaster MK-II</h4>
<p className="text-on-surface-variant text-sm flex-grow">Silent tactile switches.</p>
<div className="flex justify-between items-center mt-md">
<span className="font-bold text-on-surface">$159.00</span>
<span className="material-symbols-outlined text-primary text-xl">favorite</span>
</div>
</div>
{/* Small Card 2 */}
<div className="bg-white rounded-[24px] overflow-hidden border border-surface-container-high bento-card p-lg flex flex-col group">
<div className="h-32 w-full flex items-center justify-center mb-md">
<div className="w-full h-full bg-contain bg-center bg-no-repeat group-hover:scale-105 transition-transform" data-alt="A futuristic wireless ergonomic mouse with a matte white finish and metallic blue scroll wheel. The design is fluid and organic, captured in a clean light-mode studio environment with sharp focus on the textures." style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbgVO6NN09fsZIIwhpl-_n1a20o4TS3sL5S4yC3IMIeUAkWKzjdZeM9HmQFSJNFRm5iV6o9kuE7KLb9-Iox6WZrbqvbopbKMU6DB3W76-P4lsu5g30O7oKGKj0DsG3akWX4Ex3Imzhymi0gk5Im9xCRXfvajiwtGBxqKqRPZ5SJmPGFDHWwzHr1wdluHgj9pOqu1gxKJa0WRBImjabMi-kbXCR4ZGI_obJ2QiLHlLJxM8a0vQOy13nIwRA4CcJupqRwtqJj7vUPA')` }}></div>
</div>
<h4 className="font-label-md text-label-md text-on-surface mb-1">FlowMotion Mouse</h4>
<p className="text-on-surface-variant text-sm flex-grow">Ergonomic precision.</p>
<div className="flex justify-between items-center mt-md">
<span className="font-bold text-on-surface">$89.00</span>
<span className="material-symbols-outlined text-primary text-xl">favorite</span>
</div>
</div>
</div>
</div>
</section>
{/* Technical Excellence Section */}
<section className="bg-surface-container-lowest py-3xl px-margin-desktop">
<div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3xl items-center">
<div className="relative">
<div className="w-full aspect-square rounded-[40px] overflow-hidden shadow-2xl relative">
<div className="w-full h-full bg-cover bg-center" data-alt="A macro close-up of a high-tech circuit board with glowing electric blue paths and gold contacts. The lighting is sophisticated, creating a sense of depth and intricate detail. The background is a soft-focus clean white lab environment, suggesting precision and innovation." style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAyr_PoYjHnHO05N6b2cDZiw8l4SnPtTRfBp92ARriNLi5oAZ9kBxT_0KItU73gcT-NQbHqGdGqiHLbvvAtfy-IvRcv_EteMND6NVmUisTvz49EinsSlCL7xEPyAeuKKeLjfNZO--F-eJawUcGN3m93slLw6MJpCrg7Lm6MrfgLMix-LSAa870pf3xu5XCa6mQetUgr3Exj9d5ldniBi4kl3oCFO3jB7UvuFNt5h_UIt6Rm7rY9dRm4hpMEG2pGmUKaLA52pz8piA')` }}></div>
<div className="absolute inset-0 bg-primary/10 mix-blend-overlay"></div>
</div>
<div className="absolute -bottom-10 -right-10 bg-white p-lg rounded-3xl shadow-xl border border-surface-container-high flex gap-6 items-center">
<div className="text-center">
<p className="text-primary font-bold text-headline-md">150+</p>
<p className="text-on-surface-variant font-label-sm uppercase">Testing Labs</p>
</div>
<div className="h-12 w-px bg-surface-container-high"></div>
<div className="text-center">
<p className="text-primary font-bold text-headline-md">2YR</p>
<p className="text-on-surface-variant font-label-sm uppercase">Full Warranty</p>
</div>
</div>
</div>
<div>
<h3 className="font-display-lg text-display-lg mb-lg">Built for <span className="text-primary">Reliability.</span></h3>
<p className="font-body-lg text-body-lg text-on-surface-variant mb-xl">Every component at Volt &amp; Valve undergoes a rigorous 48-hour stress test. We don't just sell electronics; we deliver guaranteed performance for your professional workflow.</p>
<ul className="space-y-4">
<li className="flex items-start gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors group">
<div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
<span className="material-symbols-outlined">verified_user</span>
</div>
<div>
<p className="font-label-md text-on-surface">Military-Grade Durability</p>
<p className="text-on-surface-variant text-sm">Casing built with aviation aluminum and carbon fiber composites.</p>
</div>
</li>
<li className="flex items-start gap-4 p-4 rounded-2xl hover:bg-surface-container-low transition-colors group">
<div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary shrink-0 group-hover:scale-110 transition-transform">
<span className="material-symbols-outlined">speed</span>
</div>
<div>
<p className="font-label-md text-on-surface">Next-Gen Speed</p>
<p className="text-on-surface-variant text-sm">Proprietary chipset optimizations for 30% faster response times.</p>
</div>
</li>
</ul>
</div>
</div>
</section>
</main>
{/* Desktop Footer (Inspired by BottomNavBar design tokens) */}
<footer className="bg-surface-container-lowest border-t border-surface-container-high pt-3xl pb-xl">
<div className="max-w-[1440px] mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-xl">
<div className="col-span-1 md:col-span-1">
<div className="flex items-center gap-3 mb-lg">
<span className="material-symbols-outlined text-primary text-headline-md">bolt</span>
<h1 className="font-headline-md text-headline-md font-bold tracking-tight text-primary">Volt &amp; Valve</h1>
</div>
<p className="text-on-surface-variant mb-lg">Defining the future of premium retail electronics since 2018.</p>
<div className="flex gap-4">
<a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all" href="#">
<span className="material-symbols-outlined text-sm">share</span>
</a>
<a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface-variant hover:bg-primary hover:text-white transition-all" href="#">
<span className="material-symbols-outlined text-sm">mail</span>
</a>
</div>
</div>
<div>
<h5 className="font-label-md text-label-md text-on-surface mb-lg">Shop &amp; Explore</h5>
<ul className="space-y-4">
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Categories</a></li>
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">New Arrivals</a></li>
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Summer Sale</a></li>
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Trade-in Program</a></li>
</ul>
</div>
<div>
<h5 className="font-label-md text-label-md text-on-surface mb-lg">Customer Care</h5>
<ul className="space-y-4">
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Order Tracking</a></li>
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Shipping Policy</a></li>
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Returns &amp; Exchanges</a></li>
<li><a className="text-on-surface-variant text-sm hover:text-primary transition-colors" href="#">Support Center</a></li>
</ul>
</div>
<div>
<h5 className="font-label-md text-label-md text-on-surface mb-lg">Stay in the Loop</h5>
<p className="text-sm text-on-surface-variant mb-lg">Get the latest product drops and exclusive technical insights.</p>
<div className="flex gap-2">
<input className="bg-surface-container border-none rounded-lg text-sm px-4 py-2 w-full focus:ring-2 focus:ring-primary" placeholder="Email address" type="email"/>
<button className="bg-primary text-white p-2 rounded-lg primary-glow transition-all">
<span className="material-symbols-outlined">send</span>
</button>
</div>
</div>
</div>
<div className="max-w-[1440px] mx-auto px-margin-desktop mt-3xl pt-lg border-t border-surface-container-high flex flex-col md:flex-row justify-between items-center gap-4">
<p className="text-[12px] text-on-surface-variant">© 2024 Volt &amp; Valve. All rights reserved.</p>
<div className="flex gap-6">
<a className="text-[12px] text-on-surface-variant hover:text-primary" href="#">Privacy Policy</a>
<a className="text-[12px] text-on-surface-variant hover:text-primary" href="#">Terms of Service</a>
<a className="text-[12px] text-on-surface-variant hover:text-primary" href="#">Cookies</a>
</div>
</div>
</footer>
{/* BottomNavBar (Mobile Only) */}
<nav className="md:hidden fixed bottom-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-[0px_-4px_12px_rgba(31,41,55,0.08)] flex justify-around items-center h-20 w-full px-2 pb-safe">
<a className="flex flex-col items-center justify-center text-primary dark:text-primary-fixed-dim bg-primary-container/20 rounded-xl px-4 py-1 scale-102 transition-transform duration-200" href="#">
<span className="material-symbols-outlined">home</span>
<span className="font-label-sm text-label-sm mt-1">Home</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed-dim px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined">search</span>
<span className="font-label-sm text-label-sm mt-1">Search</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed-dim px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined">shopping_cart</span>
<span className="font-label-sm text-label-sm mt-1">Cart</span>
</a>
<a className="flex flex-col items-center justify-center text-secondary dark:text-secondary-fixed-dim px-4 py-1 hover:bg-secondary-container/30 transition-colors" href="#">
<span className="material-symbols-outlined">person</span>
<span className="font-label-sm text-label-sm mt-1">Profile</span>
</a>
</nav>


</>
  );
}
