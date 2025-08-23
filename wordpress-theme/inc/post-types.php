<?php
/**
 * Custom Post Types for Cannabis Directory Theme
 * 
 * This file registers additional custom post types that complement GeoDirectory
 * for enhanced cannabis business directory functionality.
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Register Cannabis Business Reviews Post Type
 */
function cannabis_directory_register_reviews_post_type() {
    $labels = array(
        'name' => _x('Cannabis Reviews', 'Post Type General Name', 'cannabis-directory'),
        'singular_name' => _x('Cannabis Review', 'Post Type Singular Name', 'cannabis-directory'),
        'menu_name' => __('Cannabis Reviews', 'cannabis-directory'),
        'name_admin_bar' => __('Cannabis Review', 'cannabis-directory'),
        'archives' => __('Review Archives', 'cannabis-directory'),
        'attributes' => __('Review Attributes', 'cannabis-directory'),
        'parent_item_colon' => __('Parent Review:', 'cannabis-directory'),
        'all_items' => __('All Reviews', 'cannabis-directory'),
        'add_new_item' => __('Add New Review', 'cannabis-directory'),
        'add_new' => __('Add New', 'cannabis-directory'),
        'new_item' => __('New Review', 'cannabis-directory'),
        'edit_item' => __('Edit Review', 'cannabis-directory'),
        'update_item' => __('Update Review', 'cannabis-directory'),
        'view_item' => __('View Review', 'cannabis-directory'),
        'view_items' => __('View Reviews', 'cannabis-directory'),
        'search_items' => __('Search Reviews', 'cannabis-directory'),
    );
    
    $args = array(
        'label' => __('Cannabis Review', 'cannabis-directory'),
        'description' => __('Cannabis business and product reviews', 'cannabis-directory'),
        'labels' => $labels,
        'supports' => array('title', 'editor', 'thumbnail', 'author', 'comments'),
        'taxonomies' => array('review_category'),
        'hierarchical' => false,
        'public' => true,
        'show_ui' => true,
        'show_in_menu' => true,
        'menu_position' => 20,
        'menu_icon' => 'dashicons-star-filled',
        'show_in_admin_bar' => true,
        'show_in_nav_menus' => true,
        'can_export' => true,
        'has_archive' => 'reviews',
        'exclude_from_search' => false,
        'publicly_queryable' => true,
        'capability_type' => 'post',
        'show_in_rest' => true,
    );
    
    register_post_type('cannabis_review', $args);
}
add_action('init', 'cannabis_directory_register_reviews_post_type', 0);

/**
 * Register Cannabis Deals Post Type
 */
function cannabis_directory_register_deals_post_type() {
    $labels = array(
        'name' => _x('Cannabis Deals', 'Post Type General Name', 'cannabis-directory'),
        'singular_name' => _x('Cannabis Deal', 'Post Type Singular Name', 'cannabis-directory'),
        'menu_name' => __('Cannabis Deals', 'cannabis-directory'),
        'add_new_item' => __('Add New Deal', 'cannabis-directory'),
        'edit_item' => __('Edit Deal', 'cannabis-directory'),
        'view_item' => __('View Deal', 'cannabis-directory'),
        'all_items' => __('All Deals', 'cannabis-directory'),
    );
    
    $args = array(
        'label' => __('Cannabis Deal', 'cannabis-directory'),
        'description' => __('Special offers and deals from cannabis businesses', 'cannabis-directory'),
        'labels' => $labels,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'hierarchical' => false,
        'public' => true,
        'show_ui' => true,
        'show_in_menu' => true,
        'menu_position' => 21,
        'menu_icon' => 'dashicons-tag',
        'has_archive' => 'deals',
        'show_in_rest' => true,
    );
    
    register_post_type('cannabis_deal', $args);
}
add_action('init', 'cannabis_directory_register_deals_post_type', 0);

/**
 * Register Cannabis Strains Post Type
 */
