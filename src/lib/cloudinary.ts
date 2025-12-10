/**
 * Cloudinary optimization utilities
 * Automatically adds performance transformations to Cloudinary URLs
 */

export function optimizeCloudinaryImage(url: string, options: {
  width?: number;
  height?: number;
  quality?: 'auto' | 'auto:low' | 'auto:good' | 'auto:best';
  format?: 'auto';
} = {}): string {
  const { 
    width, 
    height, 
    quality = 'auto', 
    format = 'auto' 
  } = options;

  // Check if it's a Cloudinary URL
  if (!url.includes('res.cloudinary.com')) {
    return url;
  }

  // Build transformation string
  const transformations = [];
  if (format) transformations.push(`f_${format}`);
  if (quality) transformations.push(`q_${quality}`);
  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height},c_fill`);
  
  const transformString = transformations.join(',');
  
  // Insert transformations after /upload/
  return url.replace('/upload/', `/upload/${transformString}/`);
}

export function optimizeCloudinaryVideo(url: string, options: {
  quality?: 'auto' | 'auto:low' | 'auto:good';
  format?: 'auto';
} = {}): string {
  const { 
    quality = 'auto:low', 
    format = 'auto' 
  } = options;

  // Check if it's a Cloudinary URL
  if (!url.includes('res.cloudinary.com')) {
    return url;
  }

  // Build transformation string for video
  const transformations = [];
  if (quality) transformations.push(`q_${quality}`);
  if (format) transformations.push(`f_${format}`);
  
  const transformString = transformations.join(',');
  
  // Insert transformations after /upload/
  return url.replace('/upload/', `/upload/${transformString}/`);
}
