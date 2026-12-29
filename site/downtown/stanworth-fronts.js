// June 2026 Stanworth views show pale, warm siding and dark trim on
// these five blocks. Select the frontages by their mapped identifiers.
//  1020038636  St02 east, left / St03 west, right: the large block north of the south run
//  1020038612  St04 north, right: the 11.8 m (three storey) block east of the east run
//  1020038627  St05 north, left: the block west of the run, ahead of the camera
//  1020038624  St06 south, right and St06 north, left: the block west of the run
//  1020038605  St06 north, right: the block east of the run
// Colours are visual estimates, not measured. Every other footprint returns
// null, including the houses whose `red` comes from the RNG, which were not
// confirmed, and the unverified pavilion footprint.
export const STANWORTH_SIDING=0xf0e9da; // pale warm off-white clapboard
export const STANWORTH_SASH=0x2c2521;   // dark brown, nearly black trim
export const STANWORTH_FRONTS=Object.freeze([1020038636,1020038612,1020038627,1020038624,1020038605]);

export function stanworthMaterial(id){
 return STANWORTH_FRONTS.includes(id)?{key:'siding',color:STANWORTH_SIDING,sash:STANWORTH_SASH}:null
}
