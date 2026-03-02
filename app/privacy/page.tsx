
import React from "react";
import sharedStyles from "../sharedStyles";

export default function PrivacyPolicy() {
	return (
		<main style={sharedStyles.main}>
			<div style={sharedStyles.container}>
				<header style={sharedStyles.header}>
					<h1 style={sharedStyles.h1}>Privacy Policy</h1>
				</header>
				<section style={sharedStyles.section}>
					<p style={sharedStyles.p}>
						<strong>Routine Builder</strong> is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our website.
					</p>
					<div style={sharedStyles.card}>
						<h2 style={sharedStyles.h2}>Information We Collect</h2>
						<ul style={sharedStyles.ul}>
							<li>We do not collect personal information unless you choose to provide it.</li>
							<li>We may collect non-personal data such as browser type, device information, and usage statistics to improve our service.</li>
						</ul>
					</div>
					<div style={sharedStyles.card}>
						<h2 style={sharedStyles.h2}>How We Use Information</h2>
						<ul style={sharedStyles.ul}>
							<li>To operate and improve Routine Builder.</li>
							<li>To respond to your inquiries or feedback.</li>
						</ul>
					</div>
					<div style={sharedStyles.card}>
						<h2 style={sharedStyles.h2}>Cookies</h2>
						<p style={sharedStyles.p}>
							Routine Builder may use cookies to enhance your experience. You can disable cookies in your browser settings.
						</p>
					</div>
					<div style={sharedStyles.card}>
						<h2 style={sharedStyles.h2}>Third-Party Services</h2>
						<p style={sharedStyles.p}>
							We do not share your information with third parties except as required by law or to provide and improve our services.
						</p>
					</div>
					<div style={sharedStyles.card}>
						<h2 style={sharedStyles.h2}>Your Rights</h2>
						<p style={sharedStyles.p}>
							You may contact us to request access, correction, or deletion of your personal information.
						</p>
					</div>
					<div style={sharedStyles.card}>
						<h2 style={sharedStyles.h2}>Contact Us</h2>
						<p style={sharedStyles.p}>
							If you have any questions about this Privacy Policy, please contact us at fitnessroutinegenerator@gmail.com
						</p>
					</div>
				</section>
				<footer style={sharedStyles.footer}>
					<p style={sharedStyles.footerText}>
						Last updated: {new Date().toISOString().slice(0, 10)}
					</p>
				</footer>
			</div>
		</main>
	);
}
