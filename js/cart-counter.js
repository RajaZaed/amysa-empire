
document.addEventListener("DOMContentLoaded", function () {

    function updateCartCounter() {

        let cart = [];

        try {
            cart = JSON.parse(localStorage.getItem("amysaCart")) || [];
            if (!Array.isArray(cart)) cart = [];
        } catch (error) {
            cart = [];
        }

        const totalQuantity = cart.reduce(function (total, product) {
            return total + (Number(product.quantity) || 0);
        }, 0);

        document.querySelectorAll(".cart-count").forEach(function (counter) {
            counter.textContent = totalQuantity;
        });
    }

    // Update when page opens
    updateCartCounter();

    // Update if cart changes in another browser tab
    window.addEventListener("storage", updateCartCounter);

});
