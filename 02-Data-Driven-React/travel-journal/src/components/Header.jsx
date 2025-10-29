import globeLogo from "@/assets/images/globe.png"

export default function Header() {
	return (
			<header className="header">
				<img src={globeLogo} alt="globe logo"/>
				<span>my travel journal.</span>
			</header>
	)
}