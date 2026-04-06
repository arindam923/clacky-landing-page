import React from "react";
import { motion } from "motion/react";
import {
	Download,
	Keyboard,
	ShieldCheck,
	Zap,
	Volume2,
	ArrowRight,
	Github,
} from "lucide-react";

const DOWNLOAD_URL = "https://marswanderer65.gumroad.com/l/kwsdue";

const App: React.FC = () => {
	const containerVariants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.1, delayChildren: 0.3 },
		},
	};

	const itemVariants = {
		hidden: { opacity: 0, y: 20 },
		visible: {
			opacity: 1,
			y: 0,
			transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
		},
	};

	return (
		<div className="landing-page">
			<div className="bg-grid"></div>
			<div className="bg-mesh"></div>

			<nav>
				<div className="container nav-content">
					<div className="logo">
						Clacky<span>.</span>
					</div>
					<div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
						<div
							className="nav-links"
							style={{ display: "flex", gap: "2rem", alignItems: "center" }}
						>
							<a
								href="#features"
								style={{
									color: "var(--text-muted)",
									textDecoration: "none",
									fontSize: "0.9rem",
									fontWeight: 500,
								}}
							>
								Features
							</a>
							<a
								href="#setup"
								style={{
									color: "var(--text-muted)",
									textDecoration: "none",
									fontSize: "0.9rem",
									fontWeight: 500,
								}}
							>
								Guide
							</a>
						</div>
						<a
							href={DOWNLOAD_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn-secondary"
							style={{ padding: "0.6rem 1.5rem", fontSize: "0.875rem" }}
						>
							<Download size={16} style={{ marginRight: "8px" }} /> Download
						</a>
					</div>
				</div>
			</nav>

			<section className="hero">
				<div className="container">
					<motion.div
						initial="hidden"
						animate="visible"
						variants={containerVariants}
					>
						<motion.div variants={itemVariants} className="badge">
							Announcing v1.0.0
						</motion.div>
						<motion.h1
							variants={itemVariants}
							style={{
								marginBottom: "1.5rem",
								maxWidth: "900px",
								margin: "0 auto 1.5rem auto",
							}}
						>
							The Typing Experience your <br />
							<span
								style={{
									background:
										"linear-gradient(135deg, #FF3B30 0%, #FF9500 100%)",
									WebkitBackgroundClip: "text",
									WebkitTextFillColor: "transparent",
									display: "inline-block",
								}}
							>
								Mac Deserves.
							</span>
						</motion.h1>
						<motion.p
							variants={itemVariants}
							style={{
								margin: "0 auto 3.5rem auto",
								textAlign: "center",
								color: "#666",
							}}
						>
							Bring the tactile, satisfying sound of high-end mechanical
							keyboards to every laptop keypress. Realistic, lightweight, and
							completely free.
						</motion.p>
						<motion.div
							className="hero-actions"
							variants={itemVariants}
							style={{ display: "flex", gap: "1rem", justifyContent: "center" }}
						>
							<a
								href={DOWNLOAD_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="btn btn-primary"
							>
								<Download size={20} style={{ marginRight: "10px" }} /> Download
								for macOS
							</a>
						</motion.div>

						<motion.div
							variants={itemVariants}
							className="hero-mockup"
							initial={{ y: 60, opacity: 0 }}
							animate={{ y: 0, opacity: 1 }}
							transition={{
								delay: 0.6,
								duration: 1.2,
								ease: [0.16, 1, 0.3, 1],
							}}
						>
							<img src="/assets/clacky.png" alt="Clacky App Preview" />
						</motion.div>
					</motion.div>
				</div>
			</section>

			<section id="features" className="container">
				<div style={{ textAlign: "center", marginBottom: "4rem" }}>
					<h2>Designed for your workflow.</h2>
					<p style={{ margin: "0 auto" }}>
						Clacky works silently in the background, transforming your typing
						without adding any lag.
					</p>
				</div>
				<div className="features-grid">
					{[
						{
							icon: <Keyboard size={24} />,
							title: "Premium Presets",
							desc: "Choose from options like Creamy Linear, Thocky Brown, or Vintage Mechanical Clicky.",
						},
						{
							icon: <Volume2 size={24} />,
							title: "Volume Control",
							desc: "Adjust exactly how much clack you want, or mute it with a single toggle in the menu bar.",
						},
						{
							icon: <Zap size={24} />,
							title: "Lighweight Performance",
							desc: "Built with native APIs to ensure almost zero CPU usage while listening to keystrokes.",
						},
						{
							icon: <ShieldCheck size={24} />,
							title: "Safety First",
							desc: "We value privacy. Keystrokes are never logged, stored, or sent anywhere. Period.",
						},
					].map((f, i) => (
						<motion.div
							key={f.title}
							className="glass-card"
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ delay: i * 0.1 }}
						>
							<div style={{ color: "var(--accent)", marginBottom: "1.5rem" }}>
								{f.icon}
							</div>
							<h3 style={{ marginBottom: "1rem", fontSize: "1.25rem" }}>
								{f.title}
							</h3>
							<p style={{ fontSize: "1rem" }}>{f.desc}</p>
						</motion.div>
					))}
				</div>
			</section>

			<section id="setup" className="container setup-section">
				<div className="setup-container">
					<div>
						<h2 style={{ marginBottom: "2rem" }}>How to Setup</h2>
						<div className="step">
							<div className="step-number">1</div>
							<div>
								<h4>Download & Move</h4>
								<p>
									Download the .dmg file and drag Clacky to your Applications
									folder.
								</p>
							</div>
						</div>
						<div className="step">
							<div className="step-number">2</div>
							<div>
								<h4>Accessibility Permissions</h4>
								<p>
									Open MacOS System Settings → Privacy & Security →
									Accessibility. Enable Clacky.
								</p>
							</div>
						</div>
						<div className="step">
							<div className="step-number">3</div>
							<div>
								<h4>Enjoy the Clack</h4>
								<p>
									Launch the app from your Applications. It will appear as a
									small icon in your menu bar.
								</p>
							</div>
						</div>
					</div>
					<motion.div
						initial={{ scale: 0.9, opacity: 0 }}
						whileInView={{ scale: 1, opacity: 1 }}
						viewport={{ once: true }}
						style={{
							borderRadius: "24px",
							overflow: "hidden",
							border: "8px solid white",
							boxShadow: "0 40px 80px rgba(0,0,0,0.1)",
						}}
					>
						<img
							src="/assets/clacky-preview.png"
							alt="MacOS Settings Tutorial"
							style={{ width: "100%" }}
						/>
					</motion.div>
				</div>
			</section>

			<section
				className="container"
				style={{ textAlign: "center", padding: "10rem 0" }}
			>
				<motion.div
					initial={{ opacity: 0, scale: 0.95 }}
					whileInView={{ opacity: 1, scale: 1 }}
					viewport={{ once: true }}
				>
					<h2 style={{ marginBottom: "1.5rem" }}>
						Ready to transform your typing?
					</h2>
					<p style={{ margin: "0 auto 3rem auto" }}>
						Download Clacky today and join thousands of developers and writers
						who love the clack.
					</p>
					<div
						style={{ display: "flex", gap: "1rem", justifyContent: "center" }}
					>
						<a
							href={DOWNLOAD_URL}
							target="_blank"
							rel="noopener noreferrer"
							className="btn btn-primary"
						>
							Download for macOS{" "}
							<ArrowRight size={18} style={{ marginLeft: "10px" }} />
						</a>
					</div>
				</motion.div>
			</section>

			<footer>
				<div className="container">
					<div
						className="logo"
						style={{
							marginBottom: "1.5rem",
							opacity: 0.5,
							justifyContent: "center",
						}}
					>
						Clacky<span>.</span>
					</div>
					<div
						style={{
							display: "flex",
							gap: "2rem",
							justifyContent: "center",
							marginBottom: "2rem",
						}}
					>
						<a
							href="https://github.com/arindam923"
							target="_blank"
							rel="noopener"
							style={{ color: "var(--text-muted)", textDecoration: "none" }}
						>
							<Github size={20} />
						</a>
					</div>
					<p style={{ fontSize: "0.8rem", color: "#444", margin: "0 auto" }}>
						Built for Mac. Sounds recorded on mechanical switches. <br />© 2026
						Clacky Inc.
					</p>
				</div>
			</footer>
		</div>
	);
};

export default App;
