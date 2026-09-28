/**
 * RDP Client Theme System
 * 
 * Provides theme presets and utilities for customizing the RDP client appearance.
 * 
 * @example
 * import { RDPClient } from './rdp-client.js';
 * import { themes } from './rdp-themes.js';
 * 
 * // Use a preset
 * const client = new RDPClient(container, {
 *     theme: { preset: 'light' }
 * });
 * 
 * // Customize colors
 * const client = new RDPClient(container, {
 *     theme: {
 *         preset: 'dark',
 *         colors: { accent: '#00b4d8' }
 *     }
 * });
 */

// ============================================================
// THEME TYPE DEFINITION (JSDoc for TypeScript-like intellisense)
// ============================================================

/**
 * @typedef {Object} RDPThemeColors
 * @property {string} [background] - Main background color
 * @property {string} [surface] - Surface color for panels, modals, toolbars
 * @property {string} [border] - Border and separator color
 * @property {string} [text] - Primary text color
 * @property {string} [textMuted] - Secondary/muted text color
 * @property {string} [accent] - Primary accent color for focus, active states
 * @property {string} [accentText] - Text color on accent backgrounds
 * @property {string} [error] - Error/disconnect state color
 * @property {string} [success] - Success/connected state color
 * @property {string} [buttonBg] - Button background color
 * @property {string} [buttonHover] - Button hover background color
 * @property {string} [buttonText] - Button text color
 * @property {string} [buttonActiveBg] - Button active/pressed background
 * @property {string} [buttonActiveText] - Button active/pressed text color
 * @property {string} [inputBg] - Input field background
 * @property {string} [inputBorder] - Input field border color
 * @property {string} [inputFocusBorder] - Input field focus border color
 */

/**
 * @typedef {Object} RDPThemeTypography
 * @property {string} [fontFamily] - Font family stack
 * @property {string} [fontSize] - Base font size
 * @property {string} [fontSizeSmall] - Small text size (status, labels)
 */

/**
 * @typedef {Object} RDPThemeShape
 * @property {string} [borderRadius] - Border radius for buttons, inputs, panels
 * @property {string} [borderRadiusLarge] - Larger radius for modals, overlays
 */

/**
 * @typedef {Object} RDPThemeFontFace
 * @property {string} family - Font family name (e.g., 'Inter')
 * @property {string} src - Font source URL (woff2, woff, ttf, otf)
 * @property {string} [weight] - Font weight (e.g., '400', '700', '400 700')
 * @property {string} [style] - Font style ('normal', 'italic')
 * @property {string} [display] - Font display strategy ('swap', 'block', 'fallback')
 */

/**
 * @typedef {Object} RDPThemeFonts
 * @property {string[]} [googleFonts] - Google Fonts URLs (e.g., 'https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap')
 * @property {RDPThemeFontFace[]} [fontFaces] - Custom @font-face definitions
 */

/**
 * @typedef {Object} RDPTheme
 * @property {'dark'|'light'|'midnight'|'highContrast'} [preset] - Base preset to extend
 * @property {RDPThemeColors} [colors] - Color overrides
 * @property {RDPThemeTypography} [typography] - Typography overrides
 * @property {RDPThemeShape} [shape] - Shape/spacing overrides
 * @property {RDPThemeFonts} [fonts] - Custom font imports
 */

// ============================================================
// THEME PRESETS
// ============================================================

/**
 * Dark theme - Default enterprise SaaS theme with deep space obsidian & indigo glow
 */
export const darkTheme = {
    colors: {
        background: '#080c14',
        surface: '#0f172a',
        glassBg: 'rgba(15, 23, 42, 0.78)',
        surfaceElevated: '#1e293b',
        border: 'rgba(255, 255, 255, 0.08)',
        text: '#f8fafc',
        textMuted: '#94a3b8',
        accent: '#6366f1',
        accentHover: '#4f46e5',
        accentText: '#ffffff',
        error: '#f43f5e',
        success: '#10b981',
        buttonBg: 'rgba(30, 41, 59, 0.75)',
        buttonHover: 'rgba(51, 65, 85, 0.95)',
        buttonText: '#f1f5f9',
        buttonActiveBg: '#6366f1',
        buttonActiveText: '#ffffff',
        inputBg: 'rgba(8, 12, 20, 0.85)',
        inputBorder: 'rgba(255, 255, 255, 0.12)',
        inputFocusBorder: '#6366f1',
        modalOverlay: 'rgba(3, 7, 18, 0.75)',
        modalBg: 'linear-gradient(180deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)',
        screenBg: '#000000',
        screenShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.8), 0 8px 30px rgba(0, 0, 0, 0.4)',
        shadowLg: '0 20px 40px -15px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.08)',
    },
    typography: {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        fontSize: '14px',
        fontSizeSmall: '0.85rem',
    },
    shape: {
        borderRadius: '8px',
        borderRadiusLarge: '16px',
    },
    fonts: {
        googleFonts: [
            'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
        ]
    }
};

