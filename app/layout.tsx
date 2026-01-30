import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { Crimson_Pro } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const crimsonPro = Crimson_Pro({
	variable: "--font-crimson",
	subsets: ["latin"],
	weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
	title: {
		default: "NovaMinds Labs | Neurodivergent-First Technology Research",
		template: "%s | NovaMinds Labs",
	},
	description:
		"A research-first, human-first lab exploring how technology can better support autistic and neurodivergent lives. We design technology that adapts to neurodivergent people, not the other way around.",
	keywords: [
		"neurodivergent",
		"autism",
		"neurodiversity",
		"accessible technology",
		"humane design",
		"research lab",
		"cognitive accessibility",
		"sensory accessibility",
		"neurodivergent-first",
		"inclusive technology",
		"assistive technology",
	],
	authors: [{ name: "NovaMinds Labs" }],
	creator: "NovaMinds Labs",
	publisher: "NovaMinds Labs",
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		siteName: "NovaMinds Labs",
		title: "NovaMinds Labs | Neurodivergent-First Technology Research",
		description:
			"A research-first, human-first lab exploring how technology can better support autistic and neurodivergent lives.",
		images: [
			{
				url: "/og-image.png",
				width: 1200,
				height: 630,
				alt: "NovaMinds Labs - Technology that adapts to neurodivergent people",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "NovaMinds Labs | Neurodivergent-First Technology Research",
		description:
			"A research-first, human-first lab exploring how technology can better support autistic and neurodivergent lives.",
		images: ["/og-image.png"],
	},
	icons: {
		icon: "/favicon.ico",
		shortcut: "/favicon.ico",
		apple: "/favicon.ico",
	},
	metadataBase: new URL("https://novamindslabs.com"),
};

export const viewport: Viewport = {
	themeColor: "#8b6bbe",
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<head>
				<link rel='icon' href='/favicon.ico' sizes='any' />
			</head>
			<body
				className={`${geistSans.variable} ${crimsonPro.variable} antialiased`}>
				{children}
			</body>
		</html>
	);
}
