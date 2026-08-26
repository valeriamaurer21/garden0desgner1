export type PlantCategory =
  | 'herbaceous-perennials'
  | 'ornamental-grasses'
  | 'vines'
  | 'woody-shrubs'
  | 'evergreen-shrubs'
  | 'ornamental-trees'
  | 'shade-trees'
  | 'evergreen-trees';

export type PlantIconType =
  | 'flower'
  | 'grass'
  | 'vine'
  | 'shrub'
  | 'evergreen-shrub'
  | 'ornamental-tree'
  | 'shade-tree'
  | 'evergreen-tree';

export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  category: PlantCategory;
  iconType: PlantIconType;
  foliage: string;
  bloom?: string;
  description: string;
  altText: string;
  image?: string;
}

export const CATEGORIES: { id: PlantCategory; label: string }[] = [
  { id: 'herbaceous-perennials', label: 'Herbaceous & Woody Perennials' },
  { id: 'ornamental-grasses', label: 'Ornamental Grasses' },
  { id: 'vines', label: 'Vines' },
  { id: 'woody-shrubs', label: 'Woody Shrubs' },
  { id: 'evergreen-shrubs', label: 'Evergreen Shrubs' },
  { id: 'ornamental-trees', label: 'Ornamental Trees' },
  { id: 'shade-trees', label: 'Shade Trees' },
  { id: 'evergreen-trees', label: 'Evergreen Trees' },
];

export const PLANTS: Plant[] = [
  // Herbaceous & Woody Perennials
  { id: 'alpine-aster', name: 'Alpine Aster', scientificName: 'Symphyotrichum alpinum', category: 'herbaceous-perennials', iconType: 'flower', foliage: '#6b9b5e', bloom: '#5b8fc7', description: 'description goes here', altText: 'replace with alt text' },

  // Ornamental Grasses
  { id: 'indian-ricegrass', name: 'Indian Rice Grass', scientificName: 'Achnatherum hymenoides', category: 'ornamental-grasses', iconType: 'grass', foliage: '#a8b87a', description: 'description goes here', altText: 'replace with alt text', },
  { id: 'alpine-plume', name: 'Alpine Plume', scientificName: 'Echinochloa crus-galli', category: 'ornamental-grasses', iconType: 'grass', foliage: '#a8b87a', description: 'description goes here', altText: 'Alpine Plume with airy golden seed heads and green foliage', image: '/bigtooth-maple.png' },

  // Vines
  { id: 'native-hop-vine', name: 'Native Hop Vine', scientificName: 'Humulus lupulus', category: 'vines', iconType: 'vine', foliage: '#7ba05e', bloom: '#e8b820', description: 'description goes here', altText: 'replace with alt text' },

  // Woody Shrubs
  { id: 'snowberry', name: 'Snowberry', scientificName: 'Symphoricarpos albus', category: 'woody-shrubs', iconType: 'shrub', foliage: '#7a9e5e', bloom: '#e8e8e8', description: 'description goes here', altText: 'replace with alt text' },

  // Evergreen Shrubs
  { id: 'juniper', name: 'Juniper', scientificName: 'Juniperus sabina', category: 'evergreen-shrubs', iconType: 'evergreen-shrub', foliage: '#5a7a4a', description: 'description goes here', altText: 'replace with alt text' },

  // Ornamental Trees
  { id: 'serviceberry', name: 'Serviceberry', scientificName: 'Amelanchier alnifolia', category: 'ornamental-trees', iconType: 'ornamental-tree', foliage: '#7ba055', bloom: '#f5f0e8', description: 'description goes here', altText: 'replace with alt text' },

  // Shade Trees
  { id: 'bur-oak', name: 'Bur Oak', scientificName: 'Quercus macrocarpa', category: 'shade-trees', iconType: 'shade-tree', foliage: '#6f9050', description: 'description goes here', altText: 'replace with alt text' },

  // Evergreen Trees
  { id: 'bristlecone-pine', name: 'Bristlecone Pine', scientificName: 'Pinus aristata', category: 'evergreen-trees', iconType: 'evergreen-tree', foliage: '#5a8a9a', description: 'description goes here', altText: 'replace with alt text' },
];