function cannabis_directory_register_strains_post_type() {
    $labels = array(
        'name' => _x('Cannabis Strains', 'Post Type General Name', 'cannabis-directory'),
        'singular_name' => _x('Cannabis Strain', 'Post Type Singular Name', 'cannabis-directory'),
        'menu_name' => __('Cannabis Strains', 'cannabis-directory'),
        'add_new_item' => __('Add New Strain', 'cannabis-directory'),
        'edit_item' => __('Edit Strain', 'cannabis-directory'),
        'view_item' => __('View Strain', 'cannabis-directory'),
        'all_items' => __('All Strains', 'cannabis-directory'),
    );
    
    $args = array(
        'label' => __('Cannabis Strain', 'cannabis-directory'),
        'description' => __('Cannabis strain information and database', 'cannabis-directory'),
        'labels' => $labels,
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'hierarchical' => false,
        'public' => true,
        'show_ui' => true,
        'show_in_menu' => true,
        'menu_position' => 22,
        'menu_icon' => 'dashicons-palmtree',
        'has_archive' => 'strains',
        'show_in_rest' => true,
    );
    
    register_post_type('cannabis_strain', $args);
}
add_action('init', 'cannabis_directory_register_strains_post_type', 0);

/**
 * Register Cannabis Articles Post Type
 */
function cannabis_directory_register_articles_post_type() {
    $labels = array(
        'name' => _x('Cannabis Articles', 'Post Type General Name', 'cannabis-directory'),
        'singular_name' => _x('Cannabis Article', 'Post Type Singular Name', 'cannabis-directory'),
        'menu_name' => __('Cannabis Articles', 'cannabis-directory'),
        'add_new_item' => __('Add New Article', 'cannabis-directory'),
        'edit_item' => __('Edit Article', 'cannabis-directory'),
        'view_item' => __('View Article', 'cannabis-directory'),
        'all_items' => __('All Articles', 'cannabis-directory'),
    );
    
    $args = array(
        'label' => __('Cannabis Article', 'cannabis-directory'),
        'description' => __('Cannabis education and informational articles', 'cannabis-directory'),
        'labels' => $labels,
        'supports' => array('title', 'editor', 'thumbnail', 'author', 'comments', 'excerpt'),
        'taxonomies' => array('article_category', 'post_tag'),
        'hierarchical' => false,
        'public' => true,
        'show_ui' => true,
        'show_in_menu' => true,
        'menu_position' => 23,
        'menu_icon' => 'dashicons-welcome-learn-more',
        'has_archive' => 'articles',
        'show_in_rest' => true,
    );
    
    register_post_type('cannabis_article', $args);
}
add_action('init', 'cannabis_directory_register_articles_post_type', 0);

/**
 * Register Custom Taxonomies
 */
function cannabis_directory_register_taxonomies() {
    
    // Review Categories
    $labels = array(
        'name' => _x('Review Categories', 'Taxonomy General Name', 'cannabis-directory'),
        'singular_name' => _x('Review Category', 'Taxonomy Singular Name', 'cannabis-directory'),
        'menu_name' => __('Review Categories', 'cannabis-directory'),
    );
    
    $args = array(
        'labels' => $labels,
        'hierarchical' => true,
        'public' => true,
        'show_ui' => true,
        'show_admin_column' => true,
        'show_in_nav_menus' => true,
        'show_tagcloud' => true,
        'show_in_rest' => true,
    );
    
    register_taxonomy('review_category', array('cannabis_review'), $args);
    
    // Strain Types
    $labels = array(
        'name' => _x('Strain Types', 'Taxonomy General Name', 'cannabis-directory'),
        'singular_name' => _x('Strain Type', 'Taxonomy Singular Name', 'cannabis-directory'),
        'menu_name' => __('Strain Types', 'cannabis-directory'),
    );
    
    $args = array(
        'labels' => $labels,
        'hierarchical' => true,
        'public' => true,
        'show_ui' => true,
        'show_admin_column' => true,
        'show_tagcloud' => true,
        'show_in_rest' => true,
    );
    
    register_taxonomy('strain_type', array('cannabis_strain'), $args);
    
    // Effects (for strains)
    $labels = array(
        'name' => _x('Effects', 'Taxonomy General Name', 'cannabis-directory'),
        'singular_name' => _x('Effect', 'Taxonomy Singular Name', 'cannabis-directory'),
        'menu_name' => __('Effects', 'cannabis-directory'),
    );
    
    $args = array(
        'labels' => $labels,
        'hierarchical' => false,
        'public' => true,
        'show_ui' => true,
        'show_admin_column' => true,
        'show_tagcloud' => true,
        'show_in_rest' => true,
    );
    
    register_taxonomy('cannabis_effect', array('cannabis_strain'), $args);
    
    // Article Categories
    $labels = array(
        'name' => _x('Article Categories', 'Taxonomy General Name', 'cannabis-directory'),
        'singular_name' => _x('Article Category', 'Taxonomy Singular Name', 'cannabis-directory'),
        'menu_name' => __('Article Categories', 'cannabis-directory'),
    );
    
    $args = array(
        'labels' => $labels,
        'hierarchical' => true,
        'public' => true,
        'show_ui' => true,
        'show_admin_column' => true,
        'show_in_nav_menus' => true,
        'show_tagcloud' => true,
        'show_in_rest' => true,
    );
    
    register_taxonomy('article_category', array('cannabis_article'), $args);
}
add_action('init', 'cannabis_directory_register_taxonomies', 0);