/**
 * Light theme - Crisp Apple/Linear-inspired SaaS light mode
 */
export const lightTheme = {
    colors: {
        background: '#f8fafc',
        surface: '#ffffff',
        glassBg: 'rgba(255, 255, 255, 0.95)',
        surfaceElevated: '#f1f5f9',
        border: 'rgba(203, 213, 225, 0.8)',
        text: '#0f172a',
        textMuted: '#64748b',
        accent: '#e11d48',
        accentHover: '#be123c',
        accentText: '#ffffff',
        error: '#e11d48',
        success: '#10b981',
        buttonBg: '#ffffff',
        buttonHover: '#fff1f2',
        buttonText: '#1e293b',
        buttonActiveBg: '#e11d48',
        buttonActiveText: '#ffffff',
        inputBg: '#ffffff',
        inputBorder: '#cbd5e1',
        inputFocusBorder: '#e11d48',
        modalOverlay: 'rgba(15, 23, 42, 0.45)',
        modalBg: '#ffffff',
        screenBg: '#0f172a',
        screenShadow: '0 8px 30px rgba(0, 0, 0, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.06)',
        shadowLg: '0 20px 40px -15px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.08)',
    },
    typography: {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        fontSize: '14px',
        fontSizeSmall: '0.85rem',
    },
    shape: {
        borderRadius: '8px',
        borderRadiusLarge: '16px',
    },
    fonts: {
        googleFonts: [
            'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
        ]
    }
};

/**
 * Midnight theme - Deep obsidian with electric neon cyan accents
 */
export const midnightTheme = {
    colors: {
        background: '#030712',
        surface: '#0b0f19',
        glassBg: 'rgba(11, 15, 25, 0.85)',
        surfaceElevated: '#111827',
        border: 'rgba(6, 182, 212, 0.18)',
        text: '#f9fafb',
        textMuted: '#9ca3af',
        accent: '#06b6d4',
        accentHover: '#0891b2',
        accentText: '#000000',
        error: '#f43f5e',
        success: '#10b981',
        buttonBg: 'rgba(17, 24, 39, 0.85)',
        buttonHover: 'rgba(31, 41, 55, 0.95)',
        buttonText: '#f3f4f6',
        buttonActiveBg: '#06b6d4',
        buttonActiveText: '#000000',
        inputBg: '#030712',
        inputBorder: 'rgba(6, 182, 212, 0.25)',
        inputFocusBorder: '#06b6d4',
        modalOverlay: 'rgba(0, 0, 0, 0.85)',
        modalBg: 'linear-gradient(180deg, #0b1329 0%, #030712 100%)',
        screenBg: '#000000',
        screenShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.9), 0 8px 30px rgba(0, 0, 0, 0.6)',
        shadowLg: '0 20px 40px -15px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(6, 182, 212, 0.25)',
    },
    typography: {
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        fontSize: '14px',
        fontSizeSmall: '0.85rem',
    },
    shape: {
        borderRadius: '8px',
        borderRadiusLarge: '16px',
    },
    fonts: {
        googleFonts: [
            'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
        ]
    }
};

/**
 * High Contrast theme - Accessibility focused
 */
export const highContrastTheme = {
    colors: {
        background: '#000000',
        surface: '#000000',
        glassBg: '#000000',
        surfaceElevated: '#111111',
        border: '#ffffff',
        text: '#ffffff',
        textMuted: '#ffff00',
        accent: '#00ff00',
        accentHover: '#00cc00',
        accentText: '#000000',
        error: '#ff0000',
        success: '#00ff00',
        buttonBg: '#000000',
        buttonHover: '#222222',
        buttonText: '#ffffff',
        buttonActiveBg: '#ffff00',
        buttonActiveText: '#000000',
        inputBg: '#000000',
        inputBorder: '#ffffff',
        inputFocusBorder: '#00ff00',
        modalOverlay: 'rgba(0, 0, 0, 0.9)',
        modalBg: '#000000',
        screenBg: '#000000',
        screenShadow: 'none',
        shadowLg: '0 0 0 2px #ffffff',
    },
    typography: {
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        fontSize: '16px',
        fontSizeSmall: '14px',
    },
    shape: {
        borderRadius: '0px',
        borderRadiusLarge: '0px',
    }
};

