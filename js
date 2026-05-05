// Function to update the global total price
function updateTotalPrice() {
    let total = 0;
    const items = document.querySelectorAll('.item');
    
    items.forEach(item => {
        const price = parseFloat(item.getAttribute('data-price'));
        const quantity = parseInt(item.querySelector('.quantity').innerText);
        total += price * quantity;
    });
    
    document.getElementById('total-price').innerText = total;
}

// Select all cart items
const items = document.querySelectorAll('.item');

items.forEach(item => {
    const btnPlus = item.querySelector('.btn-plus');
    const btnMinus = item.querySelector('.btn-minus');
    const btnDelete = item.querySelector('.btn-delete');
    const btnLike = item.querySelector('.btn-like');
    const quantitySpan = item.querySelector('.quantity');

    // 1. Plus Button
    btnPlus.addEventListener('click', () => {
        quantitySpan.innerText = parseInt(quantitySpan.innerText) + 1;
        updateTotalPrice();
    });

    // 2. Minus Button
    btnMinus.addEventListener('click', () => {
        let q = parseInt(quantitySpan.innerText);
        if (q > 1) {
            quantitySpan.innerText = q - 1;
            updateTotalPrice();
        }
    });

    // 3. Delete Button
    btnDelete.addEventListener('click', () => {
        item.remove();
        updateTotalPrice();
    });

    // 4. Like Button
    btnLike.addEventListener('click', () => {
        btnLike.classList.toggle('active');
    });
});
