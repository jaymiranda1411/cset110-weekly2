
document.addEventListener('DOMContentLoaded', function() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const totalPriceElement = document.querySelector('.cart-total-price');

    const addToCartButtons = document.querySelectorAll('.shop-item-button');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', addToCartClicked);
    });


    document.querySelector('.btn-purchase').addEventListener('click', purchaseClicked);


    function addToCartClicked(event) {
        const button = event.target;
        const shopItem = button.closest('.shop-item');
        const title = shopItem.querySelector('.shop-item-title').innerText;
        const price = shopItem.querySelector('.shop-item-price').innerText;
        const imageSrc = shopItem.querySelector('.shop-item-image').src;

        addItemToCart(title, price, imageSrc);
        updateCartTotal();
    }

    function addItemToCart(title, price, imageSrc) {
        const cartItemNames = cartItemsContainer.querySelectorAll('.cart-item-title');
        for (let i = 0; i < cartItemNames.length; i++) {
            if (cartItemNames[i].innerText === title) {
                alert('This item is already added to the cart');
                return;
            }
        }

        const cartRow = document.createElement('div');
        cartRow.classList.add('cart-row');
        cartRow.innerHTML = `<div class="cart-item cart-column">
                <img class="cart-item-image" src="${imageSrc}" width="100" height="100">
                <span class="cart-item-title">${title}</span>
            </div>
            <span class="cart-price cart-column">${price}</span>
            <div class="cart-quantity cart-column">
                <input class="cart-quantity-input" type="number" value="1" min="1">
                <button class="btn btn-danger" type="button">REMOVE</button>
            </div>`
        
        cartItemsContainer.append(cartRow);

        cartRow.querySelector('.btn-danger').addEventListener('click', removeCartItem);
        cartRow.querySelector('.cart-quantity-input').addEventListener('change', quantityChanged);
    }

    function removeCartItem(event) {
        event.target.closest('.cart-row').remove();
        updateCartTotal();
    }

    function quantityChanged(event) {
        const input = event.target;
        if (isNaN(input.value) || input.value <= 0) input.value = 1;
        updateCartTotal();
    }

    function updateCartTotal() {
        const cartRows = cartItemsContainer.querySelectorAll('.cart-row');
        let total = 0;
        cartRows.forEach(row => {
            const priceElement = row.querySelector('.cart-price');
            const quantityElement = row.querySelector('.cart-quantity-input');
            const price = parseFloat(priceElement.innerText.replace('$', ''));
            const quantity = parseInt(quantityElement.value);
            total += price * quantity;
        });
        totalPriceElement.innerText = '$' + total.toFixed(2);
    }

    function purchaseClicked() {
        alert('Thank you for your purchase!');
        while (cartItemsContainer.firstChild) {
            cartItemsContainer.removeChild(cartItemsContainer.firstChild);
        }
        updateCartTotal();
    }
});
