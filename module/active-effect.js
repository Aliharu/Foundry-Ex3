import { getNumberFormula } from "./utils/utils.js";

export default class ExaltedActiveEffect extends ActiveEffect {
    static applyChange(targetDoc, change, options={}) {
        if (change.value) {
            change.value = getNumberFormula(change.value, targetDoc, change);
        }
        return super.applyChange(targetDoc, change, options);
    }
}