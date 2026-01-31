console.log('script.js loaded');
try {
    const statusEl = document.getElementById('js-status');
    if (statusEl) statusEl.textContent = 'JS: script loaded (before DOMContentLoaded)';
} catch (e) {
}

document.addEventListener("DOMContentLoaded", () => {
    console.log('DOMContentLoaded event fired');
    const form = document.querySelector("form");

    if (!form) {
        console.log('No <form> found on page');
        return;
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("fullname");
        const phone = document.getElementById("phone");
        const product = document.getElementById("product");
        const color = document.getElementById("color");
        const size = document.getElementById("size");
        const shoeSizeContainer = document.getElementById('shoe-size-container');
        const shoeSize = document.getElementById('shoe-size');

        const statusEl = document.getElementById('js-status');
        if (statusEl) statusEl.textContent = 'JS: running';

        if (!name.value.trim() || !phone.value.trim()) {
            alert("Please fill in all required fields.");
            return;
        }

       
        const phoneValue = phone.value.trim();
        if (!/^[0-9]+$/.test(phoneValue)) {
            alert("Phone number must contain only digits (0-9). Please remove letters or symbols.");
            phone.focus();
            return;
        }

        const productText = product ? product.value : 'N/A';
        const colorText = color ? color.value : 'N/A';
        const sizeText = (productText === 'Training Shoes' && shoeSize) ? shoeSize.value : (size ? size.value : 'N/A');

        alert(`Order submitted successfully.\nName: ${name.value}\nPhone: ${phone.value}\nProduct: ${productText}\nColor: ${colorText}\nSize: ${sizeText}`);
        form.reset();
    });

    const fieldDebug = document.getElementById('field-debug');
    if (product) {
        const toggleSizeFields = () => {
            if (product.value === 'Training Shoes') {
                if (shoeSizeContainer) shoeSizeContainer.style.display = 'block';
                if (size) size.style.display = 'none';
            } else {
                if (shoeSizeContainer) shoeSizeContainer.style.display = 'none';
                if (size) size.style.display = 'inline-block';
            }
        };
        product.addEventListener('change', toggleSizeFields);
      
        toggleSizeFields();
    } else {
        if (fieldDebug) fieldDebug.textContent = 'Debug: no product element found';
    }
});


window.addEventListener('error', function (ev) {
  console.error('Window error:', ev.error || ev.message || ev);
  const statusEl = document.getElementById('js-status'); if (statusEl) statusEl.textContent = 'JS: error (check console)';
});
