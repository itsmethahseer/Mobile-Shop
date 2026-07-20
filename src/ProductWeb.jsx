import React from 'react';

export default function ProductWeb() {
  return (
    <>

{/* TopAppBar */}
<header className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-sm">
<nav className="flex justify-between items-center px-margin-desktop h-16 w-full max-w-[1440px] mx-auto">
<div className="flex items-center gap-2">
<span className="material-symbols-outlined text-primary text-2xl" data-icon="bolt">bolt</span>
<span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">Volt &amp; Valve</span>
</div>
<div className="hidden md:flex items-center gap-8">
<a className="font-label-md text-label-md text-primary transition-opacity hover:opacity-80" href="#">Home</a>
<a className="font-label-md text-label-md text-on-surface-variant transition-opacity hover:opacity-80" href="#">Search</a>
<a className="font-label-md text-label-md text-on-surface-variant transition-opacity hover:opacity-80" href="#">Cart</a>
<a className="font-label-md text-label-md text-on-surface-variant transition-opacity hover:opacity-80" href="#">Profile</a>
</div>
<div className="flex items-center gap-4">
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity" data-icon="search">search</button>
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity" data-icon="notifications">notifications</button>
<div className="relative">
<button className="material-symbols-outlined text-on-surface-variant hover:opacity-80 transition-opacity" data-icon="shopping_cart">shopping_cart</button>
<span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">2</span>
</div>
</div>
</nav>
</header>
<main className="pt-24 pb-32 max-w-[1440px] mx-auto px-margin-desktop">
<div className="grid grid-cols-1 md:grid-cols-12 gap-12">
{/* Left Column: Product Gallery */}
<div className="md:col-span-7 flex flex-col gap-6">
<div className="sticky top-24">
<div className="bg-white rounded-[24px] border border-outline-variant/30 product-shadow p-12 aspect-square flex items-center justify-center overflow-hidden">
<img className="w-full h-full object-contain hover:scale-105 transition-transform duration-700 ease-out" data-alt="A professional, high-end studio product photograph of a sleek smartphone called the Apex Pro 5. The device is shown from an angled front view, highlighting its slim bezel-less display and premium metallic frame in a deep graphite finish. The lighting is crisp and cinematic, with soft reflections on the screen's surface. The background is a clean, neutral soft gray, maintaining a premium minimalist tech aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE_e7H7T7ak5elX9mGKLK3A3NbRsH5KOt3yCZcC5eIsSVkEqFvmbDXbrqEzybd-X0DwlVM7a82eYwZnmQKAF33WdccvY0qicOa1a6VDIf_7bDCYRgHaUV_7F-d-fq-uzLPbbtku88L37BfRR2OFvI-szzpBwZNxMJuP_D6PuiPu4Je19C_J1JsLsV2b3gXZL6VUe8KCYS5g7efDn7b_iK8fhkOqAfYEy1M2P664PCzu0yBptKDMtN5q67doaT0AnXGI8drABeEPw"/>
</div>
<div className="grid grid-cols-4 gap-4 mt-6">
<button className="bg-white border border-primary rounded-xl p-4 product-shadow">
<img className="w-full aspect-square object-contain" data-alt="Close-up detail shot of the Apex Pro 5 smartphone's triple-camera array on the back. The lenses are polished and catch the light with subtle lens flares. The body is matte graphite." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoHK4XVSMD6tfryrAGtLs1SLdW_8Vy3Cw1gDmzyS1Gu7P9tjUdJD8GvhhWknoWN2EXn4ahqzx3WSIL5t98v_-VBqE4sHEYvUN2lvMcjqgOCJ_r-fJ7a1xkByFengC9-2QY3JbCEL6AoRA8oXpuSjL2h6L-Vtn-6YTi3p5rkRvJfF5X8c4rYDaIP3qfTd6cTZND6EZRzpZTahQ-VJtNdvjc5qQdFwDK756MwXgJq4QxLrmSHSNR2FpH0piAlf329-DdzJq3mCxVCA"/>
</button>
<button className="bg-white border border-outline-variant/30 rounded-xl p-4 hover:border-primary transition-colors">
<img className="w-full aspect-square object-contain" data-alt="Side profile shot of the Apex Pro 5, emphasizing its incredibly thin profile and the tactile texture of the power button and volume rockers." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCwyaYKLWHKIedOXcoEOMsTSxr2ryyMqu_AnYNv_5P5WrrgjtS8Xj1itInk1UH9xdUSkd5ZqXEKc9yPDAqG-xZoFjKtKzUTfF92qZmBtrR_XCw-jg1VW3tqT3OIBjPCueF_uucfMROJ-pY_2tEYIohcd4Ny2njE96TygkBgu2hAyERHlfpb38YzG2XLNitNB5x8u8WzkJfYLnk-U9mZeV1Sj0kyFhclXJBlsY_UMuihbTjYGv3fhNnK8eS1c8lSWFnZyVCALjDLg"/>
</button>
<button className="bg-white border border-outline-variant/30 rounded-xl p-4 hover:border-primary transition-colors">
<img className="w-full aspect-square object-contain" data-alt="The Apex Pro 5 smartphone screen displaying a vibrant, high-contrast abstract wallpaper with electric blue and deep neon cyan tones." src="https://lh3.googleusercontent.com/aida-public/AB6AXuA87J1XygAujXl9kQlNfL_P6GHmm6LXmuYAA9152M0D2EhVuFUoOP0-iIwum7CJrxNH1RaEFNS18Ii1kqtQrCODpXExSV94S7xs5t4xImAbj9MkhMWRzcMDdby0p4Bod1ik79O2Fpc9ETCllEmkYocVARMIbZLfcK_o1QN6-B_pwzpyqfrFUG9HxnCxNAFK8cinanKepQlTwbmUvUGgfuxws5hvgLRlDuJSmhIuB6wnQMrgMUPoMd_mX9L81OdnmVd9qmgtkxlcog"/>
</button>
<button className="bg-white border border-outline-variant/30 rounded-xl p-4 hover:border-primary transition-colors flex items-center justify-center">
<span className="material-symbols-outlined text-primary text-3xl" data-icon="play_circle">play_circle</span>
</button>
</div>
</div>
</div>
{/* Right Column: Details & Actions */}
<div className="md:col-span-5 flex flex-col gap-8">
<section>
<div className="flex items-center gap-2 mb-2">
<span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed rounded-full text-xs font-bold uppercase tracking-wider">New Release</span>
<div className="flex items-center text-primary">
<span className="material-symbols-outlined text-sm" data-icon="star" data-weight="fill">star</span>
<span className="material-symbols-outlined text-sm" data-icon="star" data-weight="fill">star</span>
<span className="material-symbols-outlined text-sm" data-icon="star" data-weight="fill">star</span>
<span className="material-symbols-outlined text-sm" data-icon="star" data-weight="fill">star</span>
<span className="material-symbols-outlined text-sm" data-icon="star_half" data-weight="fill">star_half</span>
<span className="text-on-surface-variant font-label-sm ml-1">4.8 (1.2k reviews)</span>
</div>
</div>
<h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">Apex Pro 5</h1>
<p className="text-on-surface-variant font-body-md leading-relaxed mb-6">Experience the pinnacle of mobile engineering. The Apex Pro 5 combines our most advanced processor with a stunning Liquid-X display for performance that knows no limits.</p>
<div className="flex items-baseline gap-4 mb-8">
<span className="text-4xl font-extrabold text-on-surface tracking-tight">$1,199.00</span>
<span className="text-xl text-on-surface-variant line-through">$1,299.00</span>
</div>
{/* Configuration Options */}
<div className="flex flex-col gap-6">
<div>
<h3 className="font-label-md text-on-surface mb-3">Color: Midnight Graphite</h3>
<div className="flex gap-3">
<button className="w-10 h-10 rounded-full bg-slate-800 ring-2 ring-primary ring-offset-2 transition-all"></button>
<button className="w-10 h-10 rounded-full bg-zinc-400 hover:scale-110 transition-all"></button>
<button className="w-10 h-10 rounded-full bg-blue-900 hover:scale-110 transition-all"></button>
<button className="w-10 h-10 rounded-full bg-orange-100 hover:scale-110 transition-all"></button>
</div>
</div>
<div>
<h3 className="font-label-md text-on-surface mb-3">Storage Capacity</h3>
<div className="grid grid-cols-3 gap-3">
<button className="border-2 border-primary bg-primary-fixed/20 py-3 px-4 rounded-xl flex flex-col items-center">
<span className="font-bold text-on-surface">256GB</span>
<span className="text-[10px] text-on-surface-variant">Standard</span>
</button>
<button className="border-2 border-outline-variant/30 py-3 px-4 rounded-xl flex flex-col items-center hover:border-primary transition-colors">
<span className="font-bold text-on-surface">512GB</span>
<span className="text-[10px] text-on-surface-variant">+$200</span>
</button>
<button className="border-2 border-outline-variant/30 py-3 px-4 rounded-xl flex flex-col items-center hover:border-primary transition-colors">
<span className="font-bold text-on-surface">1TB</span>
<span className="text-[10px] text-on-surface-variant">+$450</span>
</button>
</div>
</div>
</div>
</section>
{/* Technical Specs (Bento style) */}
<section className="grid grid-cols-2 gap-4">
<div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/20">
<span className="material-symbols-outlined text-primary mb-2" data-icon="memory">memory</span>
<div className="font-label-md text-on-surface-variant">Processor</div>
<div className="font-body-md font-bold text-on-surface">A17 Bionic X</div>
</div>
<div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/20">
<span className="material-symbols-outlined text-primary mb-2" data-icon="photo_camera">photo_camera</span>
<div className="font-label-md text-on-surface-variant">Camera</div>
<div className="font-body-md font-bold text-on-surface">200MP Triple</div>
</div>
<div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/20">
<span className="material-symbols-outlined text-primary mb-2" data-icon="battery_charging_full">battery_charging_full</span>
<div className="font-label-md text-on-surface-variant">Battery</div>
<div className="font-body-md font-bold text-on-surface">5000 mAh</div>
</div>
<div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/20">
<span className="material-symbols-outlined text-primary mb-2" data-icon="display_settings">display_settings</span>
<div className="font-label-md text-on-surface-variant">Display</div>
<div className="font-body-md font-bold text-on-surface">6.7" OLED</div>
</div>
</section>
{/* Actions */}
<div className="flex flex-col gap-3 mt-4">
<button className="w-full bg-primary text-white py-4 rounded-[8px] font-bold text-lg product-shadow active:scale-95 transition-all flex items-center justify-center gap-2 neon-glow">
<span className="material-symbols-outlined" data-icon="shopping_cart">shopping_cart</span>
                        Add to Cart
                    </button>
<button className="w-full border-2 border-on-surface py-4 rounded-[8px] font-bold text-lg hover:bg-on-surface hover:text-white transition-all">
                        Buy with Apple Pay
                    </button>
<p className="text-center text-on-surface-variant font-label-sm flex items-center justify-center gap-2 mt-2">
<span className="material-symbols-outlined text-sm text-green-600" data-icon="check_circle" data-weight="fill">check_circle</span>
                        In Stock - Free Express Shipping
                    </p>
</div>
</div>
</div>
{/* Full Specifications Table */}
<section className="mt-24">
<div className="flex items-center justify-between mb-8">
<h2 className="font-headline-md text-headline-md text-on-surface">Technical Specifications</h2>
<button className="text-primary font-label-md flex items-center gap-1 hover:underline">
                    Download PDF Specs
                    <span className="material-symbols-outlined text-sm" data-icon="download">download</span>
</button>
</div>
<div className="bg-white rounded-[24px] border border-outline-variant/30 product-shadow overflow-hidden">
<table className="w-full border-collapse">
<tbody>
<tr className="border-b border-surface-container">
<td className="p-6 bg-surface-container-low w-1/3 font-label-md text-on-surface-variant">Processor</td>
<td className="p-6 font-body-md text-on-surface">Hexa-core A17 Bionic X with 12-core GPU and 16-core Neural Engine</td>
</tr>
<tr className="border-b border-surface-container">
<td className="p-6 bg-surface-container-low font-label-md text-on-surface-variant">Display</td>
<td className="p-6 font-body-md text-on-surface">6.7-inch Liquid Retina XDR with ProMotion technology and Always-On display</td>
</tr>
<tr className="border-b border-surface-container">
<td className="p-6 bg-surface-container-low font-label-md text-on-surface-variant">Camera System</td>
<td className="p-6 font-body-md text-on-surface">200MP Main, 48MP Ultra Wide, 12MP Telephoto with 10x Optical Zoom</td>
</tr>
<tr className="border-b border-surface-container">
<td className="p-6 bg-surface-container-low font-label-md text-on-surface-variant">Video Recording</td>
<td className="p-6 font-body-md text-on-surface">8K video recording at 24 fps, 4K at 24/25/30/60 fps with Cinematic mode</td>
</tr>
<tr className="border-b border-surface-container">
<td className="p-6 bg-surface-container-low font-label-md text-on-surface-variant">Battery &amp; Power</td>
<td className="p-6 font-body-md text-on-surface">Up to 29 hours video playback, Fast charge capable (50% in 30 mins)</td>
</tr>
<tr className="border-b border-surface-container">
<td className="p-6 bg-surface-container-low font-label-md text-on-surface-variant">Connectivity</td>
<td className="p-6 font-body-md text-on-surface">5G (sub-6 GHz and mmWave), Wi-Fi 7, Bluetooth 5.4, Ultra Wideband chip</td>
</tr>
<tr>
<td className="p-6 bg-surface-container-low font-label-md text-on-surface-variant">Water Resistance</td>
<td className="p-6 font-body-md text-on-surface">Rated IP68 (maximum depth of 6 meters up to 30 minutes)</td>
</tr>
</tbody>
</table>
</div>
</section>
{/* Recommended Accessories (Horizontal Scroll) */}
<section className="mt-24">
<h2 className="font-headline-md text-headline-md text-on-surface mb-8">Complete Your Setup</h2>
<div className="flex gap-6 overflow-x-auto pb-8 snap-x">
<div className="min-w-[300px] snap-start bg-white p-6 rounded-[24px] border border-outline-variant/30 product-shadow flex flex-col group cursor-pointer">
<div className="bg-surface-container rounded-xl aspect-square mb-4 p-8 flex items-center justify-center">
<img className="w-full h-full object-contain group-hover:scale-110 transition-transform" data-alt="Minimalist design of a magnetic wireless charger stand in matte white. The design is architectural and modern, sitting on a wooden desk surface with soft bokeh lighting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7lfaMzdHCwgHY1Zsq4K0TJKGarWeUbP6SsnMP4lxUoIzBy7HzM8Ile5f2irN_RKZpJm5pLAMhPy5Ri3h-yK9Zyo_kvI8pANbTk4AmcLhOAXlkiBH1CwJlavsVfjU2IZewxk3om6_TyTn0trv-cJqnV2nF5QnZZNI3u4ScMz2X6W4sL8E7_Yj0VtzfQAD2M3Qyh5THIQROQya9HeA8GWpyUtpa8BfT30gtTa-2iC-6k2sLlV_MYskFxUbuyE6iai9rH70rulNzww"/>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-bold text-on-surface">Mag-Safe Stand</h4>
<p className="text-on-surface-variant text-sm">Ultra-fast 25W Charging</p>
</div>
<span className="font-bold text-primary">$79</span>
</div>
<button className="mt-4 py-2 border-2 border-outline-variant rounded-lg font-label-md group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">Add</button>
</div>
<div className="min-w-[300px] snap-start bg-white p-6 rounded-[24px] border border-outline-variant/30 product-shadow flex flex-col group cursor-pointer">
<div className="bg-surface-container rounded-xl aspect-square mb-4 p-8 flex items-center justify-center">
<img className="w-full h-full object-contain group-hover:scale-110 transition-transform" data-alt="High-quality noise-canceling wireless earbuds inside their charging case. The case has a glossy finish with an LED indicator light. The style is ultra-clean and tech-focused." src="https://lh3.googleusercontent.com/aida-public/AB6AXuApdy2pjrwq57P_ymO_cltXxO-rNMN3CSY8ps3oNVbBZuqVP60lN8JzOUWCapnA0frPgEN01ERW9IdXZXcDINDt93WwK2UKzm9GgLvbujDLT_0N1ct28W-jWJzHHW0xWWIaX0mLzEeGXaoS9LSZxk3IsU2lVPZh1Yll8eFMalLSsqVwUQRDxQPU0qJAS4xttgCbMdzHXoqfbauk9dQ9KiMa-24sx0WDP-1AYno42RwJ8wcw22dvSMsHKRTusaBqLKhsFQOrlnnRUQ"/>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-bold text-on-surface">Apex Buds Pro</h4>
<p className="text-on-surface-variant text-sm">Active Noise Cancellation</p>
</div>
<span className="font-bold text-primary">$249</span>
</div>
<button className="mt-4 py-2 border-2 border-outline-variant rounded-lg font-label-md group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">Add</button>
</div>
<div className="min-w-[300px] snap-start bg-white p-6 rounded-[24px] border border-outline-variant/30 product-shadow flex flex-col group cursor-pointer">
<div className="bg-surface-container rounded-xl aspect-square mb-4 p-8 flex items-center justify-center">
<img className="w-full h-full object-contain group-hover:scale-110 transition-transform" data-alt="A transparent protective phone case for the Apex Pro 5, showing its crystal clear material and reinforced corners. The case is shown against a vibrant neon background." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdCI1orSiqbZCzNs4NMbUdz2vR0x3gKvf0-Dd26Gp6DrO3apGOodaJSgGP5C3i0FS-p5vcU-ln0rYuYFZFIOcJdjr6Q60KVASVoq4Hmy2SvtNzNzkqiH6koVKgcqA7ZbMsNtvoozMhUpP6rPvmvuiaTm72GSnRcKJOMhcNe1-yX8sHaFzop3HvMKORqHupQyk_6abGE5kbPFmouQAAP9o5oVogRNNP-dO9fOy1X6eBIOZwUE0NKH3mbbwkdyd9CqKN8-Bu_usbyQ"/>
</div>
<div className="flex justify-between items-start">
<div>
<h4 className="font-bold text-on-surface">Crystal Armor Case</h4>
<p className="text-on-surface-variant text-sm">Drop-tested 15ft Protection</p>
</div>
<span className="font-bold text-primary">$39</span>
</div>
<button className="mt-4 py-2 border-2 border-outline-variant rounded-lg font-label-md group-hover:bg-primary group-hover:border-primary group-hover:text-white transition-all">Add</button>
</div>
</div>
</section>
</main>
{/* Success Message (Interaction Example) */}
<div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-inverse-surface text-inverse-on-surface px-8 py-4 rounded-full flex items-center gap-3 shadow-2xl translate-y-32 transition-transform duration-500 z-[100]" id="cart-toast">
<span className="material-symbols-outlined text-green-400" data-icon="check_circle" data-weight="fill">check_circle</span>
<span className="font-label-md">Added Apex Pro 5 to your cart!</span>
</div>


</>
  );
}
