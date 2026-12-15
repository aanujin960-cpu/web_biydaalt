const menu = [
    {
        id: 1,
        title: "Berry Pancakes",
        category: "breakfast",
        price: 8.99,
        img: "pancake.jpeg",
        desc: "Fluffy pancakes served with fresh berries and maple syrup."
    },
    {
        id: 2,
        title: "Avocado Toast",
        category: "breakfast",
        price: 6.99,
        img: "avocado.jpeg",
        desc: "Toasted bread topped with avocado and eggs."
    },
    {
        id: 3,
        title: "Classic Burger",
        category: "lunch",
        price: 12.99,
        img: "burger.jpeg",
        desc: "Juicy beef burger with cheese and fresh vegetables."
    },
    {
        id: 4,
        title: "Creamy Pasta",
        category: "lunch",
        price: 14.99,
        img: "pasta.jpeg",
        desc: "Italian pasta with creamy sauce and parmesan."
    },
    {
        id: 5,
        title: "Iced Coffee",
        category: "drinks",
        price: 4.99,
        img: "latte.jpeg",
        desc: "Refreshing iced coffee with milk."
    },
    {
        id: 6,
        title: "Strawberry Smoothie",
        category: "drinks",
        price: 5.99,
        img: "smoothie.jpeg",
        desc: "Fresh strawberries blended with milk."
    }
];

const sectionCenter = document.querySelector(".section-center");
const filterBtns = document.querySelectorAll(".filter-btn");


document.addEventListener("DOMContentLoaded", function () {
    displayMenuItems(menu);

    document.querySelector('[data-id="all"]')
        .classList.add("active");
});

// Ангиллаар шүүх

filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {

        const category = btn.dataset.id;

        const menuCategory = menu.filter(function (menuItem) {
            return menuItem.category === category;
        });

        if (category === "all") {
            displayMenuItems(menu);
        } else {
            displayMenuItems(menuCategory);
        }

        filterBtns.forEach(function (item) {
            item.classList.remove("active");
        });

        btn.classList.add("active");
    });
});


function displayMenuItems(menuItems) {
    let displayMenu = menuItems.map(function (item) {
        return `
            <article class="menu-item">

                <img src="${item.img}"
                     alt="${item.title}"
                     class="photo">

                <div class="item-info">
                    <header>
                        <h4>${item.title}</h4>
                        <h4 class="price">$${item.price.toFixed(2)}</h4>
                    </header>

                    <p class="item-text">
                        ${item.desc}
                    </p>
                </div>

            </article>
        `;
    });

    displayMenu = displayMenu.join("");

    sectionCenter.innerHTML = displayMenu;
}