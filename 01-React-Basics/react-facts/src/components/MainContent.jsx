import bgReactLogo from "@/assets/react-logo.png"

export default function MainContent() {
	return (
			<main className="main-content">
				<h1 className="main-title">Fun facts about React</h1>
				<ul className="main-list">
					<li>Was released in 2013</li>
					<li>Was originally created by Jordan Walke</li>
					<li>Has well over 200K stars on GitHub</li>
					<li>Is maintained by Meta</li>
					<li>Powers thousands of enterprise apps, including mobile apps</li>
				</ul>

				<img className="bg-react-logo" src={bgReactLogo} alt="background react logo"/>
			</main>
	)
}