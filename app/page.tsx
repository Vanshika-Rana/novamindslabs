// ─────────────────────────────────────────────────────────────
// NovaMinds Labs - Single Page Website
// A calm, research-focused design with rich lavender gradients
// Fully responsive for all screen sizes
// ─────────────────────────────────────────────────────────────

import InteractiveHero from "./components/InteractiveHero";

// Navbar Component
function Navbar() {
	return (
		<nav className='fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-3 sm:py-4 bg-white/50 backdrop-blur-xl border-b border-white/30 shadow-lg shadow-lavender-500/5'>
			<div className='max-w-7xl mx-auto flex items-center justify-between'>
				{/* Logo */}
				<a href='#' className='flex items-center gap-2 sm:gap-3 group'>
					<div className='w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-linear-to-br from-lavender-500 to-violet-600 flex items-center justify-center shadow-lg shadow-lavender-500/25'>
						<span className='text-white font-bold text-base sm:text-lg'>
							N
						</span>
					</div>
					<span className='text-lavender-950 font-semibold text-base sm:text-lg tracking-tight group-hover:text-lavender-700 transition-colors'>
						NovaMinds Labs
					</span>
				</a>

				{/* Nav links - hidden on mobile */}
				<div className='hidden md:flex items-center gap-6 lg:gap-8'>
					<a
						href='#about'
						className='text-lavender-700 hover:text-lavender-950 transition-colors text-sm'>
						About
					</a>
					<a
						href='#vision'
						className='text-lavender-700 hover:text-lavender-950 transition-colors text-sm'>
						Vision & Mission
					</a>
					<a
						href='#explore'
						className='text-lavender-700 hover:text-lavender-950 transition-colors text-sm'>
						Explore
					</a>
					<a
						href='#process'
						className='text-lavender-700 hover:text-lavender-950 transition-colors text-sm'>
						Process
					</a>
				</div>

				{/* Mobile menu button */}
				<button className='md:hidden p-2 text-lavender-700 hover:text-lavender-950 transition-colors'>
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
				</button>
			</div>
		</nav>
	);
}

// About Section Component
function AboutSection() {
	return (
		<section
			id='about'
			className='relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 lg:py-40 bg-lavender-50'>
			<div className='max-w-7xl mx-auto grid md:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 xl:gap-24 items-center'>
				<div className='order-2 md:order-1'>
					<span className='text-xs sm:text-sm uppercase tracking-widest text-lavender-500 font-medium mb-3 sm:mb-4 block'>
						About the Lab
					</span>
					<h2 className='text-3xl sm:text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-lavender-950 mb-4 sm:mb-6 leading-tight'>
						What NovaMinds Labs Is
					</h2>
					<p className='text-base sm:text-lg lg:text-xl text-lavender-700 leading-relaxed mb-4 sm:mb-6'>
						NovaMinds Labs is a public research space dedicated to
						understanding and designing technology that centers
						neurodivergent experiences.
					</p>
					<p className='text-base sm:text-lg lg:text-xl text-lavender-600 leading-relaxed'>
						We believe that humane technology begins with listening
						to the people it&apos;s meant to serve. Our work is
						slow, intentional, and guided by the belief that
						accessibility is not an afterthought, but a foundation.
					</p>
				</div>

				{/* Abstract visual element with animation */}
				<div className='order-1 md:order-2 relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] xl:h-[450px] rounded-2xl sm:rounded-3xl overflow-hidden'>
					<div className='absolute inset-0 bg-linear-to-br from-lavender-300 via-lavender-400 to-violet-400' />
					<div className='absolute top-4 sm:top-8 left-4 sm:left-8 w-20 sm:w-28 lg:w-32 h-20 sm:h-28 lg:h-32 rounded-full bg-white/30 backdrop-blur-sm animate-float-slow' />
					<div className='absolute bottom-6 sm:bottom-12 right-6 sm:right-12 w-28 sm:w-40 lg:w-48 h-28 sm:h-40 lg:h-48 rounded-full bg-lavender-200/40 backdrop-blur-sm animate-float-medium' />
					<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 sm:w-20 lg:w-24 h-16 sm:h-20 lg:h-24 rounded-full bg-violet-500/30 backdrop-blur-sm animate-float-fast' />
				</div>
			</div>
		</section>
	);
}

