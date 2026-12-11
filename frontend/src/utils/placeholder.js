/**
 * Inline SVG placeholder used as a fallback when product images fail to load.
 * Usage: <img src={...} onError={(e) => { e.target.src = PLACEHOLDER_IMG; }} />
 */
export const PLACEHOLDER_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23F1F5F9'/%3E%3Crect x='90' y='80' width='120' height='100' rx='8' fill='%23CBD5E1'/%3E%3Ctext x='150' y='145' font-family='sans-serif' font-size='13' fill='%2394A3B8' text-anchor='middle'%3ENo Image%3C/text%3E%3C/svg%3E";
