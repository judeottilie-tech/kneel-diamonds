import { setMetal } from './TransientState.js'

const handleMetalChoice = (event) => {
    if (event.target.name === "metal") {
        setMetal(parseInt(event.target.value))
    }
}

export const MetalOptions = async () => {
    const response = await fetch("http://localhost:8088/metals")
    const metals = await response.json()

    let metalOptionsHTML = ""

    const metalStringArray = metals.map(
        (metal) => {
            return `<div>
                <input type='radio' name='metal' value='${metal.id}' /> ${metal.metal}
            </div>`
        }
    )

    metalOptionsHTML += metalStringArray.join("")

    document.addEventListener("change", handleMetalChoice)

    return metalOptionsHTML
}