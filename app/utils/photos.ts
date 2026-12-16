export interface Photo {
  alt: string;
  author: string;
  licence: string;
  licenceUrl: string;
  source: string;
}

const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const LICENCES = 'https://creativecommons.org/licenses';

export const PHOTOS: Record<string, Photo> = {
  'jordan-desert-and-petra': {
    alt: 'A jeep crossing the pink sand of Wadi Rum below a long cliff',
    author: 'Berthold Werner',
    licence: 'CC BY-SA 3.0',
    licenceUrl: `${LICENCES}/by-sa/3.0`,
    source: `${COMMONS}Wadi_Rum_BW_16.JPG`,
  },
  'iceland-northern-lights': {
    alt: 'Green northern lights above a small white church in Iceland',
    author: 'AstroAnthony',
    licence: 'CC BY 4.0',
    licenceUrl: `${LICENCES}/by/4.0`,
    source: `${COMMONS}Church_of_light.jpg`,
  },
  'dubai-and-abu-dhabi': {
    alt: 'The Dubai skyline and the Burj Khalifa at dusk, seen across the water',
    author: 'Sergei Gussev',
    licence: 'CC BY 2.0',
    licenceUrl: `${LICENCES}/by/2.0`,
    source: `${COMMONS}Burj_Khalifa_Night_View_01.jpg`,
  },
  'greece-meteora-and-the-islands': {
    alt: 'A monastery among the rock towers of Meteora under a cloudy sky',
    author: 'Stathis floros',
    licence: 'CC BY-SA 4.0',
    licenceUrl: `${LICENCES}/by-sa/4.0`,
    source: `${COMMONS}Meteora%27s_monastery_2.jpg`,
  },
  'japan-kyoto-and-tokyo': {
    alt: 'A path through the orange gates of the Fushimi Inari shrine in Kyoto',
    author: 'Basile Morin',
    licence: 'CC BY-SA 4.0',
    licenceUrl: `${LICENCES}/by-sa/4.0`,
    source: `${COMMONS}Torii_path_with_lantern_at_Fushimi_Inari_Taisha_Shrine,_Kyoto,_Japan.jpg`,
  },
  'peru-machu-picchu': {
    alt: 'The stone terraces of Machu Picchu with Huayna Picchu behind them',
    author: 'Diego Delso',
    licence: 'CC BY-SA 4.0',
    licenceUrl: `${LICENCES}/by-sa/4.0`,
    source: `${COMMONS}Machu_Picchu,_Per%C3%BA,_2015-07-30,_DD_47.JPG`,
  },
};
