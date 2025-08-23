/**
 * Cannabis Directory Theme - Main JavaScript
 */

(function($) {
    'use strict';

    // Age Verification Modal
    function handleAgeVerification() {
        $('.age-verify-yes').on('click', function() {
            $.post(cannabis_ajax.ajax_url, {
                action: 'cannabis_age_verification',
                age_verified: 'yes'
            }, function(response) {
                if (response.success) {
                    $('#ageVerificationModal').modal('hide');
                    $('body').removeClass('age-verification-required');
                }
            });
        });
        
        $('.age-verify-no').on('click', function() {
            window.location.href = 'https://google.com';
        });
    }

    // Location-based Search
    function initLocationSearch() {
        $('#locationSearchBtn').on('click', function() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(function(position) {
                    performLocationSearch(position.coords.latitude, position.coords.longitude);
                });
            }
        });
    }

    function performLocationSearch(lat, lng) {
        const category = $('#categoryFilter').val() || 'all';
        const radius = $('#radiusFilter').val() || 10;
        
        $.post(cannabis_ajax.ajax_url, {
            action: 'cannabis_location_search',
            nonce: cannabis_ajax.nonce,
            latitude: lat,
            longitude: lng,
            radius: radius,
            category: category
        }, function(response) {
            if (response.success) {
                displaySearchResults(response.data.businesses);
            }
        });
    }

    // Advanced Filters
    function initAdvancedFilters() {
        $('#advancedFiltersForm').on('submit', function(e) {
            e.preventDefault();
            
            const filters = {
                category: $('#categoryFilter').val(),
                price_range: $('#priceFilter').val(),
                product_types: $('input[name="product_types[]"]:checked').map(function() {
                    return this.value;
                }).get(),
                amenities: $('input[name="amenities[]"]:checked').map(function() {
                    return this.value;
                }).get(),
                min_rating: $('#ratingFilter').val(),
                search: $('#searchQuery').val()
            };
            
            performAdvancedSearch(filters);
        });
    }

    function performAdvancedSearch(filters) {
        $.post(cannabis_ajax.ajax_url, {
            action: 'cannabis_filter_search',
            nonce: cannabis_ajax.nonce,
            filters: filters,
            page: 1
        }, function(response) {
            if (response.success) {
                displaySearchResults(response.data.businesses);
                updatePagination(response.data.current_page, response.data.total_pages);
            }
        });
    }

    // Display Search Results
    function displaySearchResults(businesses) {
        const resultsContainer = $('#searchResults');
        resultsContainer.empty();
        
        businesses.forEach(function(business) {
            const businessCard = createBusinessCard(business);
            resultsContainer.append(businessCard);
        });
    }

    function createBusinessCard(business) {
        const rating = business.rating ? '★'.repeat(Math.floor(business.rating)) : '';
        const distance = business.distance ? `${business.distance} miles` : '';
        
        return `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 business-card" data-business-id="${business.id}">
                    <img src="${business.thumbnail || '/wp-content/themes/cannabis-directory/assets/img/placeholder.jpg'}" class="card-img-top" alt="${business.title}">
                    <div class="card-body">
                        <h5 class="card-title">${business.title}</h5>
                        <p class="card-text small text-muted">${business.address}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="text-warning">${rating}</span>
                            <span class="badge bg-success">${distance}</span>
                        </div>
                        <a href="${business.permalink}" class="btn btn-success btn-sm mt-2">View Details</a>
                    </div>
                </div>
            </div>
        `;
    }

    // Initialize when document is ready
    $(document).ready(function() {
        handleAgeVerification();
        initLocationSearch();
        initAdvancedFilters();
    });

})(jQuery);