// Vision & Mission Section Component
function VisionMissionSection() {
	return (
		<section
			id='vision'
			className='relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 lg:py-40 overflow-hidden'>
			{/* Gradient background */}
			<div className='absolute inset-0 bg-linear-to-br from-lavender-100 via-lavender-50 to-white' />

			{/* Decorative elements */}
			<div className='absolute top-20 left-10 w-72 h-72 rounded-full bg-violet-300/20 blur-3xl' />
			<div className='absolute bottom-20 right-10 w-96 h-96 rounded-full bg-lavender-300/20 blur-3xl' />

			<div className='relative max-w-7xl mx-auto'>
				{/* Section header */}
				<div className='text-center mb-12 sm:mb-16 lg:mb-20'>
					<span className='text-xs sm:text-sm uppercase tracking-widest text-lavender-500 font-medium mb-3 sm:mb-4 block'>
						Why We Exist
					</span>
					<h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-lavender-950 leading-tight'>
						Vision & Mission
					</h2>
				</div>

				<div className='grid lg:grid-cols-2 gap-6 lg:gap-8'>
					{/* Vision Card */}
					<div className='group relative p-8 sm:p-10 lg:p-12 rounded-3xl bg-white/70 backdrop-blur-sm border border-lavender-200/50 hover:border-lavender-300 hover:shadow-2xl hover:shadow-lavender-200/30 transition-all duration-500'>
						{/* Icon */}
						<div className='w-14 h-14 sm:w-16 sm:h-16 mb-6 rounded-2xl bg-linear-to-br from-lavender-400 to-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/20'>
							<svg
								className='w-7 h-7 sm:w-8 sm:h-8 text-white'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={1.5}
									d='M15 12a3 3 0 11-6 0 3 3 0 016 0z'
								/>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={1.5}
									d='M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
								/>
							</svg>
						</div>

						<span className='text-xs uppercase tracking-widest text-violet-500 font-semibold mb-3 block'>
							Our Vision
						</span>
						<h3 className='text-2xl sm:text-3xl font-semibold text-lavender-950 mb-4 leading-tight'>
							A world where technology is designed with
							neurodivergent minds in mind
						</h3>
						<p className='text-base sm:text-lg text-lavender-700 leading-relaxed'>
							Not as an afterthought, but as a foundation. We
							envision a future where autistic and neurodivergent
							people are supported by technology that respects
							sensory needs, cognitive differences, emotional
							regulation, and autonomy, without pressure to
							conform.
						</p>

						{/* Decorative corner */}
						<div className='absolute top-0 right-0 w-32 h-32 bg-linear-to-bl from-lavender-100 to-transparent rounded-tr-3xl opacity-50' />
					</div>

					{/* Mission Card */}
					<div className='group relative p-8 sm:p-10 lg:p-12 rounded-3xl bg-linear-to-br from-lavender-900 to-lavender-950 border border-lavender-800 hover:shadow-2xl hover:shadow-lavender-900/30 transition-all duration-500'>
						{/* Icon */}
						<div className='w-14 h-14 sm:w-16 sm:h-16 mb-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center'>
							<svg
								className='w-7 h-7 sm:w-8 sm:h-8 text-lavender-200'
								fill='none'
								stroke='currentColor'
								viewBox='0 0 24 24'>
								<path
									strokeLinecap='round'
									strokeLinejoin='round'
									strokeWidth={1.5}
									d='M13 10V3L4 14h7v7l9-11h-7z'
								/>
							</svg>
						</div>

						<span className='text-xs uppercase tracking-widest text-lavender-400 font-semibold mb-3 block'>
							Our Mission
						</span>
						<h3 className='text-2xl sm:text-3xl font-semibold text-white mb-4 leading-tight'>
							Research, experiment, and explore openly
						</h3>
						<p className='text-base sm:text-lg text-lavender-300 leading-relaxed mb-4'>
							NovaMinds Labs exists to research, experiment, and
							publicly explore how technology can better support
							autistic and neurodivergent people.
						</p>
						<p className='text-base sm:text-lg text-lavender-400 leading-relaxed'>
							We study existing tools, question harmful
							assumptions, share learnings openly, and prototype
							neurodivergent-first systems, prioritizing safety,
							accessibility, and lived experience over
							optimization or productivity.
						</p>

						{/* Decorative corner */}
						<div className='absolute bottom-0 left-0 w-40 h-40 bg-linear-to-tr from-violet-600/20 to-transparent rounded-bl-3xl' />
					</div>
				</div>
			</div>
		</section>
	);
}

