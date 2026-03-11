import { setSize } from './TransientState.js'

const handleSizeChoice = (event) => {
    if (event.target.name === "size") {
        setSize(parseInt(event.target.value))
    }
}

export const SizeOptions = async () => {
    const response = await fetch("http://localhost:8088/sizes")
    const sizes = await response.json()

    let sizeOptionsHTML = ""

    const sizeStringArray = sizes.map(
        (size) => {
            return `<div>
                <input type='radio' name='size' value='${size.id}' /> ${size.carets}
            </div>`
        }
    )

    sizeOptionsHTML += sizeStringArray.join("")

    document.addEventListener("change", handleSizeChoice)

    return sizeOptionsHTML
}