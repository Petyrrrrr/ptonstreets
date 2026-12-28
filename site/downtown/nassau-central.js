// North side of Nassau, Witherspoon to the west side of Moore. For the
// dated references and position estimates see evidence/nassau-central.md.
import {centralBuildings} from './nassau-central-buildings.js';
import {lowerPyne} from './nassau-pyne.js';
import {dohmBlock} from './nassau-dohm.js';
import {gardenBlock} from './nassau-garden.js';
import {methodistChurch} from './nassau-methodist.js';
import {pharmacyBlock} from './nassau-pharmacy.js';
import {mooreBlock} from './nassau-moore.js';
import {sideStreets} from './nassau-side-streets.js';
import {witherspoonWest} from './witherspoon-west.js';
import {griggs} from './griggs.js';
import {artsCouncil} from './arts-council.js';

export function nassauCentral(h){
 const g=centralBuildings(h);
 lowerPyne(g);
 dohmBlock(g);
 gardenBlock(g);
 methodistChurch(g);
 pharmacyBlock(g);
 mooreBlock(g);
 sideStreets(g);
 witherspoonWest(g);
 griggs(g);
 artsCouncil(g);
 g.finish()
}
