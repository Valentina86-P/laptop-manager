// Laptop images stored on the Cloudinary CDN
const CDN = "https://res.cloudinary.com/y4hzwztg/image/upload";

// One image per model (key = model name in lower case)
const modelImages: Record<string, string> = {
  // Dell
  "xps 13": `${CDN}/v1793095957/DELL.jpg`,
  "xps 15": `${CDN}/v1793097290/DELL_P.jpg`,
  "inspiron 15": `${CDN}/v1793097290/DELLP.jpg`,
  "latitude 5440": `${CDN}/v1793097699/download.jpg`,
  // Lenovo
  "thinkpad x1 carbon": `${CDN}/v1793097287/LENOVO.jpg`,
  "thinkpad t14": `${CDN}/v1793097288/LENOVO_V15.jpg`,
  "ideapad slim 5": `${CDN}/v1793097287/LENOCO_IN.jpg`,
  "legion 5": `${CDN}/v1793095957/LENOVO_1.jpg`,
  // Acer
  "swift go 14": `${CDN}/v1793097286/ACER.jpg`,
  "aspire 5": `${CDN}/v1793095957/ACER_1.jpg`,
};

// One image per brand (used when a model has no image of its own)
const brandImages: Record<string, string> = {
  dell: `${CDN}/v1793095957/DELL.jpg`,
  lenovo: `${CDN}/v1793095957/LENOVO_1.jpg`,
  acer: `${CDN}/v1793095957/ACER_1.jpg`,
};

// Returns the model image, otherwise the brand image, otherwise undefined
export function getProductImage(brand: string, model: string) {
  return modelImages[model.trim().toLowerCase()] ?? brandImages[brand.trim().toLowerCase()];
}

// Image for the home page (Cloudinary CDN)
export const HOME_IMAGE = "https://res.cloudinary.com/y4hzwztg/image/upload/v1795022361/pexels-karola-g-5632382.jpg";