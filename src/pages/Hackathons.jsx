import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const hackathons = [
	{
		name: "AI Innovators Hackathon",
		date: "Sep 30, 2025",
		location: "Online",
		image: "https://reskilll.com/images/hackathons/aiinnovators.png",
		link: "https://reskilll.com/hackathons/ai-innovators",
		type: "AI",
	},
	{
		name: "Web3 Builders",
		date: "Oct 10, 2025",
		location: "Bangalore",
		image: "https://reskilll.com/images/hackathons/web3builders.png",
		link: "https://reskilll.com/hackathons/web3-builders",
		type: "Web3",
	},
	{
		name: "Code for Good",
		date: "Oct 20, 2025",
		location: "Delhi",
		image: "https://reskilll.com/images/hackathons/codeforgood.png",
		link: "https://reskilll.com/hackathons/code-for-good",
		type: "Social",
	},
	// Add more hackathons as needed
];

export default function Hackathons() {
	const navigate = useNavigate();
	const [typeFilter, setTypeFilter] = useState("all");

	const filteredHackathons = hackathons.filter((hack) =>
		typeFilter === "all" ? true : hack.type === typeFilter
	);

	return (
		<div
			style={{
				minHeight: "100vh",
				// background: "linear-gradient(135deg,#314755,#26a0da)",
				padding: "32px 0",
			}}
		>
			<button
				onClick={() => navigate("/hackers")}
				style={{
					position: "absolute",
					left: 32,
					top: 32,
					background: "linear-gradient(90deg,#314755,#26a0da)",
					color: "#fff",
					border: "none",
					borderRadius: 10,
					padding: "10px 22px",
					fontWeight: 700,
					cursor: "pointer",
					zIndex: 10,
				}}
			>
				← Back to HackMate
			</button>
			<div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
				<h2
					style={{
						color: "#fff",
						marginBottom: 32,
						textAlign: "center",
					}}
				>
					Explore Hackathons
				</h2>
				<div style={{ display: "flex", gap: 16, justifyContent: "center", marginBottom: 32 }}>
					{["all", "online", "hybrid", "on-site"].map(type => (
						<button
							key={type}
							onClick={() => setTypeFilter(type)}
							style={{
								padding: "8px 20px",
								borderRadius: 20,
								border: typeFilter === type ? "none" : "1px solid #fff",
								background: typeFilter === type ? "#fff" : "transparent",
								color: typeFilter === type ? "#222" : "#fff",
								fontWeight: 600,
								cursor: "pointer"
							}}
						>
							{type === "all" ? "All" : type.charAt(0).toUpperCase() + type.slice(1) + " Hackathons"}
						</button>
					))}
				</div>
				<div
					style={{
						display: "flex",
						flexWrap: "wrap",
						gap: 32,
						justifyContent: "center",
					}}
				>
					{filteredHackathons.map((hack) => (
						<a
							key={hack.name}
							href={hack.link}
							target="_blank"
							rel="noopener noreferrer"
							style={{
								background: "rgba(255,255,255,0.08)",
								borderRadius: 18,
								width: 320,
								textDecoration: "none",
								color: "#fff",
								boxShadow: "0 2px 16px 0 rgba(0,0,0,0.08)",
								transition: "transform 0.2s",
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								padding: 24,
							}}
						>
							<img
								src={hack.image}
								alt={hack.name}
								style={{
									width: "100%",
									height: 160,
									objectFit: "cover",
									borderRadius: 12,
									marginBottom: 18,
									background: "#222",
								}}
							/>
							<h3
								style={{
									margin: "0 0 8px 0",
									fontWeight: 700,
								}}
							>
								{hack.name}
							</h3>
							<div
								style={{
									marginBottom: 6,
									color: "#b2e0ff",
								}}
							>
								<i
									className="fas fa-calendar-alt"
									style={{ marginRight: 6 }}
								></i>
								{hack.date}
							</div>
							<div
								style={{
									color: "#ffd86b",
									marginBottom: 12,
								}}
							>
								<i
									className="fas fa-map-marker-alt"
									style={{ marginRight: 6 }}
								></i>
								{hack.location}
							</div>
							<span
								style={{
									marginTop: "auto",
									background:
										"linear-gradient(90deg,#314755,#26a0da)",
									padding: "8px 18px",
									borderRadius: 12,
									fontWeight: 600,
									color: "#fff",
									fontSize: 15,
								}}
							>
								View Details
							</span>
						</a>
					))}
				</div>
			</div>
		</div>
	);
}