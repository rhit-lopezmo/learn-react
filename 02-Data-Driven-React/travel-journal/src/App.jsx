import Header from "@/components/Header";
import Entry from "@/components/Entry";
import data from "@/data"

const entryElements = data.map(entry => {
	return <Entry title={entry.title}
	              dateRange={entry.dateRange}
	              description={entry.description}
	              location={entry.location}
	              mapsLink={entry.mapsLink}
	              img={entry.img}
	/>
});

export default function App() {
  return (
    <>
			<Header />
	    {entryElements}
		</>
  )
}