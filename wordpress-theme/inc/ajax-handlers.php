<?php
/**
 * AJAX Handlers for Cannabis Directory Theme
 * 
 * Handles AJAX requests for location-based search, filtering,
 * and interactive features throughout the cannabis directory.
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Location-Based Business Search
 */
function cannabis_directory_ajax_location_search() {
    // Verify nonce
    if (!wp_verify_nonce($_POST['nonce'], 'cannabis_nonce')) {
        wp_die('Security check failed');
    }
    
    $latitude = sanitize_text_field($_POST['latitude']);
    $longitude = sanitize_text_field($_POST['longitude']);
    $radius = intval($_POST['radius']) ?: 10; // Default 10 miles
    $category = sanitize_text_field($_POST['category']);
    $limit = intval($_POST['limit']) ?: 12;
    
    // Build GeoDirectory query for location-based search
    $args = array(
        'post_type' => 'gd_place',
        'post_status' => 'publish',
        'posts_per_page' => $limit,
        'meta_query' => array(
            array(
                'key' => 'geodir_latitude',
                'value' => ($latitude - ($radius * 0.0145)),
                'compare' => '>='
            ),
            array(
                'key' => 'geodir_latitude', 
                'value' => ($latitude + ($radius * 0.0145)),
                'compare' => '<='
            ),
            array(
                'key' => 'geodir_longitude',
                'value' => ($longitude - ($radius * 0.0145)),
                'compare' => '>='
            ),
            array(
                'key' => 'geodir_longitude',
                'value' => ($longitude + ($radius * 0.0145)),
                'compare' => '<='
            )
        )
    );
    
    // Add category filter if specified
    if ($category && $category !== 'all') {
        $args['meta_query'][] = array(
            'key' => 'geodir_post_type',
            'value' => $category,
            'compare' => '='
        );
    }
    
    $query = new WP_Query($args);
    $results = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $post_id = get_the_ID();
            
            // Calculate actual distance
            $business_lat = get_post_meta($post_id, 'geodir_latitude', true);
            $business_lng = get_post_meta($post_id, 'geodir_longitude', true);
            $distance = cannabis_directory_calculate_distance($latitude, $longitude, $business_lat, $business_lng);
            
            $results[] = array(
                'id' => $post_id,
                'title' => get_the_title(),
                'excerpt' => get_the_excerpt(),
                'permalink' => get_permalink(),
                'thumbnail' => get_the_post_thumbnail_url($post_id, 'medium'),
                'rating' => get_post_meta($post_id, 'geodir_overall_rating', true),
                'address' => get_post_meta($post_id, 'geodir_address', true),
                'phone' => get_post_meta($post_id, 'geodir_phone', true),
                'distance' => number_format($distance, 1),
                'category' => get_post_meta($post_id, 'geodir_post_type', true),
                'latitude' => $business_lat,
                'longitude' => $business_lng
            );
        }
        wp_reset_postdata();
        
        // Sort by distance
        usort($results, function($a, $b) {
            return $a['distance'] <=> $b['distance'];
        });
    }
    
    wp_send_json_success(array(
        'businesses' => $results,
        'total' => $query->found_posts
    ));
}
add_action('wp_ajax_cannabis_location_search', 'cannabis_directory_ajax_location_search');
add_action('wp_ajax_nopriv_cannabis_location_search', 'cannabis_directory_ajax_location_search');

/**
 * Advanced Filter Search
 */
