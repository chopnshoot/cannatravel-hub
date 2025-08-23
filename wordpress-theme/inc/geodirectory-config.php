<?php
/**
 * GeoDirectory Configuration for Cannabis Directory Theme
 * 
 * This file configures GeoDirectory custom post types, taxonomies, and fields
 * specifically for cannabis business directory functionality.
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Configure GeoDirectory Post Types for Cannabis Businesses
 */
function cannabis_directory_setup_geodir_post_types() {
    if (!function_exists('geodir_post_type_settings')) {
        return; // GeoDirectory not active
    }
    
    // Cannabis Dispensaries
    geodir_create_post_type('dispensary', array(
        'labels' => array(
            'name' => 'Dispensaries',
            'singular_name' => 'Dispensary',
            'add_new_item' => 'Add New Dispensary',
            'edit_item' => 'Edit Dispensary',
            'view_item' => 'View Dispensary',
        ),
        'description' => 'Licensed cannabis dispensaries and retail stores',
        'has_front' => true,
        'slug' => 'dispensaries',
        'supports' => array('title', 'editor', 'thumbnail', 'custom-fields'),
        'map_marker_icon' => '🏪',
        'default_orderby' => 'rating',
        'custom_fields' => array(
            // Business Info
            'business_type' => array('type' => 'select', 'label' => 'Business Type', 'options' => 'Dispensary,Delivery,Both'),
            'license_number' => array('type' => 'text', 'label' => 'License Number'),
            'operating_hours' => array('type' => 'business_hours', 'label' => 'Operating Hours'),
            
            // Products & Services
            'product_types' => array('type' => 'multiselect', 'label' => 'Product Types', 'options' => 'Flower,Edibles,Concentrates,Vapes,Topicals,Accessories'),
            'consumption_methods' => array('type' => 'multiselect', 'label' => 'Consumption Methods', 'options' => 'Smoking,Vaping,Edibles,Topicals,Tinctures'),
            'brands_carried' => array('type' => 'textarea', 'label' => 'Brands Carried'),
            
            // Pricing
            'price_range' => array('type' => 'select', 'label' => 'Price Range', 'options' => '$,$$,$$$,$$$$'),
            'daily_deals' => array('type' => 'checkbox', 'label' => 'Daily Deals Available'),
            'loyalty_program' => array('type' => 'checkbox', 'label' => 'Loyalty Program'),
            
            // Amenities
            'parking_available' => array('type' => 'checkbox', 'label' => 'Parking Available'),
            'wheelchair_accessible' => array('type' => 'checkbox', 'label' => 'Wheelchair Accessible'),
            'atm_on_site' => array('type' => 'checkbox', 'label' => 'ATM On Site'),
            'security_on_site' => array('type' => 'checkbox', 'label' => 'Security On Site'),
            
            // Contact & Social
            'ordering_website' => array('type' => 'url', 'label' => 'Online Ordering Website'),
            'delivery_radius' => array('type' => 'text', 'label' => 'Delivery Radius (miles)'),
        )
    ));
    
    // Cannabis-Friendly Stays
    geodir_create_post_type('stay', array(
        'labels' => array(
            'name' => 'Cannabis-Friendly Stays',
            'singular_name' => 'Stay',
            'add_new_item' => 'Add New Stay',
        ),
        'description' => 'Hotels, B&Bs, and vacation rentals that allow cannabis consumption',
        'slug' => 'stays',
        'map_marker_icon' => '🏨',
        'custom_fields' => array(
            // Property Info
            'property_type' => array('type' => 'select', 'label' => 'Property Type', 'options' => 'Hotel,B&B,Vacation Rental,Hostel,Resort'),
            'room_types' => array('type' => 'multiselect', 'label' => 'Room Types', 'options' => 'Standard,Suite,Apartment,House,Cannabis Suite'),
            'cannabis_policy' => array('type' => 'select', 'label' => 'Cannabis Policy', 'options' => 'Smoking Allowed,Vaping Only,Edibles Only,All Methods'),
            
            // Amenities
            'cannabis_amenities' => array('type' => 'multiselect', 'label' => 'Cannabis Amenities', 'options' => 'Smoking Area,Vaporizer Available,Cannabis Concierge,Consumption Lounge,Private Balcony'),
            'general_amenities' => array('type' => 'multiselect', 'label' => 'General Amenities', 'options' => 'WiFi,Pool,Spa,Restaurant,Bar,Gym,Parking'),
            
            // Booking
            'booking_website' => array('type' => 'url', 'label' => 'Booking Website'),
            'min_stay' => array('type' => 'text', 'label' => 'Minimum Stay (nights)'),
            'price_per_night' => array('type' => 'text', 'label' => 'Starting Price Per Night'),
        )
    ));
    
    // Cannabis Lounges
    geodir_create_post_type('lounge', array(
        'labels' => array(
            'name' => 'Cannabis Lounges',
            'singular_name' => 'Lounge',
        ),
        'description' => 'Social cannabis consumption spaces and lounges',
        'slug' => 'lounges',
        'map_marker_icon' => '☕',
        'custom_fields' => array(
            'lounge_type' => array('type' => 'select', 'label' => 'Lounge Type', 'options' => 'Social Lounge,Coffee Shop,Bar,Restaurant,Hookah Lounge'),
            'consumption_allowed' => array('type' => 'multiselect', 'label' => 'Consumption Methods Allowed', 'options' => 'Smoking,Vaping,Edibles,Dabbing'),
            'age_restriction' => array('type' => 'select', 'label' => 'Age Restriction', 'options' => '18+,21+,Members Only'),
            'membership_required' => array('type' => 'checkbox', 'label' => 'Membership Required'),
            'entry_fee' => array('type' => 'text', 'label' => 'Entry Fee'),
            'equipment_provided' => array('type' => 'multiselect', 'label' => 'Equipment Provided', 'options' => 'Vaporizers,Dab Rigs,Pipes,Papers,Lighters'),
        )
    ));
    
    // Cannabis Experiences
    geodir_create_post_type('experience', array(
        'labels' => array(
            'name' => 'Cannabis Experiences',
            'singular_name' => 'Experience',
        ),
        'description' => 'Cannabis-related activities, tours, and experiences',
        'slug' => 'experiences',
        'map_marker_icon' => '🎭',
        'custom_fields' => array(
            'experience_type' => array('type' => 'select', 'label' => 'Experience Type', 'options' => 'Tour,Workshop,Puff & Paint,Cooking Class,Yoga,Spa,Farm Visit'),
            'duration' => array('type' => 'text', 'label' => 'Duration'),
            'group_size' => array('type' => 'text', 'label' => 'Maximum Group Size'),
            'price_per_person' => array('type' => 'text', 'label' => 'Price Per Person'),
            'includes_cannabis' => array('type' => 'checkbox', 'label' => 'Cannabis Included'),
            'skill_level' => array('type' => 'select', 'label' => 'Skill Level', 'options' => 'Beginner,Intermediate,Advanced,All Levels'),
            'booking_required' => array('type' => 'checkbox', 'label' => 'Advance Booking Required'),
        )
    ));
    
    // Cannabis Events
    geodir_create_post_type('event', array(
        'labels' => array(
            'name' => 'Cannabis Events',
            'singular_name' => 'Event',
        ),
        'description' => 'Cannabis festivals, conferences, and community events',
        'slug' => 'events',
        'map_marker_icon' => '📅',
        'custom_fields' => array(
            'event_type' => array('type' => 'select', 'label' => 'Event Type', 'options' => 'Festival,Conference,Competition,Educational,Networking,Trade Show'),
            'event_date_start' => array('type' => 'date', 'label' => 'Start Date'),
            'event_date_end' => array('type' => 'date', 'label' => 'End Date'),
            'ticket_price' => array('type' => 'text', 'label' => 'Ticket Price'),
            'ticket_website' => array('type' => 'url', 'label' => 'Ticket Website'),
            'age_requirement' => array('type' => 'select', 'label' => 'Age Requirement', 'options' => '18+,21+,All Ages'),
            'cannabis_consumption' => array('type' => 'select', 'label' => 'Cannabis Consumption', 'options' => 'Allowed On-Site,Prohibited,Designated Areas Only'),
        )
    ));
    
    // Cannabis Destinations (Travel Guides)
    geodir_create_post_type('destination', array(
        'labels' => array(
            'name' => 'Cannabis Destinations',
            'singular_name' => 'Destination',
        ),
        'description' => 'Cannabis-friendly travel destinations and city guides',
        'slug' => 'destinations',
        'map_marker_icon' => '🗺️',
        'custom_fields' => array(
            'destination_type' => array('type' => 'select', 'label' => 'Destination Type', 'options' => 'City Guide,State Guide,Country Guide,Region Guide'),
            'legal_status' => array('type' => 'select', 'label' => 'Cannabis Legal Status', 'options' => 'Fully Legal,Medical Only,Decriminalized,Illegal'),
            'consumption_laws' => array('type' => 'textarea', 'label' => 'Consumption Laws Summary'),
            'top_dispensaries' => array('type' => 'textarea', 'label' => 'Top Dispensaries'),
            'cannabis_events' => array('type' => 'textarea', 'label' => 'Notable Cannabis Events'),
            'travel_tips' => array('type' => 'textarea', 'label' => 'Cannabis Travel Tips'),
        )
    ));
}
add_action('init', 'cannabis_directory_setup_geodir_post_types', 20);

