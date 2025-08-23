<?php
/**
 * Cannabis Directory Theme - Main Template
 * 
 * This is the fallback template for the BlockStrap-based cannabis directory theme.
 * Most content should be handled by FSE templates, but this provides a fallback.
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

get_header();
?>

<main id="main" class="site-main" role="main">
    <div class="container-fluid">
        <div class="row">
            <div class="col-12">
                
                <?php if (have_posts()) : ?>
                    
                    <?php if (is_home() && !is_front_page()) : ?>
                        <header class="page-header mb-4">
                            <h1 class="page-title"><?php single_post_title(); ?></h1>
                        </header>
                    <?php endif; ?>

                    <div class="posts-container">
                        <?php
                        // Start the Loop
                        while (have_posts()) :
                            the_post();
                            
                            // Check if this is a GeoDirectory listing
                            if (function_exists('geodir_is_geodir_page') && geodir_is_geodir_page()) {
                                // Use GeoDirectory template
                                geodir_get_template('content-single-listing.php');
                            } else {
                                // Use standard post template
                                get_template_part('template-parts/content', get_post_type());
                            }
                            
                        endwhile;
                        ?>
                    </div>

                    <?php
                    // Pagination
                    the_posts_pagination(array(
                        'prev_text' => __('&laquo; Previous', 'cannabis-directory'),
                        'next_text' => __('Next &raquo;', 'cannabis-directory'),
                        'before_page_number' => '<span class="meta-nav screen-reader-text">' . __('Page', 'cannabis-directory') . ' </span>',
                    ));
                    ?>

                <?php else : ?>
                    
                    <div class="no-results-container text-center py-5">
                        <div class="card border-0">
                            <div class="card-body">
                                <h2 class="h3 mb-3"><?php _e('Nothing found', 'cannabis-directory'); ?></h2>
                                
                                <?php if (is_search()) : ?>
                                    <p class="mb-4"><?php _e('Sorry, but nothing matched your search terms. Please try again with some different keywords.', 'cannabis-directory'); ?></p>
                                    <?php get_search_form(); ?>
                                <?php else : ?>
                                    <p class="mb-4"><?php _e('It seems we can\'t find what you\'re looking for. Perhaps searching can help.', 'cannabis-directory'); ?></p>
                                    <?php get_search_form(); ?>
                                <?php endif; ?>
                                
                                <div class="mt-4">
                                    <a href="<?php echo esc_url(home_url('/')); ?>" class="btn btn-success">
                                        <?php _e('Return to Homepage', 'cannabis-directory'); ?>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                <?php endif; ?>
                
            </div>
        </div>
    </div>
</main>

<?php
get_sidebar();
get_footer();
?>