function cannabis_directory_ajax_filter_search() {
    // Verify nonce
    if (!wp_verify_nonce($_POST['nonce'], 'cannabis_nonce')) {
        wp_die('Security check failed');
    }
    
    $filters = $_POST['filters'];
    $page = intval($_POST['page']) ?: 1;
    $per_page = 12;
    
    $args = array(
        'post_type' => 'gd_place',
        'post_status' => 'publish',
        'posts_per_page' => $per_page,
        'paged' => $page,
        'meta_query' => array('relation' => 'AND')
    );
    
    // Apply filters
    if (!empty($filters['category']) && $filters['category'] !== 'all') {
        $args['meta_query'][] = array(
            'key' => 'geodir_post_type',
            'value' => sanitize_text_field($filters['category']),
            'compare' => '='
        );
    }
    
    if (!empty($filters['price_range'])) {
        $args['meta_query'][] = array(
            'key' => 'price_range',
            'value' => sanitize_text_field($filters['price_range']),
            'compare' => '='
        );
    }
    
    if (!empty($filters['product_types'])) {
        $product_query = array('relation' => 'OR');
        foreach ($filters['product_types'] as $product_type) {
            $product_query[] = array(
                'key' => 'product_types',
                'value' => sanitize_text_field($product_type),
                'compare' => 'LIKE'
            );
        }
        $args['meta_query'][] = $product_query;
    }
    
    if (!empty($filters['amenities'])) {
        foreach ($filters['amenities'] as $amenity) {
            $args['meta_query'][] = array(
                'key' => sanitize_text_field($amenity) . '_available',
                'value' => '1',
                'compare' => '='
            );
        }
    }
    
    // Rating filter
    if (!empty($filters['min_rating'])) {
        $args['meta_query'][] = array(
            'key' => 'geodir_overall_rating',
            'value' => floatval($filters['min_rating']),
            'compare' => '>='
        );
    }
    
    // Search query
    if (!empty($filters['search'])) {
        $args['s'] = sanitize_text_field($filters['search']);
    }
    
    $query = new WP_Query($args);
    $results = array();
    
    if ($query->have_posts()) {
        while ($query->have_posts()) {
            $query->the_post();
            $post_id = get_the_ID();
            
            $results[] = array(
                'id' => $post_id,
                'title' => get_the_title(),
                'excerpt' => get_the_excerpt(),
                'permalink' => get_permalink(),
                'thumbnail' => get_the_post_thumbnail_url($post_id, 'medium'),
                'rating' => get_post_meta($post_id, 'geodir_overall_rating', true),
                'address' => get_post_meta($post_id, 'geodir_address', true),
                'phone' => get_post_meta($post_id, 'geodir_phone', true),
                'category' => get_post_meta($post_id, 'geodir_post_type', true),
                'price_range' => get_post_meta($post_id, 'price_range', true)
            );
        }
        wp_reset_postdata();
    }
    
    wp_send_json_success(array(
        'businesses' => $results,
        'total' => $query->found_posts,
        'total_pages' => $query->max_num_pages,
        'current_page' => $page
    ));
}
add_action('wp_ajax_cannabis_filter_search', 'cannabis_directory_ajax_filter_search');
add_action('wp_ajax_nopriv_cannabis_filter_search', 'cannabis_directory_ajax_filter_search');

/**
 * Age Verification Handler
 */
function cannabis_directory_ajax_age_verification() {
    $age_verified = sanitize_text_field($_POST['age_verified']);
    
    if ($age_verified === 'yes') {
        // Set cookie for 30 days
        setcookie('age_verified', '1', time() + (30 * 24 * 60 * 60), '/');
        wp_send_json_success(array('message' => 'Age verified successfully'));
    } else {
        wp_send_json_error(array('message' => 'Age verification required'));
    }
}
add_action('wp_ajax_cannabis_age_verification', 'cannabis_directory_ajax_age_verification');
add_action('wp_ajax_nopriv_cannabis_age_verification', 'cannabis_directory_ajax_age_verification');

/**
 * Get Business Details for Map Popup
 */
function cannabis_directory_ajax_get_business_popup() {
    $post_id = intval($_POST['post_id']);
    
    if (!$post_id) {
        wp_send_json_error('Invalid business ID');
    }
    
    $post = get_post($post_id);
    
    if (!$post || $post->post_type !== 'gd_place') {
        wp_send_json_error('Business not found');
    }
    
    $business_data = array(
        'title' => get_the_title($post_id),
        'address' => get_post_meta($post_id, 'geodir_address', true),
        'phone' => get_post_meta($post_id, 'geodir_phone', true),
        'website' => get_post_meta($post_id, 'geodir_website', true),
        'rating' => get_post_meta($post_id, 'geodir_overall_rating', true),
        'hours' => get_post_meta($post_id, 'operating_hours', true),
        'permalink' => get_permalink($post_id),
        'thumbnail' => get_the_post_thumbnail_url($post_id, 'medium'),
        'category' => get_post_meta($post_id, 'geodir_post_type', true),
        'price_range' => get_post_meta($post_id, 'price_range', true),
        'distance' => $_POST['distance'] ?? ''
    );
    
    wp_send_json_success($business_data);
}
add_action('wp_ajax_cannabis_get_business_popup', 'cannabis_directory_ajax_get_business_popup');
add_action('wp_ajax_nopriv_cannabis_get_business_popup', 'cannabis_directory_ajax_get_business_popup');

