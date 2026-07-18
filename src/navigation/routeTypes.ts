import {Venue} from '../domain/catalogue';

export type RootStack = {
  EmberPrelude: undefined;
  AuroraPassage: undefined;
  HarbourOrbit: {active?: OrbitKey; selectedVenueId?: string} | undefined;
  CoveLedger: {venue: Venue};
};

export type OrbitKey = 'TideWelcome' | 'QuayDirectory' | 'ConstellationAtlas' | 'GalleyMarket' | 'BerthKeeper' | 'LumenCabin';