/**
 * Add Custom Fields to Post Types
 */
function cannabis_directory_add_meta_boxes() {
    
    // Cannabis Review Meta Box
    add_meta_box(
        'cannabis_review_details',
        'Review Details',
        'cannabis_directory_review_meta_box_callback',
        'cannabis_review'
    );
    
    // Cannabis Deal Meta Box
    add_meta_box(
        'cannabis_deal_details',
        'Deal Details',
        'cannabis_directory_deal_meta_box_callback',
        'cannabis_deal'
    );
    
    // Cannabis Strain Meta Box
    add_meta_box(
        'cannabis_strain_details',
        'Strain Details',
        'cannabis_directory_strain_meta_box_callback',
        'cannabis_strain'
    );
}
add_action('add_meta_boxes', 'cannabis_directory_add_meta_boxes');

/**
 * Review Meta Box Callback
 */
function cannabis_directory_review_meta_box_callback($post) {
    wp_nonce_field('cannabis_review_meta_box', 'cannabis_review_meta_box_nonce');
    
    $rating = get_post_meta($post->ID, '_review_rating', true);
    $business_id = get_post_meta($post->ID, '_business_id', true);
    $verified = get_post_meta($post->ID, '_verified_purchase', true);
    
    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="review_rating">Rating (1-5 stars)</label></th>';
    echo '<td><input type="number" id="review_rating" name="review_rating" value="' . esc_attr($rating) . '" min="1" max="5" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="business_id">Related Business ID</label></th>';
    echo '<td><input type="text" id="business_id" name="business_id" value="' . esc_attr($business_id) . '" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="verified_purchase">Verified Purchase</label></th>';
    echo '<td><input type="checkbox" id="verified_purchase" name="verified_purchase" value="1" ' . checked($verified, 1, false) . ' /></td>';
    echo '</tr>';
    echo '</table>';
}

/**
 * Deal Meta Box Callback
 */
function cannabis_directory_deal_meta_box_callback($post) {
    wp_nonce_field('cannabis_deal_meta_box', 'cannabis_deal_meta_box_nonce');
    
    $business_id = get_post_meta($post->ID, '_business_id', true);
    $start_date = get_post_meta($post->ID, '_start_date', true);
    $end_date = get_post_meta($post->ID, '_end_date', true);
    $discount = get_post_meta($post->ID, '_discount_percentage', true);
    
    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="business_id">Business ID</label></th>';
    echo '<td><input type="text" id="business_id" name="business_id" value="' . esc_attr($business_id) . '" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="start_date">Start Date</label></th>';
    echo '<td><input type="date" id="start_date" name="start_date" value="' . esc_attr($start_date) . '" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="end_date">End Date</label></th>';
    echo '<td><input type="date" id="end_date" name="end_date" value="' . esc_attr($end_date) . '" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="discount_percentage">Discount %</label></th>';
    echo '<td><input type="number" id="discount_percentage" name="discount_percentage" value="' . esc_attr($discount) . '" min="0" max="100" /></td>';
    echo '</tr>';
    echo '</table>';
}