// Explore Card Component
function ExploreCard({
	number,
	title,
	description,
}: {
	number: string;
	title: string;
	description: string;
}) {
	return (
		<div className='group relative p-5 sm:p-6 lg:p-8 rounded-2xl sm:rounded-3xl bg-linear-to-b from-white to-lavender-50 border border-lavender-200 hover:border-lavender-300 hover:shadow-xl hover:shadow-lavender-200/50 transition-all duration-500'>
			<span className='text-4xl sm:text-5xl lg:text-6xl font-light text-lavender-200 group-hover:text-lavender-300 transition-colors absolute top-4 sm:top-6 right-4 sm:right-6 lg:right-8'>
				{number}
			</span>
			<div className='relative'>
				<h3 className='text-xl sm:text-2xl font-semibold text-lavender-900 mb-3 sm:mb-4 pr-10 sm:pr-12'>
					{title}
				</h3>
				<p className='text-sm sm:text-base text-lavender-600 leading-relaxed'>
					{description}
				</p>
			</div>
		</div>
	);
}

// What We Explore Section Component
function WhatWeExploreSection() {
	const explorations = [
		{
			number: "01",
			title: "Neurodivergent-first technology",
			description:
				"Designing tools and systems built from the ground up with neurodivergent needs at the center, not as accommodations added later.",
		},
		{
			number: "02",
			title: "Humane & accessible systems",
			description:
				"Exploring interfaces that reduce cognitive load, sensory overwhelm, and unnecessary complexity.",
		},
		{
			number: "03",
			title: "Research & experimentation",
			description:
				"Engaging in open inquiry, documenting what we learn and sharing findings with the broader community.",
		},
	];

	return (
		<section
			id='explore'
			className='relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 lg:py-40 overflow-hidden'>
			{/* Gradient background */}
			<div className='absolute inset-0 bg-linear-to-b from-lavender-50 via-lavender-100 to-lavender-200' />

			<div className='relative max-w-7xl mx-auto'>
				<div className='text-center mb-10 sm:mb-12 lg:mb-16'>
					<span className='text-xs sm:text-sm uppercase tracking-widest text-lavender-500 font-medium mb-3 sm:mb-4 block'>
						Our Focus
					</span>
					<h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-lavender-950 leading-tight'>
						What We Explore
					</h2>
				</div>
				<div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6'>
					{explorations.map((item) => (
						<ExploreCard
							key={item.number}
							number={item.number}
							title={item.title}
							description={item.description}
						/>
					))}
				</div>
			</div>
		</section>
	);
}

