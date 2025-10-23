import placeholderData from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

// Explicitly type the imported data to match the structure of your JSON file
const data: { placeholderImages: ImagePlaceholder[] } = placeholderData;

export const placeholderImages: ImagePlaceholder[] = data.placeholderImages;

export const getPlaceholderImage = (id: string): ImagePlaceholder | undefined => {
  return placeholderImages.find(img => img.id === id);
};
