import type { HistoricalScene } from './types';

export const HISTORICAL_SCENES: HistoricalScene[] = [
  {
    id: 'ancient-rome',
    name: 'Ancient Rome Colosseum',
    imageUrl: 'https://picsum.photos/seed/rome/800/600',
    prompt: 'Create a photorealistic image of the Colosseum in Ancient Rome. A person is standing in the foreground, dressed as a Roman gladiator. Use the face from the provided image for this person. The final image should have lighting, film grain, and textures that make it look like an authentic ancient scene.',
  },
  {
    id: 'renaissance',
    name: 'Renaissance Portrait',
    imageUrl: 'https://picsum.photos/seed/renaissance/800/600',
    prompt: 'Generate an image in the style of a Renaissance oil painting by a master like Leonardo da Vinci. The subject of the portrait is a nobleman or noblewoman. Use the face from the provided image for this subject. The clothing, lighting, and brush strokes should be appropriate for the era.',
  },
  {
    id: 'victorian-era',
    name: 'Victorian England Street',
    imageUrl: 'https://picsum.photos/seed/victorian/800/600',
    prompt: 'Create an image of a bustling street scene in Victorian-era London. A person is featured prominently. Use the face from the provided image for this person. The final image should have a sepia tone, appropriate period clothing, and the look of a vintage photograph from the late 1800s.',
  },
  {
    id: 'roaring-twenties',
    name: 'Roaring Twenties Party',
    imageUrl: 'https://picsum.photos/seed/twenties/800/600',
    prompt: 'Generate an image of a lively Roaring Twenties jazz club party. The main subject is a person dressed as a flapper or a dapper gentleman. Use the face from the provided image for this subject. The image should look like a vintage black and white photograph from the 1920s.',
  },
  {
    id: 'moon-landing',
    name: '1969 Moon Landing',
    imageUrl: 'https://picsum.photos/seed/moon/800/600',
    prompt: 'Create an image of an astronaut standing on the moon during the 1969 Apollo landing. Use the face from the provided image for the astronaut, visible inside the helmet. The image quality should match the grainy television footage of the era, with the Earth visible in the background.',
  },
  {
    id: 'wild-west',
    name: 'Wild West Saloon',
    imageUrl: 'https://picsum.photos/seed/west/800/600',
    prompt: 'Generate an image of a classic Wild West saloon. A cowboy or cowgirl is the central figure. Use the face from the provided image for this figure. The atmosphere should be dusty, with wooden textures, dim lighting, and the appearance of an authentic daguerreotype photograph.',
  },
];