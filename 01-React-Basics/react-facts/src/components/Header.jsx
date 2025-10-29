import reactLogo from "@/assets/react-logo.png"

export default function Header() {
	return (
			<header>
				<nav className="navbar" >
					<img className="react-logo" src={reactLogo} alt="react logo"/>
					<span className="navbar-title">ReactFacts</span>
				</nav>
			</header>
	)
}