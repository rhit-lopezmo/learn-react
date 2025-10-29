import marker from "@/assets/images/marker.png"

export default function Entry(props) {
	const {title, location, dateRange, description, mapsLink, img} = props;

	return (
			<>
				<article className="entry">
					<div className="entry-img-container">
						<img src={img.src} alt={img.alt} />
					</div>
					<div className="entry-content">
						<div className="entry-content-header">
							<img src={marker} alt="location marker" />
							<span>{location}</span>
							<a href={mapsLink} target="_blank" >View on Google Maps</a>
						</div>
						<h1>{title}</h1>
						<h2>{dateRange}</h2>
						<p>{description}</p>
					</div>
				</article>
				<hr />
			</>
	)
}