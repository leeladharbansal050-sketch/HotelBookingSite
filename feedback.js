    var selectedStars = 0;

    var stars = document.querySelectorAll('#starPicker span');

    stars.forEach(function(star) {

      star.addEventListener('click', function() {

        selectedStars = Number(this.dataset.value);

        stars.forEach(s => {
         s.classList.toggle('on', s.dataset.value <= selectedStars);
    });

      });
    });


    function submitReview() {

      var name  = document.getElementById('nameInput').value;
      var title = document.getElementById('titleInput').value;
      var text  = document.getElementById('textInput').value;

      if (name === '' || title === '' || text === '' || selectedStars === 0) {
        alert('Please fill in all fields and select a star rating!');
        return;
      }

      var starString = '';
      for (var i = 1; i <= 5; i++) {
        if (i <= selectedStars) {
          starString += '★'; 
        } else {
          starString += '☆';
        }
      }

      var container = document.querySelector(".container")
      var newCard = document.createElement("div");
      newCard.className = 'card';

      newCard.innerHTML = `
        <div class="name">${name}</div>
        <div class="stars">${starString}</div>
        <div class="title">${title}</div>
        <div class="text">${text}</div>
       
        `;
    container.appendChild(newCard);
    var totalReviews = parseInt(document.getElementById('totalReviews').textContent);
    document.getElementById('totalReviews').textContent = totalReviews + 1;

      document.getElementById('nameInput').value  = '';
      document.getElementById('titleInput').value = '';
      document.getElementById('textInput').value  = '';

      selectedStars = 0;
      stars.forEach(function(s) {
        s.classList.remove('on');
      });

      document.getElementById('successMsg').style.display = 'block';

      setTimeout(function() {
        document.getElementById('successMsg').style.display = 'none';
      }, 3000);

    }