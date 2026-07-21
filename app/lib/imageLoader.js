const CLOUDINARY_UPLOAD_SEGMENT = "/image/upload/";
const MEDIUM_CDN_MAX = /(https:\/\/cdn-images-\d+\.medium\.com\/max\/)\d+(\/)/;
const MEDIUM_MIRO_FIT = /(https:\/\/miro\.medium\.com\/v2\/resize:fit:)\d+(\/)/;

/**
 * Custom next/image loader.
 *
 * Cloudinary and Medium images are resized on their own CDNs, so the browser
 * downloads a right-sized file instead of the full original. Cloudinary also
 * gets auto format (AVIF/WebP) and auto quality. Other sources pass through.
 */
export default function imageLoader({ src, width, quality }) {
  if (src.includes(CLOUDINARY_UPLOAD_SEGMENT)) {
    const transforms = `f_auto,q_${quality || "auto"},w_${width},c_limit`;
    return src.replace(
      CLOUDINARY_UPLOAD_SEGMENT,
      `${CLOUDINARY_UPLOAD_SEGMENT}${transforms}/`
    );
  }
  if (MEDIUM_CDN_MAX.test(src)) {
    return src.replace(MEDIUM_CDN_MAX, `$1${width}$2`);
  }
  if (MEDIUM_MIRO_FIT.test(src)) {
    return src.replace(MEDIUM_MIRO_FIT, `$1${width}$2`);
  }
  return src;
}
