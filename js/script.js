
const getCart = () => {
    const cartJSON = localStorage.getItem('shoppingCart');
    return cartJSON ? JSON.parse(cartJSON) : [];
};


const saveCart = (cart) => {
    localStorage.setItem('shoppingCart', JSON.stringify(cart));
};


window.addToCart = (productId, productName, productPrice) => {
    let cart = getCart();

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity += 1;
    } else {

        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }

    saveCart(cart);

    alert(`${productName} added to cart! Total quantity: ${getCart().find(item => item.id === productId).quantity}`);
};



window.renderCart = () => {
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    

    if (cartItemsContainer) {
        cartItemsContainer.innerHTML = ''; 
    }
    
    let total = 0;

    if (cart.length === 0) {
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = '<div class="alert alert-warning text-center" role="alert">Your cart is empty. Go add some amazing gear!</div>';
        }
    } else {
 
        const ul = document.createElement('ul');
        ul.className = 'list-group shadow';

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    <strong>${item.name}</strong> 
                    <span class="text-muted">($${item.price.toFixed(2)} each)</span>
                </div>
                <div class="text-end">
                    <span class="badge bg-secondary me-3">Qty: ${item.quantity}</span>
                    <strong class="text-success">$${itemTotal.toFixed(2)}</strong>
                </div>
            `;
            ul.appendChild(li);
        });
        
        if (cartItemsContainer) {
            cartItemsContainer.appendChild(ul);
        }
    }
    

    if (cartTotalElement) {
        cartTotalElement.textContent = total.toFixed(2);
    }
};


document.addEventListener('DOMContentLoaded', () => {

    if (document.getElementById('cart-items')) {
        window.renderCart();
    }
});