// Process Section Component
function ProcessSection() {
	const steps = [
		{
			title: "Research",
			description:
				"We listen, read, and gather insights from neurodivergent communities.",
		},
		{
			title: "Envision",
			description:
				"We imagine what technology could look like if it truly served neurodivergent minds.",
		},
		{
			title: "Experiment",
			description:
				"We prototype, test, and iterate, always in dialogue with the people we aim to support.",
		},
	];

	return (
		<section
			id='process'
			className='relative px-4 sm:px-6 lg:px-8 py-16 sm:py-24 md:py-32 lg:py-40'>
			{/* Dark gradient background */}
			<div className='absolute inset-0 bg-linear-to-br from-lavender-900 via-lavender-950 to-lavender-950' />

			{/* Animated subtle gradient orbs */}
			<div className='absolute top-0 right-0 w-[300px] sm:w-[400px] lg:w-[600px] h-[300px] sm:h-[400px] lg:h-[600px] rounded-full bg-violet-600 opacity-10 blur-3xl animate-float-slow' />
			<div className='absolute bottom-0 left-0 w-[200px] sm:w-[300px] lg:w-[400px] h-[200px] sm:h-[300px] lg:h-[400px] rounded-full bg-lavender-600 opacity-10 blur-3xl animate-float-medium' />

			<div className='relative max-w-7xl mx-auto'>
				<div className='text-center mb-12 sm:mb-16 lg:mb-20'>
					<span className='text-xs sm:text-sm uppercase tracking-widest text-lavender-400 font-medium mb-3 sm:mb-4 block'>
						Our Process
					</span>
					<h2 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight'>
						How This Lab Works
					</h2>
				</div>

				<div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-8 xl:gap-12'>
					{steps.map((step, index) => (
						<div key={step.title} className='text-center'>
							<div className='w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto mb-4 sm:mb-5 lg:mb-6 rounded-xl sm:rounded-2xl bg-linear-to-br from-lavender-400 to-violet-500 flex items-center justify-center shadow-lg shadow-violet-500/25'>
								<span className='text-white font-semibold text-lg sm:text-xl'>
									{index + 1}
								</span>
							</div>
							<h3 className='text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4'>
								{step.title}
							</h3>
							<p className='text-sm sm:text-base text-lavender-300 leading-relaxed max-w-xs mx-auto'>
								{step.description}
							</p>
						</div>
					))}
				</div>

				{/* Connecting line - only on larger screens */}
				<div className='hidden lg:flex items-center justify-center mt-12 xl:mt-16'>
					<div className='flex items-center gap-3 xl:gap-4'>
						<div className='w-2.5 h-2.5 xl:w-3 xl:h-3 rounded-full bg-lavender-500' />
						<div className='h-px w-24 xl:w-32 bg-linear-to-r from-lavender-500 to-violet-500' />
						<div className='w-2.5 h-2.5 xl:w-3 xl:h-3 rounded-full bg-violet-500' />
						<div className='h-px w-24 xl:w-32 bg-linear-to-r from-violet-500 to-lavender-400' />
						<div className='w-2.5 h-2.5 xl:w-3 xl:h-3 rounded-full bg-lavender-400' />
					</div>
				</div>
			</div>
		</section>
	);
}

// Footer Component
function Footer() {
	return (
		<footer className='px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-lavender-200 bg-lavender-50'>
			<div className='max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4'>
				<p className='text-lavender-600 text-sm'>
					© 2026 NovaMinds Labs
				</p>

				<a
					href='https://www.linkedin.com/company/novaminds-labs'
					target='_blank'
					rel='noopener noreferrer'
					className='flex items-center gap-2 text-lavender-600 hover:text-lavender-900 transition-colors text-sm'>
					<svg
						className='w-5 h-5'
						fill='currentColor'
						viewBox='0 0 24 24'>
						<path d='M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' />
					</svg>
					LinkedIn
				</a>
			</div>
		</footer>
	);
}

// Main Page Component
export default function Home() {
	return (
		<div className='min-h-screen font-sans'>
			<Navbar />
			<InteractiveHero />
			<AboutSection />
			<VisionMissionSection />
			<WhatWeExploreSection />
			<ProcessSection />
			<Footer />
		</div>
	);
}