/**
 * Save Business Favorite
 */
function cannabis_directory_ajax_save_favorite() {
    if (!is_user_logged_in()) {
        wp_send_json_error('Please log in to save favorites');
    }
    
    // Verify nonce
    if (!wp_verify_nonce($_POST['nonce'], 'cannabis_nonce')) {
        wp_die('Security check failed');
    }
    
    $user_id = get_current_user_id();
    $post_id = intval($_POST['post_id']);
    $action = sanitize_text_field($_POST['action_type']); // 'add' or 'remove'
    
    $favorites = get_user_meta($user_id, 'cannabis_favorites', true) ?: array();
    
    if ($action === 'add') {
        if (!in_array($post_id, $favorites)) {
            $favorites[] = $post_id;
            $message = 'Business added to favorites';
        } else {
            $message = 'Business already in favorites';
        }
    } else {
        $favorites = array_filter($favorites, function($fav_id) use ($post_id) {
            return $fav_id != $post_id;
        });
        $message = 'Business removed from favorites';
    }
    
    update_user_meta($user_id, 'cannabis_favorites', array_values($favorites));
    
    wp_send_json_success(array(
        'message' => $message,
        'favorites_count' => count($favorites),
        'is_favorite' => in_array($post_id, $favorites)
    ));
}
add_action('wp_ajax_cannabis_save_favorite', 'cannabis_directory_ajax_save_favorite');

/**
 * Submit Business Review
 */
function cannabis_directory_ajax_submit_review() {
    if (!is_user_logged_in()) {
        wp_send_json_error('Please log in to submit a review');
    }
    
    // Verify nonce
    if (!wp_verify_nonce($_POST['nonce'], 'cannabis_nonce')) {
        wp_die('Security check failed');
    }
    
    $business_id = intval($_POST['business_id']);
    $rating = intval($_POST['rating']);
    $review_title = sanitize_text_field($_POST['review_title']);
    $review_content = sanitize_textarea_field($_POST['review_content']);
    
    // Validate inputs
    if (!$business_id || !$rating || $rating < 1 || $rating > 5) {
        wp_send_json_error('Invalid review data');
    }
    
    // Check if user already reviewed this business
    $existing_reviews = get_posts(array(
        'post_type' => 'cannabis_review',
        'author' => get_current_user_id(),
        'meta_query' => array(
            array(
                'key' => '_business_id',
                'value' => $business_id,
                'compare' => '='
            )
        )
    ));
    
    if (!empty($existing_reviews)) {
        wp_send_json_error('You have already reviewed this business');
    }
    
    // Create review post
    $review_post = array(
        'post_title' => $review_title,
        'post_content' => $review_content,
        'post_status' => 'pending', // Moderate reviews
        'post_type' => 'cannabis_review',
        'post_author' => get_current_user_id()
    );
    
    $review_id = wp_insert_post($review_post);
    
    if ($review_id) {
        // Add meta data
        update_post_meta($review_id, '_business_id', $business_id);
        update_post_meta($review_id, '_review_rating', $rating);
        
        wp_send_json_success(array(
            'message' => 'Review submitted successfully and is pending moderation',
            'review_id' => $review_id
        ));
    } else {
        wp_send_json_error('Failed to submit review');
    }
}
add_action('wp_ajax_cannabis_submit_review', 'cannabis_directory_ajax_submit_review');

/**
 * Helper function to calculate distance between two coordinates
 */
function cannabis_directory_calculate_distance($lat1, $lng1, $lat2, $lng2) {
    $earth_radius = 3959; // Miles
    
    $lat_delta = deg2rad($lat2 - $lat1);
    $lng_delta = deg2rad($lng2 - $lng1);
    
    $a = sin($lat_delta / 2) * sin($lat_delta / 2) +
         cos(deg2rad($lat1)) * cos(deg2rad($lat2)) *
         sin($lng_delta / 2) * sin($lng_delta / 2);
    
    $c = 2 * atan2(sqrt($a), sqrt(1 - $a));
    
    return $earth_radius * $c;
}