// ============================================================
// PRESET MAP
// ============================================================

/**
 * Available theme presets
 */
export const themes = {
    dark: darkTheme,
    light: lightTheme,
    midnight: midnightTheme,
    highContrast: highContrastTheme,
};

// ============================================================
// THEME UTILITIES
// ============================================================

/**
 * Resolve a theme configuration to a complete theme object
 * @param {RDPTheme} themeConfig - Theme configuration from user
 * @returns {Object} Complete theme with all values resolved
 */
export function resolveTheme(themeConfig = {}) {
    // Default to clean light SaaS theme
    const baseTheme = themeConfig.preset ? themes[themeConfig.preset] : lightTheme;
    
    if (!baseTheme) {
        console.warn(`[RDPTheme] Unknown preset "${themeConfig.preset}", falling back to light`);
        return resolveTheme({ ...themeConfig, preset: 'light' });
    }
    
    // Deep merge user overrides
    return {
        colors: { ...baseTheme.colors, ...themeConfig.colors },
        typography: { ...baseTheme.typography, ...themeConfig.typography },
        shape: { ...baseTheme.shape, ...themeConfig.shape },
    };
}

/**
 * Convert resolved theme to CSS custom properties string
 * @param {Object} theme - Resolved theme object
 * @returns {string} CSS custom properties to inject
 */
export function themeToCssVars(theme) {
    const vars = [];
    
    // Colors
    if (theme.colors) {
        const colorMap = {
            background: '--rdp-bg',
            surface: '--rdp-surface',
            glassBg: '--rdp-glass-bg',
            surfaceElevated: '--rdp-surface-elevated',
            border: '--rdp-border',
            text: '--rdp-text',
            textMuted: '--rdp-text-muted',
            accent: '--rdp-accent',
            accentHover: '--rdp-accent-hover',
            accentText: '--rdp-accent-text',
            error: '--rdp-error',
            success: '--rdp-success',
            buttonBg: '--rdp-btn-bg',
            buttonHover: '--rdp-btn-hover',
            buttonText: '--rdp-btn-text',
            buttonActiveBg: '--rdp-btn-active-bg',
            buttonActiveText: '--rdp-btn-active-text',
            inputBg: '--rdp-input-bg',
            inputBorder: '--rdp-input-border',
            inputFocusBorder: '--rdp-input-focus-border',
            modalOverlay: '--rdp-modal-overlay',
            modalBg: '--rdp-modal-bg',
            screenBg: '--rdp-screen-bg',
            screenShadow: '--rdp-screen-shadow',
            shadowLg: '--rdp-shadow-lg',
        };
        
        for (const [key, cssVar] of Object.entries(colorMap)) {
            if (theme.colors[key]) {
                vars.push(`${cssVar}: ${theme.colors[key]}`);
            }
        }
    }
    
    // Typography
    if (theme.typography) {
        if (theme.typography.fontFamily) {
            vars.push(`--rdp-font-family: ${theme.typography.fontFamily}`);
        }
        if (theme.typography.fontSize) {
            vars.push(`--rdp-font-size: ${theme.typography.fontSize}`);
        }
        if (theme.typography.fontSizeSmall) {
            vars.push(`--rdp-font-size-small: ${theme.typography.fontSizeSmall}`);
        }
    }
    
    // Shape
    if (theme.shape) {
        if (theme.shape.borderRadius) {
            vars.push(`--rdp-border-radius: ${theme.shape.borderRadius}`);
        }
        if (theme.shape.borderRadiusLarge) {
            vars.push(`--rdp-border-radius-lg: ${theme.shape.borderRadiusLarge}`);
        }
    }
    
    return vars.join('; ');
}

/**
 * Validate theme color value (basic hex/rgb/hsl check)
 * @param {string} value - Color value to validate
 * @returns {boolean} True if valid
 */
export function isValidColor(value) {
    if (!value || typeof value !== 'string') return false;
    
    // Hex colors
    if (/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value)) return true;
    
    // RGB/RGBA
    if (/^rgba?\s*\([\d\s,%.]+\)$/i.test(value)) return true;
    
    // HSL/HSLA
    if (/^hsla?\s*\([\d\s,%deg.]+\)$/i.test(value)) return true;
    
    // Named colors (basic set)
    const namedColors = ['transparent', 'currentColor', 'inherit', 'white', 'black', 
                         'red', 'green', 'blue', 'yellow', 'orange', 'purple', 'gray', 'grey'];
    if (namedColors.includes(value.toLowerCase())) return true;
    
    return false;
}

