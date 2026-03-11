/**
 * WordPress Theme Generator - Create all WordPress theme files
 */

import fs from 'fs-extra';
import path from 'path';

/**
 * Generate complete WordPress theme structure
 */
export async function generateWordPressTheme(projectData, phpTemplates, outputPath) {
  console.log('Generating WordPress theme...');
  
  // Create theme header style.css
  await createStyleCSS(projectData, outputPath);
  
  // Create functions.php
  await createFunctionsPhp(projectData, outputPath);
  
  // Create header.php (if not already created from components)
  await createHeaderPhp(projectData, phpTemplates, outputPath);
  
  // Create footer.php (if not already created from components)
  await createFooterPhp(projectData, phpTemplates, outputPath);
  
  // Create index.php (main template)
  await createIndexPhp(projectData, phpTemplates, outputPath);
  
  // Create screenshot.png (optional)
  await createScreenshot(outputPath);
  
  console.log('✓ WordPress theme generated');
}

/**
 * Create style.css (WordPress theme header)
 */
async function createStyleCSS(projectData, outputPath) {
  const themeName = projectData.packageJson?.name || 'Converted Theme';
  const themeDescription = projectData.packageJson?.description || 'WordPress theme converted from React';
  const version = projectData.packageJson?.version || '1.0.0';
  
  const styleHeader = `/*
Theme Name: ${themeName}
Theme URI: https://example.com
Author: Auto Converter
Author URI: https://example.com
Description: ${themeDescription}
Version: ${version}
License: GNU General Public License v2 or later
License URI: http://www.gnu.org/licenses/gpl-2.0.html
Text Domain: ${themeName.toLowerCase().replace(/\s+/g, '-')}
Tags: custom, react-converted, tailwind

This theme was automatically converted from a React application.
The actual styles are in assets/css/style.css
*/

/* Theme Header Only - See assets/css/style.css for actual styles */
`;
  
  await fs.writeFile(path.join(outputPath, 'style.css'), styleHeader);
  console.log('✓ Created style.css (theme header)');
}

/**
 * Create functions.php
 */
async function createFunctionsPhp(projectData, outputPath) {
  const functionsPhp = `<?php
/**
 * Theme Functions
 * 
 * @package ${projectData.packageJson?.name || 'ConvertedTheme'}
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

/**
 * Theme Setup
 */
function theme_setup() {
    // Add theme support
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
    ));
    add_theme_support('custom-logo');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'theme'),
        'footer' => __('Footer Menu', 'theme'),
    ));
}
add_action('after_setup_theme', 'theme_setup');

/**
 * Enqueue scripts and styles
 */
function theme_enqueue_scripts() {
    $theme_version = wp_get_theme()->get('Version');
    
    // Main stylesheet (compiled Tailwind CSS)
    wp_enqueue_style(
        'theme-style',
        get_template_directory_uri() . '/assets/css/style.css',
        array(),
        $theme_version
    );
    
    // Main JavaScript
    wp_enqueue_script(
        'theme-script',
        get_template_directory_uri() . '/assets/js/main.js',
        array(),
        $theme_version,
        true
    );
}
add_action('wp_enqueue_scripts', 'theme_enqueue_scripts');

/**
 * Register widget areas
 */
function theme_widgets_init() {
    register_sidebar(array(
        'name'          => __('Sidebar', 'theme'),
        'id'            => 'sidebar-1',
        'description'   => __('Add widgets here.', 'theme'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget'  => '</section>',
        'before_title'  => '<h2 class="widget-title">',
        'after_title'   => '</h2>',
    ));
    
    register_sidebar(array(
        'name'          => __('Footer', 'theme'),
        'id'            => 'footer-1',
        'description'   => __('Add footer widgets here.', 'theme'),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h3 class="widget-title">',
        'after_title'   => '</h3>',
    ));
}
add_action('widgets_init', 'theme_widgets_init');

/**
 * Custom template tags
 */

// Get theme URI helper
function theme_uri($path = '') {
    return get_template_directory_uri() . '/' . ltrim($path, '/');
}

// Get asset URI
function theme_asset($path) {
    return theme_uri('assets/' . ltrim($path, '/'));
}

/**
 * Customizer additions
 */
function theme_customize_register($wp_customize) {
    // Add custom sections and controls here
}
add_action('customize_register', 'theme_customize_register');

/**
 * Remove unnecessary WordPress features
 */
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'rsd_link');
`;
  
  await fs.writeFile(path.join(outputPath, 'functions.php'), functionsPhp);
  console.log('✓ Created functions.php');
}

/**
 * Create header.php
 */
