export function MainContent({ numProp, stringProp }) {
    return (
        <div>
            <ul>
                <li>This is from a component</li>
                <li>This is also in a component</li>
                <li>This is a number: { numProp }</li>
                <li>This is a string: { stringProp }</li>
            </ul>

            <p>idk i will put a tag</p>
        </div>
    )
}