/**
 * Configure GeoDirectory Categories
 */
function cannabis_directory_setup_geodir_categories() {
    // Set up category hierarchies for each post type
    $categories = array(
        'dispensary' => array(
            'Recreational Dispensaries',
            'Medical Dispensaries', 
            'Delivery Services',
            'Cannabis Brands',
        ),
        'stay' => array(
            'Hotels & Motels',
            'Vacation Rentals',
            'Bed & Breakfast',
            'Cannabis Resorts',
        ),
        'lounge' => array(
            'Social Lounges',
            'Cannabis Cafes',
            'Consumption Clubs',
            'Private Lounges',
        ),
        'experience' => array(
            'Cannabis Tours',
            'Educational Workshops',
            'Puff & Paint',
            'Cannabis Yoga',
            'Cooking Classes',
        ),
        'event' => array(
            'Cannabis Festivals',
            'Industry Conferences',
            'Competition Events',
            'Educational Seminars',
        ),
        'destination' => array(
            'Cannabis Cities',
            'Cannabis States',
            'International Destinations',
            'Cannabis Regions',
        )
    );
    
    foreach ($categories as $post_type => $cats) {
        foreach ($cats as $category) {
            if (!term_exists($category, $post_type . 'category')) {
                wp_insert_term($category, $post_type . 'category');
            }
        }
    }
}
add_action('init', 'cannabis_directory_setup_geodir_categories', 25);

