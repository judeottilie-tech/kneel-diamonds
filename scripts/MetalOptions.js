export const MetalOptions = async () => {
    const response = await fetch("http://localhost:8088/metals")
    const metals = await response.json()

    let metalOptionsHTML = "<h2>Metals</h2>"

      const metalStringArray = metals.map(
        (metal) => {
          return `<div>
              <input type='radio' name='metal' value='${metal.id}' /> ${metal.metal}
          </div>`
        }
    )
    
    const metalOptionsHTML += metalStringArray.join("")

    return metalOptionsHTML
}