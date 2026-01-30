"use client";

import { useState } from "react";

export default function Navbar() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const navLinks = [
		{ href: "#about", label: "About" },
		{ href: "#vision", label: "Vision & Mission" },
		{ href: "#explore", label: "Explore" },
		{ href: "#process", label: "Process" },
	];

	const handleLinkClick = () => {
		setIsMenuOpen(false);
	};

	return (
		<nav className='fixed top-0 left-0 right-0 z-50'>
			{/* Main navbar */}
			<div className='px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-white/50 backdrop-blur-xl border-b border-white/30 shadow-lg shadow-lavender-500/5'>
				<div className='max-w-7xl mx-auto flex items-center justify-between'>
					{/* Logo */}
					<a
						href='#'
						className='flex items-center gap-2 sm:gap-3 group'>
						<div className='w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-linear-to-br from-lavender-500 to-violet-600 flex items-center justify-center shadow-lg shadow-lavender-500/25'>
							<span className='text-white font-bold text-base sm:text-lg'>
								N
							</span>
						</div>
						<span className='text-lavender-950 font-semibold text-base sm:text-lg tracking-tight group-hover:text-lavender-700 transition-colors'>
							NovaMinds Labs
						</span>
					</a>

					{/* Desktop nav links */}
					<div className='hidden md:flex items-center gap-6 lg:gap-8'>
						{navLinks.map((link) => (
							<a
								key={link.href}
								href={link.href}
								className='text-lavender-700 hover:text-lavender-950 transition-colors text-sm'>
								{link.label}
							</a>
						))}
					</div>

					{/* Mobile menu button */}
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className='md:hidden p-2 text-lavender-700 hover:text-lavender-950 transition-colors'
						aria-label='Toggle menu'
						aria-expanded={isMenuOpen}>
						{isMenuOpen ? (
							<svg
								className='w-6 h-6'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M6 18L18 6M6 6l12 12'
								/>
							</svg>
						) : (
							<svg
								className='w-6 h-6'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={2}
									d='M4 6h16M4 12h16M4 18h16'
								/>
							</svg>
						)}
					</button>
				</div>
			</div>

			{/* Mobile menu dropdown */}
			<div
				className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
					isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
				}`}>
				<div className='px-4 py-4 bg-white/80 backdrop-blur-xl border-b border-lavender-100 shadow-lg'>
					<div className='flex flex-col gap-1'>
						{navLinks.map((link) => (
							<a
								key={link.href}
								href={link.href}
								onClick={handleLinkClick}
								className='px-4 py-3 text-lavender-700 hover:text-lavender-950 hover:bg-lavender-50 rounded-xl transition-colors text-sm font-medium'>
								{link.label}
							</a>
						))}
					</div>
				</div>
			</div>
		</nav>
	);
}