/**
 * Configure GeoDirectory Search Filters
 */
function cannabis_directory_setup_search_filters() {
    // Add custom search filters for cannabis-specific attributes
    add_filter('geodir_search_fields', 'cannabis_directory_custom_search_fields');
}

function cannabis_directory_custom_search_fields($fields) {
    // Add cannabis-specific search filters
    $cannabis_fields = array(
        'product_types' => array(
            'label' => 'Product Types',
            'type' => 'checkbox',
            'options' => array('Flower', 'Edibles', 'Concentrates', 'Vapes', 'Topicals')
        ),
        'price_range' => array(
            'label' => 'Price Range',
            'type' => 'select',
            'options' => array('$', '$$', '$$$', '$$$$')
        ),
        'consumption_methods' => array(
            'label' => 'Consumption Methods',
            'type' => 'checkbox',
            'options' => array('Smoking', 'Vaping', 'Edibles', 'Topicals')
        )
    );
    
    return array_merge($fields, $cannabis_fields);
}

/**
 * Age Verification Integration
 */
function cannabis_directory_age_verification_check() {
    // Add age verification to cannabis-related pages
    if (is_geodir_page() && !isset($_COOKIE['age_verified'])) {
        // Show age verification modal
        add_action('wp_footer', 'cannabis_directory_show_age_modal');
    }
}
add_action('template_redirect', 'cannabis_directory_age_verification_check');

function cannabis_directory_show_age_modal() {
    get_template_part('template-parts/age-verification-modal');
}

/**
 * Cannabis Compliance Features
 */
function cannabis_directory_compliance_notices() {
    // Add compliance notices to relevant pages
    if (is_geodir_page()) {
        add_action('geodir_before_main_content', 'cannabis_directory_compliance_notice');
    }
}
add_action('init', 'cannabis_directory_compliance_notices');

function cannabis_directory_compliance_notice() {
    echo '<div class="alert alert-warning cannabis-compliance-notice mb-3">';
    echo '<strong>⚠️ Legal Notice:</strong> Cannabis laws vary by location. Please consume responsibly and in accordance with local laws. Must be 21+ in most locations.';
    echo '</div>';
}

/**
 * Enhanced Business Listing Features
 */
function cannabis_directory_enhance_listings() {
    // Add cannabis-specific enhancements to business listings
    add_filter('geodir_post_view_count_text', 'cannabis_directory_view_text');
    add_filter('geodir_rating_stars_output', 'cannabis_directory_rating_stars');
}
add_action('init', 'cannabis_directory_enhance_listings');

function cannabis_directory_view_text($text) {
    return str_replace('views', 'visits', $text);
}

function cannabis_directory_rating_stars($output) {
    // Add cannabis leaf accent to 5-star ratings
    if (strpos($output, '5-star') !== false) {
        $output .= ' <span class="cannabis-leaf-accent">🌿</span>';
    }
    return $output;
}