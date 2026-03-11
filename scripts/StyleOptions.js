export const StyleOptions = async () => {
    const response = await fetch("http://localhost:8088/styles")
    const styles = await response.json()

    let html = `
        <div id="style-option-list">
        <h2>Style Options</h2>
        `

        const styleStringArray = styles.map(
            (style) => {
                return `<div>
              <input type='radio' name='style' value='${style.id}' /> ${style.style}
          </div>`
            }
        )

        const styleOptionsHTML += styleStringArray.join("")

    return styleOptionsHTML
}