(function() {
	'use strict';

	var tinyslider = function() {
		var el = document.querySelectorAll('.testimonial-slider');

		if (el.length > 0) {
			var slider = tns({
				container: '.testimonial-slider',
				items: 1,
				axis: "horizontal",
				controlsContainer: "#testimonial-nav",
				swipeAngle: false,
				speed: 700,
				nav: true,
				controls: true,
				autoplay: true,
				autoplayHoverPause: true,
				autoplayTimeout: 3500,
				autoplayButtonOutput: false
			});
		}
	};
	tinyslider();

	


	var sitePlusMinus = function() {

		var value,
    		quantity = document.getElementsByClassName('quantity-container');

		function createBindings(quantityContainer) {
	      var quantityAmount = quantityContainer.getElementsByClassName('quantity-amount')[0];
	      var increase = quantityContainer.getElementsByClassName('increase')[0];
	      var decrease = quantityContainer.getElementsByClassName('decrease')[0];
	      increase.addEventListener('click', function (e) { increaseValue(e, quantityAmount); });
	      decrease.addEventListener('click', function (e) { decreaseValue(e, quantityAmount); });
	    }

	    function init() {
	        for (var i = 0; i < quantity.length; i++ ) {
						createBindings(quantity[i]);
	        }
	    };

	    function increaseValue(event, quantityAmount) {
	        value = parseInt(quantityAmount.value, 10);

	        console.log(quantityAmount, quantityAmount.value);

	        value = isNaN(value) ? 0 : value;
	        value++;
	        quantityAmount.value = value;
	    }

	    function decreaseValue(event, quantityAmount) {
	        value = parseInt(quantityAmount.value, 10);

	        value = isNaN(value) ? 0 : value;
	        if (value > 0) value--;

	        quantityAmount.value = value;
	    }
	    
	    init();
		
	};
	sitePlusMinus();

	// Search functionality
	window.searchProducts = function() {
		var searchTerm = document.getElementById('searchInput').value.toLowerCase();
		if (searchTerm.trim() === '') {
			alert('Please enter a search term');
			return;
		}
		
		// Store search term and redirect to shop page
		sessionStorage.setItem('searchTerm', searchTerm);
		window.location.href = 'shop.html';
	};

	// Execute search on shop page
	if (window.location.pathname.includes('shop.html')) {
		var searchTerm = sessionStorage.getItem('searchTerm');
		if (searchTerm) {
			filterProducts(searchTerm);
			sessionStorage.removeItem('searchTerm');
		}
	}

	function filterProducts(searchTerm) {
		var products = document.querySelectorAll('.product-item');
		var found = false;
		
		products.forEach(function(product) {
			var title = product.querySelector('.product-title');
			if (title && title.textContent.toLowerCase().includes(searchTerm)) {
				product.style.display = 'block';
				product.parentElement.style.display = 'block';
				found = true;
			} else {
				product.style.display = 'none';
				product.parentElement.style.display = 'none';
			}
		});

		if (!found) {
			var container = document.querySelector('.product-section .container .row');
			if (container) {
				var noResults = document.createElement('div');
				noResults.className = 'col-12 text-center';
				noResults.innerHTML = '<h3>No products found for "' + searchTerm + '"</h3><p><a href="shop.html" class="btn btn-primary">View All Products</a></p>';
				container.appendChild(noResults);
			}
		}
	}

	// Allow search on Enter key
	document.addEventListener('DOMContentLoaded', function() {
		var searchInput = document.getElementById('searchInput');
		if (searchInput) {
			searchInput.addEventListener('keypress', function(e) {
				if (e.key === 'Enter') {
					searchProducts();
				}
			});
		}
	});


})()