/**
 * Sanitize theme config, removing invalid values
 * @param {RDPTheme} themeConfig - Raw theme config
 * @returns {RDPTheme} Sanitized theme config
 */
export function sanitizeTheme(themeConfig) {
    const sanitized = { ...themeConfig };
    
    if (sanitized.colors) {
        sanitized.colors = { ...sanitized.colors };
        for (const [key, value] of Object.entries(sanitized.colors)) {
            if (!isValidColor(value)) {
                console.warn(`[RDPTheme] Invalid color value for "${key}": ${value}`);
                delete sanitized.colors[key];
            }
        }
    }
    
    // Sanitize fonts
    if (sanitized.fonts) {
        sanitized.fonts = { ...sanitized.fonts };
        
        // Validate Google Font URLs
        if (sanitized.fonts.googleFonts) {
            sanitized.fonts.googleFonts = sanitized.fonts.googleFonts.filter(url => {
                if (!isValidFontUrl(url)) {
                    console.warn(`[RDPTheme] Invalid Google Font URL: ${url}`);
                    return false;
                }
                return true;
            });
        }
        
        // Validate font faces
        if (sanitized.fonts.fontFaces) {
            sanitized.fonts.fontFaces = sanitized.fonts.fontFaces.filter(face => {
                if (!face.family || typeof face.family !== 'string') {
                    console.warn(`[RDPTheme] Font face missing 'family' property`);
                    return false;
                }
                if (!face.src || !isValidFontUrl(face.src)) {
                    console.warn(`[RDPTheme] Invalid font source URL for "${face.family}": ${face.src}`);
                    return false;
                }
                return true;
            });
        }
    }
    
    return sanitized;
}

// ============================================================
// FONT UTILITIES
// ============================================================

/**
 * Allowed font URL patterns (security: prevent arbitrary resource loading)
 */
const ALLOWED_FONT_PATTERNS = [
    // Google Fonts
    /^https:\/\/fonts\.googleapis\.com\/css2?/,
    /^https:\/\/fonts\.gstatic\.com\//,
    // Adobe Fonts (Typekit)
    /^https:\/\/use\.typekit\.net\//,
    // Font files (woff2, woff, ttf, otf) - any HTTPS source
    /^https:\/\/.+\.(woff2?|ttf|otf)(\?.*)?$/i,
    // Data URLs for embedded fonts
    /^data:font\/(woff2?|ttf|opentype);base64,/,
];

/**
 * Validate font URL against allowed patterns
 * @param {string} url - Font URL to validate
 * @returns {boolean} True if URL is allowed
 */
export function isValidFontUrl(url) {
    if (!url || typeof url !== 'string') return false;
    return ALLOWED_FONT_PATTERNS.some(pattern => pattern.test(url));
}

/**
 * Generate CSS for font imports
 * @param {RDPThemeFonts} fonts - Font configuration
 * @returns {string} CSS string with @import and @font-face rules
 */
export function fontsToCss(fonts) {
    if (!fonts) return '';
    
    const rules = [];
    
    // Google Fonts @import rules
    if (fonts.googleFonts && fonts.googleFonts.length > 0) {
        for (const url of fonts.googleFonts) {
            rules.push(`@import url('${url}');`);
        }
    }
    
    // Custom @font-face rules
    if (fonts.fontFaces && fonts.fontFaces.length > 0) {
        for (const face of fonts.fontFaces) {
            const srcFormat = getFontFormat(face.src);
            const fontFace = `@font-face {
    font-family: '${escapeCssString(face.family)}';
    src: url('${face.src}')${srcFormat ? ` format('${srcFormat}')` : ''};
    font-weight: ${face.weight || 'normal'};
    font-style: ${face.style || 'normal'};
    font-display: ${face.display || 'swap'};
}`;
            rules.push(fontFace);
        }
    }
    
    return rules.join('\n');
}

/**
 * Detect font format from URL
 * @param {string} url - Font URL
 * @returns {string|null} Format identifier or null
 */
function getFontFormat(url) {
    if (!url) return null;
    if (url.includes('.woff2')) return 'woff2';
    if (url.includes('.woff')) return 'woff';
    if (url.includes('.ttf')) return 'truetype';
    if (url.includes('.otf')) return 'opentype';
    if (url.startsWith('data:font/woff2')) return 'woff2';
    if (url.startsWith('data:font/woff')) return 'woff';
    if (url.startsWith('data:font/ttf')) return 'truetype';
    if (url.startsWith('data:font/opentype')) return 'opentype';
    return null;
}

/**
 * Escape string for use in CSS
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
function escapeCssString(str) {
    return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}
