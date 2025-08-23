<?php
/**
 * Cannabis Directory Theme Functions
 * 
 * Built on BlockStrap framework with GeoDirectory integration
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Theme constants
define('CANNABIS_THEME_VERSION', '1.0.0');
define('CANNABIS_THEME_DIR', get_stylesheet_directory());
define('CANNABIS_THEME_URI', get_stylesheet_directory_uri());

/**
 * Theme Setup
 */
function cannabis_directory_setup() {
    // Add theme support
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support('html5', array('search-form', 'comment-form', 'comment-list', 'gallery', 'caption'));
    add_theme_support('customize-selective-refresh-widgets');
    
    // Block theme support
    add_theme_support('block-templates');
    add_theme_support('block-template-parts');
    add_theme_support('editor-color-palette');
    add_theme_support('editor-gradient-presets');
    
    // GeoDirectory integration
    add_theme_support('geodirectory');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Navigation', 'cannabis-directory'),
        'footer' => __('Footer Navigation', 'cannabis-directory'),
        'business-dashboard' => __('Business Dashboard Menu', 'cannabis-directory'),
    ));
}
add_action('after_setup_theme', 'cannabis_directory_setup');

/**
 * Enqueue Scripts and Styles
 */
function cannabis_directory_scripts() {
    // Main stylesheet (already loaded via style.css)
    
    // Custom JavaScript for interactions
    wp_enqueue_script(
        'cannabis-directory-main',
        CANNABIS_THEME_URI . '/assets/js/main.js',
        array('jquery'),
        CANNABIS_THEME_VERSION,
        true
    );
    
    // Localize script for AJAX
    wp_localize_script('cannabis-directory-main', 'cannabis_ajax', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('cannabis_nonce'),
    ));
    
    // Location-based search enhancements
    if (is_page_template('templates/search-locations.php') || is_geodir_page()) {
        wp_enqueue_script(
            'cannabis-location-search',
            CANNABIS_THEME_URI . '/assets/js/location-search.js',
            array('jquery', 'geodir-map-script'),
            CANNABIS_THEME_VERSION,
            true
        );
    }
}
add_action('wp_enqueue_scripts', 'cannabis_directory_scripts');

/**
 * Register Block Patterns
 */
function cannabis_directory_register_patterns() {
    // Hero section pattern
    register_block_pattern(
        'cannabis-directory/hero-section',
        array(
            'title'       => __('Cannabis Directory Hero Section', 'cannabis-directory'),
            'description' => _x('A hero section with search and location selector', 'Block pattern description', 'cannabis-directory'),
            'content'     => file_get_contents(CANNABIS_THEME_DIR . '/patterns/hero-section.html'),
            'categories'  => array('header', 'cannabis-directory'),
        )
    );
    
    // Business listing grid pattern
    register_block_pattern(
        'cannabis-directory/business-grid',
        array(
            'title'       => __('Business Listing Grid', 'cannabis-directory'),
            'description' => _x('Grid layout for business listings with filters', 'Block pattern description', 'cannabis-directory'),
            'content'     => file_get_contents(CANNABIS_THEME_DIR . '/patterns/business-grid.html'),
            'categories'  => array('business', 'cannabis-directory'),
        )
    );
    
    // Location selector pattern
    register_block_pattern(
        'cannabis-directory/location-selector',
        array(
            'title'       => __('Location Selector', 'cannabis-directory'),
            'description' => _x('Location selector with geolocation support', 'Block pattern description', 'cannabis-directory'),
            'content'     => file_get_contents(CANNABIS_THEME_DIR . '/patterns/location-selector.html'),
            'categories'  => array('widgets', 'cannabis-directory'),
        )
    );
}
add_action('init', 'cannabis_directory_register_patterns');

/**
 * Register Block Pattern Categories
 */
function cannabis_directory_pattern_categories() {
    register_block_pattern_category(
        'cannabis-directory',
        array('label' => __('Cannabis Directory', 'cannabis-directory'))
    );
    
    register_block_pattern_category(
        'business',
        array('label' => __('Business Listings', 'cannabis-directory'))
    );
}
add_action('init', 'cannabis_directory_pattern_categories');

/**
 * Customizer Options
 */
function cannabis_directory_customize_register($wp_customize) {
    // Cannabis branding section
    $wp_customize->add_section('cannabis_branding', array(
        'title'    => __('Cannabis Branding', 'cannabis-directory'),
        'priority' => 30,
    ));
    
    // Age verification toggle
    $wp_customize->add_setting('show_age_verification', array(
        'default'           => true,
        'sanitize_callback' => 'wp_validate_boolean',
    ));
    
    $wp_customize->add_control('show_age_verification', array(
        'label'    => __('Show Age Verification', 'cannabis-directory'),
        'section'  => 'cannabis_branding',
        'type'     => 'checkbox',
    ));
    
    // Default location setting
    $wp_customize->add_setting('default_location', array(
        'default'           => '',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('default_location', array(
        'label'    => __('Default Location', 'cannabis-directory'),
        'section'  => 'cannabis_branding',
        'type'     => 'text',
    ));
}
add_action('customize_register', 'cannabis_directory_customize_register');

/**
 * GeoDirectory Integration
 */
require_once CANNABIS_THEME_DIR . '/inc/geodirectory-config.php';

/**
 * Custom Post Types (if not handled by GeoDirectory)
 */
require_once CANNABIS_THEME_DIR . '/inc/post-types.php';

/**
 * AJAX Handlers
 */
require_once CANNABIS_THEME_DIR . '/inc/ajax-handlers.php';

/**
 * Age Verification
 */
function cannabis_directory_age_verification() {
    if (get_theme_mod('show_age_verification', true) && !isset($_COOKIE['age_verified'])) {
        get_template_part('template-parts/age-verification-modal');
    }
}
add_action('wp_footer', 'cannabis_directory_age_verification');

/**
 * Custom Body Classes
 */
function cannabis_directory_body_classes($classes) {
    // Add page-specific classes
    if (is_geodir_page()) {
        $classes[] = 'geodir-page';
    }
    
    if (is_front_page()) {
        $classes[] = 'cannabis-home';
    }
    
    // Add location-based class if user has location set
    if (isset($_SESSION['user_location'])) {
        $classes[] = 'has-user-location';
    }
    
    return $classes;
}
add_filter('body_class', 'cannabis_directory_body_classes');

/**
 * Widget Areas
 */
function cannabis_directory_widgets_init() {
    register_sidebar(array(
        'name'          => __('Business Sidebar', 'cannabis-directory'),
        'id'            => 'business-sidebar',
        'description'   => __('Sidebar for business listing pages', 'cannabis-directory'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer Widgets', 'cannabis-directory'),
        'id'            => 'footer-widgets',
        'description'   => __('Footer widget area', 'cannabis-directory'),
        'before_widget' => '<div id="%1$s" class="col-md-3 widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ));
}
add_action('widgets_init', 'cannabis_directory_widgets_init');