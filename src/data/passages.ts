import type { PassageSet } from './readingBank.ts'
import { SET_A_PASSAGES } from './readingSetA.ts'
import { SET_B_PASSAGES } from './readingSetB.ts'
import { SET_C_PASSAGES } from './readingSetC.ts'
import { SET_D_PASSAGES } from './readingSetD.ts'
import { SET_E_PASSAGES } from './readingSetE.ts'
import { SET_F_PASSAGES } from './readingSetF.ts'
import { SET_G_PASSAGES } from './readingSetG.ts'
import { SET_H_PASSAGES } from './readingSetH.ts'
import { SET_I_PASSAGES } from './readingSetI.ts'
import { SET_J_PASSAGES } from './readingSetJ.ts'
import { SET_K_PASSAGES } from './readingSetK.ts'
import type { Grade } from './types.ts'

/** Every hand-written passage across all reading sets, active or not. */
export const BUILT_IN_PASSAGES: Record<Grade, PassageSet[]> = {
  2: [...SET_A_PASSAGES[2], ...SET_B_PASSAGES[2], ...SET_C_PASSAGES[2], ...SET_D_PASSAGES[2], ...SET_E_PASSAGES[2], ...SET_F_PASSAGES[2], ...SET_G_PASSAGES[2], ...SET_H_PASSAGES[2], ...SET_I_PASSAGES[2], ...SET_J_PASSAGES[2], ...SET_K_PASSAGES[2]],
  3: [...SET_A_PASSAGES[3], ...SET_B_PASSAGES[3], ...SET_C_PASSAGES[3], ...SET_D_PASSAGES[3], ...SET_E_PASSAGES[3], ...SET_F_PASSAGES[3], ...SET_G_PASSAGES[3], ...SET_H_PASSAGES[3], ...SET_I_PASSAGES[3], ...SET_J_PASSAGES[3], ...SET_K_PASSAGES[3]],
}