async function createHeaderPhp(projectData, phpTemplates, outputPath) {
  const headerPath = path.join(outputPath, 'header.php');
  
  // Check if header was already created from components
  if (await fs.pathExists(headerPath)) {
    console.log('✓ header.php already exists from component');
    return;
  }
  
  const headerPhp = `<?php
/**
 * Header Template
 * 
 * @package ${projectData.packageJson?.name || 'ConvertedTheme'}
 */
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site">
    <header id="masthead" class="site-header">
        <div class="container mx-auto px-4">
            <div class="flex justify-between items-center py-4">
                <div class="site-branding">
                    <?php if (has_custom_logo()) : ?>
                        <?php the_custom_logo(); ?>
                    <?php else : ?>
                        <h1 class="site-title text-2xl font-bold">
                            <a href="<?php echo esc_url(home_url('/')); ?>">
                                <?php bloginfo('name'); ?>
                            </a>
                        </h1>
                    <?php endif; ?>
                </div>
                
                <nav id="site-navigation" class="main-navigation">
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'primary',
                        'menu_class'     => 'menu flex gap-6',
                        'container'      => false,
                    ));
                    ?>
                </nav>
                
                <button class="menu-toggle md:hidden" aria-controls="primary-menu" aria-expanded="false">
                    <span class="sr-only">Menu</span>
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </button>
            </div>
            
            <div class="mobile-menu hidden md:hidden">
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'menu_class'     => 'menu flex flex-col gap-4 py-4',
                    'container'      => false,
                ));
                ?>
            </div>
        </div>
    </header>
    
    <main id="main" class="site-main">
`;
  
  await fs.writeFile(headerPath, headerPhp);
  console.log('✓ Created header.php');
}

/**
 * Create footer.php
 */
async function createFooterPhp(projectData, phpTemplates, outputPath) {
  const footerPath = path.join(outputPath, 'footer.php');
  
  // Check if footer was already created from components
  if (await fs.pathExists(footerPath)) {
    console.log('✓ footer.php already exists from component');
    return;
  }
  
  const footerPhp = `<?php
/**
 * Footer Template
 * 
 * @package ${projectData.packageJson?.name || 'ConvertedTheme'}
 */
?>
    </main><!-- #main -->
    
    <footer id="colophon" class="site-footer bg-gray-900 text-white">
        <div class="container mx-auto px-4 py-12">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div class="footer-widget">
                    <h3 class="text-xl font-bold mb-4"><?php bloginfo('name'); ?></h3>
                    <p><?php bloginfo('description'); ?></p>
                </div>
                
                <?php if (is_active_sidebar('footer-1')) : ?>
                    <div class="footer-widgets">
                        <?php dynamic_sidebar('footer-1'); ?>
                    </div>
                <?php endif; ?>
                
                <div class="footer-menu">
                    <h3 class="text-xl font-bold mb-4">Quick Links</h3>
                    <?php
                    wp_nav_menu(array(
                        'theme_location' => 'footer',
                        'menu_class'     => 'menu flex flex-col gap-2',
                        'container'      => false,
                        'depth'          => 1,
                    ));
                    ?>
                </div>
            </div>
            
            <div class="border-t border-gray-700 mt-8 pt-8 text-center">
                <p>&copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.</p>
            </div>
        </div>
    </footer>
</div><!-- #page -->

<?php wp_footer(); ?>
</body>
</html>
`;
  
  await fs.writeFile(footerPath, footerPhp);
  console.log('✓ Created footer.php');
}

/**
 * Create index.php (main template)
 */
async function createIndexPhp(projectData, phpTemplates, outputPath) {
  // Find all section templates
  const sections = phpTemplates.filter(t => t.type === 'section');
  
  let sectionIncludes = '';
  if (sections.length > 0) {
    sectionIncludes = sections.map(section => {
      const relativePath = path.relative(outputPath, section.outputPath).replace(/\\/g, '/');
      return `    <?php get_template_part('${relativePath.replace('.php', '')}'); ?>`;
    }).join('\n');
  } else {
    sectionIncludes = `    <div class="container mx-auto px-4 py-12">
        <h1 class="text-4xl font-bold mb-4"><?php bloginfo('name'); ?></h1>
        <p class="text-xl"><?php bloginfo('description'); ?></p>
    </div>`;
  }
  
  const indexPhp = `<?php
/**
 * Main Template File
 * 
 * @package ${projectData.packageJson?.name || 'ConvertedTheme'}
 */

get_header();
?>

<div id="primary" class="content-area">
${sectionIncludes}
</div>

<?php
get_footer();
`;
  
  await fs.writeFile(path.join(outputPath, 'index.php'), indexPhp);
  console.log('✓ Created index.php');
}

/**
 * Create placeholder screenshot
 */
async function createScreenshot(outputPath) {
  // Create a simple text file as placeholder
  // In production, you'd generate an actual PNG
  const readme = `Screenshot: 
This theme was automatically converted from React.
Add a screenshot.png (1200x900px) to customize the theme preview.`;
  
  await fs.writeFile(path.join(outputPath, 'screenshot.txt'), readme);
  console.log('✓ Created screenshot placeholder');
}
