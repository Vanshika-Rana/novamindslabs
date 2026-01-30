"use client";

import { useState, useEffect, useRef } from "react";

export default function InteractiveHero() {
	const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });
	const heroRef = useRef<HTMLElement>(null);

	useEffect(() => {
		const handleMouseMove = (e: MouseEvent) => {
			if (heroRef.current) {
				const rect = heroRef.current.getBoundingClientRect();
				const x = ((e.clientX - rect.left) / rect.width) * 100;
				const y = ((e.clientY - rect.top) / rect.height) * 100;
				setMousePosition({ x, y });
			}
		};

		window.addEventListener("mousemove", handleMouseMove);
		return () => window.removeEventListener("mousemove", handleMouseMove);
	}, []);

	return (
		<section
			ref={heroRef}
			className='relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden'>
			{/* White background */}
			<div className='absolute inset-0 bg-white' />

			{/* Mouse-following gradient blob */}
			<div
				className='absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full blur-3xl transition-all duration-300 ease-out pointer-events-none'
				style={{
					background:
						"radial-gradient(circle, rgba(167, 139, 250, 0.5) 0%, rgba(139, 92, 246, 0.35) 30%, rgba(191, 174, 224, 0.2) 60%, transparent 70%)",
					left: `${mousePosition.x}%`,
					top: `${mousePosition.y}%`,
					transform: "translate(-50%, -50%)",
				}}
			/>

			{/* Secondary smaller blob for depth */}
			<div
				className='absolute w-[150px] h-[150px] sm:w-[200px] sm:h-[200px] lg:w-[250px] lg:h-[250px] rounded-full blur-2xl transition-all duration-500 ease-out pointer-events-none'
				style={{
					background:
						"radial-gradient(circle, rgba(196, 181, 253, 0.6) 0%, rgba(167, 139, 250, 0.4) 40%, transparent 70%)",
					left: `${mousePosition.x}%`,
					top: `${mousePosition.y}%`,
					transform: "translate(-50%, -50%)",
				}}
			/>

			{/* Tertiary accent blob with slight offset */}
			<div
				className='absolute w-[100px] h-[100px] sm:w-[150px] sm:h-[150px] lg:w-[200px] lg:h-[200px] rounded-full blur-2xl transition-all duration-700 ease-out pointer-events-none opacity-70'
				style={{
					background:
						"radial-gradient(circle, rgba(253, 164, 175, 0.4) 0%, rgba(251, 207, 232, 0.25) 50%, transparent 70%)",
					left: `${mousePosition.x + 8}%`,
					top: `${mousePosition.y - 8}%`,
					transform: "translate(-50%, -50%)",
				}}
			/>

			{/* Content */}
			<div className='relative z-10 max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto text-center pt-16 sm:pt-0'>
				<div className='mb-6 sm:mb-8'>
					<span className='inline-block px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-lavender-950/10 text-lavender-800 text-xs sm:text-sm font-medium tracking-wide'>
						A Research Lab for Neurodivergent Minds
					</span>
				</div>
				<h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-semibold leading-[1.15] sm:leading-[1.1] tracking-tight text-lavender-950 mb-6 sm:mb-8'>
					Technology should adapt to{" "}
					<span className='bg-linear-to-r from-lavender-700 via-violet-600 to-lavender-600 bg-clip-text text-transparent'>
						neurodivergent people
					</span>{" "}
					not the other way around.
				</h1>
				<p className='text-base sm:text-lg md:text-xl lg:text-2xl xl:text-2xl text-lavender-700 max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-3xl mx-auto leading-relaxed font-light'>
					NovaMinds Labs is a research-first, human-first lab
					exploring how technology can better support autistic and
					neurodivergent lives.
				</p>
			</div>

			{/* Scroll indicator */}
			<div className='absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10'>
				<span className='text-lavender-600 text-xs sm:text-sm font-medium'>
					Explore
				</span>
				<div className='w-px h-8 sm:h-12 bg-linear-to-b from-lavender-500 to-transparent' />
			</div>
		</section>
	);
}
