const transientState = {
    metalId: 0,
    sizeId: 0,
    styleId: 0
}

export const setMetal = (chosenMetalId) => {
    transientState.metalId = chosenMetalId
    console.log("Transient state updated:", transientState)
}

export const setSize = (chosenSizeId) => {
    transientState.sizeId = chosenSizeId
    console.log("Transient state updated:", transientState)
}

export const setStyle = (chosenStyleId) => {
    transientState.styleId = chosenStyleId
    console.log("Transient state updated:", transientState)
}

export const placeOrder = async () => {
    const postOptions = {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(transientState)
    }

    const response = await fetch("http://localhost:8088/orders", postOptions)

    // Broadcast that a new order was placed
    const newOrderPlaced = new CustomEvent("newOrderPlaced")
    document.dispatchEvent(newOrderPlaced)

    console.log("Order placed!", transientState)
}