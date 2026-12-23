// URLs observed loading on the VK LIGHTS homepage during Stage 1.
// Category labels are verified from image alt text; showcase models from page text.
// These four hero URLs were verified against their rendered slider labels.
const upload = 'https://ledwell.in/wp-content/uploads'

export const vkAssets = {
  heroBanners: {
    spotOn: `${upload}/2024/06/6-1920.webp`,
    ibro: `${upload}/2024/04/herobanneribro.webp`,
    scapeLight: `${upload}/2024/04/herobanneroutdoor.webp`,
    orchid: `${upload}/2024/06/1-1920.webp`,
  },
  categories: {
    cobLight: [
      { name: 'COB General Lights', slug: 'cob-general-lights', src: `${upload}/2024/05/cat_cobgeneral-750x750.webp` },
      { name: 'COB Wall Washer', slug: 'cob-wall-washer', src: `${upload}/2024/05/cat_cobwallwasher-750x750.webp` },
      { name: 'COB Water Resistant Lights', slug: 'cob-water-resistant-lights', src: `${upload}/2024/05/cat_cobip65-750x750.webp` },
      { name: 'Laser Lights', slug: 'laser-lights', src: `${upload}/2024/05/cat_coblaser2-750x750.webp` },
      { name: 'Spot Lights', slug: 'spot-lights', src: `${upload}/2024/05/cat_cobspotlight-750x750.webp` },
    ],
    generalLights: [
      { name: 'Back Lights', slug: 'back-lights', src: `${upload}/2024/05/cat_gn_backlight-750x750.webp` },
      { name: 'Down Lights', slug: 'down-lights', src: `${upload}/2024/05/cat_gn_downlight-750x750.webp` },
      { name: 'Panel Lights', slug: 'panel-lights', src: `${upload}/2024/05/cat_gn_panellight-750x750.webp` },
    ],
    hangingLights: [
      { name: 'Hanging Lights', slug: 'hanging-lights', src: `${upload}/2024/05/cat_hanging-750x750.webp` },
    ],
    outdoorLights: [
      { name: 'Base Light', slug: 'base-light', src: `${upload}/2024/05/cat_outdoor_basl-750x750.webp` },
      { name: 'Bollard Gate Light', slug: 'bollard-gate-light', src: `${upload}/2024/05/cat_outdoor_gl-750x750.webp` },
      { name: 'Ceiling Light', slug: 'ceiling-light', src: `${upload}/2024/05/cat_outdoor_cl-750x750.webp` },
      { name: 'Foot Lights', slug: 'foot-lights', src: `${upload}/2024/05/cat_outdoor_fl-750x750.webp` },
      { name: 'Wall Lights', slug: 'wall-lights', src: `${upload}/2024/05/cat_outdoor_wl-750x750.webp` },
    ],
    premiumMirrorLights: [
      { name: 'LED Batten', slug: 'led-batten', src: `${upload}/2024/05/cat_batn-750x750.webp` },
      { name: 'Premium Wall Lights', slug: 'premium-wall-lights', src: `${upload}/2024/05/cat_pmirl-750x750.webp` },
    ],
    profiles: [
      { name: 'Accessories', slug: 'accessories', src: `${upload}/2024/06/Prof_CAT-1-750x750.webp` },
      { name: 'Aluminium Profile', slug: 'aluminium-profile', src: `${upload}/2024/06/Prof_CAT-3-750x750.webp` },
      { name: 'Architectural Profile', slug: 'architectural-profile', src: `${upload}/2024/06/Prof_CAT-4-750x750.webp` },
      { name: 'Black Profile', slug: 'black-profile', src: `${upload}/2024/06/Prof_CAT-2-750x750.webp` },
    ],
    stripLightsAndAccessories: [
      { name: 'Controllers and Amplifiers', slug: 'controllers-and-amplifiers', src: `${upload}/2024/06/Strip_Cat-2-750x750.webp` },
      { name: 'Rope Lights', slug: 'rope-lights-2', src: `${upload}/2024/06/Strip_Cat-7-750x750.webp` },
      { name: 'Sensor', slug: 'sensor', src: `${upload}/2024/06/Strip_Cat-6-750x750.webp` },
      { name: 'SMPS Drivers', slug: 'smps-drivers', src: `${upload}/2024/06/Strip_Cat-4-750x750.webp` },
      { name: 'Strip Lights', slug: 'strip-lights', src: `${upload}/2024/06/Strip_CAT-750x750.webp` },
    ],
    surfaceLights: [
      { name: 'Surface Down Lights', slug: 'surface-down-lights', src: `${upload}/2025/05/3-16-750x750.webp` },
      { name: 'Surface Spot Lights', slug: 'surface-spot-lights', src: `${upload}/2024/06/surface_cat-2-750x750.webp` },
      { name: 'Surface Wall Lights', slug: 'surface-wall-lights', src: `${upload}/2024/06/surface_cat-1-750x750.webp` },
    ],
    trackLights: [
      { name: 'Track Accessories', slug: 'track-accessories', src: `${upload}/2024/06/Track_Cat-2-750x750.webp` },
      { name: 'Track Spot Lights', slug: 'track-spot-lights', src: `${upload}/2024/06/Track_Cat-1-750x750.webp` },
    ],
    nxtSeries: [
      { name: 'NXT', slug: 'nxt', src: `${upload}/2024/06/nxtcat-750x750.jpg` },
    ],
  },
  productPhotographs: {
    bestInClass: [
      { model: 'vk-SL-622', src: `${upload}/2024/06/hsp-622.webp` },
      { model: 'vk-SL-618', src: `${upload}/2024/06/hsp-618.webp` },
      { model: 'vk-WL-456', src: `${upload}/2024/06/hsp-456.webp` },
      { model: 'vk-BL-410', src: `${upload}/2024/06/hsp-410.webp` },
      { model: 'vk-WW-475', src: `${upload}/2024/06/hsp-475.webp` },
    ],
  },
  featuredCarousel: {
    upDownLight: null,
  },
  aboutLightingImage: `${upload}/2024/04/section2bg1.jpg`,
  smartLighting: `${upload}/2024/04/bgimagehome123.webp`,
  architecturalShowcase: {
    exterior: '/images/showcase/mediterranean-villa-twilight.jpg',
    exteriorAlt: 'Modern curved Mediterranean stucco villa with arched glass windows, terracotta accents, reflective courtyard pool, bronze wall sconces, recessed loggia downlights, step lights, and linear wall washer at twilight',
  },
  nxtBanner: null,
  promotionalBanners: {
    may2025Image: `${upload}/2025/05/3-16-750x750.webp`,
  },
}

