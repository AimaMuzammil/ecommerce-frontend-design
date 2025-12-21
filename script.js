
fetch("header.html")
    .then(res => res.text())
    .then(data => {
        const el = document.getElementById("header");
        if(el) el.innerHTML = data;
    })
    .catch(err => console.warn("Header load failed:", err));

fetch("footer.html")
    .then(res => res.text())
    .then(data => {
        const el = document.getElementById("footer");
        if(el) el.innerHTML = data;
    })
    .catch(err => console.warn("Footer load failed:", err));


function toggleCategoryMenu(){
    let menu = document.getElementById('categoryMenu');
    if(menu) menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

function toggleDropdown(id){
    document.querySelectorAll('.dropdown-menu').forEach(menu=>{
        if(menu.id === id){
            menu.style.display = menu.style.display === "block" ? "none" : "block";
        } else {
            menu.style.display = "none";
        }
    });
}


document.addEventListener('click', function(e){
    
    if(!e.target.closest('.hamburger') && !e.target.closest('#categoryMenu')){
        const catMenu = document.getElementById('categoryMenu');
        if(catMenu) catMenu.style.display = 'none';
    }

    
    if(!e.target.closest('.dropdown')){
        document.querySelectorAll('.dropdown-menu').forEach(menu=>menu.style.display="none");
    }

    
    if(!e.target.closest('.footer-lang-box')){
        const menu = document.getElementById("footerLangMenu");
        if(menu) menu.style.display = "none";
    }
});


function toggleFooterLang(){
    let menu = document.getElementById("footerLangMenu");
    if(menu) menu.style.display = menu.style.display === "block" ? "none" : "block";
}


document.addEventListener('input', function(e){
    if(e.target && e.target.classList && e.target.classList.contains('search-input')){
        console.log('Search typed:', e.target.value);
    }
});

document.addEventListener('change', function(e){
    if(e.target && e.target.id === 'sizeSelect'){
        console.log('Selected size:', e.target.value);
    }
});


document.addEventListener('click', function(e){
    if(e.target && e.target.id === 'addCartBtn'){
        e.target.textContent = 'Added ✓';
        setTimeout(()=> e.target.textContent = 'Add to Cart', 1200);
    }
});


document.addEventListener('DOMContentLoaded', function(){
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if(loadMoreBtn){
        loadMoreBtn.addEventListener('click', function(){
            const grid = document.querySelector('.product-grid');
            if(!grid) return;
            const items = Array.from(grid.children).slice(0,3);
            items.forEach(i => {
                const clone = i.cloneNode(true);
                grid.appendChild(clone);
            });
            loadMoreBtn.textContent = 'Loaded';
            setTimeout(()=> loadMoreBtn.textContent = 'Load More', 900);
        });
    }
});
const cartCount = document.getElementById("cartCount");

document.querySelectorAll(".saved-card button").forEach(btn => {
    btn.addEventListener("click", function () {
        
        // Increase number
        cartCount.innerText = Number(cartCount.innerText) + 1;
        
        // item remove ho saved list se (optional)
        this.parentElement.remove();
    });
});
document.querySelector(".btn-blue").addEventListener("click", function() {
    window.location.href = "index.html";
});
