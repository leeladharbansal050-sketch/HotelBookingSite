function filterByState(state, clickedBtn) {
 
    var buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(function(btn) {
        btn.classList.remove('active');
    });
    clickedBtn.classList.add('active');
 
    var cards = document.querySelectorAll('.card');
    var visible = 0;
 
    cards.forEach(function(card) {
        if (state === 'all' || card.dataset.state === state) {
            card.style.display = 'block';
            visible++;
        } else {
            card.style.display = 'none';
        }
    });
 
    document.getElementById('noResults').style.display = visible === 0 ? 'block' : 'none';
}