export const SizeOptions = async () => {
    const response = await fetch("http://localhost:8088/sizes")
    const sizes = await response.json()

    let html = `
        <div id="size-option-list">
        <h2>Size Options</h2>
        `

        const sizeStringArray = sizes.map(
            (size) => {
                return `<div>
              <input type='radio' name='size' value='${size.id}' /> ${size.carets}
          </div>`
            }
        )

        const sizeOptionsHTML += sizeStringArray.join("")

    return sizeOptionsHTML
}