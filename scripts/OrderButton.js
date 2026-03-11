import { placeOrder } from './TransientState.js'

const handleOrderClick = (event) => {
    if (event.target.id === "placeOrder") {
        placeOrder()
    }
}

export const OrderButton = () => {
    document.addEventListener("click", handleOrderClick)

    return `<button id="placeOrder">Place Order</button>`
}