/**
 * Strain Meta Box Callback
 */
function cannabis_directory_strain_meta_box_callback($post) {
    wp_nonce_field('cannabis_strain_meta_box', 'cannabis_strain_meta_box_nonce');
    
    $thc = get_post_meta($post->ID, '_thc_percentage', true);
    $cbd = get_post_meta($post->ID, '_cbd_percentage', true);
    $genetics = get_post_meta($post->ID, '_genetics', true);
    $flowering_time = get_post_meta($post->ID, '_flowering_time', true);
    
    echo '<table class="form-table">';
    echo '<tr>';
    echo '<th><label for="thc_percentage">THC %</label></th>';
    echo '<td><input type="number" id="thc_percentage" name="thc_percentage" value="' . esc_attr($thc) . '" step="0.1" min="0" max="40" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="cbd_percentage">CBD %</label></th>';
    echo '<td><input type="number" id="cbd_percentage" name="cbd_percentage" value="' . esc_attr($cbd) . '" step="0.1" min="0" max="40" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="genetics">Genetics</label></th>';
    echo '<td><input type="text" id="genetics" name="genetics" value="' . esc_attr($genetics) . '" placeholder="e.g., Parent Strain A x Parent Strain B" /></td>';
    echo '</tr>';
    echo '<tr>';
    echo '<th><label for="flowering_time">Flowering Time (days)</label></th>';
    echo '<td><input type="number" id="flowering_time" name="flowering_time" value="' . esc_attr($flowering_time) . '" min="30" max="120" /></td>';
    echo '</tr>';
    echo '</table>';
}

/**
 * Save Meta Box Data
 */
function cannabis_directory_save_meta_box_data($post_id) {
    // Check if nonce is set
    if (!isset($_POST['cannabis_review_meta_box_nonce']) && 
        !isset($_POST['cannabis_deal_meta_box_nonce']) && 
        !isset($_POST['cannabis_strain_meta_box_nonce'])) {
        return;
    }
    
    // Verify nonce
    if (isset($_POST['cannabis_review_meta_box_nonce'])) {
        if (!wp_verify_nonce($_POST['cannabis_review_meta_box_nonce'], 'cannabis_review_meta_box')) {
            return;
        }
    }
    
    // Check if user has permission to edit
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    
    // Save review fields
    if (isset($_POST['review_rating'])) {
        update_post_meta($post_id, '_review_rating', sanitize_text_field($_POST['review_rating']));
    }
    
    if (isset($_POST['business_id'])) {
        update_post_meta($post_id, '_business_id', sanitize_text_field($_POST['business_id']));
    }
    
    if (isset($_POST['verified_purchase'])) {
        update_post_meta($post_id, '_verified_purchase', 1);
    } else {
        update_post_meta($post_id, '_verified_purchase', 0);
    }
    
    // Save deal fields
    if (isset($_POST['start_date'])) {
        update_post_meta($post_id, '_start_date', sanitize_text_field($_POST['start_date']));
    }
    
    if (isset($_POST['end_date'])) {
        update_post_meta($post_id, '_end_date', sanitize_text_field($_POST['end_date']));
    }
    
    if (isset($_POST['discount_percentage'])) {
        update_post_meta($post_id, '_discount_percentage', sanitize_text_field($_POST['discount_percentage']));
    }
    
    // Save strain fields
    if (isset($_POST['thc_percentage'])) {
        update_post_meta($post_id, '_thc_percentage', sanitize_text_field($_POST['thc_percentage']));
    }
    
    if (isset($_POST['cbd_percentage'])) {
        update_post_meta($post_id, '_cbd_percentage', sanitize_text_field($_POST['cbd_percentage']));
    }
    
    if (isset($_POST['genetics'])) {
        update_post_meta($post_id, '_genetics', sanitize_text_field($_POST['genetics']));
    }
    
    if (isset($_POST['flowering_time'])) {
        update_post_meta($post_id, '_flowering_time', sanitize_text_field($_POST['flowering_time']));
    }
}
add_action('save_post', 'cannabis_directory_save_meta_box_data');