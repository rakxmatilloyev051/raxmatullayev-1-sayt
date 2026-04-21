document.addEventListener('DOMContentLoaded', () => {
    // Product Data
    const products = [
        {
            id: 1,
            name: "Mol go'shtli Lavash",
            description: "Mazzali mol go'shti, barra sabzavotlar va maxsus sous bilan o'ralgan issiq lavash.",
            price: 32000,
            image: "images/lavash.png"
        },
        {
            id: 2,
            name: "Tovuqli Lavash",
            description: "Yumshoq tovuq go'shti, qarsildoq kartoshka va pishloqli sousli lavash.",
            price: 28000,
            image: "images/lavash.png"
        },
        {
            id: 3,
            name: "Klassik Burger",
            description: "100% mol go'shtidan kotlet, pishloq, bodring va pomidor.",
            price: 25000,
            image: "images/burger.png"
        },
        {
            id: 4,
            name: "Qarsildoq Fri",
            description: "Oltin ranggacha qovurilgan, mazzali va qarsildoq kartoshka fri.",
            price: 15000,
            image: "images/fries.png"
        },
        {
            id: 5,
            name: "Hot-Dog",
            description: "Yumshoq bulochka, mazzali sosiska va xantal sousi.",
            price: 18000,
            image: "images/burger.png"
        },
        {
            id: 6,
            name: "Coca-Cola 0.5L",
            description: "Muzdek va tetiklashtiruvchi ichimlik.",
            price: 8000,
            image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='%23e53935'/><text x='50%' y='50%' font-family='sans-serif' font-size='80' font-weight='bold' fill='white' text-anchor='middle' dominant-baseline='middle'>Coca-Cola</text></svg>"
        },
        {
            id: 7,
            name: "Pishloqli Lavash",
            description: "Eritilgan pishloq, tovuq go'shti va maxsus sous bilan tayyorlangan lavash.",
            price: 35000,
            image: "images/lavash.png"
        },
        {
            id: 8,
            name: "Fitter Lavash",
            description: "Sog'lom turmush tarzi uchun, ko'p sabzavotli va yog'siz go'shtli lavash.",
            price: 29000,
            image: "images/lavash.png"
        },
        {
            id: 9,
            name: "Dabl Burger",
            description: "Ikkita mol go'shtidan kotlet, ikki hissa pishloq va barra sabzavotlar.",
            price: 40000,
            image: "images/burger.png"
        },
        {
            id: 10,
            name: "Qishloqcha Fri",
            description: "Ziravorlar bilan qovurilgan yirik to'g'ralgan kartoshka.",
            price: 18000,
            image: "images/fries.png"
        },
        {
            id: 11,
            name: "Ayron",
            description: "Tabiiy qatiq va yalpiz qo'shilgan salqin ichimlik.",
            price: 5000,
            image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='%231e88e5'/><text x='50%' y='50%' font-family='sans-serif' font-size='80' font-weight='bold' fill='white' text-anchor='middle' dominant-baseline='middle'>Ayron</text></svg>"
        },
        {
            id: 12,
            name: "Fanta 0.5L",
            description: "Apelsin ta'mli salqinlashtiruvchi ichimlik.",
            price: 8000,
            image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='%23ff9800'/><text x='50%' y='50%' font-family='sans-serif' font-size='80' font-weight='bold' fill='white' text-anchor='middle' dominant-baseline='middle'>Fanta</text></svg>"
        }
    ];

    const productList = document.getElementById('product-list');
    const modal = document.getElementById('checkout-modal');
    const closeBtn = document.querySelector('.close-btn');
    const paymentRadios = document.querySelectorAll('input[name="payment_method"]');
    const cardDetails = document.getElementById('card-details');
    const form = document.getElementById('checkout-form');

    // Modal Elements to update
    const modalProductName = document.getElementById('modal-product-name');
    const modalProductPrice = document.getElementById('modal-product-price');

    let currentOrder = null;

    // Helper to format price (e.g. 32000 -> 32 000)
    const formatPrice = (price) => {
        return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    };

    // Render Products
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">${formatPrice(product.price)} so'm</span>
                    <button class="btn-buyurtma" data-id="${product.id}">Buyurtma</button>
                </div>
            </div>
        `;
        productList.appendChild(card);
    });

    // Event Delegation for Buyurtma buttons
    productList.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-buyurtma')) {
            const productId = parseInt(e.target.getAttribute('data-id'));
            openModal(productId);
        }
    });

    // Open Modal Function
    function openModal(productId) {
        const product = products.find(p => p.id === productId);
        if (product) {
            currentOrder = product;
            modalProductName.textContent = product.name;
            modalProductPrice.textContent = formatPrice(product.price);

            // Reset form
            form.reset();
            cardDetails.classList.add('hidden');

            // Show modal
            modal.style.display = 'flex';
            // Slight delay to allow display:flex to apply before adding opacity class
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);

            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }

    // Close Modal Function
    function closeModal() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto'; // Restore background scrolling
            currentOrder = null;
        }, 300); // match CSS transition duration
    }

    closeBtn.addEventListener('click', closeModal);

    // Close modal if clicked outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Handle Payment Method Toggle
    paymentRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'card') {
                cardDetails.classList.remove('hidden');
            } else {
                cardDetails.classList.add('hidden');
            }
        });
    });

    // Card Number Formatting (add spaces every 4 digits)
    const cardNumberInput = document.getElementById('card-number');
    cardNumberInput.addEventListener('input', function (e) {
        let target = e.target;
        let value = target.value.replace(/\D/g, ''); // Remove non-digits

        let formattedValue = '';
        for (let i = 0; i < value.length; i++) {
            if (i > 0 && i % 4 === 0) {
                formattedValue += ' ';
            }
            formattedValue += value[i];
        }

        target.value = formattedValue;
    });

    // Expiry Date Formatting (MM/YY)
    const cardExpiryInput = document.getElementById('card-expiry');
    cardExpiryInput.addEventListener('input', function (e) {
        let target = e.target;
        let value = target.value.replace(/\D/g, ''); // Remove non-digits

        if (value.length > 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }

        target.value = value;
    });

    // Handle Form Submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const paymentMethod = document.querySelector('input[name="payment_method"]:checked').value;
        let orderData = {
            product: currentOrder,
            paymentMethod: paymentMethod
        };

        if (paymentMethod === 'card') {
            const cardNumber = document.getElementById('card-number').value;
            const cardExpiry = document.getElementById('card-expiry').value;

            if (cardNumber.replace(/\s/g, '').length !== 16) {
                alert("Karta raqami xato kiritildi (16 ta raqam bo'lishi kerak).");
                return;
            }
            if (cardExpiry.length !== 5) {
                alert("Amal qilish muddati xato kiritildi.");
                return;
            }

            orderData.cardNumber = cardNumber;
            orderData.cardExpiry = cardExpiry;
        }

        // Instead of finishing here, we open the address modal
        closeModal(); // closes checkout modal
        openAddressModal();
    });

    // Address Modal Logic
    const addressModal = document.getElementById('address-modal');
    const addressCloseBtn = document.querySelector('.address-close-btn');
    const addressForm = document.getElementById('address-form');

    function openAddressModal() {
        addressModal.style.display = 'flex';
        setTimeout(() => {
            addressModal.classList.add('show');
        }, 10);
        document.body.style.overflow = 'hidden';
    }

    function closeAddressModal() {
        addressModal.classList.remove('show');
        setTimeout(() => {
            addressModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 300);
    }

    addressCloseBtn.addEventListener('click', closeAddressModal);

    window.addEventListener('click', (e) => {
        if (e.target === addressModal) {
            closeAddressModal();
        }
    });

    addressForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Buyurtmangiz muvaffaqiyatli qabul qilindi! Tez orada yetkazib beramiz. Rahmat!");
        closeAddressModal();
    });

    // Scroll Spy for Navbar Links
    const sections = document.querySelectorAll('main, section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current) && current !== '') {
                link.classList.add('active');
            }
        });
    });
});
