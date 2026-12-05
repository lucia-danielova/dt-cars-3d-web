/**
 * Konfigurácia 3D modelu a prevádzky D&T CARS s.r.o.
 *
 * AKO PREPOJIŤ VLASTNÝ .GLB / .GLTF MODEL:
 * 1. Najjednoduchší spôsob: nakopírujte váš súbor (napr. car.glb) do priečinka `assets/`
 *    alebo `assets/models/` — server ho automaticky nájde bez úpravy kódu.
 * 2. Manuálne prepojenie (napr. na statickom hostingu bez Node.js): nastavte cestu nižšie,
 *    napr. `customModelUrl: './assets/moje-auto.glb'`.
 */
export const MODEL_CONFIG = {
  customModelUrl: '',
  targetCarLength: 4.5,
  autoDetectEndpoint: './api/model-info',
  // Názvy uzlov/meshov v externom .glb modeli pre automatické animácie otvárania
  partNamePatterns: {
    hood: /hood|bonnet|kapota|front_lid/i,
    doorLeft: /door.*(fl|front_left|left|l\b)|dvere.*lav|lave_dvere/i,
    doorRight: /door.*(fr|front_right|right|r\b)|dvere.*prav|prave_dvere/i,
    wheels: /wheel|tire|tyre|rim|koleso|disk|pneu/i,
    brakes: /brake|caliper|rotor|disc|brzd|kotuc/i,
    lights: /light|lamp|headlight|taillight|svetl|bumper|naraznik|windshield|glass|sklo/i,
    exhaust: /exhaust|muffler|pipe|vyfuk|diffuser|axle|naprava|podvozok|chassis/i
  }
};

export const VEHICLE_TYPES = {
  car: {
    id: 'car',
    label: 'Osobný automobil',
    shortLabel: 'Osobné auto',
    multiplier: 1.0,
    note: 'Štandardná sadzba pre hatchback, sedan a kombi.'
  },
  suv: {
    id: 'suv',
    label: 'SUV / Dodávka',
    shortLabel: 'SUV / Dodávka',
    multiplier: 1.25,
    note: 'Upravená sadzba (+25 %) pre väčšie kolesá, nápravy a náročnejší servis.'
  }
};
