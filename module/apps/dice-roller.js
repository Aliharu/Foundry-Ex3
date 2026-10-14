import { animaTokenMagic, attackSequence } from "../utils/other-modules.js";
import { getEnritchedHTML, sortDice, toggleDisplay } from "../utils/utils.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

export default class RollForm extends HandlebarsApplicationMixin(ApplicationV2) {
    constructor(actor, options, object, data) {
        super(options);
        this.object = {};
        this.actor = actor;
        this.selects = CONFIG.exaltedthird.selects;
        this.rollableAbilities = { ...CONFIG.exaltedthird.selects.abilities };
        this.rollablePools = CONFIG.exaltedthird.npcpools;
        this.rollableAbilities['willpower'] = "Ex3.Willpower";
        this.rollablePools['willpower'] = "Ex3.Willpower";
        if (game.settings.get("exaltedthird", "gloryOverwhelming")) {
            this.rollableAbilities['fever'] = "Ex3.Fever";
            this.rollablePools['fever'] = "Ex3.Fever";
        }
        this.preMessageIds = data.preMessageIds;
        this.search = "";
        this.object.totalDice = 0;
        this.object.rollButtonTooltip = "";
        this.object.attacker = data.attacker;
        this.object.actorCombatant = data.actorCombatant ?? this._getActorCombatant();

        if (data.lastRoll) {
            this.object = foundry.utils.duplicate(this.actor.flags.exaltedthird.lastroll);
            this.object.skipDialog = true;
        }
        else if (data.rollId) {
            this.object = foundry.utils.duplicate(this.actor.system.savedRolls[data.rollId]);
            this.object.skipDialog = data.skipDialog ?? true;
            this.object.isSavedRoll = true;
        }
        else {
            this.object.isSavedRoll = false;
            this.object.skipDialog = data.skipDialog ?? true;
            this.object.crashed = false;
            this.object.dice = data.dice || 0;
            this.object.diceModifier = 0;
            this.object.penaltyModifier = 0;
            this.object.ignorePenalties = 0;
            this.object.successes = data.successModifier || 0;
            this.object.successModifier = data.successModifier || 0;
            this.object.craftType = data.craftType || 'basic';
            this.object.socialType = 'persuade';
            this.object.craftRating = data.craftRating || 0;
            this.object.rollType = data.rollType;
            this.object.targetStat = 'defense';
            this.object.defenseType = 'parry';
            this.object.unblockableAttack = false;
            this.object.undodgeableAttack = false;
            this.object.parryUnblockable = false;
            this.object.dodgeUndodgable = false;
            this.object.specialty = '';
            this.object.rollAccuracyOnce = false;
            this.object.attackType = data.attackType || 'withering';

            this.object.cost = {
                motes: 0,
                peripheralMotes: 0,
                personalMotes: 0,
                penumbra: 0,
                muteMotes: 0,
                willpower: 0,
                initiative: 0,
                anima: 0,
                healthbashing: 0,
                healthlethal: 0,
                healthaggravated: 0,
                grappleControl: 0,
                silverxp: 0,
                goldxp: this.object.craftType === 'superior' ? 10 : 0,
                whitexp: this.object.craftType === 'legendary' ? 10 : 0,
                aura: "",
                momentum: 0,
                limit: 0,
            };
            this.object.restore = {
                motes: 0,
                willpower: 0,
                capBreakingWillpower: 0,
                health: 0,
                initiative: 0,
                grappleControl: 0,
                silverxp: 0,
                goldxp: 0,
                whitexp: 0,
                xp: 0,
                limit: 0,
            };
            this.object.steal = {
                motes: {
                    max: 0,
                    gained: 0,
                },
                personalMotes: {
                    max: 0,
                    gained: 0,
                },
                peripheralMotes: {
                    max: 0,
                    gained: 0,
                },
                willpower: {
                    max: 0,
                    gained: 0,
                },
                health: {
                    max: 0,
                    gained: 0,
                },
                initiative: {
                    max: 0,
                    gained: 0,
                },
            };
            this.object.subtract = {
                motes: 0,
                personalMotes: 0,
                peripheralMotes: 0,
                willpower: 0,
                initiative: 0,
            };
            this.object.restoreOnTarget = {
                motes: 0,
                willpower: 0,
                initiative: 0,
            };
            this.object.targetDoesntResetOnslaught = false;
            this.object.showPool = !this._isAttackRoll();
            this.object.showWithering = this.object.attackType === 'withering' || this.object.rollType === 'damage';
            this.object.hasDifficulty = ['ability', 'command', 'grappleControl', 'readIntentions', 'social', 'craft', 'rout', 'craftAbilityRoll', 'martialArt', 'rush', 'disengage', 'prophecy', 'steady', 'simpleCraft', 'sailStratagem', 'working'].includes(data.rollType);
            this.object.hasIntervals = ['craft', 'prophecy', 'working',].includes(data.rollType);
            this.object.validOpposingRollType = ['ability', 'grappleControl', 'rush', 'disengage', 'sailStratagem'].includes(data.rollType);
            this.object.validTargetRollType = this._isAttackRoll() || this.object.validOpposingRollType || (['social', 'readIntentions'].includes(data.rollType));
            this.object.stunt = "none";
            this.object.goalNumber = data.goalNumber || 0;
            this.object.woundPenalty = this.object.rollType === 'base' ? false : true;
            this.object.intervals = data.intervals || 0;
            this.object.difficulty = data.difficulty || 0;
            this.object.opposingDiceRoll = null;
            this.object.opposingDiceDisplay = null;
            this.object.opposingDiceTotal = 0;
            this.object.resolve = 0;
            this.object.guile = 0;
            this.object.attackEffectPreset = data.attackEffectPreset || 'none';
            this.object.attackEffect = data.attackEffect || '';
            this.object.weaponAccuracy = 0;
            this.object.weaponDamage = 0;
            this.object.weapon = null;
            this.object.charmDiceAdded = 0;
            this.object.triggerSelfDefensePenalty = 0;
            this.object.triggerTargetDefensePenalty = 0;
            this.object.onslaughtAddition = 1;
            this.object.magicOnslaughtAddition = 0;

            this.object.triggerKnockdown = false;
            this.object.triggerFullDefense = false;
            this.object.macroMessages = '';

            this.object.overwhelming = data.overwhelming || 0;
            this.object.soak = 0;
            this.object.shieldInitiative = 0;
            this.object.armoredSoak = 0;
            this.object.naturalSoak = 0;
            this.object.defense = 0;
            this.object.hardness = 0;
            this.object.characterInitiative = 0;
            this.object.gambitDifficulty = 0;
            this.object.reduceGambitCost = 0;
            this.object.maxCraftXP = 5;
            this.object.craftProjectId = data.craftProjectId || '';
            this.object.standardCraftProjectId = data.standardCraftProjectId || "";
            this.object.addedCharmsDropdown = this.object.rollType === 'useOpposingCharms';

            this.object.gambit = 'none';
            this.object.weaponTags = {};

            this.object.weaponType = data.weaponType || 'melee';
            this.object.range = 'close';

            this.object.isFlurry = false;
            this.object.isClash = false;
            this.object.unexpectedAttack = false;
            this.object.armorPenalty = (this.object.rollType === 'rush' || this.object.rollType === 'disengage');
            this.object.willpower = false;
            this.object.willpowerTest = "no";

            this.object.supportedIntimacy = 0;
            this.object.opposedIntimacy = 0;
            this.object.applyAppearance = false;
            this.object.appearanceBonus = 0;

            this.object.doubleSuccess = 10;
            this.object.rerollFailed = false;
            this.object.rollTwice = false;
            this.object.rollTwiceLowest = false;
            this.object.targetNumber = 7;
            this.object.rerollNumber = 0;
            this.object.rerollNumberDescending = 0;
            this.object.rerollSuccesses = 0;
            this.object.attackSuccesses = 0;
            this.object.damageSuccesses = 0;
            this.object.doubleThresholdSuccesses = false;
            this.object.doubleSuccesses = false;
            this.object.triggerMessages = [];

            this.object.reroll = {
                one: { status: false, number: 1, cap: 0 },
                two: { status: false, number: 2, cap: 0 },
                three: { status: false, number: 3, cap: 0 },
                four: { status: false, number: 4, cap: 0 },
                five: { status: false, number: 5, cap: 0 },
                six: { status: false, number: 6, cap: 0 },
                seven: { status: false, number: 7, cap: 0 },
                eight: { status: false, number: 8, cap: 0 },
                nine: { status: false, number: 9, cap: 0 },
                ten: { status: false, number: 10, cap: 0 },
            }

            this.object.roll = null;
            this.object.diceDisplay = null;
            this.object.diceRollTotal = null;

            this.object.unusedDiceRoll = null;
            this.object.unusedDiceRollDisplay = null;
            this.object.unusedDiceRollTotal = null;

            this.object.damageDiceRollResults = null;
            this.object.unusedDamageDiceRollResults = null;

            this.object.triggerRolls = [];

            this.object.damage = {
                damageDice: data.damage || 0,
                damageSuccessModifier: data.damageSuccessModifier || 0,
                doubleSuccess: data.doubleSuccess || ((this.object.attackType === 'decisive' || this.actor?.system?.battlegroup) ? 11 : 10),
                targetNumber: data.targetNumber || 7,
                postSoakDamage: 0,
                reroll: {
                    one: { status: false, number: 1, cap: 0 },
                    two: { status: false, number: 2, cap: 0 },
                    three: { status: false, number: 3, cap: 0 },
                    four: { status: false, number: 4, cap: 0 },
                    five: { status: false, number: 5, cap: 0 },
                    six: { status: false, number: 6, cap: 0 },
                    seven: { status: false, number: 7, cap: 0 },
                    eight: { status: false, number: 8, cap: 0 },
                    nine: { status: false, number: 9, cap: 0 },
                    ten: { status: false, number: 10, cap: 0 },
                },
                triggerOnTens: 'none',
                triggerTensCap: 0,
                type: 'lethal',
                threshholdToDamage: false,
                cappedThreshholdToDamage: 0,
                resetInit: true,
                maxAttackInitiativeGain: null,
                maxInitiativeGain: null,
                capDamageSuccesses: null,
                doubleRolledDamage: false,
                doublePreRolledDamage: false,
                halfPostSoakDamage: false,
                ignoreSoak: 0,
                ignoreHardness: 0,
                gainInitiative: !this.actor?.system?.battlegroup,
                multiTargetMinimumInitiative: 0,
                rerollFailed: false,
                rollTwice: false,
                rollTwiceLowest: false,
                rerollNumber: 0,
                rerollNumberDescending: 0,
                rerollSuccesses: 0,
                decisiveDamageType: 'initiative',
                decisiveDamageCalculation: 'evenSplit',
                diceToSuccesses: 0,
                doubleThresholdSuccesses: false,
                attackDealsDamage: true,
                crashBonus: this.actor ? this.actor.system.crashbonus.value : 5,
                stuntToDamage: false,
            };
            this.object.baseInitiativeModifier = 0;
            this.object.poison = null;
            this.object.settings = {
                doubleSucccessCaps: {
                    sevens: 0,
                    eights: 0,
                    nines: 0,
                    tens: 0
                },
                excludeOnesFromRerolls: false,
                triggerOnOnes: 'none',
                alsoTriggerTwos: false,
                triggerOnesCap: 0,
                triggerOnTens: 'none',
                alsoTriggerNines: false,
                triggerTensCap: 0,
                ignoreLegendarySize: false,
                doubleThresholdSuccessCap: 0,
                damage: {
                    doubleSucccessCaps: {
                        sevens: 0,
                        eights: 0,
                        nines: 0,
                        tens: 0
                    },
                    excludeOnesFromRerolls: false,
                    triggerOnTens: 'none',
                    alsoTriggerNines: false,
                    triggerTensCap: 0,
                    triggerOnOnes: '',
                    alsoTriggerTwos: false,
                    triggerOnesCap: 0,
                    doubleThresholdSuccessCap: 0,
                }
            }
            this.object.activateAura = '';
            this.object.addStatuses = [];
            this.object.addSelfStatuses = [];
            this.object.addOppose = {
                addedBonus: {
                    dice: 0,
                    successes: 0,
                    defense: 0,
                    soak: 0,
                    guile: 0,
                    resolve: 0,
                    hardness: 0,
                    damage: 0,
                },
                manualBonus: {
                    dice: 0,
                    successes: 0,
                    defense: 0,
                    soak: 0,
                    guile: 0,
                    resolve: 0,
                    hardness: 0,
                    damage: 0,
                }
            };
            this.object.craft = {
                divineInsperationTechnique: false,
                holisticMiracleUnderstanding: false,
            };
            this.object.specificCharms = {
                divineInsperationTechnique: false,
                holisticMiracleUnderstanding: false,
                risingSunSlash: false,
                firstMovementoftheDemiurge: false,
            }
            this.object.effectsOnSpecificDice = [];
            this.object.modifierUpdates = [];
            this.object.spell = "";
            this.object.shipTrait = "maneuverability";
            this.object.excellencyBonus = "";
            if (this.object.rollType !== 'base') {
                this.object.characterType = this.actor.type;

                if (this.actor.type === 'character') {
                    if (this._isAttackRoll()) {
                        this.object.attribute = this.actor.system.settings.rollsettings['attacks'].attribute;
                        this.object.ability = this.actor.system.settings.rollsettings['attacks'].ability;
                    }
                    else if (this.object.rollType === 'working') {
                        this.object.attribute = this.actor.system.settings.rollsettings['sorcery'].attribute;
                        this.object.ability = this.actor.system.settings.rollsettings['sorcery'].ability;
                    }
                    else if (this.actor.system.settings.rollsettings[this.object.rollType.toLowerCase()]) {
                        this.object.attribute = this.actor.system.settings.rollsettings[this.object.rollType.toLowerCase()].attribute;
                        this.object.ability = this.actor.system.settings.rollsettings[this.object.rollType.toLowerCase()].ability;
                    }
                    else {
                        this.object.attribute = data.attribute || this._getHighestAttribute(this.actor.system.attributes);
                        this.object.ability = data.ability || "archery";
                    }
                    if (this.object.rollType === 'ability' && this.object.ability === 'craft') {
                        this.object.diceModifier += this.actor.system.settings.rollsettings['craft'].bonus;
                    }
                    this.object.customabilities = this.actor.customabilities;
                    if (this.object.customabilities.some(ma => ma._id === this.object.ability && ma.system.abilitytype === 'martialart')) {
                        this.object.attribute = this.actor.system.abilities['martialarts'].prefattribute;
                    }
                    if (this.object.customabilities.some(craft => craft._id === this.object.ability && craft.system.abilitytype === 'craft')) {
                        this.object.attribute = this.actor.system.abilities['craft'].prefattribute;
                    }
                    if (this.object.customabilities.some(craft => craft._id === this.object.ability && craft.system.attribute !== 'default')) {
                        this.object.attribute = this.object.customabilities.find(craft => craft._id === this.object.ability).system.attribute;
                    }
                    this.object.appearance = this.actor.system.attributes.appearance.value;
                }
                if (this._isAttackRoll()) {
                    this.object.diceModifier += this.actor.system.settings.rollsettings['attacks'].bonus;
                    if (this.actor.system.settings.attackrollsettings[this.object.attackType]) {
                        this.object.diceModifier += this.actor.system.settings.attackrollsettings[this.object.attackType].bonus;
                        this.object.damage.damageDice += this.actor.system.settings.attackrollsettings[this.object.attackType].damage;
                        this.object.overwhelming += (this.actor.system.settings.attackrollsettings[this.object.attackType]?.overwhelming || 0);
                    }
                }
                else if (this.actor.system.settings.rollsettings[this.object.rollType.toLowerCase()]) {
                    this.object.diceModifier += this.actor.system.settings.rollsettings[this.object.rollType.toLowerCase()].bonus;
                }

                if (this.object.rollType === 'disengage' && game.settings.get("exaltedthird", "disengageCost")) {
                    this.object.cost.initiative += 2;
                }

                if (this.actor.system.settings.rollStunts && this.object.ability !== 'fever') {
                    this.object.stunt = "one";
                }

                if (this.actor.type === "npc") {
                    this.object.actions = this.actor.actions;
                    this.object.pool = data.pool || "command";
                    this.object.appearance = this.actor.system.appearance.value;
                }
                if (data.weapon) {
                    this.object.weaponTags = data.weapon.traits?.weapontags?.selected || {};
                    this.object.damage.resetInit = data.weapon.resetinitiative;
                    this.object.rollAccuracyOnce = data.weapon.rollaccuracyonce;
                    this.object.poison = data.weapon.poison;
                    this.object.targetStat = data.weapon.targetstat;
                    this.object.weapon = data.weapon;
                    if (this.actor.type === 'character') {
                        this.object.attribute = data.weapon.attribute;
                        this.object.ability = data.weapon.ability;
                    }
                    if (this.object.attackType === 'withering' || this.actor.type === "npc" || (!data.weapon.ability && !data.weapon.attribute)) {
                        this.object.diceModifier += data.weapon.witheringaccuracy || 0;
                        this.object.baseAccuracy = data.weapon.witheringaccuracy || 0;
                        this.object.weaponAccuracy = data.weapon.witheringaccuracy || 0;
                        this.object.weaponDamage = data.weapon.witheringdamage || 0;
                        if (this.object.attackType === 'withering') {
                            this.object.damage.damageDice += data.weapon.witheringdamage || 0;
                        }
                    }
                    if (!this.object.showWithering && data.weapon.decisivedamagetype === 'static') {
                        this.object.damage.damageDice += data.weapon.staticdamage;
                        this.object.damage.decisiveDamageType = 'static';
                    }
                    if (this.object.weaponTags["bashing"] && !this.object.weaponTags["lethal"]) {
                        this.object.damage.type = 'bashing';
                    }
                    if (this.object.weaponTags['aggravated']) {
                        this.object.damage.type = 'aggravated';
                    }
                    if (this.object.weaponTags["improvised"]) {
                        this.object.cost.initiative += 1;
                    }
                    if (this.object.weaponTags["unblockable"]) {
                        this.object.unblockableAttack = true;
                    }
                    if (this.object.weaponTags["undodgeable"]) {
                        this.object.undodgeableAttack = true;
                    }
                    this.object.overwhelming += (data.weapon.overwhelming || 0);
                    this.object.weaponType = data.weapon.weapontype || "melee";
                    this.object.range = this.object.weaponType === 'melee' ? 'close' : 'short';
                    this.object.attackEffectPreset = data.weapon.attackeffectpreset || "none";
                    this.object.attackEffect = data.weapon.attackeffect || "";
                    this.object.weaponMacro = data.weapon.attackmacro || "";
                }
                this.object.difficultyString = 'Ex3.Difficulty';
                if (this.object.rollType === 'readIntentions') {
                    this.object.difficultyString = 'Ex3.Guile';
                }
                if (this.object.rollType === 'social') {
                    this.object.difficultyString = 'Ex3.Resolve';
                }

                if (data.initiativeCost) {
                    this.object.cost.initiative += data.initiativeCost;
                }
                if (this.object.rollType === 'craft') {
                    if (!this.object.intervals) {
                        this.object.intervals = 1;
                    }
                    this.object.finished = false;
                    this.object.objectivesCompleted = 0;
                    this._getCraftDifficulty();
                }
                this.object.finesse = 1;
                this.object.ambition = 5;

                if (this.object.rollType === 'working') {
                    this.object.intervals = 5;
                    this.object.goalNumber = 5;
                    this.object.difficulty = 1;
                }
                if (this.object.rollType === 'prophecy') {
                    this.object.intervals = 5 + data.bonusIntervals;
                    this.object.goalNumber = data.prophecyAmbition * 5;
                    this.object.difficulty = 3;
                }
                if (this.object.rollType === 'rout') {
                    this.object.difficulty = 1;
                    if (parseInt(this.actor.system.drill.value) === 0) {
                        this.object.difficulty = 2;
                    }
                }
                if (this.object.rollType === 'command') {
                    this.object.difficulty = 1;
                }
                if (this.object.rollType === 'simpleCraft') {
                    this.object.difficulty = data.difficulty || 1;
                }
                this.object.opposeCaps = {
                    parry: this.actor.system.parry,
                    evasion: this.actor.system.evasion,
                    soak: this.actor.system.soak.cap,
                    guile: this.actor.system.parry.cap,
                    resolve: this.actor.system.resolve.cap,
                }
            }
        }
        this.object.addingCharms = false;
        this.object.showSpecialAttacks = false;
        this.object.missedAttacks = 0;
        this.object.failedDecisives = 0;
        this.object.deleteEffects = [];
        this.object.useShieldInitiative = game.settings.get("exaltedthird", "useShieldInitiative");
        this.object.bankableStunts = game.settings.get("exaltedthird", "bankableStunts");
        this.object.simplifiedCrafting = game.settings.get("exaltedthird", "simplifiedCrafting");
        this.object.useEssenceGambit = game.settings.get("exaltedthird", "useEssenceGambits");
        this.object.attributes = CONFIG.exaltedthird.attributes;
        this.object.abilities = CONFIG.exaltedthird.abilities;
        this.object.npcPools = CONFIG.exaltedthird.npcpools;
        this.object.stuntsList = {
            "none": "Ex3.NoStunt",
            "one": "Ex3.LevelOneStunt",
        };
        if (this.object.bankableStunts) {
            this.object.stuntsList['bank'] = "Ex3.BankStunt";
        } else {
            this.object.stuntsList['two'] = "Ex3.LevelTwoStunt";
            this.object.stuntsList['three'] = "Ex3.LevelThreeStunt";
        }
        this._migrateNewData(data);
        if (this.object.rollType !== 'base') {
            if (this.actor.customabilities) {
                // Add custom abilities from actor.customabilities
                for (const [id, ability] of Object.entries(this.actor.customabilities)) {
                    this.rollableAbilities[ability._id] = ability.name;
                }
            }
            if (this.actor.actions) {
                for (const [id, pool] of Object.entries(this.actor.actions)) {
                    this.rollablePools[pool._id] = pool.name;
                }
            }
            this.object.showTargets = 0;
            if (this.actor.customabilities) {
                this.object.customAbilities = this.actor.customabilities;
            }
            if (this.object.craftId) {
                this.object.ability = this.object.craftId;
            }
            if (this.object.martialArtId) {
                this.object.ability = this.object.martialArtId;
            }
            if (this.object.actionId) {
                this.object.pool = this.object.actionId;
            }
            if (this.object.accuracy) {
                this.object.diceModifier += this.object.accuracy;
                this.object.accuracy = 0;
            }
            this.object.opposingCharms = [];
            if (this.object.charmList === undefined) {
                this.object.charmList = this.object.rollType === 'useOpposingCharms' ? this.actor.defensecharms : this.actor.rollcharms;
                if (this.object.rollType !== 'useOpposingCharms') {
                    this.object.charmList = { ...this.object.charmList, ...this.actor.spells };
                }
                if (this.object.rollType !== 'useOpposingCharms') {
                    if (this.actor.merits.some(merit => Object.keys(merit.system.triggers.dicerollertriggers)?.length > 0)) {
                        this.object.charmList['merits'] = {
                            name: game.i18n.localize("Ex3.Merits"),
                            list: this.actor.items.filter(merit => merit.type === 'merit' && Object.keys(merit.system.triggers.dicerollertriggers)?.length > 0),
                            visible: true,
                            collapse: true,
                        }
                    }
                    if (this.actor.specialabilities.some(sAbility => Object.keys(sAbility.system.triggers.dicerollertriggers)?.length > 0)) {
                        this.object.charmList['specialabilities'] = {
                            name: game.i18n.localize("Ex3.SpecialAbilities"),
                            list: this.actor.items.filter(sAbility => sAbility.type === 'specialability' && Object.keys(sAbility.system.triggers.dicerollertriggers)?.length > 0),
                            visible: true,
                            collapse: true,
                        }
                    }
                    if (this.actor.gear.some(item => Object.keys(item.system.triggers.dicerollertriggers)?.length > 0)) {
                        this.object.charmList['items'] = {
                            name: game.i18n.localize("Ex3.Items"),
                            list: this.actor.items.filter(item => item.type === 'item' && Object.keys(item.system.triggers.dicerollertriggers)?.length > 0),
                            visible: true,
                            collapse: true,
                        }
                    }
                    if (this.actor.weapons.some(item => Object.keys(item.system.triggers.dicerollertriggers)?.length > 0)) {
                        this.object.charmList['weapons'] = {
                            name: game.i18n.localize("Ex3.Weapons"),
                            list: this.actor.items.filter(item => item.type === 'weapon' && Object.keys(item.system.triggers.dicerollertriggers)?.length > 0),
                            visible: true,
                            collapse: true,
                        }
                    }
                }
                for (var [ability, charmlist] of Object.entries(this.object.charmList)) {
                    charmlist.collapse = (ability !== this.object.ability && ability !== this.object.attribute);
                    for (const charm of charmlist.list) {
                        getEnritchedHTML(charm);
                    }
                }
            }
            this._updateSpecialtyList();
            if (this.actor.system.dicemodifier.value) {
                this.object.diceModifier += this.actor.system.dicemodifier.value;
            }
            if (this.actor.system.penaltymodifier.value) {
                this.object.penaltyModifier += this.actor.system.penaltymodifier.value;
            }
            let combat = game.combat;
            if (combat) {
                let combatant = this.object.actorCombatant;
                if (combatant && combatant.initiative !== null) {
                    if (!this.object.showWithering) {
                        if (this.object.damage.decisiveDamageType === 'initiative') {
                            this.object.damage.damageDice += combatant.initiative;
                        }
                    }
                    this.object.characterInitiative = combatant.initiative;
                    this.object.originalInitiative = combatant.initiative;
                }
            }
            this.object.targets = {}
            if (this.actor.token) {
                this.object.conditions = (this.actor.token && this.actor.token.actor.effects) ? this.actor.token.actor.effects : [];
            }
            else {
                this.object.conditions = this.actor.effects;
            }
            if (game.user.targets && game.user.targets.size > 0) {
                this.object.showTargets = game.user.targets.size;
                if (this._isAttackRoll() || this.object.rollType === 'social' || this.object.rollType === 'readIntentions' || this.object.validOpposingRollType) {
                    this._setUpMultitargets();
                }
                else {
                    this._setupSingleTarget(Array.from(game.user.targets)[0]);
                }
            }
            this.object.showTargetData = this.object.validTargetRollType && this.object.showTargets;
            if (this.object.conditions.some(e => e.name === 'blind')) {
                this.object.diceModifier -= 3;
            }
            if (this._isAttackRoll()) {
                if (this.object.conditions.some(e => e.statuses.has('prone'))) {
                    this.object.diceModifier -= 3;
                }
                if (this.object.conditions.some(e => e.statuses.has('flyingPenalty'))) {
                    this.object.diceModifier -= 3;
                }
                if (this.object.conditions.some(e => e.statuses.has('grappled'))) {
                    this.object.diceModifier -= 1;
                }
            }
            this.object.motePool = this.actor.system?.settings?.charmmotepool || 'peripheral';
            this.object.spells = this.actor.items.filter(item => item.type === 'spell' && item.system.cost).reduce((acc, spell) => {
                acc[spell.id] = spell.name;
                return acc;
            }, {}) ?? {};
            this.object.spells[''] = 'Ex3.None';
            if (data.rollType === 'sorcery') {
                this.object.previousSorceryMotes = this.actor.system.sorcery.motes?.value || 0;
                const activeSpell = this.actor.items.filter(item => item.type === 'spell' && item.system.cost).find(spell => spell.system.shaping);
                if (data.spell) {
                    const fullSpell = this.actor.items.get(data.spell);
                    if (!activeSpell || activeSpell.id !== data.spell) {
                        this.object.cost.willpower += parseInt(fullSpell.system.willpower);
                    }
                    this.object.spell = data.spell;
                }
                else {
                    if (activeSpell) {
                        this.object.spell = activeSpell.id;
                    }
                }
            }

            for (var [ability, charmlist] of Object.entries(this.object.charmList)) {
                for (const charm of charmlist.list.filter(charm => (charm.system.active && this._autoAddCharm(charm)) || (charm.type === 'weapon' && data.weapon?.parent?.id === charm.id))) {
                    this.addCharm(charm, false);
                }
            }

            if (game.user.targets) {
                for (const target of Array.from(game.user.targets)) {
                    for (const charm of target.actor.items.filter(item => item.system.active && item.system.autoaddtorolls === 'whenTargeted')) {
                        this.addOpposedBonus(charm);
                    }
                }
            }

            this._calculateAnimaGain();
        }
    }
    static DEFAULT_OPTIONS = {
        window: {
            title: "Dice Roller",
            resizable: true,
            controls: [
                {
                    icon: 'fa-solid fa-dice-d6',
                    label: "Save Roll",
                    action: "saveRoll",
                },
                {
                    icon: 'fa-solid fa-cog',
                    label: "Settings",
                    action: "editSettings",
                },
            ]
        },
        // position: { width: 730 },
        position: { width: 763, height: 600 },
        tag: "form",
        form: {
            handler: RollForm.myFormHandler,
            submitOnClose: false,
            submitOnChange: true,
            closeOnSubmit: false
        },
        classes: [`tree-background`],
        actions: {
            saveRoll: RollForm.saveRoll,
            editSettings: RollForm.editSettings,
            enableAddCharms: RollForm.enableAddCharms,
            triggerRemoveCharm: RollForm.triggerRemoveCharm,
            showDialog: RollForm.showDialog,
            triggerAddCharm: RollForm.triggerAddCharm,
            addSpecialAttack: RollForm.addSpecialAttack,
            removeSpecialAttack: RollForm.removeSpecialAttack,
            removeOpposingCharm: RollForm.removeOpposingCharm,
            saveProject: RollForm.saveProject,
            toggleCollapse: this.toggleCollapse,
            // switchCharmMode: RollForm.switchCharmMode,
        },
    };

    static PARTS = {
        header: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/dice-roll-header.html",
        },
        tabs: { template: 'systems/exaltedthird/templates/dialogues/tabs.html' },
        dice: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/dice-tab.html",
        },
        damage: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/damage-tab.html",
        },
        results: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/results-tab.html",
        },
        targets: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/targets-tab.html",
        },
        cost: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/cost-tab.html",
        },
        charms: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/charms-tab.html",
        },
        footer: {
            template: "systems/exaltedthird/templates/dialogues/dice-roll/dice-roll-footer.html",
        },
    };

    _configureRenderOptions(options) {
        super._configureRenderOptions(options);
        if (this.object.rollType === 'base') {
            options.parts = ['dice', 'footer'];
        }
        if (this.object.rollType === 'useOpposingCharms') {
            options.parts = ['header', 'tabs', 'dice', 'cost', 'charms', 'footer'];
            if (options.position) {
                options.position.height = 670;
            }
        }
    }

    resolve = function (value) { return value };

    get resolve() {
        return this.resolve
    }

    set resolve(value) {
        this.resolve = value;
    }

    async _prepareContext(_options) {
        if (!this.tabGroups['primary']) this.tabGroups['primary'] = 'dice';
        this.selects = CONFIG.exaltedthird.selects;
        const tabs = [];
        if (this.object.rollType !== 'damageResults') {
            tabs.push({
                id: "dice",
                group: "primary",
                label: this._isAttackRoll() ? "Ex3.Accuracy" : "Ex3.Dice",
                cssClass: this.tabGroups['primary'] === 'dice' ? 'active' : '',
            });
            if (this._isAttackRoll()) {
                tabs.push({
                    id: "damage",
                    group: "primary",
                    label: this.object.attackType === 'gambit' ? "Ex3.Initiative" : "Ex3.Damage",
                    cssClass: this.tabGroups['primary'] === 'damage' ? 'active' : '',
                });
            }
        } else {
            tabs.push({
                id: "results",
                group: "primary",
                label: "Ex3.Results",
                cssClass: this.tabGroups['primary'] === 'results' ? 'active' : '',
            });
        }
        if ((this._isAttackRoll() || this.object.hasDifficulty || this.object.showTargets) && this.object.rollType !== 'useOpposingCharms') {
            tabs.push({
                id: "targets",
                group: "primary",
                label: this.object.showTargets ? "Ex3.Targets" : "Ex3.Difficulty",
                cssClass: this.tabGroups['primary'] === 'targets' ? 'active' : '',
            });
        }
        tabs.push({
            id: "cost",
            group: "primary",
            label: "Ex3.Cost",
            cssClass: this.tabGroups['primary'] === 'cost' ? 'active' : '',
        });
        tabs.push({
            id: "charms",
            group: "primary",
            label: "Ex3.Charms",
            cssClass: this.tabGroups['primary'] === 'charms' ? 'active' : '',
        });

        const penalties = [];
        const triggers = [];
        const effectsAndTags = [];

        if (this.actor) {
            for (const condition of this.actor.allApplicableEffects()) {
                if (!condition.disabled) {
                    if (condition.statuses.has('prone')) {
                        penalties.push(
                            {
                                img: "icons/svg/falling.svg",
                                name: "Ex3.Prone",
                                summary: "-3 dice on attacks"
                            },
                        );
                    }
                    else if (condition.statuses.has('blind')) {
                        penalties.push(
                            {
                                name: "Ex3.Blind",
                                summary: "-3 dice"
                            },
                        );
                    }
                    else if (condition.statuses.has('grappled')) {
                        penalties.push(
                            {
                                img: "systems/exaltedthird/assets/icons/grab.svg",
                                name: "Ex3.Grappled",
                                summary: "-1 dice on attacks"
                            },
                        );
                    } else if (condition.statuses.has('flyingPenalty')) {
                        penalties.push(
                            {
                                img: "icons/svg/angel.svg",
                                name: "Ex3.FlyingPenalty",
                                summary: "-3 dice on attacks"
                            },
                        );
                    } else {
                        effectsAndTags.push(
                            {
                                img: condition.img,
                                name: condition.name,
                            },
                        );
                    }
                }
            }
            if (this.object.woundPenalty) {
                penalties.push(
                    {
                        name: "Ex3.WoundPenalty",
                        summary: `${this.actor.system.health.penalty * -1} Dice`
                    },
                );
            }
            if (this.object.armorPenalty) {
                let armorPenaltyDice = 0
                for (let armor of this.actor.armor) {
                    if (armor.system.equipped) {
                        armorPenaltyDice -= Math.abs(armor.system.penalty);
                    }
                }
                penalties.push(
                    {
                        name: "Ex3.ArmorPenalty",
                        summary: `${armorPenaltyDice} Dice`
                    },
                );
            }
            if (this.actor.system.mount.mounted && (this.object.rollType === 'rush' || this.object.rollType === 'disengage')) {
                effectsAndTags.push(
                    {
                        name: "Ex3.MountSpeedBonus",
                        summary: `${this.actor.system.mount.speedbonus.value} Dice`
                    },
                );
            }
            if (this.actor.system.battlegroup) {
                effectsAndTags.push({
                    name: "Ex3.CommandBonus",
                    summary: this.actor.system.commandbonus.value
                });
                if (this._isAttackRoll()) {
                    effectsAndTags.push({
                        name: "Ex3.Size",
                        summary: this.actor.system.size.value
                    });
                    effectsAndTags.push({
                        name: "Ex3.Might",
                        summary: this.actor.system.might.value
                    });
                }
            }
        }

        if (this._isAttackRoll()) {
            if (this.object.weaponTags["flame"]) {
                effectsAndTags.push({
                    name: "Ex3.Flame",
                    summary: "+2 Dice at Close Range"
                });
            }
            if (this.object.weaponTags["crossbow"]) {
                effectsAndTags.push({
                    name: "Ex3.Crossbow",
                    summary: "+2 Dice at Close Range"
                });
            }
            if (this.object.unblockableAttack) {
                effectsAndTags.push({
                    name: "Ex3.Unblockable",
                    summary: "Target cannot use parry"
                });
            }
            if (this.object.parryUnblockable) {
                effectsAndTags.push({
                    name: "Ex3.ParryUnblockable",
                    summary: "Target can parry unblockable attacks"
                });
            }
            if (this.object.undodgeableAttack) {
                effectsAndTags.push({
                    name: "Ex3.Undodgeable",
                    summary: "Target cannot use evasion"
                });
            }
            if (this.object.dodgeUndodgable) {
                effectsAndTags.push({
                    name: "Ex3.DodgeUndodgable",
                    summary: "Target can dodge undodgeable attacks"
                });
            }
            if (this.object.weaponTags["flexible"]) {
                effectsAndTags.push({
                    name: "Ex3.Flexible",
                    summary: "Ignores Full Defense bonuses."
                });
            }
            if (this.object.weaponTags["improvised"]) {
                penalties.push(
                    {
                        name: "Ex3.ImprovisedWeapon",
                        summary: "+1 Initiative Cost"
                    },
                )
            }
            if (this.object.weaponTags["bombard"]) {
                penalties.push({
                    name: "Ex3.Bombard",
                    summary: "-4 Dice vs Non-Battlegroups"
                });
            }
            if (this.object.range !== 'short' && this.object.weaponType !== 'melee' && (this.actor.type === 'npc' || this.object.attackType === 'withering')) {
                if (this._getRangedAccuracy() < 0) {
                    penalties.push({
                        name: "Ex3.Range",
                        summary: `${this._getRangedAccuracy()} dice`
                    });
                }
                if (this._getRangedAccuracy() > 0) {
                    effectsAndTags.push({
                        name: "Ex3.Range",
                        summary: `${this._getRangedAccuracy()} dice`
                    });
                }
            }
        }
        if (this.object.isFlurry) {
            penalties.push(
                {
                    img: "systems/exaltedthird/assets/icons/spinning-blades.svg",
                    name: "Ex3.Flurry",
                    summary: "-3 Dice"
                },
            )
        }

        for (const charm of this.object.addedCharms) {
            if (charm.system.triggers) {
                for (const trigger of Object.values(charm.system.triggers.dicerollertriggers)) {
                    triggers.push({
                        name: trigger.name || "No Name Trigger"
                    });
                }
            }
        }

        const baseOpposedBonuses = {
            dice: 0,
            successes: 0,
            defense: 0,
            soak: 0,
            hardness: 0,
            resolve: 0,
            guile: 0,
            damage: 0,
        }

        let staticValuePenalties = {
            parry: 0,
            evasion: 0,
        }

        if (this.object.rollType !== 'base') {
            staticValuePenalties = {
                parry: Math.max(0, this.actor.getRollData().currentParryPenalty - this.actor?.system.negateparrypenalty.value),
                evasion: Math.max(0, this.actor.getRollData().currentEvasionPenalty - (this.actor?.system.negateevasionpenalty.value)),
            }
        }

        const totalOpposedBonuses = {
            dice: 0,
            successes: 0,
            defense: 0,
            soak: 0,
            hardness: 0,
            resolve: 0,
            guile: 0,
            damage: 0,
        }

        const staticCaps = {
            soak: 0,
            resolve: 0,
            guile: 0,
            evasion: 0,
            parry: 0,
        };

        if (this.object.rollType === 'useOpposingCharms') {
            if (this.actor) {
                baseOpposedBonuses.defense = Math.max(this.actor.system.parry.value, this.actor.system.evasion.value);
                baseOpposedBonuses.hardness = this.actor.system.hardness.value;
                baseOpposedBonuses.soak = this.actor.system.soak.value;
                baseOpposedBonuses.resolve = this.actor.system.resolve.value;
                baseOpposedBonuses.guile = this.actor.system.guile.value;
            }
            totalOpposedBonuses.dice = baseOpposedBonuses.dice + this.object.addOppose.manualBonus.dice + this.object.addOppose.addedBonus.dice;
            totalOpposedBonuses.successes = baseOpposedBonuses.successes + this.object.addOppose.manualBonus.successes + this.object.addOppose.addedBonus.successes;
            totalOpposedBonuses.defense = baseOpposedBonuses.defense + this.object.addOppose.manualBonus.defense + this.object.addOppose.addedBonus.defense;
            totalOpposedBonuses.soak = baseOpposedBonuses.soak + this.object.addOppose.manualBonus.soak + this.object.addOppose.addedBonus.soak;
            totalOpposedBonuses.hardness = baseOpposedBonuses.hardness + this.object.addOppose.manualBonus.hardness + this.object.addOppose.addedBonus.hardness;
            totalOpposedBonuses.damage = baseOpposedBonuses.damage + this.object.addOppose.manualBonus.damage + this.object.addOppose.addedBonus.damage;
            totalOpposedBonuses.resolve = baseOpposedBonuses.resolve + this.object.addOppose.manualBonus.resolve + this.object.addOppose.addedBonus.resolve;
            totalOpposedBonuses.guile = baseOpposedBonuses.guile + this.object.addOppose.manualBonus.guile + this.object.addOppose.addedBonus.guile;
            let staticActor = this.actor;
            if (this.actor.system.lunarform?.enabled) {
                staticActor = game.actors.get(this.actor.system.lunarform.actorid);
            }
            if (staticActor) {
                staticCaps.parry = staticActor._getStaticCap('parry', staticActor.system.parry.value, this.object.excellencyBonus);
                staticCaps.evasion = staticActor._getStaticCap('evasion', staticActor.system.evasion.value, this.object.excellencyBonus);
                staticCaps.guile = staticActor._getStaticCap('guile', staticActor.system.guile.value, this.object.excellencyBonus);
                staticCaps.resolve = staticActor._getStaticCap('resolve', staticActor.system.resolve.value, this.object.excellencyBonus);
                staticCaps.soak = staticActor._getStaticCap('soak', staticActor.system.soak.value, this.object.excellencyBonus);
            }
        } else if (this.object.rollType !== 'base') {
            this.object.rollButtonTooltip = "";
            if (this.object.rollType === 'damageResults') {
                this.object.totalDice = 0;
            }
            else if (this.object.rollType === 'damage') {
                this.object.totalDice = await this._assembleDamagePool(true);
            } else {
                this.object.totalDice = await this._assembleDicePool(true);
            }
            this.object.charmDiceAdded = this._getDiceCap(true);

            if (this.actor.type === "character" && this.actor.system.attributes[this.object.attribute]) {
                this.object.charmDiceAdded = Math.max(0, this.actor.system.attributes[this.object.attribute].value + this.actor.system.attributes[this.object.attribute].upgrade - 5);
            }

            for (const charm of this.object.addedCharms) {
                if (charm.system.diceroller) {
                    if (!charm.system.diceroller.settings.noncharmdice) {
                        this.object.charmDiceAdded += this._getFormulaValue(charm.system.diceroller.bonusdice) * (charm.timesAdded || 1);
                    }
                    if (!charm.system.diceroller.settings.noncharmsuccesses) {
                        if (this.actor.system.details.exalt === 'sidereal') {
                            this.object.charmDiceAdded += this._getFormulaValue(charm.system.diceroller.bonussuccesses) * (charm.timesAdded || 1);
                        } else {
                            this.object.charmDiceAdded += (this._getFormulaValue(charm.system.diceroller.bonussuccesses) * 2) * (charm.timesAdded || 1);
                        }
                    }
                }
                for (const trigger of Object.values(charm.system.triggers.dicerollertriggers)) {
                    try {
                        for (let triggerAmountIndex = 1; triggerAmountIndex < (charm.timesAdded || 1) + 1; triggerAmountIndex++) {
                            if (await this._triggerRequirementsMet(charm, trigger, "benefit", triggerAmountIndex, true, false, this.actor)) {
                                for (const bonus of Object.values(trigger.bonuses)) {
                                    let cleanedValue = bonus.value.toLowerCase().trim();
                                    switch (bonus.effect) {
                                        case 'diceModifier':
                                            this.object.charmDiceAdded += this._getFormulaValue(cleanedValue, null);
                                            break;
                                        case 'diceToSuccesses':
                                            this.object.charmDiceAdded += (this._getFormulaValue(cleanedValue, null));
                                            break;
                                    }
                                }
                            }
                        }
                    } catch (e) {
                        ui.notifications.error(`<p>Error in Trigger:</p><pre>${trigger?.name || 'No Name Trigger'}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                }
            }
        }

        return {
            actor: this.actor,
            enableSecondaryStuntBonus: (this.actor?.type === 'character' && (CONFIG.exaltedthird.secondaryStuntKeywords[this.actor?.system.details.exalt] || CONFIG.exaltedthird.secondaryStuntKeywords[this.actor?.system.details.caste])) || this.actor?.system.lunarform?.enabled,
            secondaryStuntKeywords: this.actor?.system.lunarform?.enabled ? CONFIG.exaltedthird.secondaryStuntKeywords['lunar'] : (CONFIG.exaltedthird.secondaryStuntKeywords[this.actor?.system.details.exalt] || CONFIG.exaltedthird.secondaryStuntKeywords[this.actor?.system.details.caste] || null),
            selects: this.selects,
            rollableAbilities: this.rollableAbilities,
            rollablePools: this.rollablePools,
            data: this.object,
            tab: this.tabGroups['primary'],
            tabs: tabs,
            isAttackRoll: this._isAttackRoll(),
            penalties: penalties,
            triggers: triggers,
            effectsAndTags: effectsAndTags,
            baseOpposedBonuses: baseOpposedBonuses,
            staticValuePenalties: staticValuePenalties,
            totalOpposedBonuses: totalOpposedBonuses,
            staticCaps: staticCaps,
            rollButtonTooltip: this.object.rollButtonTooltip,
            buttons: [
                { type: "submit", icon: "fa-solid fa-dice-d10", label: this.object.rollType === 'useOpposingCharms' ? "Ex3.Add" : "Ex3.Roll" },
                { action: "close", type: "button", icon: "fa-solid fa-xmark", label: "Ex3.Cancel" },
            ],
        };
    }

    async _preparePartContext(partId, context) {
        context.tab = context.tabs.find(item => item.id === partId);
        // if (this.object.addingCharms) {
        //     context.hideElement = (partId !== 'addCharms' ? 'hide-element' : '')
        // } else {
        //     context.hideElement = (partId === 'addCharms' ? 'hide-element' : '')
        // }
        return context;
    }

    getData() {
        this.selects = CONFIG.exaltedthird.selects;
        return {
            actor: this.actor,
            selects: this.selects,
            rollableAbilities: this.rollableAbilities,
            rollablePools: this.rollablePools,
            data: this.object,
        };
    }

    _onRender(context, options) {
        this.element.querySelectorAll('.collapsable').forEach(element => {
            element.addEventListener('click', (ev) => {
                toggleDisplay(ev.currentTarget);
            });
        });
    }

    // _onSearchFilter(_event, _query, rgx, html) {
    //     console.log("Search");
    // }

    static async myFormHandler(event, form, formData) {
        const formObject = foundry.utils.expandObject(formData.object);
        const finesseChange = formObject.object.finesse !== undefined && this.object.finesse !== formObject.object.finesse;
        const ambitionChange = formObject.object.ambition !== undefined && this.object.ambition !== formObject.object.ambition;
        const gambitChange = formObject.object.gambit !== undefined && this.object.gambit !== formObject.object.gambit;
        const craftTypeChange = formObject.object.craftType !== undefined && this.object.craftType !== formObject.object.craftType;
        const craftRating = formObject.object.craftRating !== undefined && this.object.craftRating !== formObject.object.craftRating;
        const spellChange = formObject.object.spell !== undefined && this.object.spell !== formObject.object.spell;

        if (this.object.rollType !== "base") {
            for (let [key, target] of Object.entries(this.object.targets)) {
                if (target.rollData.defenseType !== formObject.object.targets[key].rollData.defenseType) {
                    if (formObject.object.targets[key].rollData.defenseType === '') {
                        formData.object[`object.targets.${key}.rollData.defense`] = 0;
                    } else if (formObject.object.targets[key].rollData.defenseType === 'clash') {
                        if (target.rollData.opposingRollTotal) {
                            formData.object[`object.targets.${key}.rollData.defense`] = target.rollData.opposingRollTotal;
                        } else {
                            formData.object[`object.targets.${key}.rollData.defense`] = 0;
                        }
                    } else {
                        formData.object[`object.targets.${key}.rollData.defense`] = target.rollData[formObject.object.targets[key].rollData.defenseType];
                    }
                }
            }
        }

        foundry.utils.mergeObject(this, formData.object);
        if (this.object.rollType !== "base") {
            this.object.diceCap = this._getDiceCap();
            if (this.actor.system.settings.dicecap.iscustom && this.actor.system.settings.dicecap.extratext) {
                this.object.diceCap += ` + ${this.actor.system.settings.dicecap.extratext}`;
            }
            this.object.TNCap = this._getTNCap();

            this._calculateAnimaGain();
            this._updateSpecialtyList();
            if (finesseChange) {
                this.object.difficulty = parseInt(this.object.finesse);
            }
            if (ambitionChange) {
                this.object.goalNumber = parseInt(this.object.ambition);
            }
            if (gambitChange) {
                const gambitCosts = {
                    'none': 0,
                    'grapple': 2,
                    'unhorse': 4,
                    'distract': 3,
                    'disarm': 3,
                    'detonate': 4,
                    'knockback': 3,
                    'knockdown': 3,
                    'pilfer': 2,
                    'pull': 3,
                    'revealWeakness': 2,
                    'bind': 2,
                    'goad': 3,
                    'leech': 3,
                    'pileon': 2,
                    'riposte': 1,
                    'blockvision': 3,
                    'disablearm': 5,
                    'disableleg': 6,
                    'breachframe': 9,
                    'entangle': 2,
                }
                this.object.gambitDifficulty = gambitCosts[this.object.gambit];
                if (this.object.gambit === 'disarm' && this.object.weaponTags['disarming']) {
                    this.object.gambitDifficulty--;
                }
                if ((this.object.gambit === 'knockback' || this.object.gambit === 'knockdown') && this.object.weaponTags['smashing']) {
                    this.object.gambitDifficulty--;
                }
            }
            if (craftTypeChange) {
                this.object.intervals = 1;
                this.object.difficulty = 1;
                this.object.goalNumber = 0;
                if (this.object.craftType === 'superior') {
                    this.object.cost.goldxp = 10;
                }
                if (this.object.craftType === 'legendary') {
                    this.object.cost.whitexp = 10;
                }
                this._getCraftDifficulty();
            }
            if (craftRating) {
                if (parseInt(this.object.craftRating) === 2) {
                    this.object.goalNumber = 30;
                }
                if (parseInt(this.object.craftRating) === 3) {
                    this.object.goalNumber = 50;
                }
                if (parseInt(this.object.craftRating) === 4) {
                    this.object.goalNumber = 75;
                }
                if (parseInt(this.object.craftRating) === 5) {
                    this.object.goalNumber = 100;
                }
            }
            if (spellChange) {
                const fullSpell = this.actor.items.get(this.object.spell);
                if (fullSpell) {
                    this.object.cost.willpower = parseInt(fullSpell.system.willpower);
                }
                else {
                    this.object.cost.willpower = 0;
                }
            }
        }

        if (event.type === 'submit') {
            if (this.object.rollType === 'useOpposingCharms') {
                await this.useOpposingCharms();
            }
            else {
                if (this.actor && (this.object.rollType !== 'damage' && this.object.rollType !== 'damageResults')) {
                    const rollData = this.getSavedRollData();
                    await this.actor.update({ [`flags.exaltedthird.lastroll`]: rollData });
                }
                await this._resolveRoll();
                if (this.object.intervals <= 0 && this.object.rollType !== 'accuracy' && this.object.rollType !== 'damage') {
                    this.resolve(true);
                    this.close(false);
                }
                if (this.object.rollType === 'accuracy') {
                    this.object.rollType = 'damage';
                    this.tabGroups['primary'] = 'damage';
                }
                else if (this.object.rollType === 'damage') {
                    this.object.rollType = 'damageResults';
                    this.tabGroups['primary'] = 'results';
                }
            }
        }
        this.render();
    }

    _setUpMultitargets() {
        this.object.hasDifficulty = false;
        for (const target of Array.from(game.user.targets)) {
            target.rollData = {
                resolve: 0,
                guile: 0,
                targetIntimacies: [],
                supportedIntimacy: '0',
                opposedIntimacy: '0',
                appearanceBonus: 0,
                applyAppearance: false,
                armoredSoak: 0,
                naturalSoak: 0,
                defenseType: 'none',
                defense: 0,
                evasion: 0,
                parry: 0,
                hardness: 0,
                soak: 0,
                difficulty: 0,
                opposingDiceRoll: null,
                opposingDiceDisplay: null,
                opposingRollTotal: null,
                shieldInitiative: 0,
                diceModifier: 0,
                successModifier: 0,
                damageModifier: 0,
            }
            target.rollData.targetIntimacies = target.actor.intimacies.filter((i) => i.system.visible || game.user.isGM);
            target.rollData.attackSuccesses = 0;
            target.rollData.damageSuccesses = 0;
            if (target.actor.system.warstrider.equipped) {
                target.rollData.soak = target.actor.system.warstrider.soak.value;
                target.rollData.hardness = target.actor.system.warstrider.hardness.value;
            }
            else {
                target.rollData.soak = target.actor.system.soak.value;
                target.rollData.armoredSoak = target.actor.system.armoredsoak.value;
                target.rollData.naturalSoak = target.actor.system.naturalsoak.value;
                target.rollData.hardness = target.actor.system.hardness.value;
            }
            this._setupTargetDefense(target);
            target.rollData.shieldInitiative = target.actor.system.shieldinitiative.value;
            if (this.object.rollType === 'social') {
                target.rollData.knownIntimacies = target.actor.intimacies.filter(intimacy => intimacy.system.visible);
            }
            let combatant = game.combat?.combatants?.find(c => c.tokenId === target.id) || null;
            if (combatant && combatant.initiative && combatant.initiative <= 0) {
                target.rollData.hardness = 0;
            }

            if (target.rollData.soak < 0) {
                target.rollData.soak = 0;
            }

            if (this.object.attackType === 'withering' && this.actor.system.mount.mounted) {
                if (!target.actor.system.mount.mounted && this.object.range === 'close') {
                    const combinedTags = target.actor.items.filter(item => item.type === 'weapon' && item.system.equipped === true).reduce((acc, weapon) => {
                        const tags = weapon.system.traits.weapontags.value || [];
                        return acc.concat(tags);
                    }, []);
                    if (!combinedTags.includes('reaching')) {
                        target.rollData.diceModifier += 1;
                        if (target.actor.system.battlegroup) {
                            target.rollData.diceModifier += 1;
                        }
                    }
                }
            }
            if (this.object.rollType === 'command') {
                if (target.actor.system.battlegroup) {
                    if (target.actor.system.drill.value === '0') {
                        this.object.diceModifier -= 2;
                    }
                    if (target.actor.system.drill.value === '2') {
                        this.object.diceModifier += 2;
                    }
                }
            }
            this.object.targets[target.id] = target;
        }
    }

    _setupTargetDefense(target) {
        let userAppearance = this.actor.type === 'npc' ? this.actor.system.appearance.value : this.actor.system.attributes[this.actor.system.settings.rollsettings.social.appearanceattribute].value + this.actor.system.attributes[this.actor.system.settings.rollsettings.social.appearanceattribute].upgrade;
        let effectiveParry = target.actor.system.parry.value;
        let effectiveEvasion = target.actor.system.evasion.value;
        let effectiveResolve = target.actor.system.resolve.value;
        let effectiveGuile = target.actor.system.guile.value;

        if (target.actor.system.battlegroup) {
            effectiveParry += parseInt(target.actor.system.drill.value);
            effectiveEvasion += parseInt(target.actor.system.drill.value);
            if (target.actor.system.might.value > 1) {
                effectiveParry += (target.actor.system.might.value - 1);
                effectiveEvasion += (target.actor.system.might.value - 1);
            }
            else {
                effectiveParry += target.actor.system.might.value;
                effectiveEvasion += target.actor.system.might.value;
            }
            target.rollData.soak += target.actor.system.size.value;
            target.rollData.naturalSoak += target.actor.system.size.value;
        }

        if (target.actor.effects) {
            if (target.actor.effects.some(e => e.statuses.has('lightcover'))) {
                effectiveParry += 1;
                effectiveEvasion += 1;
            }
            if (target.actor.effects.some(e => e.statuses.has('heavycover'))) {
                effectiveParry += 2;
                effectiveEvasion += 2;
            }
            if (target.actor.effects.some(e => e.statuses.has('fullcover'))) {
                effectiveParry += 3;
                effectiveEvasion += 3;
            }
            if (target.actor.effects.some(e => e.statuses.has('fulldefense')) && !this.object.weaponTags['flexible']) {
                effectiveParry += 2;
                effectiveEvasion += 2;
            }
            if (target.actor.effects.some(e => e.statuses.has('surprised'))) {
                effectiveParry -= 2;
                effectiveEvasion -= 2;
                this.object.unexpectedAttack = true;
                for (let specialAttack of this.object.specialAttacksList) {
                    if (specialAttack.id === 'unexpectedattack') {
                        specialAttack.added = true;
                    }
                }
            }
            if (target.actor.effects.some(e => e.statuses.has('grappled')) || target.actor.effects.some(e => e.statuses.has('grappling'))) {
                effectiveParry -= 2;
                effectiveEvasion -= 2;
            }
            if (target.actor.effects.some(e => e.statuses.has('prone'))) {
                effectiveParry -= 1;
            }
            effectiveParry += Math.min(target.actor.system.negateparrypenalty.value, target.actor.getRollData().currentParryPenalty);
            if (target.actor.effects.some(e => e.statuses.has('prone'))) {
                effectiveEvasion -= 2;
            }
            if (target.actor.system.mount.mounted) {
                if (!this.actor.system.mount.mounted && this.object.range === 'close') {
                    const combinedTags = this.actor.items.filter(item => item.type === 'weapon' && item.system.equipped === true).reduce((acc, weapon) => {
                        const tags = weapon.system.traits.weapontags.value || [];
                        return acc.concat(tags);
                    }, []);
                    if (!combinedTags.includes('reaching')) {
                        effectiveEvasion += 1;
                        effectiveParry += 1;
                    }
                }
            }
            effectiveEvasion += Math.min(target.actor.system.negateevasionpenalty.value, target.actor.getRollData().currentEvasionPenalty);
        }
        if (target.actor.system.sizecategory === 'tiny') {
            if (this.actor.system.sizecategory !== 'tiny' && this.actor.system.sizecategory !== 'minuscule') {
                effectiveEvasion += 2;
            }
        }
        if (target.actor.system.sizecategory === 'minuscule') {
            if (this.actor.system.sizecategory !== 'minuscule') {
                effectiveEvasion += 3;
            }
        }
        if (target.actor.system.settings.defenseStunts) {
            effectiveEvasion += 1;
            effectiveParry += 1;
            effectiveResolve += 1;
            effectiveGuile += 1;
        }
        effectiveEvasion -= Math.max(0, (target.actor.system.health.penalty === 'inc' ? 4 : target.actor.system.health.penalty) - target.actor.system.health.penaltymod);
        effectiveParry -= Math.max(0, (target.actor.system.health.penalty === 'inc' ? 4 : target.actor.system.health.penalty) - target.actor.system.health.penaltymod);

        if (this.object.targetStat === 'resolve') {
            target.rollData.defenseType = 'resolve';
            target.rollData.defense = effectiveResolve;
        }
        else if (this.object.targetStat === 'guile') {
            target.rollData.defenseType = 'guile';
            target.rollData.defense = effectiveGuile;
        }
        else {
            if ((effectiveParry >= effectiveEvasion || this.object.undodgeableAttack) && !this.object.undodgeableAttack) {
                target.rollData.defenseType = 'parry';
                target.rollData.defense = effectiveParry;
            }
            if ((effectiveEvasion >= effectiveParry || this.object.undodgeableAttack) && !this.object.undodgeableAttack) {
                target.rollData.defenseType = 'evasion';
                target.rollData.defense = effectiveEvasion;
            }
        }
        if (this.object.undodgeableAttack && this.object.undodgeableAttack) {
            target.rollData.defenseType = '';
        }
        target.rollData.evasion = effectiveEvasion;
        target.rollData.parry = effectiveParry;
        target.rollData.resolve = effectiveResolve;
        target.rollData.guile = effectiveGuile;
        target.rollData.appearanceBonus = Math.max(0, userAppearance - effectiveResolve);

        if (target.rollData.defense < 0) {
            target.rollData.defense = 0;
        }
    }

    _setupSingleTarget(target) {
        if (target) {
            this.object.target = target;
            this.object.newTargetData = foundry.utils.duplicate(target.actor);
            this.object.updateTargetActorData = false;
            this.object.updateTargetInitiative = false;
            this.object.targetCombatant = null;
            if (target.id) {
                this.object.targetCombatant = game.combat?.combatants?.find(c => c.tokenId === target.id) || null;
                if (this.object.targetCombatant && this.object.targetCombatant.initiative !== null) {
                    this.object.newTargetInitiative = this.object.targetCombatant.initiative;
                }
            }
            if (this.object.rollType === 'command') {
                if (target.actor.system.battlegroup) {
                    if (target.actor.system.drill.value === '0') {
                        this.object.diceModifier -= 2;
                    }
                    if (target.actor.system.drill.value === '2') {
                        this.object.diceModifier += 2;
                    }
                }
            }
        }
    }

    /**
     * Renders out the Roll form.
     * @returns {Promise} Returns True or False once the Roll or Cancel buttons are pressed.
     */
    async roll() {
        if (this.object.skipDialog) {
            if (this.object.rollType === 'useOpposingCharms') {
                await this.useOpposingCharms();
            } else {
                await this._resolveRoll();
            }
            return true;
        } else {
            var _promiseResolve;
            this.promise = new Promise(function (promiseResolve) {
                _promiseResolve = promiseResolve
            });
            this.resolve = _promiseResolve;
            this.render(true);
            return this.promise;
        }
    }

    async _resolveRoll() {
        if (this._isAttackRoll()) {
            this.object.gainedInitiative = 0;
            this.object.crashed = false;
            this.object.targetHit = false;
            if (this.object.showTargets) {
                let index = 0;
                for (const target of Object.values(this.object.targets)) {
                    this.object.target = target;
                    this.object.newTargetData = foundry.utils.duplicate(target.actor);
                    this.object.updateTargetActorData = false;
                    this.object.updateTargetInitiative = false;
                    this.object.newTargetInitiative = null;
                    this.object.targetCombatant = null;
                    if (target.id) {
                        this.object.targetCombatant = game.combat?.combatants?.find(c => c.tokenId === target.id) || null;
                        if (this.object.targetCombatant && this.object.targetCombatant.initiative !== null) {
                            this.object.newTargetInitiative = this.object.targetCombatant.initiative;
                        }
                    }
                    this.object.soak = target.rollData.soak;
                    this.object.shieldInitiative = target.rollData.shieldInitiative;
                    this.object.hardness = target.rollData.hardness;
                    this.object.defense = target.rollData.defense;
                    this.object.defenseType = target.rollData.defenseType;
                    this.object.attackSuccesses = target.rollData.attackSuccesses;
                    this.object.targetSpecificDiceMod = target.rollData.diceModifier;
                    this.object.targetSpecificSuccessMod = target.rollData.successModifier;
                    this.object.targetSpecificDamageMod = target.rollData.damageModifier;
                    this.object.damageSuccesses = this.object.target.rollData.damageSuccesses;
                    this.object.isClash = target.rollData.defenseType === 'clash';
                    await this._attackRoll();
                    if (this.object.rollAccuracyOnce && this.object.rollType === 'accuracy') {
                        break;
                    }
                }
            }
            else {
                await this._attackRoll();
            }
            if (this.object.rollType === 'damageResults') {
                await this._updateRollerResources();
            }
        }
        else if (this.object.rollType === 'base') {
            await this._baseRoll();
        }
        else if (this.object.hasIntervals) {
            this.object.intervals -= 1;
            await this._completeCraftProject();
            await this._updateRollerResources();
        }
        else if (this.object.showTargets && this.object.validTargetRollType) {
            this.object.hasDifficulty = true;
            if (this.object.showTargets) {
                for (const target of Object.values(this.object.targets)) {
                    this.object.target = target;
                    this.object.newTargetData = foundry.utils.duplicate(target.actor);
                    this.object.updateTargetActorData = false;
                    this.object.updateTargetInitiative = false;
                    this.object.newTargetInitiative = null;
                    this.object.targetCombatant = null;
                    if (target.id) {
                        this.object.targetCombatant = game.combat?.combatants?.find(c => c.tokenId === target.id) || null;
                        if (this.object.targetCombatant && this.object.targetCombatant.initiative !== null) {
                            this.object.newTargetInitiative = this.object.targetCombatant.initiative;
                        }
                    }
                    if (this.object.rollType === 'social') {
                        this.object.difficulty = target.rollData.resolve;
                        this.object.difficulty = Math.max(0, this.object.difficulty + parseInt(target.rollData.opposedIntimacy || 0) - parseInt(target.rollData.supportedIntimacy || 0));
                        this.object.opposedIntimacy = target.rollData.opposedIntimacy;
                        this.object.supportedIntimacy = target.rollData.supportedIntimacy;
                        this.object.appearanceBonus = target.rollData.appearanceBonus;
                        this.object.applyAppearance = target.rollData.applyAppearance;
                    }
                    else if (this.object.rollType === 'readIntentions') {
                        this.object.difficulty = target.rollData.guile;
                    } else {
                        this.object.difficulty = target.rollData.difficulty;
                    }

                    await this._abilityRoll();
                    await this._inflictOnTarget();
                    if (this.object.updateTargetActorData) {
                        await this._updateTargetActor();
                    }
                    if (this.object.updateTargetInitiative) {
                        await this._updateTargetInitiative();
                    }
                }
                await this._updateRollerResources();
            }
        }
        else {
            await this._abilityRoll();
            await this._inflictOnTarget();
            await this._updateRollerResources();
            if (this.object.updateTargetActorData) {
                await this._updateTargetActor();
            }
            if (this.object.updateTargetInitiative) {
                await this._updateTargetInitiative();
            }
        }
        if (this.object.diceRoll && (this.object.rollType === 'accuracy' || this.object.validOpposingRollType)) {
            game.socket.emit('system.exaltedthird', {
                type: 'addOpposingRoll',
                data: { diceRoll: this.object.diceRoll, diceDisplay: this.object.diceDisplay, total: this.object.diceRollTotal },
                actorId: this.actor._id,
            });
        }
    }

    async close(deleteMessage = true, options = {}) {
        this.resolve(false);
        if (this.preMessageIds && deleteMessage) {
            for (const messageId of this.preMessageIds) {
                game.messages.get(messageId)?.delete();
            }
        }
        super.close();
    }

    static async saveProject() {
        this.resolve(false);
        let craftProject = null;
        if (this.object.standardCraftProjectId) {
            craftProject = this.actor.items.find(item => item.id === this.object.standardCraftProjectId);
        }
        if (!craftProject) {
            craftProject = {
                name: "New Craft Project",
                type: 'craftproject',
                system: {
                    type: this.object.craftType,
                    rating: this.object.craftRating,
                    intervals: this.object.intervals,
                    goalnumber: this.object.goalNumber,
                }
            };
            this.actor.createEmbeddedDocuments("Item", [craftProject]);
        }
        else {
            await craftProject.update({
                [`system.intervals`]: parseInt(this.object.intervals),
                [`system.goalnumber`]: parseInt(this.object.goalNumber),
            });
        }

        this.close();
    }

    static toggleCollapse(event, target) {
        const collapseType = target.dataset.collapsetype;
        const li = target.nextElementSibling;
        if (li.id) {
            if (collapseType === 'charmList') {
                this.object.charmList[li.id].collapse = !this.object.charmList[li.id].collapse || false;
            } else {
                this.object[li.id] = !this.object[li.id] || false;
            }
        }
        toggleDisplay(target);
    }

    static async saveRoll() {
        let html = await foundry.applications.handlebars.renderTemplate("systems/exaltedthird/templates/dialogues/save-roll.html", { 'name': this.object.name || 'New Roll' });

        new foundry.applications.api.DialogV2({
            window: { title: game.i18n.localize("Ex3.SaveRoll"), },
            content: html,
            classes: [this.actor ? this.actor.getSheetBackground() : `${game.settings.get("exaltedthird", "sheetStyle")}-background`],
            buttons: [{
                action: "save",
                label: game.i18n.localize("Ex3.Save"),
                default: true,
                callback: (event, button, dialog) => button.form.elements
            }, {
                action: "cancel",
                label: game.i18n.localize("Ex3.Cancel"),
                callback: (event, button, dialog) => false
            }],
            submit: result => {
                if (result && result.name?.value) {
                    let results = result.name.value;
                    const rollData = this.getSavedRollData();

                    rollData.name = results;
                    let updates = {
                        "system.savedRolls": {
                            [rollData.id]: rollData
                        }
                    };
                    this.actor.update(updates);
                    this.saved = true;
                    ui.notifications.notify(`Saved Roll`);
                    return;
                }
            }
        }).render({ force: true });
    }

    getSavedRollData() {
        const rollData = { ...this.object };
        let uniqueId = this.object.id || foundry.utils.randomID(16);
        rollData.id = uniqueId;
        rollData.target = null;
        rollData.showTargets = false;
        rollData.targets = null;
        rollData.newTargetData = null;
        rollData.attacker = null;
        const addedCharmsConvertArray = [];
        for (let i = 0; i < this.object.addedCharms.length; i++) {
            addedCharmsConvertArray.push(foundry.utils.duplicate(this.object.addedCharms[i]));
            addedCharmsConvertArray[i].timesAdded = this.object.addedCharms[i].timesAdded;
        }
        rollData.addedCharms = addedCharmsConvertArray;

        return rollData;
    }

    static async editSettings() {
        const html = await foundry.applications.handlebars.renderTemplate("systems/exaltedthird/templates/dialogues/dice-roller-settings.html", { 'isAttack': this._isAttackRoll(), 'selfDefensePenalty': this.object.triggerSelfDefensePenalty, 'targetDefensePenalty': this.object.triggerTargetDefensePenalty, 'settings': this.object.settings, 'rerolls': this.object.reroll, 'damageRerolls': this.object.damage.reroll, 'selects': this.selects });

        new foundry.applications.api.DialogV2({
            window: { title: game.i18n.localize("Ex3.DiceRollSettings"), resizable: true },
            content: html,
            classes: [this.actor ? this.actor.getSheetBackground() : `${game.settings.get("exaltedthird", "sheetStyle")}-background`],
            buttons: [{
                action: "choice",
                label: game.i18n.localize("Ex3.Save"),
                default: true,
                callback: (event, button, dialog) => button.form.elements
            }, {
                action: "cancel",
                label: game.i18n.localize("Ex3.Cancel"),
                callback: (event, button, dialog) => false
            }],
            position: {
                width: 500,
            },
            submit: result => {
                if (result) {
                    this.object.settings.doubleSucccessCaps.sevens = parseInt(result.sevensCap?.value || 0);
                    this.object.settings.doubleSucccessCaps.eights = parseInt(result.eightsCap?.value || 0);
                    this.object.settings.doubleSucccessCaps.nines = parseInt(result.ninesCap?.value || 0);
                    this.object.settings.doubleSucccessCaps.tens = parseInt(result.tensCap?.value || 0);
                    this.object.settings.excludeOnesFromRerolls = result.excludeOnesFromRerolls.checked;
                    this.object.settings.triggerOnOnes = result.triggerOnOnes?.value || 'none';
                    this.object.settings.triggerOnTens = result.triggerOnTens?.value || 'none';

                    this.object.settings.alsoTriggerTwos = result.alsoTriggerTwos.checked;
                    this.object.settings.alsoTriggerNines = result.alsoTriggerNines.checked;

                    this.object.settings.triggerTensCap = parseInt(result.triggerTensCap?.value || 0);
                    this.object.settings.triggerOnesCap = parseInt(result.triggerOnesCap?.value || 0);

                    this.object.triggerSelfDefensePenalty = parseInt(result.selfDefensePenalty?.value || 0);
                    this.object.triggerTargetDefensePenalty = parseInt(result.targetDefensePenalty?.value || 0);

                    this.object.settings.ignoreLegendarySize = result.ignoreLegendarySize?.checked || false;
                    this.object.settings.damage.doubleSucccessCaps.sevens = parseInt(result.damageSevensCap?.value || 0);
                    this.object.settings.damage.doubleSucccessCaps.eights = parseInt(result.damageEightsCap?.value || 0);
                    this.object.settings.damage.doubleSucccessCaps.nines = parseInt(result.damageNinesCap?.value || 0);
                    this.object.settings.damage.doubleSucccessCaps.tens = parseInt(result.damageTensCap?.value || 0);
                    this.object.settings.damage.excludeOnesFromRerolls = result.damageExcludeOnesFromRerolls?.checked || false;
                    this.object.settings.damage.triggerTensCap = parseInt(result.damageTriggerTensCap?.value || 0);
                    this.object.settings.damage.alsoTriggerNines = result.damageAlsoTriggerNines?.checked || false;

                    for (let [rerollKey, rerollValue] of Object.entries(this.object.reroll)) {
                        this.object.reroll[rerollKey].cap = parseInt(result[`reroll-${this.object.reroll[rerollKey].number}-cap`].value || 0);
                    }

                    for (let [rerollKey, rerollValue] of Object.entries(this.object.damage.reroll)) {
                        this.object.damage.reroll[rerollKey].cap = parseInt(result[`damage-reroll-${this.object.damage.reroll[rerollKey].number}-cap`]?.value || 0);
                    }
                }
            }
        }).render({ force: true });
    }

    static async showDialog(event, target) {
        const dialogType = target.dataset.dialogtype;
        let template = "systems/exaltedthird/templates/dialogues/gambits.html";
        if (dialogType === 'socialActions') {
            template = "systems/exaltedthird/templates/dialogues/social-actions.html";
        }
        const html = await foundry.applications.handlebars.renderTemplate(template, { 'useEssenceGambit': this.object.useEssenceGambit });

        new foundry.applications.api.DialogV2({
            window: { title: game.i18n.localize("Ex3.Gambits"), resizable: true },
            content: html,
            position: {
                width: 650,
                height: 600
            },
            buttons: [{ action: 'close', label: game.i18n.localize("Ex3.Close") }],
            classes: ['exaltedthird-dialog', this.actor.getSheetBackground()],
        }).render(true);
    }

    static triggerRemoveCharm(event, target) {
        event.stopPropagation();
        let li = target.closest(".item");
        let item = this.actor.items.get(li.dataset.itemId);
        const index = this.object.addedCharms.findIndex(addedItem => item.id === addedItem.id);
        const addedCharm = this.object.addedCharms.find(addedItem => item.id === addedItem.id);
        if (index > -1) {
            if (addedCharm.timesAdded > 0) {
                addedCharm.timesAdded--;
            }
            if (addedCharm.timesAdded <= 0) {
                this.object.addedCharms.splice(index, 1);
            }

            for (var charmlist of Object.values(this.object.charmList)) {
                for (const charm of charmlist.list) {
                    if (charm._id === item.id) {
                        charm.timesAdded = addedCharm.timesAdded;
                        if (charm.timesAdded <= 0) {
                            charm.charmAdded = false;
                        }
                    }
                }
            }

            if (item.system.cost) {
                if (item.system.keywords.toLowerCase().includes('mute')) {
                    this.object.cost.muteMotes -= item.system.cost.motes;
                }
                else {
                    this.object.cost.motes -= item.system.cost.motes;
                }
                this.object.cost.anima -= item.system.cost.anima;
                this.object.cost.penumbra -= item.system.cost.penumbra;
                this.object.cost.willpower -= item.system.cost.willpower;
                this.object.cost.silverxp -= item.system.cost.silverxp;
                this.object.cost.goldxp -= item.system.cost.goldxp;
                this.object.cost.whitexp -= item.system.cost.whitexp;
                this.object.cost.initiative -= item.system.cost.initiative;
                this.object.cost.grappleControl -= item.system.cost.grapplecontrol;
                this.object.cost.limit -= item.system.cost.limit;

                if (item.system.cost.aura === this.object.cost.aura) {
                    this.object.cost.aura = "";
                }

                if (item.system.cost.health > 0) {
                    if (item.system.cost.healthtype === 'bashing') {
                        this.object.cost.healthbashing -= item.system.cost.health;
                    }
                    else if (item.system.cost.healthtype === 'lethal') {
                        this.object.cost.healthlethal -= item.system.cost.health;
                    }
                    else {
                        this.object.cost.healthaggravated -= item.system.cost.health;
                    }
                }
                this.object.restore.motes -= this._getFormulaValue(item.system.restore.motes);
                if (item.system.restore.willpoweriscapbreaking) {
                    this.object.restore.capBreakingWillpower -= this._getFormulaValue(item.system.restore.willpower);
                } else {
                    this.object.restore.willpower -= this._getFormulaValue(item.system.restore.willpower);
                }
                this.object.restore.health -= this._getFormulaValue(item.system.restore.health);
                this.object.restore.initiative -= this._getFormulaValue(item.system.restore.initiative);
                this.object.restore.grappleControl -= this._getFormulaValue(item.system.restore.grapplecontrol);
                this.object.restore.limit -= this._getFormulaValue(item.system.restore.limit);
            }

            if (item.system.diceroller) {
                this.object.diceModifier -= this._getFormulaValue(item.system.diceroller.bonusdice);
                this.object.successModifier -= this._getFormulaValue(item.system.diceroller.bonussuccesses);
                this.object.ignorePenalties -= this._getFormulaValue(item.system.diceroller.ignorepenalties);

                // if (!item.system.diceroller.settings.noncharmdice) {
                //     this.object.charmDiceAdded -= this._getFormulaValue(item.system.diceroller.bonusdice);
                // }
                // if (!item.system.diceroller.settings.noncharmsuccesses) {
                //     if (this.actor.system.details.exalt === 'sidereal') {
                //         this.object.charmDiceAdded -= this._getFormulaValue(item.system.diceroller.bonussuccesses);
                //     } else {
                //         this.object.charmDiceAdded -= (this._getFormulaValue(item.system.diceroller.bonussuccesses) * 2);
                //     }
                // }

                this.object.triggerSelfDefensePenalty -= item.system.diceroller.selfdefensepenalty;
                this.object.triggerTargetDefensePenalty -= item.system.diceroller.targetdefensepenalty;

                this.object.targetNumber += item.system.diceroller.decreasetargetnumber;
                for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.reroll)) {
                    if (rerollValue) {
                        this.object.reroll[rerollKey].status = false;
                    }
                }
                if (item.system.diceroller.rolltwice) {
                    this.object.rollTwice = false;
                }
                if (item.system.diceroller.rerollfailed) {
                    this.object.rerollFailed = false;
                }
                this.object.rerollNumber -= this._getFormulaValue(item.system.diceroller.rerolldice);
                this.object.diceToSuccesses -= this._getFormulaValue(item.system.diceroller.diceToSuccesses);
                if (this.object.showTargets) {
                    const targetValues = Object.values(this.object.targets);
                    for (const target of targetValues) {
                        target.rollData.defense += this._getFormulaValue(item.system.diceroller.reducedifficulty);
                        target.rollData.resolve += this._getFormulaValue(item.system.diceroller.reducedifficulty);
                        target.rollData.guile += this._getFormulaValue(item.system.diceroller.reducedifficulty);
                        if (this.object.rollType === 'damage') {
                            target.rollData.attackSuccesses -= this._getFormulaValue(item.system.diceroller.bonussuccesses);
                        }
                    }
                }
                else {
                    this.object.difficulty += this._getFormulaValue(item.system.diceroller.reducedifficulty);
                    this.object.defense += this._getFormulaValue(item.system.diceroller.reducedifficulty);
                    if (this.object.rollType === 'damage') {
                        this.object.attackSuccesses -= this._getFormulaValue(item.system.diceroller.bonussuccesses);
                    }
                }

                for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.rerollcap)) {
                    if (rerollValue) {
                        this.object.reroll[rerollKey].cap -= this._getFormulaValue(rerollValue);
                    }
                }
                for (let [key, value] of Object.entries(item.system.diceroller.doublesucccesscaps)) {
                    if (value) {
                        this.object.settings.doubleSucccessCaps[key] -= this._getFormulaValue(value);
                    }
                }
                if (item.system.diceroller.ignorelegendarysize) {
                    this.object.settings.ignoreLegendarySize = false;
                }
                if (item.system.diceroller.excludeonesfromrerolls) {
                    this.object.settings.excludeOnesFromRerolls = false;
                }

                this.object.damage.damageDice -= this._getFormulaValue(item.system.diceroller.damage.bonusdice);
                this.object.damage.damageSuccessModifier -= this._getFormulaValue(item.system.diceroller.damage.bonussuccesses);
                this.object.damage.targetNumber += item.system.diceroller.damage.decreasetargetnumber;
                this.object.overwhelming -= this._getFormulaValue(item.system.diceroller.damage.overwhelming);
                this.object.damage.postSoakDamage -= this._getFormulaValue(item.system.diceroller.damage.postsoakdamage);
                this.object.damage.diceToSuccesses -= this._getFormulaValue(item.system.diceroller.damage.dicetosuccesses);

                this.object.damage.ignoreSoak -= this._getFormulaValue(item.system.diceroller.damage.ignoresoak);
                this.object.damage.ignoreHardness -= this._getFormulaValue(item.system.diceroller.damage.ignorehardness);

                for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.damage.reroll)) {
                    if (rerollValue) {
                        this.object.damage.reroll[rerollKey].status = false;
                    }
                }
                if (item.system.diceroller.damage.rerollfailed) {
                    this.object.damage.rerollFailed = false;
                }
                if (item.system.diceroller.damage.rolltwice) {
                    this.object.damage.rollTwice = false;
                }
                this.object.damage.rerollNumber -= this._getFormulaValue(item.system.diceroller.damage.rerolldice);
                if (item.system.diceroller.damage.threshholdtodamage) {
                    this.object.damage.threshholdToDamage = false;
                }
                if (item.system.diceroller.damage.doublerolleddamage) {
                    this.object.damage.doubleRolledDamage = false;
                }
                this.object.damage.ignoreSoak -= this._getFormulaValue(item.system.diceroller.damage.ignoresoak);
                for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.damage.rerollcap)) {
                    if (rerollValue) {
                        this.object.damage.reroll[rerollKey].cap -= this._getFormulaValue(rerollValue);
                    }
                }
                for (let [key, value] of Object.entries(item.system.diceroller.damage.doublesucccesscaps)) {
                    if (value) {
                        this.object.settings.damage.doubleSucccessCaps[key] -= this._getFormulaValue(value);
                    }
                }
                if (item.system.diceroller.damage.excludeonesfromrerolls) {
                    this.object.settings.damage.excludeOnesFromRerolls = false;
                }
                if (addedCharm.timesAdded === 0 && item.system.diceroller.activateAura === this.object.activateAura) {
                    this.object.activateAura = '';
                }
                if (addedCharm.timesAdded === 0 && item.system.diceroller.triggerontens === this.object.settings.triggerOnTens) {
                    this.object.settings.triggerOnTens = 'none';
                    this.object.settings.alsoTriggerNines = false;
                }
                this.object.settings.triggerTensCap -= this._getFormulaValue(item.system.diceroller.triggertenscap);
                if (item.system.diceroller.damage.triggerontens !== 'none') {
                    this.object.settings.damage.triggerOnTens = 'none';
                    this.object.settings.damage.alsoTriggerNines = false;
                }
                this.object.settings.damage.triggerTensCap -= this._getFormulaValue(item.system.diceroller.damage.triggertenscap);
                this.object.settings.triggerOnesCap -= this._getFormulaValue(item.system.diceroller.triggeronescap);

                if (this.object.rollType === 'useOpposingCharms') {
                    this.object.addOppose.addedBonus.dice -= this._getFormulaValue(item.system.diceroller.opposedbonuses.dicemodifier);
                    this.object.addOppose.addedBonus.successes -= this._getFormulaValue(item.system.diceroller.opposedbonuses.successmodifier);
                    this.object.addOppose.addedBonus.defense -= this._getFormulaValue(item.system.diceroller.opposedbonuses.defense);
                    this.object.addOppose.addedBonus.soak -= this._getFormulaValue(item.system.diceroller.opposedbonuses.soak);
                    this.object.addOppose.addedBonus.hardness -= this._getFormulaValue(item.system.diceroller.opposedbonuses.hardness);
                    this.object.addOppose.addedBonus.damage -= this._getFormulaValue(item.system.diceroller.opposedbonuses.damagemodifier);
                    this.object.addOppose.addedBonus.resolve -= this._getFormulaValue(item.system.diceroller.opposedbonuses.resolve);
                    this.object.addOppose.addedBonus.guile -= this._getFormulaValue(item.system.diceroller.opposedbonuses.guile);
                }
            }
        }
        this._calculateAnimaGain();
        this.render();
    }

    static triggerAddCharm(event, target) {
        event.stopPropagation();
        let li = target.closest(".item");
        let item = this.actor.items.get(li.dataset.itemId);
        this.addCharm(item);
    }

    static addSpecialAttack(event, target) {
        event.stopPropagation();
        let li = target.closest(".item");
        this._enableSpecialAttack(li.dataset.itemId);
        this.render();
    }

    _enableSpecialAttack(id) {
        for (let specialAttack of this.object.specialAttacksList) {
            if (specialAttack.id === id) {
                if (specialAttack.added) {
                    return;
                }
                specialAttack.added = true;
                specialAttack.show = true;
            }
        }
        if (id === 'aim') {
            this.object.diceModifier += 3;
        }
        else if (id === 'impale') {
            if (this.object.attackType === 'withering') {
                this.object.damage.damageDice += 5;
            }
            else {
                this.object.damage.damageDice += 3;
            }
        }
        else if (id === 'unexpectedattack') {
            this.object.unexpectedAttack = true;
            this.object.defense -= 2;
            for (const target of Object.values(this.object.targets)) {
                target.rollData.defense -= 2;
                target.rollData.parry -= 2;
                target.rollData.evasion -= 2;
            }
        }
        else {
            if (id === 'knockback' || id === 'knockdown') {
                this.object.cost.initiative += 2;
                if (id === 'knockdown') {
                    this.object.triggerKnockdown = true;
                }
            }
            else if (id === 'flurry') {
                this.object.isFlurry = true;
            }
            else if (id === 'clash') {
                this.object.isClash = true;
                for (const target of Object.values(this.object.targets)) {
                    target.rollData.defenseType = 'clash';
                    if (target.rollData.opposingRollTotal) {
                        target.rollData.defense = target.rollData.opposingRollTotal;
                    } else {
                        target.rollData.defense = 0;
                    }
                }
            }
            else {
                this.object.cost.initiative += 1;
            }
            if (id === 'chopping' && this.object.attackType === 'withering') {
                this.object.damage.damageDice += 3;
            }
            if (id === 'piercing' && this.object.attackType === 'withering') {
                this.object.damage.ignoreSoak += 4;
            }
            else if (id === 'fulldefense') {
                this.object.diceModifier -= 3;
                this.object.cost.initiative += 1;
                this.object.triggerFullDefense = true;
            }
            this.object.triggerSelfDefensePenalty += 1;
        }
    }

    static removeSpecialAttack(event, target) {
        event.stopPropagation();
        let li = target.closest(".item");
        let id = li.dataset.itemId;
        for (var specialAttack of this.object.specialAttacksList) {
            if (specialAttack.id === id) {
                specialAttack.added = false;
            }
        }
        if (id === 'aim') {
            this.object.diceModifier -= 3;
        }
        else if (id === 'impale') {
            if (this.object.attackType === 'withering') {
                this.object.damage.damageDice -= 5;
            }
            else {
                this.object.damage.damageDice -= 3;
            }
        }
        else if (id === 'unexpectedattack') {
            this.object.unexpectedAttack = false;
            this.object.defense += 2;
            for (const target of Object.values(this.object.targets)) {
                target.rollData.defense += 2;
                target.rollData.parry += 2;
                target.rollData.evasion += 2;
            }
        }
        else {
            if (id === 'knockback' || id === 'knockdown') {
                this.object.cost.initiative -= 2;
                if (id === 'knockdown') {
                    this.object.triggerKnockdown = false;
                }
            }
            else if (id === 'flurry') {
                this.object.isFlurry = false;
            }
            else {
                this.object.cost.initiative -= 1;
            }
            if (id === 'clash') {
                this.object.isClash = false;
            }
            if (id === 'chopping' && this.object.attackType === 'withering') {
                this.object.damage.damageDice -= 3;
            }
            if (id === 'piercing' && this.object.attackType === 'withering') {
                this.object.damage.ignoreSoak -= 4;
            }
            else if (id === 'fulldefense') {
                this.object.diceModifier += 3;
                this.object.cost.initiative -= 1;
                this.object.triggerFullDefense = true;
            }
            this.object.triggerSelfDefensePenalty = Math.max(0, this.object.triggerSelfDefensePenalty - 1);
        }
        this.render();
    }

    static removeOpposingCharm(event, target) {
        event.stopPropagation();
        let li = target.closest(".item");
        let id = target.dataset.itemId;
        const charm = this.object.opposingCharms.find(opposedCharm => id === opposedCharm._id);
        const index = this.object.opposingCharms.findIndex(opposedCharm => id === opposedCharm._id);
        if (charm) {
            if (charm.timesAdded <= 1) {
                this.object.opposingCharms.splice(index, 1);
            }
            else {
                charm.timesAdded--;
            }
            if (charm.system.diceroller?.opposedbonuses) {
                this.object.targetNumber -= charm.system.diceroller.opposedbonuses.increasetargetnumber;
                this.object.rerollSuccesses -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.rerollsuccesses);
                this.object.gambitDifficulty -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.increasegambitdifficulty, charm.actor);
                if (this.object.showTargets) {
                    const targetValues = Object.values(this.object.targets);
                    if (targetValues.length === 1) {
                        targetValues[0].rollData.guile -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.guile, charm.actor);
                        targetValues[0].rollData.resolve -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.resolve, charm.actor);
                        targetValues[0].rollData.defense -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                        targetValues[0].rollData.parry -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                        targetValues[0].rollData.evasion -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                        targetValues[0].rollData.soak -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.soak, charm.actor);
                        targetValues[0].rollData.shieldInitiative -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.shieldinitiative, charm.actor);
                        targetValues[0].rollData.hardness -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.hardness, charm.actor);
                        targetValues[0].rollData.diceModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.dicemodifier, charm.actor);
                        targetValues[0].rollData.successModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor);
                        targetValues[0].rollData.damageModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.damagemodifier, charm.actor);
                        if (this.object.rollType === 'damage') {
                            targetValues[0].rollData.attackSuccesses -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor);
                        }
                    }
                    else {
                        for (const target of targetValues) {
                            if (target.actor.id === charm.parent.id || targetValues.length === 1) {
                                target.rollData.guile -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.guile, charm.actor);
                                target.rollData.resolve -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.resolve, charm.actor);
                                target.rollData.defense -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                                target.rollData.parry -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                                target.rollData.evasion -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                                target.rollData.soak -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.soak, charm.actor);
                                target.rollData.shieldInitiative -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.shieldinitiative, charm.actor);
                                target.rollData.hardness -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.hardness, charm.actor);
                                target.rollData.diceModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.dicemodifier, charm.actor);
                                target.rollData.successModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor);
                                target.rollData.damageModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.damagemodifier, charm.actor);
                                if (this.object.rollType === 'damage') {
                                    target.rollData.attackSuccesses -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor);
                                }
                            }
                        }
                    }
                }
                else {
                    this.object.defense -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor);
                    this.object.soak -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.soak, charm.actor);
                    this.object.shieldInitiative -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.shieldinitiative, charm.actor);
                    this.object.hardness -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.hardness, charm.actor);
                    this.object.diceModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.dicemodifier, charm.actor);
                    this.object.successModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor);
                    this.object.damage.damageDice -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.damagemodifier, charm.actor);
                    if (this.object.rollType === 'readIntentions') {
                        this.object.difficulty -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.guile, charm.actor);
                    }
                    if (this.object.rollType === 'social') {
                        this.object.difficulty -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.resolve, charm.actor);
                    }
                    if (this.object.rollType === 'damage') {
                        this.object.attackSuccesses -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor);
                    }
                }
                this.object.damage.targetNumber -= charm.system.diceroller.opposedbonuses.increasedamagetargetnumber;
                if (charm.system.diceroller.opposedbonuses.triggeronones !== 'none') {
                    this.object.settings.triggerOnOnes = 'none';
                    this.object.settings.alsoTriggerTwos = false;
                }
                this.object.penaltyModifier -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.penaltymodifier);
                this.object.settings.triggerOnesCap -= this._getFormulaValue(charm.system.diceroller.opposedbonuses.triggeronescap);
            }
        }
        this.render();
    }

    static enableAddCharms() {
        // this.object.charmList = this.actor.rollcharms;
        for (var [ability, charmlist] of Object.entries(this.object.charmList)) {
            if (charmlist.collapse === undefined) {
                charmlist.collapse = (ability !== this.object.ability && ability !== this.object.attribute);
            }
            for (const charm of charmlist.list) {
                if (charm.system.ability === this.object.ability || charm.system.ability === this.object.attribute) {
                    charmlist.collapse = false;
                }
                if (this.object.addedCharms.some((addedCharm) => addedCharm.id === charm._id)) {
                    charmlist.collapse = false;
                    var addedCharm = this.object.addedCharms.find((addedCharm) => addedCharm.id === charm._id);
                    charm.charmAdded = true;
                    charm.timesAdded = addedCharm.timesAdded || 1;
                }
                else {
                    charm.charmAdded = false;
                    charm.timesAdded = 0;
                }
                getEnritchedHTML(charm);
            }
        }
        if (this._isAttackRoll()) {
            this.object.showSpecialAttacks = true;
            if (this.object.rollType !== 'gambit') {
                for (let specialAttack of this.object.specialAttacksList) {
                    if ((specialAttack.id === 'knockback' || specialAttack.id === 'knockdown') && this.object.weaponTags['smashing']) {
                        specialAttack.show = true;
                    }
                    else if (specialAttack.id === 'impale' && this.object.weaponTags['lance']) {
                        specialAttack.show = true;
                    }
                    else if (this.object.weaponTags[specialAttack.id] || specialAttack.id === 'flurry') {
                        specialAttack.show = true;
                    }
                    else if (specialAttack.id === 'aim' || specialAttack.id === 'fulldefense' || specialAttack.id === 'clash' || specialAttack.id === 'unexpectedattack') {
                        specialAttack.show = true;
                    }
                    else {
                        specialAttack.added = false;
                        specialAttack.show = false;
                    }
                }
            }
        }
        this.object.addingCharms = !this.object.addingCharms;
        this.render();
    }

    _autoAddCharm(charm) {
        if (!charm.system.autoaddtorolls) {
            return false;
        }
        switch (charm.system.autoaddtorolls) {
            case 'whenTargeted':
                return false;
            case 'all':
                return true;
            case 'action':
                return (this.object.rollType !== 'useOpposingCharms');
            case 'attacks':
            case 'witheringAttacks':
            case 'decisiveAttacks':
            case 'witheringDecisive':
            case 'gambits':
                if (!this._isAttackRoll()) {
                    return false;
                }
                if (charm.system.autoaddtorolls === 'witheringAttacks') {
                    return this.object.attackType === 'withering';
                }
                if (charm.system.autoaddtorolls === 'decisiveAttacks') {
                    return this.object.attackType === 'decisive';
                }
                if (charm.system.autoaddtorolls === 'witheringDecisive') {
                    return this.object.attackType === 'decisive' || this.object.attackType === 'withering';
                }
                if (charm.system.autoaddtorolls === 'gambits') {
                    return this.object.attackType === 'gambit';
                }
                return this._isAttackRoll();
            case 'opposedRolls':
                return (this.object.rollType === 'useOpposingCharms');
            case 'sameAbility':
                return (charm.type === 'charm' || charm.type === 'merit') && (charm.system.ability === this.object.ability || charm.system.ability === this.object.attribute || (charm.system.attribute && charm.system.attribute === this.object.attribute));
        }
        if (this.object.rollType === charm.system.autoaddtorolls) {
            return true;
        }
        return false;
    }

    async addCharm(item, addCosts = true) {
        var existingAddedCharm = this.object.addedCharms.find((addedCharm) => addedCharm.id === item._id);
        if (existingAddedCharm) {
            existingAddedCharm.timesAdded++;
        }
        else {
            item.timesAdded = 1;
            item.saveId = item.id;
            this.object.addedCharms.push(item);
        }
        for (var charmlist of Object.values(this.object.charmList)) {
            for (const charm of charmlist.list.filter(charm => charm.type !== 'charm' || charm.system.diceroller.enabled)) {
                var existingAddedCharm = this.object.addedCharms.find((addedCharm) => addedCharm._id === charm._id);
                if (existingAddedCharm) {
                    charm.charmAdded = true;
                    charm.timesAdded = existingAddedCharm.timesAdded;
                }
            }
        }
        if (item.type === 'charm' && !item.system.activatable) {
            if (addCosts) {
                if (item.system.keywords.toLowerCase().includes('mute')) {
                    this.object.cost.muteMotes += item.system.cost.motes;
                }
                else {
                    this.object.cost.motes += item.system.cost.motes;
                }
                this.object.cost.anima += item.system.cost.anima;
                this.object.cost.penumbra += item.system.cost.penumbra;
                this.object.cost.willpower += item.system.cost.willpower;
                this.object.cost.silverxp += item.system.cost.silverxp;
                this.object.cost.goldxp += item.system.cost.goldxp;
                this.object.cost.whitexp += item.system.cost.whitexp;
                this.object.cost.initiative += item.system.cost.initiative;
                this.object.cost.grappleControl += item.system.cost.grapplecontrol;
                this.object.cost.limit += item.system.cost.limit;

                if (item.system.cost.aura) {
                    this.object.cost.aura = item.system.cost.aura;
                }
                if (item.system.cost.health > 0) {
                    if (item.system.cost.healthtype === 'bashing') {
                        this.object.cost.healthbashing += item.system.cost.health;
                    }
                    else if (item.system.cost.healthtype === 'lethal') {
                        this.object.cost.healthlethal += item.system.cost.health;
                    }
                    else {
                        this.object.cost.healthaggravated += item.system.cost.health;
                    }
                }
            }

            this.object.restore.motes += this._getFormulaValue(item.system.restore.motes);
            if (item.system.restore.willpoweriscapbreaking) {
                this.object.restore.capBreakingWillpower += this._getFormulaValue(item.system.restore.willpower);
            } else {
                this.object.restore.willpower += this._getFormulaValue(item.system.restore.willpower);
            }
            this.object.restore.health += this._getFormulaValue(item.system.restore.health);
            this.object.restore.initiative += this._getFormulaValue(item.system.restore.initiative);
            this.object.restore.grappleControl += this._getFormulaValue(item.system.restore.grapplecontrol);
            this.object.restore.limit += this._getFormulaValue(item.system.restore.limit);
        }
        if (item.system.diceroller) {
            this.object.diceModifier += this._getFormulaValue(item.system.diceroller.bonusdice);
            this.object.successModifier += this._getFormulaValue(item.system.diceroller.bonussuccesses);
            this.object.ignorePenalties += this._getFormulaValue(item.system.diceroller.ignorepenalties);
            this.object.triggerSelfDefensePenalty += item.system.diceroller.selfdefensepenalty;
            this.object.triggerTargetDefensePenalty += item.system.diceroller.targetdefensepenalty;
            // if (!item.system.diceroller.settings.noncharmdice) {
            //     this.object.charmDiceAdded += this._getFormulaValue(item.system.diceroller.bonusdice);
            // }
            // if (!item.system.diceroller.settings.noncharmsuccesses) {
            //     if (this.actor.system.details.exalt === 'sidereal') {
            //         this.object.charmDiceAdded += this._getFormulaValue(item.system.diceroller.bonussuccesses);
            //     } else {
            //         this.object.charmDiceAdded += (this._getFormulaValue(item.system.diceroller.bonussuccesses) * 2);
            //     }
            // }
            if (item.system.diceroller.doublesuccess < this.object.doubleSuccess) {
                this.object.doubleSuccess = item.system.diceroller.doublesuccess;
            }
            this.object.targetNumber -= item.system.diceroller.decreasetargetnumber;
            for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.reroll)) {
                if (rerollValue) {
                    this.object.reroll[rerollKey].status = true;
                }
            }
            if (item.system.diceroller.rerollfailed) {
                this.object.rerollFailed = item.system.diceroller.rerollfailed;
            }
            if (item.system.diceroller.rolltwice) {
                this.object.rollTwice = item.system.diceroller.rolltwice;
            }
            this.object.rerollNumber += this._getFormulaValue(item.system.diceroller.rerolldice);
            this.object.diceToSuccesses += this._getFormulaValue(item.system.diceroller.diceToSuccesses);

            if (this.object.showTargets) {
                const targetValues = Object.values(this.object.targets);
                for (const target of targetValues) {
                    target.rollData.defense = Math.max(0, target.rollData.defense - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                    target.rollData.parry = Math.max(0, target.rollData.parry - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                    target.rollData.evasion = Math.max(0, target.rollData.evasion - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                    target.rollData.resolve = Math.max(0, target.rollData.resolve - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                    target.rollData.guile = Math.max(0, target.rollData.guile - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                    if (this.object.rollType === 'damage') {
                        target.rollData.attackSuccesses += this._getFormulaValue(item.system.diceroller.bonussuccesses);
                    }
                }
            }
            else {
                this.object.difficulty = Math.max(0, this.object.difficulty - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                this.object.defense = Math.max(0, this.object.defense - this._getFormulaValue(item.system.diceroller.reducedifficulty));
                if (this.object.rollType === 'damage') {
                    this.object.attackSuccesses += this._getFormulaValue(item.system.diceroller.bonussuccesses);
                }
            }

            for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.rerollcap)) {
                if (rerollValue) {
                    this.object.reroll[rerollKey].cap += this._getFormulaValue(rerollValue);
                }
            }
            for (let [key, value] of Object.entries(item.system.diceroller.doublesucccesscaps)) {
                if (value) {
                    this.object.settings.doubleSucccessCaps[key] += this._getFormulaValue(value);
                }
            }
            if (item.system.diceroller.ignorelegendarysize) {
                this.object.settings.ignoreLegendarySize = item.system.diceroller.ignorelegendarysize;
            }
            if (item.system.diceroller.excludeonesfromrerolls) {
                this.object.settings.excludeOnesFromRerolls = item.system.diceroller.excludeonesfromrerolls;
            }

            this.object.damage.damageDice += this._getFormulaValue(item.system.diceroller.damage.bonusdice);
            this.object.damage.damageSuccessModifier += this._getFormulaValue(item.system.diceroller.damage.bonussuccesses);
            if (item.system.diceroller.damage.doublesuccess < this.object.damage.doubleSuccess) {
                this.object.damage.doubleSuccess = item.system.diceroller.damage.doublesuccess;
            }
            this.object.damage.targetNumber -= item.system.diceroller.damage.decreasetargetnumber;
            this.object.overwhelming += this._getFormulaValue(item.system.diceroller.damage.overwhelming);
            this.object.damage.postSoakDamage += this._getFormulaValue(item.system.diceroller.damage.postsoakdamage);
            this.object.damage.diceToSuccesses += this._getFormulaValue(item.system.diceroller.damage.dicetosuccesses);
            for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.damage.reroll)) {
                if (rerollValue) {
                    this.object.damage.reroll[rerollKey].status = true;
                }
            }
            if (item.system.diceroller.damage.rerollfailed) {
                this.object.damage.rerollFailed = item.system.diceroller.damage.rerollfailed;
            }
            if (item.system.diceroller.damage.rolltwice) {
                this.object.damage.rollTwice = item.system.diceroller.damage.rolltwice;
            }
            this.object.damage.rerollNumber += this._getFormulaValue(item.system.diceroller.damage.rerolldice);
            if (item.system.diceroller.damage.threshholdtodamage) {
                this.object.damage.threshholdToDamage = item.system.diceroller.damage.threshholdtodamage;
            }
            if (item.system.diceroller.damage.doublerolleddamage) {
                this.object.damage.doubleRolledDamage = item.system.diceroller.damage.doublerolleddamage;
            }
            if (item.system.diceroller.damage.doublerolleddamage) {
                this.object.damage.doubleRolledDamage = item.system.diceroller.damage.doublerolleddamage;
            }
            this.object.damage.ignoreSoak += this._getFormulaValue(item.system.diceroller.damage.ignoresoak);
            this.object.damage.ignoreHardness += this._getFormulaValue(item.system.diceroller.damage.ignorehardness);

            for (let [rerollKey, rerollValue] of Object.entries(item.system.diceroller.damage.rerollcap)) {
                if (rerollValue) {
                    this.object.damage.reroll[rerollKey].cap += this._getFormulaValue(rerollValue);
                }
            }
            for (let [key, value] of Object.entries(item.system.diceroller.damage.doublesucccesscaps)) {
                if (value) {
                    this.object.settings.damage.doubleSucccessCaps[key] += this._getFormulaValue(value);
                }
            }
            if (item.system.diceroller.damage.excludeonesfromrerolls) {
                this.object.settings.damage.excludeOnesFromRerolls = item.system.diceroller.damage.excludeonesfromrerolls;
            }

            if (item.system.diceroller.activateAura && item.system.diceroller.activateAura !== 'none') {
                this.object.activateAura = item.system.diceroller.activateAura;
            }
            if (item.system.diceroller.triggerontens !== 'none') {
                this.object.settings.triggerOnTens = item.system.diceroller.triggerontens;
                this.object.settings.alsoTriggerNines = item.system.diceroller.alsotriggernines;
            }
            this.object.settings.triggerTensCap += this._getFormulaValue(item.system.diceroller.triggertenscap);

            if (item.system.diceroller.damage.triggerontens !== 'none') {
                this.object.settings.damage.triggerOnTens = item.system.diceroller.damage.triggerontens;
                this.object.settings.damage.alsoTriggerNines = item.system.diceroller.damage.alsotriggernines;
            }
            this.object.settings.damage.triggerTensCap += this._getFormulaValue(item.system.diceroller.damage.triggertenscap);
            if (item.system.diceroller.triggerontens !== 'none') {
                this.object.settings.triggerOnTens = item.system.diceroller.triggerontens;
            }
            if (this.object.rollType === 'useOpposingCharms') {
                this.object.addOppose.addedBonus.dice += this._getFormulaValue(item.system.diceroller.opposedbonuses.dicemodifier);
                this.object.addOppose.addedBonus.successes += this._getFormulaValue(item.system.diceroller.opposedbonuses.successmodifier);
                this.object.addOppose.addedBonus.defense += this._getFormulaValue(item.system.diceroller.opposedbonuses.defense);
                this.object.addOppose.addedBonus.soak += this._getFormulaValue(item.system.diceroller.opposedbonuses.soak);
                this.object.addOppose.addedBonus.hardness += this._getFormulaValue(item.system.diceroller.opposedbonuses.hardness);
                this.object.addOppose.addedBonus.damage += this._getFormulaValue(item.system.diceroller.opposedbonuses.damagemodifier);
                this.object.addOppose.addedBonus.resolve += this._getFormulaValue(item.system.diceroller.opposedbonuses.resolve);
                this.object.addOppose.addedBonus.guile += this._getFormulaValue(item.system.diceroller.opposedbonuses.guile);
            }
            this._calculateAnimaGain();
        }

        await this._addBonuses(item, 'itemAdded', "benefit");
        //Test
        // this._addBonuses(item, 'beforeRoll', "benefit");
        this.render();
    }

    _getFormulaValue(charmValue, overrideActor, item) {
        if (!charmValue || charmValue === "0") return 0;

        // Check for negative value notation and clean up
        let negativeValue = false;
        if (charmValue.startsWith('-(') && charmValue.endsWith(')')) {
            charmValue = charmValue.slice(2, -1); // Remove `-(...)`
            negativeValue = true;
        }

        // Helper function to evaluate a single operation
        const evaluate = (leftVar, operand, rightVar) => {
            switch (operand) {
                case '+': return leftVar + rightVar;
                case '-': return leftVar - rightVar;
                case '*': return leftVar * rightVar;
                case '/>': return Math.ceil(leftVar / rightVar);
                case '/<': return Math.floor(leftVar / rightVar);
                case '|': return Math.max(leftVar, rightVar);
                case 'cap': return Math.min(leftVar, rightVar);
                default: throw new Error(`Unknown operator: ${operand}`);
            }
        };

        // Helper function to parse values (operands)
        const parseValue = (token) => this._getActorFormulaValue(token.trim(), overrideActor, item);

        // Recursive function to evaluate expressions with parentheses and operations
        const evaluateExpression = (expression) => {
            // Match parentheses and solve inner expressions first
            while (expression.includes('(')) {
                expression = expression.replace(/\(([^()]+)\)/g, (_, inner) => evaluateExpression(inner));
            }

            // Split expression into tokens by operators, respecting order of operations
            const operators = [['*', '/>', '/<'], ['+', '-'], ['|', 'cap']]; // Order of precedence
            let tokens = expression.split(/(\s+)/).filter(token => token.trim() !== ''); // Split and filter whitespace

            for (const operatorGroup of operators) {
                let i = 0;
                while (i < tokens.length) {
                    const token = tokens[i];
                    if (operatorGroup.includes(token)) {
                        const leftVar = parseValue(tokens[i - 1]);
                        const rightVar = parseValue(tokens[i + 1]);
                        const result = evaluate(leftVar, token, rightVar);
                        tokens.splice(i - 1, 3, result.toString()); // Replace operation with result
                        i = i - 1; // Adjust index after splice
                    } else {
                        i++;
                    }
                }
            }

            return parseValue(tokens[0]);
        };

        // Evaluate the expression and apply the negative sign if necessary
        const rollerValue = evaluateExpression(charmValue);
        return negativeValue ? -rollerValue : rollerValue;
    }

    _getBooleanFormulaValue(charmValue, opposedCharmActor = null, item = null) {
        if (typeof charmValue === 'boolean') {
            return charmValue;
        }
        if (charmValue) {
            const operandRegex = /(==|!=|<=|>=|<|>)/;

            // Check if the operand exists in the string
            if (!operandRegex.test(charmValue)) {
                return false;
            }

            // Split the formula string based on operand
            const [leftOperand, operand, rightOperand] = charmValue.split(operandRegex);

            let leftVar = this._getFormulaValue(leftOperand.trim(), opposedCharmActor, item);
            let rightVar = this._getFormulaValue(rightOperand.trim(), opposedCharmActor, item);

            // Perform operation based on operand
            switch (operand) {
                case "==":
                    return leftVar == rightVar;
                case "!=":
                    return leftVar != rightVar;
                case "<=":
                    return leftVar <= rightVar;
                case ">=":
                    return leftVar >= rightVar;
                case "<":
                    return leftVar < rightVar;
                case ">":
                    return leftVar > rightVar;
                default:
                    console.log("Invalid Operator");
                    return false;
            }
        }
        return false;
    }

    _getRerollFormulaCap(formula, damage = false, opposedCharmActor = null) {
        const rerollFaceMap = {
            '1': 'one',
            '2': 'two',
            '3': 'three',
            '4': 'four',
            '5': 'five',
            '6': 'six',
            '7': 'seven',
            '8': 'eight',
            '9': 'nine',
            '10': 'ten',
        }

        if (formula.includes('cap')) {
            const match = formula.match(/^(\d+)\s+cap\s+(\(?.*?\)?)$/);

            if (!match) {
                console.error("Invalid formula format:", formula);
                return;
            }

            const fixedValue = parseInt(match[1], 10); // First number (e.g., 9)
            const cappedExpression = match[2].trim(); // Expression with parentheses

            var split = formula.split(' ');
            if (rerollFaceMap[fixedValue]) {
                if (damage) {
                    this.object.damage.reroll[rerollFaceMap[fixedValue]].status = true;
                    this.object.damage.reroll[rerollFaceMap[fixedValue]].cap = this._getActorFormulaValue(cappedExpression, opposedCharmActor);
                } else {
                    this.object.damage.reroll[rerollFaceMap[fixedValue]].status = true;
                    this.object.damage.reroll[rerollFaceMap[fixedValue]].cap = this._getActorFormulaValue(cappedExpression, opposedCharmActor);
                }
            }
        }
        else {
            if (rerollFaceMap[formula]) {
                if (damage) {
                    this.object.damage.reroll[rerollFaceMap[formula]].status = true;
                } else {
                    this.object.reroll[rerollFaceMap[formula]].status = true;
                }
            }
        }
    }

    _getModifierFormula(formula, overrideActor = null, diceRollType) {
        if (!formula) {
            return;
        }
        const effectSplit = formula.split(':');
        if (!effectSplit[0] || !effectSplit[1]) {
            return;
        }
        const updateValue = this._getFormulaValue(effectSplit[1], overrideActor);

        this.object.modifierUpdates.push({
            key: effectSplit[0],
            value: updateValue,
        });
    }

    _getCappedFormula(formula, overrideActor = null) {
        let value = 0;
        let cap = 0;

        if (formula.includes('cap')) {
            // let split = formula.split(' ');
            const match = formula.match(/^(\d+)\s+cap\s+(\(?.*?\)?)$/);

            if (!match) {
                console.error("Invalid formula format:", formula);
                return {
                    value: 10,
                    cap: 0,
                };
            }

            const fixedValue = parseInt(match[1], 10); // First number (e.g., 9)
            const cappedExpression = match[2].trim(); // Expression with parentheses

            value = fixedValue;
            cap = this._getFormulaValue(cappedExpression, overrideActor);
        }
        else {
            value = parseInt(formula);
        }
        return {
            value,
            cap
        }
    }

    _getSpecificDiceTriggerFormula(formula, overrideActor = null, diceRollType) {
        if (!formula) {
            return;
        }
        const effectSplit = formula.split(':');
        if (!effectSplit[0] || !effectSplit[1]) {
            return;
        }
        const newEffect = {
            face: effectSplit[0],
            effect: effectSplit[1],
            cap: effectSplit[2] ? Math.max(0, this._getFormulaValue(effectSplit[2], overrideActor)) : 0,
            triggerOnRerolledDice: effectSplit[3] ? true : false,
            diceRollType: diceRollType,
            diceCurrentlyUsed: 0,
        }
        if (diceRollType === 'diceRoll') {
            if (this.object.diceRoll) {
                this._specificDieFaceEffect(this.object.diceRoll, newEffect);
            } else {
                this.object.effectsOnSpecificDice.push(newEffect);
            }
        }
        if (diceRollType === 'damageRoll') {
            if (this.object.damageDiceRollResults) {
                this._specificDieFaceEffect(this.object.damageDiceRollResults.diceRoll, newEffect);
            } else {
                this.object.effectsOnSpecificDice.push(newEffect);
            }
        }
        if (diceRollType === 'opposed') {
            if (this.object.opposingDiceRoll) {
                this._specificDieFaceEffect(this.object.opposingDiceRoll, newEffect);
            } else {
                this.object.effectsOnSpecificDice.push(newEffect);
            }
        }
    }

    _getHealthFormula(formula) {
        let numberValue = formula.replace(/[^0-9]/g, '');
        if (numberValue) {
            if (formula.includes('a')) {
                this.object.cost.healthaggravated += parseInt(numberValue);
            } else if (formula.includes('b')) {
                this.object.cost.healthbashing += parseInt(numberValue);
            } else {
                this.object.cost.healthlethal += parseInt(numberValue);
            }
        }
    }

    _getActorFormulaValue(formula, overrideActor = null, item = null) {
        let formulaVal = 0;
        let forumlaActor = this.actor;
        if (overrideActor) {
            forumlaActor = overrideActor;
        }
        if (parseInt(formula)) {
            return parseInt(formula);
        }
        if (formula?.toLowerCase() === 'itemadded' && item) {
            return item.timesAdded || 0;
        }
        if (formula?.toLowerCase() === 'thresholdsuccesses' || formula?.toLowerCase() === 'extrasuccesses') {
            return this.object.thresholdSuccesses || 0;
        }
        if (formula.toLowerCase() === 'activationcount' && item) {
            return item.flags?.exaltedthird?.currentIterationsActive ?? 1;
        }
        if (formula?.toLowerCase() === 'damagedealt') {
            if (this.object.initiativeDamageDealt) {
                return this.object.initiativeDamageDealt;
            }
            return this.object.damageLevelsDealt || 0;
        }
        if (formula?.toLowerCase() === 'initiativedamagedealt') {
            return this.object.initiativeDamageDealt || 0;
        }
        if (formula?.toLowerCase() === 'craftrating') {
            return parseInt(this.object.craftRating || 0);
        }
        if (formula?.toLowerCase() === 'rollsuccesses') {
            return this.object.diceRollTotal || 0;
        }
        if (formula?.toLowerCase() === 'unuseddicerollsuccesses') {
            return this.object.unusedDiceRollTotal || 0;
        }
        if (formula?.toLowerCase() === 'gambitdifficulty') {
            return this.object.gambitDifficulty || 0;
        }
        if (formula?.toLowerCase() === 'craftobjectives') {
            return this.object.objectivesCompleted || 0;
        }
        if (formula?.toLowerCase() === 'target-defense') {
            return this.object.defense || 0;
        }
        if (formula?.toLowerCase() === 'overwhelming') {
            return this.object.overwhelming || 0;
        }
        if (formula?.toLowerCase() === 'postsoakdamage') {
            return this.object.damage.postSoakDamage || 0;
        }
        if (formula?.toLowerCase() === 'stunt') {
            return {
                '': 0,
                'none': 0,
                'bank': 1,
                'one': 1,
                'two': 2,
                'three': 3,
            }[this.object.stunt] || 0;
        }
        if (formula?.toLowerCase() === 'rangebands') {
            return {
                'close': 0,
                'short': 1,
                'medium': 2,
                'long': 3,
                'extreme': 4,
            }[this.object.range];
        }
        if (formula?.toLowerCase() === 'baseinitiative') {
            return this.actor.system.baseinitiative.value + this.object.baseInitiativeModifier;
        }
        if (formula?.toLowerCase() === 'dicecap') {
            let diceCapReturnValue = forumlaActor.type === 'character' ? forumlaActor.getCharacterDiceCapValue(this.object.ability, this.object.attribute, this.object.specialty, this.object.excellencyBonus) : forumlaActor.getNpcDiceCapValue(this.object.baseAccuracy || this.object.pool);
            return diceCapReturnValue?.dice || 0;
        }
        if (formula?.toLowerCase() === 'weaponaccuracy') {
            if (this.actor.type === 'npc') {
                return 0;
            }
            return this.object.weaponAccuracy || 0;
        }
        if (formula.includes('target-')) {
            formula = formula.replace('target-', '');
            if (this.object.target?.actor) {
                forumlaActor = this.object.target?.actor;
            }
            else if (Object.values(this.object.targets)[0]) {
                const targetValues = Object.values(this.object.targets);
                forumlaActor = targetValues[0].actor;
            }
            else {
                return 0;
            }
        }
        if (formula.includes('rerollfaces-')) {
            formula = formula.replace('rerollfaces-', '');
            let countRerolledDice = false;
            if (!parseInt(formula)) {
                return 0;
            }
            if (this.object.diceRoll) {
                return this.object.diceRoll.filter(die => die.rerolled && die.result === parseInt(formula)).length;
            } else {
                return 0;
            }
        }
        else if (formula.includes('damagerollfaces-')) {
            formula = formula.replace('damagerollfaces-', '');
            if (this.object.damageDiceRollResults) {
                return this._getDieFaceFormula(formula, this.object.damageDiceRollResults.diceRoll);
            } else {
                return 0;
            }
        }
        else if (formula.includes('rollfaces-')) {
            formula = formula.replace('rollfaces-', '');
            return this._getDieFaceFormula(formula, this.object.diceRoll);
        }

        // TODO
        // if (formula.includes('opposedrollfaces-')) {
        //     formula = formula.replace('opposedrollfaces-', '');
        //     let countRerolledDice = false;
        //     if (formula.includes('-precedence')) {
        //         formula = formula.replace('-precedence', '');
        //         countRerolledDice = true;
        //     }
        //     if (!parseInt(formula)) {
        //         return 0;
        //     }
        //     if (this.object.opposingDiceRoll) {
        //         return this.object.opposingDiceRoll.filter(die => (countRerolledDice || (!die.rerolled && !die.successCanceled)) && die.result === parseInt(formula)).length;
        //     } else {
        //         return 0;
        //     }
        // }
        if (formula.includes('attacker-')) {
            formula = formula.replace('attacker-', '');
            if (this.object.rollType === 'useOpposingCharms') {
                if (this.object.attacker) {
                    forumlaActor = this.object.attacker;
                } else {
                    return 0;
                }
            } else {
                forumlaActor = this.actor;
            }
        }
        let negativeValue = false;
        if (formula.includes('-')) {
            formula = formula.replace('-', '');
            negativeValue = true;
        }
        if (forumlaActor.getRollData()[formula]?.value) {
            formulaVal = forumlaActor.getRollData()[formula]?.value;
        }
        if (negativeValue) {
            formulaVal *= -1;
        }
        if (formula === 'initiative' || formula === 'willpower') {
            formulaVal = Math.max(0, formulaVal - this.object.cost[formula]);
        }
        return formulaVal;
    }

    _getDieFaceFormula(formula, diceRoll) {
        let countRerolledDice = false;
        if (formula.includes('-precedence')) {
            formula = formula.replace('-precedence', '');
            countRerolledDice = true;
        }
        if (diceRoll) {
            if (formula.includes('success')) {
                return diceRoll.filter(die => (die.result >= this.object.targetNumber) && !die.successCanceled).length;
            } else if (formula.includes('failure')) {
                return diceRoll.filter(die => (((!die.rerolled || countRerolledDice) && die.result < this.object.targetNumber))).length;
            } else {
                if (!parseInt(formula)) {
                    return 0;
                }
                return diceRoll.filter(die => (countRerolledDice || ((!die.rerolled || die.result >= this.object.targetNumber) && !die.successCanceled)) && die.result === parseInt(formula)).length;
            }
        } else {
            return 0;
        }

    }

    async addMultiOpposedBonuses(data) {
        for (const charm of data.charmList) {
            charm.actor = data.actor;
            let timesAdded = charm.timesAdded;
            for (let i = 0; i < timesAdded; i++) {
                await this.addOpposedBonus(charm);
            }
        }
        if (this.object.showTargets) {
            const targetValues = Object.values(this.object.targets);
            if (targetValues.length === 1) {
                targetValues[0].rollData.diceModifier += data.dice;
                targetValues[0].rollData.successModifier += data.successes;
                targetValues[0].rollData.guile += data.guile;
                targetValues[0].rollData.resolve += data.resolve;
                targetValues[0].rollData.defense += data.defense;
                targetValues[0].rollData.evasion += data.defense;
                targetValues[0].rollData.parry += data.defense;
                targetValues[0].rollData.soak += data.soak;
                targetValues[0].rollData.hardness += data.hardness;
                targetValues[0].rollData.damageModifier += data.damage;
                if (this.object.rollType === 'damage') {
                    targetValues[0].rollData.attackSuccesses += data.successes;
                }
            }
            else {
                for (const target of targetValues) {
                    if (target.actor.id === data.actor._id || targetValues.length === 1) {
                        target.rollData.diceModifier += data.dice;
                        target.rollData.successModifier += data.successes;
                        target.rollData.guile += data.guile;
                        target.rollData.resolve += data.resolve;
                        target.rollData.defense += data.defense;
                        target.rollData.evasion += data.defense;
                        target.rollData.parry += data.defense;
                        target.rollData.soak += data.soak;
                        target.rollData.hardness += data.hardness;
                        target.rollData.damageModifier += data.damage;
                        if (this.object.rollType === 'damage') {
                            target.rollData.attackSuccesses += data.successes;
                        }
                    }
                }
            }
        }
        else {
            this.object.defense += data.defense;
            this.object.soak += data.soak;
            this.object.hardness += data.hardness;
            this.object.diceModifier += data.dice;
            if (this.object.rollType === 'readIntentions') {
                this.object.difficulty += data.guile;
            }
            if (this.object.rollType === 'social') {
                this.object.difficulty += data.resolve;
            }
            this.object.successModifier += data.successes;
            this.object.damage.damageDice += data.damage;
            if (this.object.rollType === 'damage') {
                this.object.attackSuccesses += data.successes;
            }
        }
        this.render();
    }

    async addOpposingCharm(charm) {
        if (this.object.rollType === 'useOpposingCharms') {
            this.addCharm(charm);
        } else {
            await this.addOpposedBonus(charm);
            this.render();
        }
    }

    async addOpposingRoll(data) {
        if (this.object.showTargets) {
            for (const target of Object.values(this.object.targets)) {
                if (target.actor.id === data.actor._id || this.object.showTargets === 1) {
                    target.rollData.opposingDiceRoll = data.diceRoll;
                    target.rollData.opposingDiceDisplay = data.diceDisplay;
                    target.rollData.opposingRollTotal = data.total;
                    if (target.rollData.difficulty === 0) {
                        target.rollData.difficulty = data.total;
                    }
                    if (target.rollData.defenseType === 'clash') {
                        target.rollData.defense = data.total;
                    }
                }
            }
        } else {
            this.object.opposingDiceRoll = data.diceRoll;
            this.object.opposingDiceDisplay = data.diceDisplay;
            if (this.object.difficulty === 0) {
                this.object.difficulty = data.total;
                this.object.opposingDiceTotal = data.total;
            }
        }
        this.render();
    }

    async addOpposedBonus(charm) {
        const addedCharm = this.object.opposingCharms.find(opposedCharm => charm._id === opposedCharm._id);
        if (addedCharm) {
            addedCharm.charmAdded = true;
            addedCharm.timesAdded++;
        }
        else {
            charm.charmAdded = true;
            charm.timesAdded = 1;
            getEnritchedHTML(charm);
            this.object.opposingCharms.push(charm);
        }
        if (charm.system.diceroller?.opposedbonuses) {
            this.object.targetNumber += charm.system.diceroller.opposedbonuses.increasetargetnumber;
            this.object.rerollSuccesses += this._getFormulaValue(charm.system.diceroller.opposedbonuses.rerollsuccesses, charm.actor, charm);
            this.object.gambitDifficulty += this._getFormulaValue(charm.system.diceroller.opposedbonuses.increasegambitdifficulty, charm.actor, charm);
            if (this.object.showTargets) {
                const targetValues = Object.values(this.object.targets);
                if (targetValues.length === 1) {
                    targetValues[0].rollData.guile += this._getFormulaValue(charm.system.diceroller.opposedbonuses.guile, charm.actor, charm);
                    targetValues[0].rollData.resolve += this._getFormulaValue(charm.system.diceroller.opposedbonuses.resolve, charm.actor, charm);
                    targetValues[0].rollData.defense += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                    targetValues[0].rollData.parry += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                    targetValues[0].rollData.evasion += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                    targetValues[0].rollData.soak += this._getFormulaValue(charm.system.diceroller.opposedbonuses.soak, charm.actor, charm);
                    targetValues[0].rollData.shieldInitiative += this._getFormulaValue(charm.system.diceroller.opposedbonuses.shieldinitiative, charm.actor, charm);
                    targetValues[0].rollData.hardness += this._getFormulaValue(charm.system.diceroller.opposedbonuses.hardness, charm.actor, charm);
                    targetValues[0].rollData.diceModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.dicemodifier, charm.actor, charm);
                    targetValues[0].rollData.successModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor, charm);
                    targetValues[0].rollData.damageModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.damagemodifier, charm.actor, charm);
                    if (this.object.rollType === 'damage') {
                        targetValues[0].rollData.attackSuccesses += this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor, charm);
                    }
                }
                else {
                    for (const target of targetValues) {
                        if (target.actor.id === charm.parent.id || targetValues.length === 1) {
                            target.rollData.guile += this._getFormulaValue(charm.system.diceroller.opposedbonuses.guile, charm.actor, charm);
                            target.rollData.resolve += this._getFormulaValue(charm.system.diceroller.opposedbonuses.resolve, charm.actor, charm);
                            target.rollData.defense += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                            target.rollData.parry += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                            target.rollData.evasion += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                            target.rollData.soak += this._getFormulaValue(charm.system.diceroller.opposedbonuses.soak, charm.actor, charm);
                            target.rollData.shieldInitiative += this._getFormulaValue(charm.system.diceroller.opposedbonuses.shieldinitiative, charm.actor, charm);
                            target.rollData.hardness += this._getFormulaValue(charm.system.diceroller.opposedbonuses.hardness, charm.actor, charm);
                            target.rollData.diceModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.dicemodifier, charm.actor, charm);
                            target.rollData.successModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor, charm);
                            target.rollData.damageModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.damagemodifier, charm.actor, charm);
                            if (this.object.rollType === 'damage') {
                                target.rollData.attackSuccesses += this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor, charm);
                            }
                        }
                    }
                }
            }
            else {
                this.object.defense += this._getFormulaValue(charm.system.diceroller.opposedbonuses.defense, charm.actor, charm);
                this.object.soak += this._getFormulaValue(charm.system.diceroller.opposedbonuses.soak, charm.actor, charm);
                this.object.shieldInitiative += this._getFormulaValue(charm.system.diceroller.opposedbonuses.shieldinitiative, charm.actor, charm);
                this.object.hardness += this._getFormulaValue(charm.system.diceroller.opposedbonuses.hardness, charm.actor, charm);
                this.object.diceModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.dicemodifier, charm.actor, charm);
                this.object.successModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor, charm);
                this.object.damage.damageDice += this._getFormulaValue(charm.system.diceroller.opposedbonuses.damagemodifier, charm.actor, charm);
                if (this.object.rollType === 'readIntentions') {
                    this.object.difficulty += this._getFormulaValue(charm.system.diceroller.opposedbonuses.guile, charm.actor, charm);
                }
                if (this.object.rollType === 'social') {
                    this.object.difficulty += this._getFormulaValue(charm.system.diceroller.opposedbonuses.resolve, charm.actor, charm);
                }
                if (this.object.rollType === 'damage') {
                    this.object.attackSuccesses += this._getFormulaValue(charm.system.diceroller.opposedbonuses.successmodifier, charm.actor, charm);
                }
            }
            this.object.damage.targetNumber += charm.system.diceroller.opposedbonuses.increasedamagetargetnumber;
            if (charm.system.diceroller.opposedbonuses.triggeronones !== 'none') {
                this.object.settings.triggerOnOnes = charm.system.diceroller.opposedbonuses.triggeronones;
                this.object.settings.alsoTriggerTwos = charm.system.diceroller.opposedbonuses.alsotriggertwos;
            }
            this.object.penaltyModifier += this._getFormulaValue(charm.system.diceroller.opposedbonuses.penaltymodifier, charm.actor, charm);
            this.object.settings.triggerOnesCap += this._getFormulaValue(charm.system.diceroller.opposedbonuses.triggeronescap, charm.actor, charm);
        }
        await this._addBonuses(charm, 'itemAdded', "opposed");
    }

    async _inflictOnTarget() {
        if (this.object.target) {
            if (this.object.steal.motes.max) {
                this.object.updateTargetActorData = true;
                const { spentPeripheral, spentPersonal } = this._lowerMotes(this.object.target.actor, this.object.steal.motes.max);
                this.object.steal.motes.gained += (spentPeripheral + spentPersonal);
                this.object.newTargetData.system.motes.peripheral.value = Math.max(0, this.object.newTargetData.system.motes.peripheral.value - spentPeripheral);
                this.object.newTargetData.system.motes.personal.value = Math.max(0, this.object.newTargetData.system.motes.personal.value - spentPersonal);
            }
            if (this.object.steal.initiative.max) {
                this.object.restore.initiative += this.object.steal.initiative.max;
                this._subtractTargetInitiative(this.object.steal.initiative.max);
            }
            if (this.object.subtract.motes) {
                this.object.updateTargetActorData = true;
                const { spentPeripheral, spentPersonal } = this._lowerMotes(this.object.target.actor, this.object.subtract.motes);
                this.object.newTargetData.system.motes.peripheral.value = Math.max(0, this.object.newTargetData.system.motes.peripheral.value - spentPeripheral);
                this.object.newTargetData.system.motes.personal.value = Math.max(0, this.object.newTargetData.system.motes.personal.value - spentPersonal);
            }
            if (this.object.subtract.personalMotes) {
                this.object.updateTargetActorData = true;
                this.object.newTargetData.system.motes.personal.value = Math.max(0, this.object.newTargetData.system.motes.personal.value - this.object.subtract.personalMotes);
            }
            if (this.object.subtract.peripheralMotes) {
                this.object.updateTargetActorData = true;
                this.object.newTargetData.system.motes.personal.value = Math.max(0, this.object.newTargetData.system.motes.peripheral.value - this.object.subtract.peripheralMotes);
            }
            if (this.object.subtract.initiative) {
                this._subtractTargetInitiative(this.object.subtract.initiative);
            }
            if (this.object.subtract.willpower) {
                this.object.updateTargetActorData = true;
                this.object.newTargetData.system.willpower.value = Math.max(0, this.object.newTargetData.system.willpower.value - this.object.subtract.willpower);
            }
            if (this.object.restoreOnTarget.initiative) {
                this.object.updateTargetInitiative = true;
                this.object.newTargetInitiative += this.object.restoreOnTarget.initiative;
            }
            if (this.object.restoreOnTarget.willpower) {
                this.object.updateTargetInitiative = true;
                this.object.newTargetData.system.willpower.value = Math.min(this.object.newTargetData.system.willpower.max, this.object.newTargetData.system.willpower.value + this.object.restoreOnTarget.willpower);
            }
            if (this.object.restoreOnTarget.motes) {
                this.object.updateTargetActorData = true;
                if ((this.object.target.actor.system?.settings?.charmmotepool || 'peripheral') === 'personal') {
                    this.object.newTargetData.system.motes.personal.value = Math.min(this.object.newTargetData.system.motes.personal.max, this.object.newTargetData.system.motes.personal.value + this.object.restoreOnTarget.motes);
                }
                else {
                    this.object.newTargetData.system.motes.peripheral.value = Math.min(this.object.newTargetData.system.motes.peripheral.max, this.object.newTargetData.system.motes.peripheral.value + this.object.restoreOnTarget.motes);
                }
            }
            if (this.object.targetDoesntResetOnslaught) {
                this.object.newTargetData.system.dontresetonslaught = true;
            }
        }
    }

    async useOpposingCharms() {
        const addingCharms = [];
        for (const charm of this.object.addedCharms) {
            const newCharm = foundry.utils.duplicate(charm);
            newCharm.timesAdded = charm.timesAdded;
            addingCharms.push(newCharm);
        }
        const data = {
            charmList: addingCharms,
            dice: this.object.addOppose.manualBonus.dice,
            successes: this.object.addOppose.manualBonus.successes,
            defense: this.object.addOppose.manualBonus.defense,
            soak: this.object.addOppose.manualBonus.soak,
            guile: this.object.addOppose.manualBonus.guile,
            resolve: this.object.addOppose.manualBonus.resolve,
            hardness: this.object.addOppose.manualBonus.hardness,
            damage: this.object.addOppose.manualBonus.damage,
        }

        if (game.rollForm) {
            data.actor = this.actor;
            await game.rollForm.addMultiOpposedBonuses(data);
        }

        game.socket.emit('system.exaltedthird', {
            type: 'addMultiOpposingCharms',
            data: data,
            actorId: this.actor._id,
        });
        const messageContent = await foundry.applications.handlebars.renderTemplate("systems/exaltedthird/templates/chat/added-opposing-charms-card.html", {
            actor: this.actor,
            addingCharms: this.object.addedCharms,
        });
        ChatMessage.create({
            user: game.user.id,
            content: messageContent,
            style: CONST.CHAT_MESSAGE_STYLES.OTHER,
            flags: {
                "exaltedthird": {
                    targetActorId: null,
                    targetTokenId: null,
                }
            },
        });
        await this._updateRollerResources();
        this.close();
    }

    async _updateSpecialtyList() {
        const customAbility = this.actor.customabilities.find(x => x._id === this.object.ability);
        if (customAbility) {
            if (customAbility.system.abilitytype === 'craft') {
                this.object.specialtyList = this.actor.specialties.filter((specialty) => specialty.system.ability === 'craft');
            }
            else if (customAbility.system.abilitytype === 'martialart') {
                this.object.specialtyList = this.actor.specialties.filter((specialty) => specialty.system.ability === 'martialarts');
            } else {
                this.object.specialtyList = []
            }
            this.object.specialtyList = this.object.specialtyList.concat(this.actor.specialties.filter((specialty) => specialty.system.ability === customAbility._id));
        }
        else {
            if (this.actor.type === 'npc') {
                this.object.specialtyList = this.actor.specialties;
            }
            else {
                this.object.specialtyList = this.actor.specialties.filter((specialty) => specialty.system.ability === this.object.ability);
            }
        }
        this.object.specialtyList = this.object.specialtyList.reduce((acc, specialty) => {
            acc[specialty._id] = specialty.name;
            return acc;
        }, {});
        this.object.specialtyList[''] = "Ex3.NoSpecialty";
    }

    // Dovie'andi se tovya sagain.
    async _rollTheDice(dice, diceModifiers, doublesRolled, numbersRerolled) {
        let total = 0;
        let tensTriggered = 0;
        let onesTriggered = 0;
        let results = null;
        const numbersChart = {
            1: 'one',
            2: 'two',
            3: 'three',
            4: 'four',
            5: 'five',
            6: 'six',
            7: 'seven',
            8: 'eight',
            9: 'nine',
            10: 'ten',
        }
        const doublesChart = {
            7: 'sevens',
            8: 'eights',
            9: 'nines',
            10: 'tens',
        }
        let rerolls = [];
        for (let rerollValue in diceModifiers.reroll) {
            if (diceModifiers.reroll[rerollValue].status) {
                rerolls.push(diceModifiers.reroll[rerollValue].number);
            }
        }
        let roll = await new Roll(`${dice}d10cs>=${diceModifiers.targetNumber}`).evaluate();
        results = roll.dice[0].results;
        total = roll.total;
        if (rerolls.length > 0) {
            while (results.some(dieResult => (rerolls.includes(dieResult.result) && !dieResult.rerolled && (diceModifiers.reroll[numbersChart[dieResult.result]].cap === 0 || diceModifiers.reroll[numbersChart[dieResult.result]].cap > numbersRerolled[dieResult.result])))) {
                let toReroll = 0;
                for (const diceResult of results) {
                    if (!diceResult.rerolled && rerolls.includes(diceResult.result)) {
                        if (diceModifiers.reroll[numbersChart[diceResult.result]].cap === 0 || diceModifiers.reroll[numbersChart[diceResult.result]].cap > numbersRerolled[diceResult.result]) {
                            toReroll++;
                            numbersRerolled[diceResult.result] += 1;
                            diceResult.rerolled = true;
                        }
                    }
                }
                let rerollRoll = await new Roll(`${toReroll}d10cs>=${diceModifiers.targetNumber}`).evaluate();
                results = results.concat(rerollRoll.dice[0].results);
                total += rerollRoll.total;
            }
        }
        for (let dice of results) {
            if (dice.result >= diceModifiers.doubleSuccess && dice.result >= diceModifiers.targetNumber) {
                if (diceModifiers.settings.doubleSucccessCaps[doublesChart[dice.result]] === 0 || diceModifiers.settings.doubleSucccessCaps[doublesChart[dice.result]] > doublesRolled[dice.result]) {
                    total += 1;
                    dice.doubled = true;
                    doublesRolled[dice.result] += 1;
                }
            }
            if ((dice.result === 10 || (dice.result === 9 && diceModifiers.settings.alsoTriggerNines)) && diceModifiers.settings.triggerOnTens === 'rerolllDie' && (diceModifiers.settings.triggerTensCap === 0 || diceModifiers.settings.triggerTensCap > tensTriggered)) {
                diceModifiers.rerollNumber += 1;
                tensTriggered += 1;
            }
            if ((dice.result === 1 || (dice.result === 2 && diceModifiers.settings.alsoTriggerTwos)) && diceModifiers.settings.triggerOnOnes === 'rerollSuccesses' && (diceModifiers.settings.triggerOnesCap === 0 || diceModifiers.settings.triggerOnesCap > onesTriggered)) {
                diceModifiers.rerollSuccesses += 1;
                onesTriggered += 1;
            }
        }

        for (const dieFaceTrigger of this.object.effectsOnSpecificDice.filter(faceTrigger => faceTrigger.diceRollType === 'diceRoll' && faceTrigger.effect.toLowerCase() === 'rerollsuccesses')) {
            this._specificDieFaceEffect(results, dieFaceTrigger, diceModifiers);
        }

        let rollResult = {
            roll: roll,
            results: results,
            total: total,
        };

        return rollResult;
    }

    async _simpleRoll(dice, doubleSuccess = 10) {
        let total = 0;
        let results = null;
        let roll = await new Roll(`${dice}d10cs>=7`).evaluate();
        results = roll.dice[0].results;
        total = roll.total;
        for (let dice of results) {
            if (dice.result >= doubleSuccess) {
                total += 1;
                dice.doubled = true;
            }
        }
        let rollResult = {
            roll: roll,
            results: results,
            total: total,
        };
        return rollResult;
    }

    async _calculateRoll(dice, diceModifiers) {
        const doublesRolled = {
            7: 0,
            8: 0,
            9: 0,
            10: 0,
        }
        const numbersRerolled = {
            1: 0,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
            6: 0,
            7: 0,
            8: 0,
            9: 0,
            10: 0,
        }
        //Base Roll
        let rollResults = await this._rollTheDice(dice, diceModifiers, doublesRolled, numbersRerolled);
        let diceRoll = rollResults.results;
        let total = rollResults.total;
        var possibleRerolls = 0;
        var possibleSuccessRerolls = 0;
        diceRoll.forEach((item, index) => item.originalIndex = index);
        // Reroll Failed Number
        if (diceModifiers.rerollFailed) {
            for (const diceResult of diceRoll.sort((a, b) => a.result - b.result)) {
                if (!diceResult.rerolled && diceResult.result < this.object.targetNumber && (!diceModifiers.settings.excludeOnesFromRerolls || diceResult.result !== 1)) {
                    possibleRerolls++;
                    diceResult.rerolled = true;
                }
            }
            var failedDiceRollResult = await this._rollTheDice(possibleRerolls, diceModifiers, doublesRolled, numbersRerolled);
            diceRoll = diceRoll.concat(failedDiceRollResult.results);
            total += failedDiceRollResult.total;
        }

        possibleRerolls = 0;
        possibleSuccessRerolls = 0;
        for (const diceResult of diceRoll.sort((a, b) => a.result - b.result)) {
            if (diceModifiers.rerollNumber > possibleRerolls && !diceResult.rerolled && diceResult.result < this.object.targetNumber && (!diceModifiers.settings.excludeOnesFromRerolls || diceResult.result !== 1)) {
                possibleRerolls++;
                diceResult.rerolled = true;
            }
            if (diceModifiers.rerollSuccesses > possibleSuccessRerolls && !diceResult.rerolled && diceResult.result >= this.object.targetNumber) {
                possibleSuccessRerolls++;
                total--;
                if (diceResult.doubled) {
                    total--;
                }
                diceResult.rerolled = true;
                diceResult.successCanceled = true;
            }
        }
        // Rerolls starting at lowest number going up
        var diceToReroll = Math.min(possibleRerolls, diceModifiers.rerollNumber);
        let rerolledDice = 0;
        while (diceToReroll > 0 && (rerolledDice < diceModifiers.rerollNumber)) {
            rerolledDice += possibleRerolls;
            var rerollNumDiceResults = await this._rollTheDice(diceToReroll, diceModifiers, doublesRolled, numbersRerolled);
            diceToReroll = 0;
            for (const diceResult of rerollNumDiceResults.results.sort((a, b) => a.result - b.result)) {
                if (diceModifiers.rerollNumber > possibleRerolls && !diceResult.rerolled && diceResult.result < this.object.targetNumber && (!diceModifiers.settings.excludeOnesFromRerolls || diceResult.result !== 1)) {
                    possibleRerolls++;
                    diceToReroll++;
                    diceResult.rerolled = true;
                }
            }
            diceRoll = diceRoll.concat(rerollNumDiceResults.results);
            total += rerollNumDiceResults.total;
        }
        possibleRerolls = 0;
        for (const diceResult of sortDice(diceRoll)) {
            if (diceModifiers.rerollNumberDescending > possibleRerolls && !diceResult.rerolled && diceResult.result < this.object.targetNumber && (!diceModifiers.settings.excludeOnesFromRerolls || diceResult.result !== 1)) {
                possibleRerolls++;
                diceResult.rerolled = true;
            }
        }
        let descendingDiceToReroll = Math.min(possibleRerolls, diceModifiers.rerollNumberDescending);
        let rerolledDescendingDice = 0;
        while (descendingDiceToReroll > 0 && (rerolledDescendingDice < diceModifiers.rerollNumberDescending)) {
            rerolledDescendingDice += possibleRerolls;
            let rerollNumDiceResults = await this._rollTheDice(descendingDiceToReroll, diceModifiers, doublesRolled, numbersRerolled);
            descendingDiceToReroll = 0
            for (const diceResult of sortDice(rerollNumDiceResults.results, true)) {
                if (diceModifiers.rerollNumberDescending > possibleRerolls && !diceResult.rerolled && diceResult.result < this.object.targetNumber && (!diceModifiers.settings.excludeOnesFromRerolls || diceResult.result !== 1)) {
                    possibleRerolls++;
                    descendingDiceToReroll++;
                    diceResult.rerolled = true;
                }
            }
            diceRoll = diceRoll.concat(rerollNumDiceResults.results);
            total += rerollNumDiceResults.total;
        }
        let successesToReroll = Math.min(possibleSuccessRerolls, diceModifiers.rerollSuccesses);
        let successRerolledDice = 0;
        while (successesToReroll > 0 && (successRerolledDice < diceModifiers.rerollSuccesses)) {
            successRerolledDice += possibleSuccessRerolls;
            let rerollNumDiceResults = await this._rollTheDice(successesToReroll, diceModifiers, doublesRolled, numbersRerolled);
            successesToReroll = 0
            for (const diceResult of rerollNumDiceResults.results.sort((a, b) => a.result - b.result)) {
                if (diceModifiers.rerollSuccesses > possibleSuccessRerolls && !diceResult.rerolled && diceResult.result >= this.object.targetNumber) {
                    possibleSuccessRerolls++;
                    successesToReroll++;
                    total--;
                    if (diceResult.doubled) {
                        total--;
                    }
                    diceResult.rerolled = true;
                    diceResult.successCanceled = true;
                }
            }
            diceRoll = diceRoll.concat(rerollNumDiceResults.results);
            total += rerollNumDiceResults.total;
        }
        total += diceModifiers.successModifier;
        if (this.object.specificCharms?.divineInsperationTechnique || this.object.specificCharms?.holisticMiracleUnderstanding) {
            let newCraftDice = Math.floor(total / 3);
            let remainder = total % 3;
            while (newCraftDice > 0) {
                let rollSuccessTotal = 0;
                let craftDiceRollResults = await this._rollTheDice(newCraftDice, diceModifiers, doublesRolled, numbersRerolled);
                diceRoll = diceRoll.concat(craftDiceRollResults.results);
                rollSuccessTotal += craftDiceRollResults.total;
                total += craftDiceRollResults.total;
                newCraftDice = Math.floor((rollSuccessTotal + remainder) / 3);
                remainder = rollSuccessTotal % 3;
                if (this.object.specificCharms?.holisticMiracleUnderstanding) {
                    newCraftDice * 4;
                }
            }
        }

        if (this.object.specificCharms?.firstMovementoftheDemiurge) {
            let faceCount = diceRoll.filter(d => d.active && d.success).reduce((carry, d) => ({ ...carry, [d.result]: (carry[d.result] || 0) + 1 }), {})
            let facesConsumed = {};
            let depth = 0;
            let diceCoverted = 0;
            let faces = Array.from({ length: 11 - diceModifiers.targetNumber }, (v, k) => k + diceModifiers.targetNumber);
            let failures = diceRoll.filter(d => d.active && !d.success).sort((a, b) => b.result - a.result);

            let faceCheck = () => {
                let result = faces.some(f => {
                    let facesLeft = (faceCount[f] || 0) - (facesConsumed[f] || 0)
                    return facesLeft >= 3
                })
                return result;
            };

            while (faceCheck()) {
                let transformedFailures = [];
                // for every triple-success, transform a failure into a 10
                if (!failures.length) break;

                faces.forEach(f => {
                    facesConsumed[f] = facesConsumed[f] || 0;
                    let facesLeft = (faceCount[f] || 0) - (facesConsumed[f] || 0);
                    if (facesLeft >= 3 && failures.length > 0) for (let i = 0; i < Math.min(failures.length, Math.floor(facesLeft / 3)); i++) {
                        facesConsumed[f] += 3;
                        faceCount[10]++;
                        diceCoverted++;
                        let oldDie = failures.pop();
                        oldDie.rerolled = true;
                        numbersRerolled[oldDie.result]++;
                        let transformedDie = ({
                            ...oldDie,
                            result: 10,
                            success: true,
                            count: 1,
                        })
                        total++
                        if (10 >= diceModifiers.doubleSuccess) {
                            total++
                            doublesRolled[10]++;
                            transformedDie.doubled = true;
                        }
                        transformedFailures.push(oldDie)
                        diceRoll.push(transformedDie);
                    }
                });
                // Reroll Exploding 10s if needed
                if (diceModifiers.reroll.ten && transformedFailures.length > 0) {
                    transformedFailures.forEach(f => f.rerolled = true);
                    numbersRerolled[10] += transformedFailures.length;
                    depth++
                    let moreResults = await this._rollTheDice(transformedFailures.length, diceModifiers, doublesRolled, numbersRerolled)
                    total += moreResults.total;
                    moreResults.results.forEach(r => faceCount[r.result]++);
                    diceRoll.push(...moreResults.results);
                }
            }
            if (diceCoverted) {
                (this.object.triggerMessages || []).push(`First Movement of the Demiurge: Converted ${diceCoverted} dice to 10s`);
            }
        }

        if (diceModifiers.type === 'standard' && this.object.specificCharms?.risingSunSlash) {
            let faceCount = diceRoll.filter(d => d.active && d.success).reduce((carry, d) => ({ ...carry, [d.result]: (carry[d.result] || 0) + 1 }), {});
            if (faceCount[7] && faceCount[8] && faceCount[9] && faceCount[10]) {
                total += 1;
                let moreResults = await this._rollTheDice(this.actor.system.essence.value, diceModifiers, doublesRolled, numbersRerolled)
                total += moreResults.total;
                diceRoll.push(...moreResults.results);
                (this.object.triggerMessages || []).push(`Rising Sun Slash Triggered: ${this.actor.system.essence.value} Dice and 1 Success added`);
            }
            else {
                this.object.cost.motes--;
            }
        }

        if (diceModifiers.type === 'standard' && this.object.specificCharms?.risingSunSlashGc) {
            let faceCount = diceRoll.filter(d => d.active && d.success).reduce((carry, d) => ({ ...carry, [d.result]: (carry[d.result] || 0) + 1 }), {});
            let triggerCharm = false;
            let biggestSet = 0;
            for (var face of Object.values(faceCount)) {
                if (face >= 3) {
                    triggerCharm = true;
                }
                biggestSet = face;
            }
            if (triggerCharm) {
                total += 1;
                let moreResults = await this._rollTheDice(this.actor.system.essence.value, diceModifiers, doublesRolled, numbersRerolled)
                total += moreResults.total;
                diceRoll.push(...moreResults.results);
                (this.object.triggerMessages || []).push(`Rising Sun Slash Triggered: ${this.actor.system.essence.value} Dice and 1 Success added`);
            }
            else {
                this.object.cost.motes--;
            }
        }

        if (diceModifiers.macros.length > 0) {
            let newResults = { ...rollResults, results: diceRoll, total };
            newResults = await diceModifiers.macros.reduce((carry, macro) => macro(carry, dice, diceModifiers, doublesRolled, numbersRerolled), newResults);
            total = newResults.total;
            rollResults = newResults;
        }
        // let newResults = { ...rollResults, results: diceRoll, total };
        // this._testMacro(newResults, dice, diceModifiers, doublesRolled, numbersRerolled);
        rollResults.roll.dice[0].results = diceRoll;

        return {
            roll: rollResults.roll,
            diceDisplay: this._createDiceDisplay(diceRoll, diceModifiers.targetNumber),
            total: total,
            diceRoll: diceRoll,
        };
    }


    async _baseOrAbilityDieRoll() {
        await this._addTriggerBonuses('beforeRoll');

        let dice = 0;
        let successes = 0;

        if (this.object.rollType === 'base') {
            dice = this.object.dice;
            successes = this.object.successModifier;
        }
        else {
            const data = this.actor.system;
            const actorData = foundry.utils.duplicate(this.actor);

            dice = await this._assembleDicePool(false);

            if (this.object.successModifier) {
                successes += this.object.successModifier;
            }

            if (this.object.diceToSuccesses > 0) {
                successes += Math.min(dice, this.object.diceToSuccesses);
            }
            if (this.object.targetSpecificSuccessMod) {
                successes += this.object.targetSpecificSuccessMod;
            }
            if (this.object.willpower) {
                successes++;
                this.object.cost.willpower++;
            }
            if (this.object.stunt === 'two') {
                if (this.object.willpower) {
                    this.object.cost.willpower--;
                }
                else if (actorData.system.willpower.value < actorData.system.willpower.max) {
                    actorData.system.willpower.value++;
                }
                successes++;
            }
            if (this.object.stunt === 'three') {
                actorData.system.willpower.value += 2;
                successes += 2;
            }
            await this.actor.update(actorData);
        }

        if (dice < 0) {
            dice = 0;
        }

        var rollModifiers = {
            successModifier: successes,
            doubleSuccess: this.object.doubleSuccess,
            targetNumber: this.object.targetNumber,
            reroll: this.object.reroll,
            rerollFailed: this.object.rerollFailed,
            rerollNumber: this.object.rerollNumber,
            rerollNumberDescending: this.object.rerollNumberDescending,
            rerollSuccesses: this.object.rerollSuccesses || 0,
            settings: this.object.settings,
            preRollMacros: [],
            macros: [],
            type: 'standard',
        }

        for (let charm of this.object.addedCharms) {
            if (charm.system.prerollmacro) {
                let macro = new Function('rollResult', 'dice', 'rollModifiers', charm.system.prerollmacro);
                rollModifiers.preRollMacros.push((rollResult, dice, rollModifiers) => {
                    try {
                        this.object.currentMacroCharm = charm;
                        this.object.opposedCharmMacro = false;
                        return macro.call(this, rollResult, dice, rollModifiers) ?? rollResult
                    } catch (e) {
                        ui.notifications.error(`<p>There was an error in your macro syntax for "${charm.name}":</p><pre>${e.message}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                    return rollResult;
                });
            }
            if (charm.system.macro) {
                const AsyncFunction = Object.getPrototypeOf(async function () { }).constructor;
                let macro = new AsyncFunction('rollResult', 'dice', 'diceModifiers', 'doublesRolled', 'numbersRerolled', charm.system.macro);
                rollModifiers.macros.push(async (rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) => {
                    try {
                        this.object.currentMacroCharm = charm;
                        this.object.opposedCharmMacro = false;
                        return await macro.call(this, rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) ?? rollResult
                    } catch (e) {
                        ui.notifications.error(`<p>There was an error in your macro syntax for "${charm.name}":</p><pre>${e.message}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                    return rollResult;
                });
            }
        }

        for (let charm of this.object.opposingCharms) {
            if (charm.system.prerollmacro) {
                let macro = new Function('rollResult', 'dice', 'rollModifiers', charm.system.prerollmacro);
                rollModifiers.preRollMacros.push((rollResult, dice, rollModifiers) => {
                    try {
                        this.object.opposedCharmMacro = true;
                        this.object.currentMacroCharm = charm;
                        return macro.call(this, rollResult, dice, rollModifiers) ?? rollResult
                    } catch (e) {
                        ui.notifications.error(`<p>There was an error in your macro syntax for "${charm.name}":</p><pre>${e.message}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                    return rollResult;
                });
            }
            if (charm.system.macro) {
                let macro = new Function('rollResult', 'dice', 'diceModifiers', 'doublesRolled', 'numbersRerolled', charm.system.macro);
                rollModifiers.macros.push((rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) => {
                    try {
                        this.object.opposedCharmMacro = true;
                        this.object.currentMacroCharm = charm;
                        return macro.call(this, rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) ?? rollResult
                    } catch (e) {
                        ui.notifications.error(`<p>There was an error in your macro syntax for "${charm.name}":</p><pre>${e.message}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                    return rollResult;
                });
            }
        }

        if (rollModifiers.preRollMacros.length > 0) {
            let results = {};
            results = rollModifiers.preRollMacros.reduce((carry, macro, rollModifiers) => macro(carry, dice), results);
            if (results && results.dice) {
                dice = results.dice;
            }
        }

        this.object.dice = dice;
        this.object.successes = successes;

        const diceRollResults = await this._calculateRoll(dice, rollModifiers);
        this.object.roll = diceRollResults.roll;
        this.object.diceDisplay = diceRollResults.diceDisplay;
        this.object.diceRollTotal = diceRollResults.total;
        let diceRoll = diceRollResults.diceRoll;

        if (this.object.rollTwice || this.object.rollTwiceLowest) {
            if (this.object.rollTwice && !this.object.rollTwiceLowest) {
                const secondRoll = await this._calculateRoll(dice, rollModifiers);
                if (secondRoll.total > diceRollResults.total) {
                    this.object.roll = secondRoll.roll;
                    this.object.diceDisplay = secondRoll.diceDisplay;
                    this.object.diceRollTotal = secondRoll.total;

                    this.object.unusedDiceRoll = diceRollResults.roll;
                    this.object.unusedDiceRollDisplay = diceRollResults.diceDisplay;
                    this.object.unusedDiceRollTotal = diceRollResults.total;
                    diceRoll = secondRoll.diceRoll;
                } else {
                    this.object.unusedDiceRoll = secondRoll.roll;
                    this.object.unusedDiceRollDisplay = secondRoll.diceDisplay;
                    this.object.unusedDiceRollTotal = secondRoll.total;
                }
            } else if (this.object.rollTwiceLowest && !this.object.rollTwice) {
                const secondRoll = await this._calculateRoll(dice, rollModifiers);
                if (secondRoll.total < diceRollResults.total) {
                    this.object.roll = secondRoll.roll;
                    this.object.diceDisplay = secondRoll.diceDisplay;
                    this.object.diceRollTotal = secondRoll.total;

                    this.object.unusedDiceRoll = diceRollResults.roll;
                    this.object.unusedDiceRollDisplay = diceRollResults.diceDisplay;
                    this.object.unusedDiceRollTotal = diceRollResults.total;
                    diceRoll = secondRoll.diceRoll;
                } else {
                    this.object.unusedDiceRoll = secondRoll.roll;
                    this.object.unusedDiceRollDisplay = secondRoll.diceDisplay;
                    this.object.unusedDiceRollTotal = secondRoll.total;
                }
            }
        }
        this.object.roll.dice[0].options.rollOrder = 1;

        let onesRolled = 0;
        let tensRolled = 0;
        for (let dice of diceRoll) {
            if (!dice.rerolled && (dice.result === 1 || (dice.result === 2 && this.object.settings.alsoTriggerTwos))) {
                onesRolled++
            }
            if (!dice.successCanceled && (dice.result === 10 || (dice.result === 9 && this.object.settings.alsoTriggerNines))) {
                tensRolled++;
            }
        }
        if (this.object.settings.triggerOnesCap) {
            onesRolled = Math.min(onesRolled, this.object.settings.triggerOnesCap);
        }
        if (onesRolled > 0 && this.object.settings.triggerOnOnes !== 'none') {
            switch (this.object.settings.triggerOnOnes) {
                case 'soak':
                    this.object.soak += onesRolled;
                    break;
                case 'defense':
                    this.object.defense += onesRolled;
                    break;
                case 'subtractInitiative':
                    if (this.object.characterInitiative) {
                        this.object.characterInitiative -= onesRolled;
                    }
                    break;
                case 'subtractSuccesses':
                    this.object.diceRollTotal -= onesRolled;
                    break;
                case 'reduceDamage':
                    this.object.damage.damageDice = Math.max(0, this.object.damage.damageDice - onesRolled);
                    break;
            }
        }

        if (this.object.settings.triggerTensCap) {
            tensRolled = Math.min(tensRolled, this.object.settings.triggerTensCap);
        }
        if (tensRolled > 0 && this.object.settings.triggerOnTens !== 'none') {
            switch (this.object.settings.triggerOnTens) {
                case 'damage':
                    this.object.damage.damageDice += tensRolled;
                    break;
                case 'postSoakDamage':
                    this.object.damage.postSoakDamage += tensRolled;
                    break;
                case 'extraSuccess':
                    this.object.diceRollTotal += tensRolled;
                    break;
                case 'ignoreHardness':
                    this.object.damage.ignoreHardness += tensRolled;
                    break;
                case 'restoreMote':
                    this.object.restore.motes += tensRolled;
                    break
            }
        }
        for (const dieFaceTrigger of this.object.effectsOnSpecificDice.filter(faceTrigger => faceTrigger.diceRollType === 'diceRoll')) {
            this._specificDieFaceEffect(diceRoll, dieFaceTrigger);
        }
        if (this.object.opposingDiceRoll) {
            for (const dieFaceTrigger of this.object.effectsOnSpecificDice.filter(faceTrigger => faceTrigger.diceRollType === 'opposed')) {
                this._specificDieFaceEffect(this.object.opposingDiceRoll, dieFaceTrigger);
            }
        }
        if (this.object.doubleSuccesses) {
            this.object.diceRollTotal *= 2;
        }
        if (this._isAttackRoll()) {
            this.object.thresholdSuccesses = Math.max(0, this.object.diceRollTotal - this.object.defense);
            if (this.object.doubleThresholdSuccesses) {
                this.object.thresholdSuccesses *= 2;
            }
            this.object.attackSuccesses = this.object.diceRollTotal;
            if (this.object.target) {
                this.object.target.rollData.attackSuccesses = this.object.diceRollTotal;
                if (this.object.rollAccuracyOnce) {
                    for (const target of Object.values(this.object.targets)) {
                        target.rollData.attackSuccesses = this.object.diceRollTotal;
                    }
                }
            }
        }
        else {
            this.object.thresholdSuccesses = Math.max(0, this.object.diceRollTotal - (this.object.difficulty || 0));
            if (this.object.doubleThresholdSuccesses) {
                this.object.thresholdSuccesses *= 2;
            }
        }
        this.object.diceRoll = diceRoll;
        await this._addTriggerBonuses('afterRoll');
    }

    async _baseRoll() {
        await this._baseOrAbilityDieRoll();
        let messageContent = `
        <div class="dice-roll">
            <div class="dice-result">
                <h4 class="dice-total">${this.object.dice} Dice + ${this.object.successes} ${this.object.successes === 1 ? `Success` : 'Successes'}
                </h4>
                <div class="dice-tooltip">
                    ${this._getDiceRollDisplay()}
                </div>
                <h4 class="dice-total">${this.object.diceRollTotal} ${this.object.diceRollTotal === 1 ? `Success` : 'Successes'}</h4>
            </div>
        </div>`;

        await this._createChatMessageContent(messageContent, 'Dice Roll', [this.object.roll]);
    }

    async _abilityRoll() {
        if (this.object.attribute == null) {
            this.object.attribute = this.actor.type === "npc" ? null : this._getHighestAttribute(this.actor.system.attributes);
        }
        if (!this.object.showTargets && this.object.rollType === 'social') {
            this.object.difficulty = Math.max(0, this.object.difficulty + parseInt(this.object.opposedIntimacy || 0) - parseInt(this.object.supportedIntimacy || 0));
        }
        let goalNumberLeft = this.object.goalNumber;
        await this._baseOrAbilityDieRoll();
        let resultString = ``;
        let extendedTest = ``;

        if (this.object.rollType === "joinBattle") {
            if (game.combat) {
                let combatant = this.object.actorCombatant;
                if (!combatant || combatant.initiative === null) {
                    resultString += `<h4 class="dice-total">${this.object.diceRollTotal + 3} Initiative</h4>`;
                }
            }
            else {
                resultString += `<h4 class="dice-total">${this.object.diceRollTotal + 3} Initiative</h4>`;
            }
        }
        if (this.object.rollType === "sorcery") {
            if (this.object.spell) {
                let crashed = false;
                if (game.combat) {
                    let combatant = this.object.actorCombatant;
                    if (combatant && combatant?.initiative !== null && combatant.initiative <= 0) {
                        crashed = true;
                    }
                }
                const fullSpell = this.actor.items.get(this.object.spell);
                if (fullSpell) {
                    resultString += `<h4 class="dice-total">Spell Motes: ${this.object.previousSorceryMotes + this.object.diceRollTotal}/${parseInt(fullSpell.system.cost) + (crashed ? 3 : 0)}</h4>`;
                }
                if (this.object.spellCast) {
                    resultString += `<h4 class="dice-total" style="margin-top:5px">Spell Cast</h4>`;
                }
            }
        }
        if (this.object.hasDifficulty) {
            if (this.object.diceRollTotal < this.object.difficulty) {
                resultString = `<h4 class="dice-total dice-total-middle">Difficulty: ${this.object.difficulty}</h4><h4 class="dice-total">Check Failed</h4>`;
                if (this.object.diceRollTotal === 0 && this.object.roll.dice[0].results.some((die) => die.result === 1)) {
                    resultString = `<h4 class="dice-total dice-total-middle">Difficulty: ${this.object.difficulty}</h4><h4 class="dice-total">Botch</h4>`;
                }
            }
            else {
                resultString = `<h4 class="dice-total dice-total-middle">Difficulty: ${this.object.difficulty}</h4><h4 class="dice-total">${this.object.thresholdSuccesses} Threshold Successes</h4>`;
                goalNumberLeft = Math.max(goalNumberLeft - this.object.thresholdSuccesses - 1, 0);
                if (this.object.rollType === "simpleCraft") {
                    var craftXPGained = Math.min(this.object.maxCraftXP, this.object.thresholdSuccesses + 1);
                    resultString += `<h4 class="dice-total dice-total-end">Craft XP Gained: ${craftXPGained}</h4>`;
                    if (this.object.craftProjectId) {
                        var projectItem = this.actor.items.get(this.object.craftProjectId);
                        var newXp = projectItem.system.experience.completed + craftXPGained;
                        if (projectItem) {
                            if ((newXp) > projectItem.system.experience.required) {
                                resultString += `<h4 class="dice-total dice-total-end">Project Completed</h4>`;
                            }
                            else {
                                resultString += `<h4 class="dice-total dice-total-end">${projectItem.system.experience.required - projectItem.system.experience.completed - craftXPGained} Experience Remaining</h4>`;
                            }
                            projectItem.update({
                                [`system.experience.completed`]: newXp,
                            });
                        }
                    }
                    else {
                        const actorData = foundry.utils.duplicate(this.actor);
                        actorData.system.craft.experience.simple.value += craftXPGained;
                        this.actor.update(actorData);
                    }
                }
            }
            if (this.object.goalNumber > 0) {
                extendedTest = `<h4 class="dice-total dice-total-middle" style="margin-top:5px">Goal Number: ${this.object.goalNumber}</h4><h4 class="dice-total">Goal Number Left: ${goalNumberLeft}</h4>`;
            }
            this.object.goalNumber = goalNumberLeft;
            if (this.object.rollType === "grappleControl") {
                this.object.restore.grappleControl += this.object.thresholdSuccesses;
            }
            if (this.object.ability === "fever") {
                let feverReduction = 0;
                for (const diceResult of this.object.diceRoll.sort((a, b) => a.result - b.result)) {
                    if (diceResult.success) {
                        feverReduction++;
                    }
                }
                await this.actor.update({
                    [`system.fever.value`]: Math.max(0, this.actor.system.fever.value - feverReduction),
                    [`system.complicationpoints.value`]: this.actor.system.complicationpoints.value + Math.min(this.actor.system.fever.value, this.object.thresholdSuccesses),
                });
            }
            if (this.object.target && this.object.rollType === 'command') {
                if (this.object.target.actor.type === 'npc' && this.object.target.actor.system.battlegroup) {
                    this.object.newTargetData.system.commandbonus.value = this.object.thresholdSuccesses;
                    this.object.updateTargetActorData = true;
                }
            }
            if (this.object.rollType === 'steady') {
                this.object.restore.initiative += Math.min(5, this.object.thresholdSuccesses);
            }
        }
        let theContent = `
            <div class="dice-roll">
                <div class="dice-result">
                    ${this.object.rollType === 'social' ? `<h4 class="dice-total">${this.object.socialType.capitalize()} Social Action</h4>` : ''}
                    <h4 class="dice-total">${this.object.dice} Dice + ${this.object.successes} ${this.object.successes === 1 ? `success` : 'successes'}</h4>
                    <div class="dice-tooltip">
                        ${this._getDiceRollDisplay()}
                    </div>
                    <h4 class="dice-total dice-total-middle">${this.object.diceRollTotal} Successes</h4>
                    ${resultString}
                    ${extendedTest}
                </div>
            </div>`
        let chatCardTitle = 'Ability Roll';
        if (this.object.rollType === 'social') {
            chatCardTitle = `Social action ${this.object.target ? ` on ${this.object.target.name}` : ''}`;
        }
        if (this.object.rollType === 'readIntentions') {
            chatCardTitle = `Read intentions action ${this.object.target ? ` on ${this.object.target.name}` : ''}`;
        }
        await this._createChatMessageContent(theContent, chatCardTitle, [this.object.roll], {
            "exaltedthird": {
                dice: this.object.dice,
                successes: this.object.successes,
                successModifier: this.object.successModifier,
                total: this.object.diceRollTotal
            }
        });
    }

    async _attackRoll() {
        // Accuracy
        if (this.object.rollType === 'accuracy') {
            await this._accuracyRoll();
        }
        if (this.object.rollType === 'damage') {
            await this._damageRoll();
        }
        if (this.object.rollType === 'damageResults') {
            await this.damageResults();
            if (this.object.updateTargetActorData) {
                await this._updateTargetActor();
            }
            if (this.object.updateTargetInitiative) {
                await this._updateTargetInitiative();
            }
        }
    }

    async _accuracyRoll() {
        await this._baseOrAbilityDieRoll();
        let messageContent = `
        <div class="dice-roll">
            <div class="dice-result">
                <h4 class="dice-total dice-total-middle">Accuracy Roll</h4>
                <h4 class="dice-total">${this.object.dice} Dice + ${this.object.successes} ${this.object.successes === 1 ? `success` : 'successes'}</h4>
                <div class="dice-tooltip">
                    ${this._getDiceRollDisplay()}
                </div>
                <h4 class="dice-total">${this.object.diceRollTotal} Successes</h4>
                ${this.object.target ? `<div><button class="add-oppose-charms"><i class="fas fa-shield-plus"></i> ${game.i18n.localize('Ex3.AddOpposingCharms')}</button></div>` : ''}
            </div>
        </div>`;
        await this._createChatMessageContent(messageContent, `Accuracy Roll ${this.object.target ? ` vs ${this.object.target.name}` : ''}`, [this.object.roll], {
            "exaltedthird": {
                roller: this.actor._id,
                dice: this.object.dice,
                successes: this.object.successes,
                successModifier: this.object.successModifier,
                total: this.object.diceRollTotal,
                defense: this.object.defense,
                thresholdSuccesses: this.object.thresholdSuccesses,
                targetActorId: this.object.target?.actor?._id,
                targetTokenId: this.object.target?.id,
            }
        });
    }

    async missAttack() {
        this.object.thresholdSuccesses = 0;
        await this._addTriggerBonuses('attackMissed');
        this.object.missedAttacks++;
        let messageContent = `
        <div class="dice-roll">
            <div class="dice-result">
                <h4 class="dice-total">${this.object.attackSuccesses} Successes vs ${this.object.defense} Defense</h4>
                <h4 class="dice-total">Attack Missed!</h4>
            </div>
        </div>`;
        await this._createChatMessageContent(messageContent, 'Attack Roll');
        if (!game.settings.get("exaltedthird", "confirmDamageRolls")) {
            this.object.rollType = 'damageResults';
        }
    }

    async _damageRoll() {
        await this._addTriggerBonuses('beforeDefense');
        if (this.object.attackSuccesses < this.object.defense) {
            return await this.missAttack();
        } else {
            this.object.thresholdSuccesses = Math.max(0, this.object.diceRollTotal - this.object.defense);
            if (this.object.doubleThresholdSuccesses) {
                this.object.thresholdSuccesses *= 2;
            }
        }
        await this._addTriggerBonuses('beforeDamageRoll');
        let dice = await this._assembleDamagePool(false);
        this.object.baseDamage = dice;
        if (this.object.attackType === 'decisive') {
            if (this.object.target) {
                if (this.object.target.actor.type === 'npc' && this.object.target.actor.system.battlegroup) {
                    this.object.damage.damageSuccessModifier += Math.ceil(dice / 4);
                    if (this.object.doubleBGDecisiveDamageBonus) {
                        this.object.damage.damageSuccessModifier += Math.ceil(dice / 4);
                    }
                }
            }
        }
        if (this.object.damage.stuntToDamage) {
            if (this.object.stunt === 'two') {
                this.object.damage.damageSuccessModifier++;
            }
            if (this.object.stunt === 'three') {
                this.object.damage.damageSuccessModifier += 2;
            }
        }
        if (this.object.damage.diceToSuccesses > 0) {
            this.object.damage.damageSuccessModifier += Math.min(dice, this.object.damage.diceToSuccesses);
        }

        if (this.object.attackType === 'decisive' && dice <= (this.object.hardness - this.object.damage.ignoreHardness)) {
            return await this._failedDecisive(dice);
        }
        let rollModifiers = {
            successModifier: this.object.damage.damageSuccessModifier,
            doubleSuccess: this.object.damage.doubleSuccess,
            targetNumber: this.object.damage.targetNumber,
            reroll: this.object.damage.reroll,
            rerollFailed: this.object.damage.rerollFailed,
            rerollNumber: this.object.damage.rerollNumber,
            rerollNumberDescending: this.object.damage.rerollNumberDescending,
            rerollSuccesses: this.object.damage.rerollSuccesses || 0,
            settings: this.object.settings.damage,
            preRollMacros: [],
            macros: [],
            type: 'damage',
        }

        for (let charm of this.object.addedCharms) {
            if (!charm.system.damagemacro) continue;
            let macro = new Function('rollResult', 'dice', 'diceModifiers', 'doublesRolled', 'numbersRerolled', charm.system.damagemacro);
            rollModifiers.macros.push((rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) => {
                try {
                    this.object.currentMacroCharm = charm;
                    this.object.opposedCharmMacro = false;
                    return macro.call(this, rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) ?? rollResult
                } catch (e) {
                    ui.notifications.error(`<p>There was an error in your macro syntax for "${charm.name}":</p><pre>${e.message}</pre><p>See the console (F12) for details</p>`);
                    console.error(e);
                }
                return rollResult;
            });
        }

        for (let charm of this.object.opposingCharms) {
            if (!charm.system.damagemacro) continue;
            let macro = new Function('rollResult', 'dice', 'diceModifiers', 'doublesRolled', 'numbersRerolled', charm.system.damagemacro);
            rollModifiers.macros.push((rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) => {
                try {
                    this.object.currentMacroCharm = charm;
                    this.object.opposedCharmMacro = true;
                    return macro.call(this, rollResult, dice, diceModifiers, doublesRolled, numbersRerolled) ?? rollResult
                } catch (e) {
                    ui.notifications.error(`<p>There was an error in your macro syntax for "${charm.name}":</p><pre>${e.message}</pre><p>See the console (F12) for details</p>`);
                    console.error(e);
                }
                return rollResult;
            });
        }

        let damageRollResults = await this._calculateRoll(dice, rollModifiers);
        if (this.object.damage.rollTwice || this.object.damage.rollTwiceLowest) {
            if (this.object.damage.rollTwice && !this.object.damage.rollTwiceLowest) {
                const secondRoll = await this._calculateRoll(dice, rollModifiers);
                if (secondRoll.total > damageRollResults.total) {
                    this.object.damageDiceRollResults = secondRoll;
                    this.object.unusedDamageDiceRollResults = damageRollResults;
                }
                else {
                    this.object.damageDiceRollResults = damageRollResults;
                    this.object.unusedDamageDiceRollResults = secondRoll;
                }
            } else if (this.object.damage.rollTwiceLowest && !this.object.damage.rollTwice) {
                const secondRoll = await this._calculateRoll(dice, rollModifiers);
                if (secondRoll.total < damageRollResults.total) {
                    this.object.damageDiceRollResults = secondRoll;
                    this.object.unusedDamageDiceRollResults = damageRollResults;
                } else {
                    this.object.damageDiceRollResults = damageRollResults;
                    this.object.unusedDamageDiceRollResults = secondRoll;
                }
            }
        } else {
            this.object.damageDiceRollResults = damageRollResults;
        }

        this.object.finalDamageDice = dice;
        this.object.damageDiceRollResults.roll.dice[0].options.rollOrder = 1;
        if (this.object.roll) {
            this.object.damageDiceRollResults.roll.dice[0].options.rollOrder = 2;
        }
        let total = this.object.damageDiceRollResults.total;
        if (this.object.damage.doubleRolledDamage) {
            total *= 2;
        }

        let tensRolled = 0;
        let onesRolled = 0;
        for (let dice of this.object.damageDiceRollResults.diceRoll) {
            if (!dice.rerolled && (dice.result === 1 || (dice.result === 2 && this.object.settings.damage.alsoTriggerTwos))) {
                onesRolled++
            }
            if (!dice.successCanceled && (dice.result === 10 || (this.object.settings.damage.alsoTriggerNines && dice.result === 9))) {
                tensRolled++;
            }
        }

        if (this.object.settings.damage.triggerOnesCap) {
            onesRolled = Math.min(onesRolled, this.object.settings.damage.triggerOnesCap);
        }
        if (onesRolled > 0 && this.object.settings.damage.triggerOnOnes) {
            switch (this.object.settings.damage.triggerOnOnes) {
                case 'subtractDamageSuccesses':
                    total = Math.max(0, total - onesRolled);
                    break;
            }
        }

        if (this.object.settings.damage.triggerTensCap) {
            tensRolled = Math.min(tensRolled, this.object.settings.damage.triggerTensCap);
        }
        if (tensRolled > 0 && this.object.settings.damage.triggerOnTens !== 'none') {
            switch (this.object.settings.damage.triggerOnTens) {
                case 'subtractTargetInitiative':
                    this._subtractTargetInitiative(tensRolled);
                    break;
            }
        }
        this.object.damageSuccesses = total;
        for (const dieFaceTrigger of this.object.effectsOnSpecificDice.filter(faceTrigger => faceTrigger.diceRollType === 'damageRoll')) {
            this._specificDieFaceEffect(this.object.damageDiceRollResults.diceRoll, dieFaceTrigger);
        }
        if (this.object.isClash) {
            if (this.object.attackType === 'decisive') {
                this.object.damageSuccesses += 1;
            } else {
                this.object.damageSuccesses += 3;
            }
            this.object.triggerTargetDefensePenalty += 2;
        }
        if (this.object.target) {
            this.object.target.rollData.damageSuccesses = total;
        }
        this.object.damageDice = dice;
        await this._addTriggerBonuses('afterDamageRoll');

        if (this.object.damage.capDamageSuccesses) {
            this.object.damageSuccesses = this.object.damage.capDamageSuccesses;
        }

        let damageDisplayResults = `
                                <h4 class="dice-total dice-total-middle">${this.object.attackType === 'gambit' ? 'Initiative' : 'Damage'} Roll</h4>
                                <h4 class="dice-total">${this.object.attackSuccesses} Accuracy successes vs ${this.object.defense} Defense</h4>
                                <h4 class="dice-total">${this.object.baseDamage || 0} Dice + ${this.object.damage.damageSuccessModifier} Successes</h4>
                                ${this.object.attackType === 'decisive' ? `<h4 class="dice-total">${this.object.damageDice} Damage dice vs ${this.object.hardness} Hardness ${this.object.damage.ignoreHardness ? `(Ignoring ${this.object.damage.ignoreHardness})` : ''}</h4>` : ''}
                                ${this.object.attackType === 'withering' ? `<h4 class="dice-total">${this.object.soak} Soak! ${this.object.damage.ignoreSoak ? `(Ignoring ${this.object.damage.ignoreSoak})` : ''}</h4><h4 class="dice-total">${this.object.overwhelming} Overwhelming!</h4>` : ''}
                                <div class="dice-tooltip">
                                    ${this._getDiceRollDisplay('damageRoll')}
                                </div><h4 class="dice-total">${this.object.damageSuccesses} Total ${this.object.attackType === 'gambit' ? 'Successes' : 'Damage'}!</h4> 
                                ${this.object.target ? `<div><button class="add-oppose-charms"><i class="fas fa-shield-plus"></i> ${game.i18n.localize('Ex3.AddOpposingCharms')}</button></div>` : ''}`;

        let accuracyContent = ``;
        let messageContent = `
                <div class="dice-roll">
                    <div class="dice-result">
                        ${accuracyContent}
                        ${damageDisplayResults}
                    </div>
                </div>
          `;

        await this._createChatMessageContent(messageContent, `${this.object.attackType === 'gambit' ? 'Initiative' : 'Damage'} Roll`, [this.object.damageDiceRollResults.roll], {
            "exaltedthird": {
                dice: this.object.dice,
                successes: this.object.successes,
                successModifier: this.object.successModifier,
                total: this.object.diceRollTotal,
                defense: this.object.defense,
                thresholdSuccesses: this.object.thresholdSuccesses,
                attackerTokenId: this.actor.token?.id || this.actor.getActiveTokens()[0]?.id,
                attackerCombatantId: this.object.actorCombatant?._id || null,
                targetId: this.object.target?.id || null,
                targetActorId: this.object.target?.actor?._id,
                targetTokenId: this.object.target?.id,
                damage: {
                    dice: this.object.baseDamage,
                    successModifier: this.object.damage.damageSuccessModifier,
                    soak: this.object.soak,
                    total: this.object.damageSuccesses,
                    type: this.object.damage.type,
                    crashed: this.object.crashed,
                    targetHit: this.object.targetHit,
                }
            }
        });
        if (!game.settings.get("exaltedthird", "confirmDamageRolls")) {
            this.object.rollType = 'damageResults';
        }
    }

    async damageResults() {
        let typeSpecificResults = ``;
        let sizeDamaged = 0;
        let fullInitiative = 0;
        this.object.attackSuccess = true;
        this.object.damageThresholdSuccesses = 0;
        await this._addTriggerBonuses('beforeDamageApplied');

        if (this.object.damage.capDamageSuccesses) {
            this.object.damageSuccesses = this.object.damage.capDamageSuccesses;
        }

        if (this.object.damage.attackDealsDamage) {
            if (this.object.attackType === 'decisive') {
                typeSpecificResults = `<h4 class="dice-total">${this.object.damageSuccesses} ${this.object.damage.type.capitalize()} Damage!</h4>`;
                if (this._useLegendarySize('decisive')) {
                    typeSpecificResults += `<h4 class="dice-total">Legendary Size</h4><h4 class="dice-total">Damage capped at ${3 + this.actor.system.attributes.strength.value + this.object.damage.damageSuccessModifier} + Charm damage levels</h4>`;
                    this.object.damageSuccesses = Math.min(this.object.damageSuccesses, 3 + this.actor.system.attributes.strength.value + this.object.damage.damageSuccessModifier);
                }
                typeSpecificResults += `
                <button
                    type='button'
                    class='apply-decisive-damage'
                    data-tooltip='${game.i18n.localize('Ex3.ApplyDecisiveDamage')}'
                    aria-label='${game.i18n.localize('Ex3.ApplyDecisiveDamage')}'
                >
                    <i class='fa-solid fa-meter-droplet'></i>
                    ${game.i18n.localize('Ex3.ApplyDecisiveDamage')}
                </button>
                `;
                if (this.object.damageSuccesses && game.settings.get("exaltedthird", "automaticDecisiveDamage")) {
                    this.dealHealthDamage(this.object.damageSuccesses);
                }
                this.object.damageLevelsDealt = this.object.damageSuccesses;
            }
            else if (this.object.attackType === 'gambit') {
                var resultsText = `<h4 class="dice-total">Gambit Success</h4>`;
                if (this.object.gambitDifficulty > this.object.damageSuccesses) {
                    this.object.attackSuccess = false;
                    resultsText = `<h4 class="dice-total">Gambit Failed</h4>`
                }
                typeSpecificResults = `<h4 class="dice-total">${this.object.damageSuccesses} Successes vs ${this.object.gambitDifficulty} Difficulty!</h4>${resultsText}`;
                this.object.damageThresholdSuccesses = (this.object.damageSuccesses - this.object.gambitDifficulty);
            }
            else {
                let targetResults = ``;
                let crashed = false;
                this.object.initiativeDamageDealt = this.object.damageSuccesses;
                if (this.object.target && game.combat) {
                    if (this.object.targetCombatant && this.object.newTargetInitiative !== null) {
                        this.object.targetHit = true;
                        if ((this.object.targetCombatant.actor.type !== 'npc' || this.object.targetCombatant.actor.system.battlegroup === false) && (!this.actor.system.battlegroup || this.object.targetCombatant.initiative > 0)) {
                            let newInitative = this.object.newTargetInitiative;
                            let subractTotal = this.object.damageSuccesses;
                            if (game.settings.get("exaltedthird", "automaticWitheringDamage") && this.object.useShieldInitiative && this.object.shieldInitiative > 0) {
                                let newShieldInitiative = Math.max(0, this.object.shieldInitiative - this.object.damageSuccesses);
                                this.object.newTargetData.system.shieldinitiative.value = newShieldInitiative;
                                this.object.updateTargetActorData = true;
                                subractTotal = Math.max(0, this.object.damageSuccesses - this.object.shieldInitiative);
                            }
                            newInitative -= subractTotal;
                            if ((newInitative <= 0 && this.object.targetCombatant.initiative > 0)) {
                                if (this._useLegendarySize('withering')) {
                                    newInitative = 1;
                                    this.object.crashed = false;
                                }
                                else {
                                    this.object.crashed = true;
                                    crashed = true;
                                    targetResults = `<h4 class="dice-total" style="margin-top: 5px;">Target Crashed!</h4>`;
                                    if (this.object.actorCombatant && this.object.targetCombatant.id === this.object.actorCombatant?.flags?.crashedBy) {
                                        this.object.initiativeShift = true
                                        targetResults += '<h4 class="dice-total" style="margin-top: 5px;">Initiative Shift!</h4>';
                                    }
                                    if (this.object.targetCombatant?.flags?.crashRecovery) {
                                        targetResults += '<h4 class="dice-total" style="margin-top: 5px;">Target in Crash Recovery, no Initiative Break!</h4>';
                                    }
                                }
                            }
                            if (game.settings.get("exaltedthird", "automaticWitheringDamage")) {
                                this.object.newTargetInitiative = newInitative;
                                this.object.updateTargetInitiative = true;
                                this.object.gainedInitiative = Math.max(this.object.damageSuccesses, this.object.gainedInitiative);
                                if (this.object.damage.maxAttackInitiativeGain) {
                                    this.object.gainedInitiative = Math.min(this.object.damage.maxAttackInitiativeGain, this.object.gainedInitiative);
                                }
                            }
                        }
                    }
                    if (this.object.target?.actor?.system?.battlegroup) {
                        if (game.settings.get("exaltedthird", "automaticWitheringDamage")) {
                            sizeDamaged = this.dealHealthDamage(this.object.damageSuccesses, true);
                            if (sizeDamaged) {
                                this.object.gainedInitiative += ((this.object.damage.crashBonus ?? 5) * sizeDamaged);
                            }
                        }
                        else {
                            sizeDamaged = this.calculateSizeDamage(this.object.damageSuccesses);
                        }
                        if (sizeDamaged) {
                            targetResults = `<h4 class="dice-total dice-total-middle">${sizeDamaged} Size Damage!</h4>`;
                        }
                    }
                    this._removeEffect();
                }
                fullInitiative = this.object.damageSuccesses;
                if (this.object.damage.maxAttackInitiativeGain) {
                    fullInitiative = Math.min(this.object.damage.maxAttackInitiativeGain, fullInitiative);
                }
                if (!this.object.missedAttacks || (this.object.missedAttacks < (this.object.showTargets || 0))) {
                    fullInitiative++;
                }
                if (crashed && !this.object.targetCombatant?.flags?.crashRecovery) {
                    fullInitiative += (this.object.damage.crashBonus ?? 5);
                }
                if (this.object.target?.actor?.system?.battlegroup) {
                    fullInitiative = (5 * sizeDamaged) + 1;
                }
                if (!game.settings.get("exaltedthird", "automaticWitheringDamage") && this.object.gainedInitiative) {
                    fullInitiative += this.object.gainedInitiative;
                }
                if (this.object.damage.maxInitiativeGain) {
                    fullInitiative = Math.min(this.object.damage.maxInitiativeGain, fullInitiative);
                }
                typeSpecificResults = `
                                        <h4 class="dice-total dice-total-middle">${this.object.damageSuccesses} Total Damage!</h4>
                                        ${this.object.damage.gainInitiative ? `<h4 class="dice-total">${fullInitiative} Initiative Gained!</h4>` : ''}
                                        ${targetResults}
                                        <button
                                            type='button'
                                            class='apply-withering-damage'
                                            data-tooltip='${game.i18n.localize('Ex3.ApplyWitheringDamage')}'
                                            aria-label='${game.i18n.localize('Ex3.ApplyWitheringDamage')}'
                                        >
                                            <i class='fa-solid fa-swords'></i>
                                            ${game.i18n.localize('Ex3.ApplyWitheringDamage')} (${this.object.damageSuccesses})
                                        </button>
                                        ${this.object.damage.gainInitiative ? `<button
                                            type='button'
                                            class='gain-attack-initiative'
                                            data-tooltip='${game.i18n.localize('Ex3.GainAttackInitiative')}'
                                            aria-label='${game.i18n.localize('Ex3.GainAttackInitiative')}'
                                        >
                                            <i class='fa-solid fa-arrow-up'></i>
                                            ${game.i18n.localize('Ex3.GainAttackInitiative')} (${fullInitiative})
                                        </button>` : ''}
                                        `;

            }
        } else {
            typeSpecificResults = '<h4 class="dice-total">No Damage Attack</h4>'
        }
        let messageContent = `
                <div class="dice-roll">
                    <div class="dice-result">
                        <h4 class="dice-total dice-total-middle">${this.object.attackType === 'gambit' ? 'Gambit' : 'Damage'} Results</h4>${typeSpecificResults}
                    </div>
                </div>
          `;

        await this._createChatMessageContent(messageContent, 'Damage Roll', [], {
            "exaltedthird": {
                dice: this.object.dice,
                successes: this.object.successes,
                successModifier: this.object.successModifier,
                total: this.object.diceRollTotal,
                defense: this.object.defense,
                thresholdSuccesses: this.object.thresholdSuccesses,
                attackerTokenId: this.actor.token?.id || this.actor.getActiveTokens()[0]?.id,
                attackerCombatantId: this.object.actorCombatant?._id || null,
                targetId: this.object.target?.id || null,
                damage: {
                    dice: this.object.baseDamage,
                    successModifier: this.object.damage.damageSuccessModifier,
                    soak: this.object.soak,
                    total: this.object.damageSuccesses,
                    type: this.object.damage.type,
                    crashed: this.object.crashed,
                    targetHit: this.object.targetHit,
                    gainedInitiative: fullInitiative,
                }
            }
        });

        if (this.actor.system.battlegroup && this.object.damage.attackDealsDamage) {
            if (this.object.target && game.combat) {
                if (this.object.targetCombatant && this.object.targetCombatant.initiative !== null && this.object.targetCombatant.initiative <= 0) {
                    this.dealHealthDamage(total);
                }
            }
        }

        await this._addTriggerBonuses('afterDamageApplied');
        await this._inflictOnTarget();
        await this._addAttackEffects();
        attackSequence(this);
    }

    async _failedDecisive(dice) {
        this.object.failedDecisives++;
        this.object.damageLevelsDealt = 0;
        let accuracyContent = '';
        if (this.object.rollType !== 'damage') {
            accuracyContent = `
                <h4 class="dice-total">${this.object.dice} Dice + ${this.object.successes} ${this.object.successes === 1 ? `success` : 'successes'}</h4>
                <div class="dice-tooltip">
                    ${this._getDiceRollDisplay()}
                </div>
                <h4 class="dice-total">${this.object.diceRollTotal} Successes vs ${this.object.defense} Defense</h4>
                <h4 class="dice-total">${this.object.thresholdSuccesses} Threshhold Successes</h4>
            `
        }
        let messageContent = `
        <div class="dice-roll">
            <div class="dice-result">
                ${accuracyContent}
                <h4 class="dice-total">${dice} Damage vs ${this.object.hardness} Hardness ${this.object.damage.ignoreHardness ? `(Ignoring ${this.object.damage.ignoreHardness})` : ''}</h4>
                <h4 class="dice-total">Hardness Stopped Decisive!</h4>
            </div>
        </div>`;
        await this._createChatMessageContent(messageContent, 'Attack Roll');
        if (!game.settings.get("exaltedthird", "confirmDamageRolls")) {
            this.object.rollType = 'damageResults';
        }
        // await this._addAttackEffects();
        // // await this._inflictOnTarget();
        // if (!this.object.showTargets || this.object.failedDecisives >= this.object.showTargets) {
        //     await this._updateRollerResources();
        //     this.close();
        // }
        // if (this.object.updateTargetActorData) {
        //     await this._updateTargetActor();
        // }
        // if (this.object.updateTargetInitiative) {
        //     await this._updateTargetInitiative();
        // }
    }

    async _addAttackEffects() {
        if (this.object.triggerSelfDefensePenalty > 0) {
            const existingPenalty = this.actor.effects.find(i => i.flags.exaltedthird?.statusId == "defensePenalty");
            if (existingPenalty) {
                let changes = foundry.utils.duplicate(existingPenalty.system.changes);
                changes[0].value = changes[0].value - this.object.triggerSelfDefensePenalty;
                changes[1].value = changes[1].value - this.object.triggerSelfDefensePenalty;
                existingPenalty.update({ changes });
            }
            else {
                this.actor.createEmbeddedDocuments('ActiveEffect', [{
                    name: 'Defense Penalty',
                    img: 'systems/exaltedthird/assets/icons/slashed-shield.svg',
                    origin: this.actor.uuid,
                    disabled: false,
                    duration: {
                        rounds: 20,
                    },
                    flags: {
                        "exaltedthird": {
                            statusId: 'defensePenalty',
                        }
                    },
                    system: {
                        changes: [
                            {
                                "key": "system.evasion.value",
                                "value": (this.object.triggerSelfDefensePenalty * -1),
                                "mode": 2
                            },
                            {
                                "key": "system.parry.value",
                                "value": (this.object.triggerSelfDefensePenalty * -1),
                                "mode": 2
                            }
                        ]
                    }
                }]);
            }
        }
        if (this.object.triggerFullDefense) {
            this._addStatusEffect('fulldefense', "addSelfStatuses");
        }
        if (this.object.target) {
            if (game.settings.get("exaltedthird", "calculateOnslaught")) {
                this._addOnslaught(this.object.onslaughtAddition);
                if (this.object.magicOnslaughtAddition) {
                    this._addOnslaught(this.object.magicOnslaughtAddition, true);
                }
            }
            if (this.object.attackType === 'decisive' && this.object.attackSuccess && this.object.poison && this.object.poison.apply && this.object.poison.damagetype !== 'none') {
                this.object.updateTargetActorData = true;
                this.object.newTargetData.effects.push({
                    name: this.object.poison.name || "Poison",
                    img: 'icons/skills/toxins/poison-bottle-corked-fire-green.webp',
                    origin: this.actor.uuid,
                    disabled: false,
                    duration: {
                        units: "rounds",
                        value: this.object.poison.duration,
                    },
                    start: {
                        round: game.combat?.round || 0,
                    },
                    flags: {
                        "exaltedthird": {
                            poisonerCombatantId: this.object.actorCombatant?._id || null,
                            weaponInflictedPosion: true,
                        }
                    },
                    system: {
                        changes: [
                            {
                                "key": `system.damage.round.${this.object.poison.damagetype}`,
                                "value": this.object.poison.damage,
                                "mode": 0
                            },
                            {
                                "key": `system.penaltymodifier.value`,
                                "value": this.object.poison.penalty,
                                "mode": 2
                            },
                        ]
                    }
                });
            }
            if (this.object.triggerKnockdown && this.object.thresholdSuccesses >= 0) {
                this._addStatusEffect('prone');
            }
            if (this.object.attackSuccess) {
                this.object.updateTargetActorData = true;
                var triggerGambit = 'none';
                const gambitChart = {
                    'leech': 'bleeding',
                    'unhorse': 'prone',
                    'knockdown': 'prone',
                    'grapple': 'grappled',
                    'disarm': 'disarmed',
                    'entangle': 'entangled',
                }
                if (this.object.gambit !== 'none' && gambitChart[this.object.gambit]) {
                    triggerGambit = gambitChart[this.object.gambit];
                    this._addStatusEffect(triggerGambit);
                }
                if (this.object.gambit === 'leech') {
                    this.dealHealthDamage(1);
                }
                if (this.object.gambit === 'revealWeakness') {
                    this.object.newTargetData.effects.push({
                        name: 'Reveal Weakness',
                        img: 'systems/exaltedthird/assets/icons/hammer-break.svg',
                        origin: this.object.target.actor.uuid,
                        disabled: false,
                        duration: {
                            rounds: 5,
                        },
                        flags: {
                            "exaltedthird": {
                                statusId: 'revealWeakness',
                            }
                        },
                        system: {
                            changes: [
                                {
                                    "key": "system.soak.value",
                                    "value": (Math.ceil(this.object.target.actor.system.soak.value / 2)) * -1,
                                    "mode": 2
                                }
                            ]
                        }
                    });
                }
                if (this.object.gambit === 'pull') {
                    this.object.triggerTargetDefensePenalty += this.object.damageThresholdSuccesses;
                }
                if (this.object.gambit === 'knockback') {
                    this.object.triggerTargetDefensePenalty += this.object.damageThresholdSuccesses;
                }
                if (this.object.gambit === 'grapple') {
                    this._addStatusEffect('grappling', "addSelfStatuses");
                }
                if (this.object.triggerTargetDefensePenalty) {
                    this._addTargetDefensePenalty(this.object.triggerTargetDefensePenalty);
                }
            }
            if (this.object.target.actor.system.grapplecontrolrounds.value > 0) {
                this.object.newTargetData.system.grapplecontrolrounds.value = Math.max(0, this.object.newTargetData.system.grapplecontrolrounds.value - (this.object.thresholdSuccesses >= 0 ? 2 : 1));
            }
        }
        var actorToken = this._getActorToken();
        for (const status of this.object.addSelfStatuses) {
            const effectExists = this.actor?.effects.find(e => e.statuses.has(status));
            if (!effectExists && actorToken) {
                await actorToken.actor.toggleStatusEffect(status);
            }
        }
    }

    async _removeEffect(type = 'revealWeakness') {
        this.object.updateTargetActorData = true;
        const effect = this.object.newTargetData.effects.find(i => i.flags.exaltedthird?.statusId === type);
        if (effect?._id) {
            this.object.deleteEffects.push(effect._id);
        }
        this.object.newTargetData.effects = this.object.newTargetData.effects.filter(i => i.flags.exaltedthird?.statusId !== type);
    }

    async _addTriggerBonuses(type = 'beforeRoll') {
        if (!this.object.bonusesTriggered) {
            this.object.bonusesTriggered = {
                beforeRoll: false,
                afterRoll: false,
                beforeDefense: false,
                beforeDamageRoll: false,
                attackMissed: false,
                afterDamageRoll: false
            }
        }
        for (const charm of this.object.addedCharms) {
            await this._addBonuses(charm, type, "benefit");
        }
        for (const charm of this.object.opposingCharms) {
            await this._addBonuses(charm, type, "opposed");
        }
        // Triggers should only happen once, except for ones involving defense charms
        this.object.bonusesTriggered[type] = true;
    }

    async _addBonuses(charm, type, bonusType = "benefit") {
        if (!charm.system.triggers) {
            return;
        }
        const doublesChart = {
            '7': 'sevens',
            '8': 'eights',
            '9': 'nines',
            '10': 'tens',
        };
        const triggerTensMap = {
            damage: 'damage',
            extrasuccess: 'extraSuccess',
            ignorehardness: 'ignoreHardness',
            postsoakdamage: 'postSoakDamage',
            rerollldie: 'rerolllDie',
            restoremote: 'restoreMote',
        }
        const triggerOnesMap = {
            'soak': 'soak',
            'defense': 'defense',
            'rerollsuccesses': 'rerollSuccesses',
            'subtractinitiative': 'subtractInitiative',
            'subtractsuccesses': 'subtractSuccesses',
            'reducedamage': 'reduceDamage'
        }
        const triggerTensDamageMap = {
            subtracttargettnitiative: 'subtractTargetInitiative',
        }
        let triggerHasBeenActivatedOnItem = false;
        for (const trigger of Object.values(charm.system.triggers.dicerollertriggers).filter(trigger => trigger.triggerTime === type)) {
            let triggerActor = charm.actor || this.actor;
            if (trigger.actorType === 'target') {
                if (this.object.rollType === 'useOpposingCharms') {
                    if (!this.object.attacker) {
                        continue;
                    }
                    triggerActor = this.object.attacker;
                } else if (bonusType === 'benefit') {
                    if (!this.object.target?.actor) {
                        continue;
                    }
                    triggerActor = this.object.target.actor;
                } else {
                    triggerActor = this.actor;
                }
            }
            try {
                for (let triggerAmountIndex = 1; triggerAmountIndex < (type === 'itemAdded' ? 1 : (charm.timesAdded || 1)) + 1; triggerAmountIndex++) {
                    if (await this._triggerRequirementsMet(charm, trigger, bonusType, triggerAmountIndex, false, triggerHasBeenActivatedOnItem, triggerActor)) {
                        triggerHasBeenActivatedOnItem = true;
                        for (const bonus of Object.values(trigger.bonuses)) {
                            if ((type === 'itemAdded' || !this.object.bonusesTriggered[type] || ['defense', 'soak', 'hardness', 'guile', 'resolve'].includes(bonus.effect))) {
                                let cleanedValue = bonus.value.toLowerCase().trim();
                                if (cleanedValue === 'true' || cleanedValue === 'false') {
                                    cleanedValue = cleanedValue === "true";
                                }
                                if (cleanedValue === 'prompt') {
                                    cleanedValue = await foundry.applications.api.DialogV2.prompt({
                                        window: { title: game.i18n.localize(charm.name) },
                                        content: `<div class="resource-label">Trigger: ${trigger.name}</div><label class="resource-label">Input value for: ${game.i18n.localize(CONFIG.exaltedthird.numberBonusTypeLabels[bonus.effect])}</label><input name="promptValue" type="text" placeholder="Insert number or formula" autofocus>`,
                                        ok: {
                                            label: "Submit",
                                            callback: (event, button, dialog) => button.form.elements.promptValue.value
                                        }
                                    });
                                    cleanedValue = cleanedValue.toString().toLowerCase().trim();
                                }
                                if (cleanedValue === 'intimacy' || cleanedValue === '-intimacy') {
                                    cleanedValue = await foundry.applications.api.DialogV2.wait({
                                        window: { title: game.i18n.localize("Ex3.Intimacy"), resizable: true },
                                        content: `Select intimacy bonus for ${charm.name}`,
                                        classes: [this.actor.getSheetBackground(), 'button-select-dialog'],
                                        modal: true,
                                        buttons: [
                                            {
                                                action: 'none',
                                                label: `${game.i18n.localize("Ex3.None")} (0)`,
                                                callback: (event, button, dialog) => `0`
                                            },
                                            {
                                                action: 'minor',
                                                label: `${game.i18n.localize("Ex3.Minor")} (${cleanedValue === '-intimacy' ? '-1' : '2'})`,
                                                callback: (event, button, dialog) => `${cleanedValue === '-intimacy' ? '-1' : '2'}`
                                            },
                                            {
                                                action: 'major',
                                                label: `${game.i18n.localize("Ex3.Major")} (${cleanedValue === '-intimacy' ? '-2' : '3'})`,
                                                callback: (event, button, dialog) => `${cleanedValue === '-intimacy' ? '-3' : '4'}`
                                            },
                                            {
                                                action: 'defining',
                                                label: `${game.i18n.localize("Ex3.Defining")} (${cleanedValue === '-intimacy' ? '-3' : '4'})`,
                                                callback: (event, button, dialog) => `${cleanedValue === '-intimacy' ? '-3' : '4'}`
                                            },
                                        ]
                                    });
                                }
                                switch (bonus.effect) {
                                    case 'diceModifier':
                                    case 'nonCharmDiceModifier':
                                        if (this.object.rollType === 'useOpposingCharms') {
                                            this.object.addOppose.addedBonus.dice += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        } else {
                                            this.object.diceModifier += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        }
                                        break;
                                    case 'penaltyModifier':
                                    case 'ignorePenalties':
                                    case 'rerollNumber':
                                    case 'rerollNumberDescending':
                                    case 'diceToSuccesses':
                                    case 'triggerSelfDefensePenalty':
                                    case 'triggerTargetDefensePenalty':
                                    case 'onslaughtAddition':
                                    case 'magicOnslaughtAddition':
                                    case 'baseInitiativeModifier':
                                    case 'intervals':
                                    case 'goalNumber':
                                    case 'overwhelming':
                                    case 'rerollSuccesses':
                                        this.object[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'successModifier':
                                    case 'nonCharmSuccessModifier':
                                        if (this.object.diceRollTotal) {
                                            this.object.diceRollTotal += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        }
                                        this.object.successModifier += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'attackClash':
                                        this.object.isClash = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        for (let specialAttack of this.object.specialAttacksList) {
                                            if (specialAttack.id === 'clash') {
                                                specialAttack.added = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                            }
                                        }
                                        if (typeof cleanedValue === "boolean" ? cleanedValue : true) {
                                            for (const target of Object.values(this.object.targets)) {
                                                target.rollData.defenseType = 'clash';
                                                if (target.rollData.opposingRollTotal) {
                                                    target.rollData.defense = target.rollData.opposingRollTotal;
                                                } else {
                                                    target.rollData.defense = 0;
                                                }
                                            }
                                        }
                                        break;
                                    case 'attackUnblockable':
                                        if (!this.object.parryUnblockable) {
                                            this.object.unblockableAttack = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                            if (typeof cleanedValue === "boolean" ? cleanedValue : true) {
                                                if (this.object.undodgeableAttack) {
                                                    for (const target of Object.values(this.object.targets)) {
                                                        target.rollData.defenseType = '';
                                                        target.rollData.defense = 0;
                                                    }
                                                } else {
                                                    for (const target of Object.values(this.object.targets)) {
                                                        if (target.rollData.defenseType === 'parry') {
                                                            target.rollData.defenseType = 'evasion';
                                                            target.rollData.defense = target.rollData.evasion;
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                        break;
                                    case 'attackUndodgeable':
                                        if (!this.object.dodgeUndodgable) {
                                            this.object.undodgeableAttack = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                            if (typeof cleanedValue === "boolean" ? cleanedValue : true) {
                                                if (this.object.unblockableAttack) {
                                                    for (const target of Object.values(this.object.targets)) {
                                                        target.rollData.defenseType = '';
                                                        target.rollData.defense = 0;
                                                    }
                                                } else {
                                                    for (const target of Object.values(this.object.targets)) {
                                                        if (target.rollData.defenseType === 'evasion') {
                                                            target.rollData.defenseType = 'parry';
                                                            target.rollData.defense = target.rollData.parry;
                                                        }
                                                    }
                                                }
                                            }
                                        }
                                        break;
                                    case 'doubleSuccess':
                                        const doubleSuccessResult = this._getCappedFormula(cleanedValue, triggerActor, charm);
                                        if (doubleSuccessResult?.value) {
                                            if (doubleSuccessResult.value < this.object.doubleSuccess) {
                                                this.object.doubleSuccess = doubleSuccessResult.value;
                                            }
                                            if (doublesChart[doubleSuccessResult.value.toString()]) {
                                                this.object.settings.doubleSucccessCaps[doublesChart[doubleSuccessResult.value.toString()]] += doubleSuccessResult.cap;
                                            }
                                        }
                                        break;
                                    case 'decreaseTargetNumber':
                                        this.object.targetNumber -= this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'rerollDieFace':
                                        this._getRerollFormulaCap(cleanedValue, false, triggerActor);
                                        break;
                                    case 'fullExcellency':
                                        let excellencyResults = triggerActor.type === 'character' ? triggerActor.getCharacterDiceCapValue(this.object.ability, this.object.attribute, this.object.specialty, this.object.excellencyBonus) : triggerActor.getNpcDiceCapValue(this.object.baseAccuracy || this.object.pool);
                                        if (excellencyResults) {
                                            this.object.diceModifier += (excellencyResults.dice - this.object.charmDiceAdded);
                                            // this.object.charmDiceAdded += (excellencyResults.dice - this.object.charmDiceAdded);
                                            this.object.targetNumber = Math.max(4, this.object.targetNumber - excellencyResults.targetNumber);
                                            if (cleanedValue !== 'free') {
                                                this.object.cost.motes += excellencyResults.cost || excellencyResults.dice;
                                            }
                                        } else {
                                            ui.notifications.error(`<p>Trigger bonus Error: Full Excellency does not support this exalt type due to untrackable dice cap variables</p>`);
                                        }
                                        break;
                                    case 'excludeOnes':
                                    case 'ignoreLegendarySize':
                                        this.object.settings[bonus.effect] = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'rerollFailed':
                                    case 'rollTwice':
                                    case 'rollTwiceLowest':
                                    case 'doubleThresholdSuccesses':
                                    case 'doubleSuccesses':
                                        this.object[bonus.effect] = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'activateAura':
                                        this.object[bonus.effect] = cleanedValue;
                                        break;
                                    case 'setRange':
                                        this.object.range = bonus.effect;
                                        break;
                                    case 'triggerOnTens':
                                        if (triggerTensMap[cleanedValue]) {
                                            this.object.settings.triggerOnTens = triggerTensMap[cleanedValue];
                                        }
                                        break;
                                    case 'triggerNinesAndTens':
                                        if (triggerTensMap[cleanedValue]) {
                                            this.object.settings.triggerOnTens = triggerTensMap[cleanedValue];
                                            this.object.settings.alsoTriggerNines = true;
                                        }
                                        break;
                                    case 'triggerTensCap':
                                        this.object.settings.triggerTensCap += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'triggerOnOnes':
                                        if (triggerOnesMap[cleanedValue]) {
                                            this.object.settings.triggerOnOnes = triggerOnesMap[cleanedValue];
                                        }
                                        break;
                                    case 'triggerOnesAndTwos':
                                        if (triggerOnesMap[cleanedValue]) {
                                            this.object.settings.triggerOnOnes = triggerOnesMap[cleanedValue];
                                            this.object.settings.alsoTriggerTwos = true;
                                        }
                                        break;
                                    case 'triggerOnesCap':
                                        this.object.settings.triggerOnesCap += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'reduceDifficulty':
                                        if (this.object.showTargets) {
                                            const targetValues = Object.values(this.object.targets);
                                            for (const target of targetValues) {
                                                target.rollData.defense = Math.max(0, target.rollData.defense - this._getFormulaValue(cleanedValue, triggerActor, charm));
                                                target.rollData.resolve = Math.max(0, target.rollData.resolve - this._getFormulaValue(cleanedValue, triggerActor, charm));
                                                target.rollData.guile = Math.max(0, target.rollData.guile - this._getFormulaValue(cleanedValue, triggerActor, charm));
                                            }
                                        }
                                        else {
                                            this.object.difficulty = Math.max(0, this.object.difficulty - this._getFormulaValue(cleanedValue, triggerActor, charm));
                                            this.object.defense = Math.max(0, this.object.defense - this._getFormulaValue(cleanedValue, triggerActor, charm));
                                        }
                                        break;
                                    case 'specificDieFaceEffect':
                                        this._getSpecificDiceTriggerFormula(cleanedValue, triggerActor, 'diceRoll');
                                        break;
                                    case 'opposedDieFaceEffect':
                                        this._getSpecificDiceTriggerFormula(cleanedValue, triggerActor, 'opposed');
                                        break;
                                    case 'damageDice':
                                    case 'damageSuccessModifier':
                                    case 'cappedThreshholdToDamage':
                                        this.object.damage[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'maxAttackInitiativeGain':
                                    case 'maxInitiativeGain':
                                    case 'capDamageSuccesses':
                                        if (this.object.damage[bonus.effect] === null) {
                                            this.object.damage[bonus.effect] = 0;
                                        }
                                        this.object.damage[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'rerollNumber-damage':
                                        this.object.damage.rerollNumber += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'rerollNumberDescending-damage':
                                        this.object.damage.rerollNumberDescending += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'diceToSuccesses-damage':
                                        this.object.damage.diceToSuccesses += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'doubleSuccess-damage':
                                        const doubleSuccessDamageResult = this._getCappedFormula(cleanedValue, triggerActor, charm);
                                        if (doubleSuccessDamageResult?.value) {
                                            if (doubleSuccessDamageResult.value < this.object.damage.doubleSuccess) {
                                                this.object.damage.doubleSuccess = doubleSuccessDamageResult.value;
                                            }
                                            if (doublesChart[doubleSuccessDamageResult.value.toString()]) {
                                                this.object.settings.damage.doubleSucccessCaps[doublesChart[doubleSuccessDamageResult.value.toString()]] += doubleSuccessDamageResult.cap;
                                            }
                                        }
                                        break;
                                    case 'decreaseTargetNumber-damage':
                                        this.object.damage.targetNumber -= this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'rerollDieFace-damage':
                                        this._getRerollFormulaCap(cleanedValue, true, triggerActor);
                                        break;
                                    case 'excludeOnes-damage':
                                        this.object.settings.damage.excludeOnesFromRerolls = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'rerollFailed-damage':
                                        this.object.damage.rerollFailed = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'rollTwice-damage':
                                        this.object.damage.rollTwice = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'rollTwiceLowest-damage':
                                        this.object.damage.rollTwiceLowest = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'triggerOnTens-damage':
                                        if (triggerTensDamageMap[cleanedValue]) {
                                            this.object.settings.damage.triggerOnTens = triggerTensDamageMap[cleanedValue];
                                        }
                                        break;
                                    case 'triggerNinesAndTens-damage':
                                        if (triggerTensDamageMap[cleanedValue]) {
                                            this.object.settings.damage.triggerOnTens = triggerTensDamageMap[cleanedValue];
                                            this.object.settings.damage.alsoTriggerNines = true;
                                        }
                                        break;
                                    case 'triggerTensCap-damage':
                                        this.object.settings.damage.triggerTensCap += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'triggerOnOnes-damage':
                                        this.object.settings.damage.triggerOnOnes = bonus.value;
                                        break;
                                    case 'triggerOnesAndTwos-damage':
                                        this.object.settings.damage.triggerOnOnes = bonus.value;
                                        this.object.settings.damage.alsoTriggerTwos = true;
                                        break;
                                    case 'triggerOnesCap-damage':
                                        this.object.settings.damage.triggerOnesCap += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'specificDieFaceEffect-damage':
                                        this._getSpecificDiceTriggerFormula(cleanedValue, triggerActor, 'damageRoll');
                                        break;
                                    case 'setStaticDecisiveDamage':
                                        this.object.damage.damageDice = this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        this.object.damage.decisiveDamageType = 'static';
                                        break;
                                    case 'multiDecisiveSplit':
                                        this.object.damage.decisiveDamageCalculation = bonus.effect;
                                        break;
                                    case 'ignoreSoak':
                                    case 'ignoreHardness':
                                    case 'postSoakDamage':
                                    case 'crashBonus':
                                        this.object.damage[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'modifyRolledDamage':
                                        this.object.damageSuccesses += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'threshholdToDamage':
                                    case 'doubleRolledDamage':
                                    case 'doublePreRolledDamage':
                                    case 'resetInit':
                                    case 'gainInitiative':
                                    case 'attackDealsDamage':
                                    case 'stuntToDamage':
                                    case 'halfPostSoakDamage':
                                    case 'rollAccuracyOnce':
                                        this.object.damage[bonus.effect] = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'doubleThresholdSuccesses-damage':
                                        this.object.damage.doubleThresholdSuccesses = (typeof cleanedValue === "boolean" ? cleanedValue : true);
                                        break;
                                    case 'initiativeDamageDice':
                                        let initiativeDamageRoll = await this._simpleRoll(this._getFormulaValue(cleanedValue, triggerActor, charm));
                                        this.object.triggerRolls.push({
                                            type: 'initiativeDamage',
                                            label: `${trigger.name} - ${game.i18n.localize('Ex3.InitiativeDamage')}`,
                                            display: this._createDiceDisplay(initiativeDamageRoll.results),
                                        });
                                        this.object.updateTargetInitiative = true;
                                        this._subtractTargetInitiative(initiativeDamageRoll.total);
                                        break;
                                    case 'healthDamageDice':
                                        let damageLevelRoll = await this._simpleRoll(this._getFormulaValue(cleanedValue, triggerActor, charm));
                                        this.object.triggerRolls.push({
                                            type: 'healthDamage',
                                            label: `${trigger.name} - ${game.i18n.localize('Ex3.HealthDamage')}`,
                                            display: this._createDiceDisplay(damageLevelRoll.results),
                                        });
                                        this.dealHealthDamage(damageLevelRoll.total);
                                        break;
                                    case 'decisiveDamageDice':
                                        let decisiveDamageLevelRoll = await this._simpleRoll(this._getFormulaValue(cleanedValue, triggerActor, charm), 11);
                                        this.object.triggerRolls.push({
                                            type: 'decisiveHealthDamage',
                                            label: `${trigger.name} - ${game.i18n.localize('Ex3.DecisiveHealthDamage')}`,
                                            display: this._createDiceDisplay(decisiveDamageLevelRoll.results),
                                        });
                                        this.dealHealthDamage(decisiveDamageLevelRoll.total);
                                        break;
                                    case 'healthDamageLevels':
                                        this.dealHealthDamage(this._getFormulaValue(cleanedValue, triggerActor, charm));
                                        break;
                                    case 'motes-spend':
                                    case 'initiative-spend':
                                    case 'anima-spend':
                                    case 'willpower-spend':
                                    case 'penumbra-spend':
                                    case 'limit-spend':
                                    case 'silverxp-spend':
                                    case 'goldxp-spend':
                                    case 'whitexp-spend':
                                        const spendKey = bonus.effect.replace('-spend', '');
                                        this.object.cost[spendKey] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'muteMotes-spend':
                                        this.object.cost.muteMotes += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'grappleControl-spend':
                                        this.object.cost.grappleControl += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'health-spend':
                                        this._getHealthFormula(cleanedValue);
                                        break;
                                    case 'aura-spend':
                                        this.object.cost.aura = cleanedValue;
                                        break;
                                    case 'motesDialog-spend':
                                        let motePool = await foundry.applications.api.DialogV2.wait({
                                            window: { title: game.i18n.localize("Ex3.MotePool"), resizable: true },
                                            content: `Select Mote Pool for ${charm.name}`,
                                            classes: [this.actor.getSheetBackground(), 'button-select-dialog'],
                                            modal: true,
                                            buttons: [
                                                {
                                                    action: 'minor',
                                                    label: `${game.i18n.localize("Ex3.Personal")}`,
                                                    callback: (event, button, dialog) => `personalMotes`
                                                },
                                                {
                                                    action: 'none',
                                                    label: `${game.i18n.localize("Ex3.Peripheral")}`,
                                                    callback: (event, button, dialog) => `peripheralMotes`
                                                },
                                            ]
                                        });
                                        if (motePool) {
                                            this.object.cost[motePool] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        }
                                        break;
                                    case 'motes-restore':
                                    case 'initiative-restore':
                                    case 'health-restore':
                                    case 'willpower-restore':
                                    case 'grappleControl-restore':
                                    case 'silverxp-restore':
                                    case 'goldxp-restore':
                                    case 'whitexp-restore':
                                    case 'limit-restore':
                                    case 'capBreakingWillpower-restore':
                                        const restoreKey = bonus.effect.replace('-restore', '');
                                        this.object.restore[restoreKey] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'motes-steal':
                                    case 'initiative-steal':
                                        const stealKey = bonus.effect.replace('-steal', '');
                                        this.object.steal[stealKey].max += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'motes-subtract':
                                    case 'initiative-subtract':
                                    case 'willpower-subtract':
                                        const subtractKey = bonus.effect.replace('-subtract', '');
                                        this.object.subtract[subtractKey] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'motes-restore-target':
                                    case 'initiative-restore-target':
                                    case 'willpower-restore-target':
                                        const restoreTargetKey = bonus.effect.replace('-restore-target', '');
                                        this.object.restoreOnTarget[restoreTargetKey] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'reduceGambitDifficulty':
                                        this.object.gambitDifficulty -= this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'reduceGambitCost':
                                        this.object.reduceGambitCost += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        break;
                                    case 'defense':
                                    case 'soak':
                                    case 'hardness':
                                    case 'resolve':
                                    case 'guile':
                                        if (this.object.rollType === 'useOpposingCharms') {
                                            this.object.addOppose.addedBonus[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                        } else {
                                            if (type !== 'itemAdded' || !this.object.showTargets) {
                                                if (bonus.effect === 'resolve' || bonus.effect === 'guile') {
                                                    this.object.difficulty += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                                } else {
                                                    this.object[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                                }
                                            }
                                            if (this.object.showTargets) {
                                                for (const target of Object.values(this.object.targets)) {
                                                    target.rollData[bonus.effect] += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                                    if (bonus.effect === 'defense') {
                                                        target.rollData.evasion += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                                        target.rollData.parry += this._getFormulaValue(cleanedValue, triggerActor, charm);
                                                    }
                                                }
                                            }
                                        }
                                        break;
                                    case 'specialDefenseEffect':
                                        if (bonus.value === 'parryunblockable') {
                                            this.object.parryUnblockable = true;
                                            if (this.object.unblockableAttack) {
                                                for (const target of Object.values(this.object.targets)) {
                                                    target.rollData.defenseType = 'parry';
                                                    target.rollData.defense = target.rollData.parry;
                                                }
                                                this.object.unblockableAttack = false;
                                            }
                                        }
                                        if (bonus.value === 'dodgeundodgable') {
                                            this.object.dodgeUndodgable = true;
                                            if (this.object.undodgeableAttack) {
                                                for (const target of Object.values(this.object.targets)) {
                                                    target.rollData.defenseType = 'evasion';
                                                    target.rollData.defense = target.rollData.evasion;
                                                }
                                                this.object.undodgeableAttack = false;
                                            }
                                        }
                                        break;
                                    case 'setDamageType':
                                        this.object.damage.type = cleanedValue;
                                        break;
                                    case 'displayMessage':
                                        const getValue = (obj, path) => {
                                            return path.split('.').reduce((o, k) => o?.[k], obj);
                                        };

                                        const result = bonus.value.replace(/\${(.*?)}/g, (_, key) => {
                                            const value = getValue(this.object, key.trim());
                                            return value ?? `\${${key}}`;
                                        });
                                        // const result = bonus.value.replace(/\${(.*?)}/g, (_, key) => this.object[key.trim()] ?? `\${${key}}`);
                                        (this.object.triggerMessages || []).push(result);
                                        break;
                                    case 'specificCharm':
                                        if (this.object.specificCharms[bonus.value] !== undefined) {
                                            this.object.specificCharms[bonus.value] = true;
                                        }
                                        break;
                                    case 'otherEffect':
                                        if (bonus.value === 'targetDoesntResetOnslaught') {
                                            this.object.targetDoesntResetOnslaught = true;
                                        }
                                        break;
                                    case 'inflictStatus':
                                        if (CONFIG.exaltedthird.statusEffects.some(status => status.id === cleanedValue)) {
                                            this._addStatusEffect(cleanedValue);
                                        }
                                        break;
                                    case 'inflictActiveEffectOnTarget':
                                        if (!this.object.target) {
                                            break;
                                        }
                                        const effectToCopy = charm.effects.find(charm => charm._id === bonus.value);
                                        if (effectToCopy) {
                                            this.object.updateTargetActorData = true;
                                            const copiedEffect = foundry.utils.duplicate(effectToCopy);
                                            copiedEffect.disabled = false;
                                            this.object.newTargetData.effects.push(copiedEffect);
                                        }
                                        break;
                                    case 'updateModifier':
                                        this._getModifierFormula(bonus.value, triggerActor, charm);
                                        break;

                                    case 'addSpecialAttack':
                                        this._enableSpecialAttack(bonus.value);
                                        break;
                                }
                            }
                        }
                    }
                }
            } catch (e) {
                ui.notifications.error(`<p>Error in Trigger:</p><pre>${trigger?.name || 'No Name Trigger'}</pre><p>See the console (F12) for details</p>`);
                console.error(e);
            }
        }
    }

    async _triggerRequirementsMet(charm, trigger, bonusType = "benefit", triggerAmountIndex, display, triggerHasBeenActivatedOnItem, triggerActor) {
        let fufillsRequirements = true;
        let opposingActor = this.object.target?.actor;
        if (bonusType === 'benefit' && this.object.rollType === 'useOpposingCharms') {
            opposingActor = this.object.attacker;
        }
        if (bonusType === 'opposed' && this.object.rollType !== 'useOpposingCharms') {
            opposingActor = this.actor;
        }

        for (const requirementObject of Object.values(trigger.requirements)) {
            if (!fufillsRequirements) {
                break;
            }
            let cleanedValue = requirementObject.value.toLowerCase().trim();
            if (cleanedValue === 'true' || cleanedValue === 'false') {
                cleanedValue = cleanedValue === "true";
            }
            switch (requirementObject.requirement) {
                case 'hasAura':
                    if (triggerActor.system.details.aura !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'rollType':
                    if (requirementObject.value === 'abilityRoll') {
                        if (this.object.rollType === 'useOpposingCharms') {
                            fufillsRequirements = false;
                        }
                    }
                    else if (requirementObject.value === 'attack') {
                        if (!this._isAttackRoll()) {
                            fufillsRequirements = false;
                        }
                    }
                    else {
                        if (this.object.rollType.toLowerCase() !== requirementObject.value) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
                case 'gambitType':
                    if (this.object.gambit === 'none' || this.object.gambit !== requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'ability':
                    if (this.actor.type === 'character' && this.object.ability !== requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'attribute':
                    if (this.actor.type === 'character' && this.object.attribute !== requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'charmFunctionType':
                    if (this.object.rollType === 'useOpposingCharms' && bonusType === requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    else if (this.object.rollType !== 'useOpposingCharms' && bonusType !== requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'attackType':
                    if (this.object.attackType !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'defenseType':
                    if (this.object.defenseType !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'charmAddedAmount':
                    if (triggerAmountIndex < this._getFormulaValue(cleanedValue, bonusType === "opposed" ? triggerActor : null)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'capTriggerActivations':
                    if (triggerAmountIndex > this._getFormulaValue(cleanedValue, bonusType === "opposed" ? triggerActor : null)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'targetIsCrashed':
                    if (cleanedValue) {
                        if ((this.object.newTargetInitiative || 1) > 0) {
                            fufillsRequirements = false;
                        }
                    } else {
                        if ((this.object.newTargetInitiative || -1) < 0) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
                case 'crashedTheTarget':
                    if (!this.object.crashed) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'incapacitatedTarget':
                    if (!this.object.target?.actor) {
                        fufillsRequirements = false;
                    }
                    else if (this.object.target.actor.system.health.value > (this.object.damageLevelsDealt ?? 0)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'martialArtsLevel':
                    if (cleanedValue.includes('not')) {
                        if (cleanedValue.replace('not', '') === 'mastery' && charm.system?.parentitemid) {
                            if (this.actor._determineMartialArtsMastery(charm.system?.parentitemid)) {
                                fufillsRequirements = false;
                            }
                        } else {
                            if (triggerActor.system.settings.martialartsmastery === cleanedValue.replace('not', '')) {
                                fufillsRequirements = false;
                            }
                        }

                    }
                    else {
                        if (cleanedValue === 'mastery' && charm.system?.parentitemid) {
                            if (!this.actor._determineMartialArtsMastery(charm.system?.parentitemid)) {
                                fufillsRequirements = false;
                            }
                        } else if (triggerActor.system.settings.martialartsmastery !== cleanedValue) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
                case 'smaEnlightenment':
                    if (!triggerActor.system.settings.smaenlightenment) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'materialResonance':
                    if (!triggerActor.system.traits.resonance.value.includes(cleanedValue)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'materialStandard':
                    if (triggerActor.system.traits.resonance.value.includes(cleanedValue) || triggerActor.system.traits.dissonance.value.includes(cleanedValue)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'materialDissonance':
                    if (!triggerActor.system.traits.dissonance.value.includes(cleanedValue)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'hasClassification':
                    if (!triggerActor.system.traits.classifications.value.includes(cleanedValue)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'formula':
                    if (!this._getBooleanFormulaValue(cleanedValue, bonusType === "opposed" ? triggerActor : null, charm)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'thresholdSuccesses':
                    if (this.object.thresholdSuccesses < this._getFormulaValue(cleanedValue, bonusType === "opposed" ? triggerActor : null)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'hasStatus':
                    if (cleanedValue === 'anycover') {
                        if (!triggerActor.effects.some(e => e.statuses.has('lightcover')) && !triggerActor.effects.some(e => e.statuses.has('heavycover')) && !triggerActor.effects.some(e => e.statuses.has('fullcover'))) {
                            fufillsRequirements = false;
                        }
                    } else {
                        if (!triggerActor.effects.some(e => e.statuses.has(cleanedValue))) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
                case 'missingStatus':
                    if (cleanedValue === 'anycover') {
                        if (triggerActor.effects.some(e => e.statuses.has('lightcover')) || triggerActor.effects.some(e => e.statuses.has('heavycover')) || triggerActor.effects.some(e => e.statuses.has('fullcover'))) {
                            fufillsRequirements = false;
                        }
                    } else {
                        if (triggerActor.effects.some(e => e.statuses.has(cleanedValue))) {
                            fufillsRequirements = false;
                        }
                    }

                    break;
                case 'targetHasStatus':
                    if (!opposingActor) {
                        fufillsRequirements = false;
                    } else {
                        if (cleanedValue === 'anycover') {
                            if (!opposingActor.effects.some(e => e.statuses.has('ightcover')) && !opposingActor.effects.some(e => e.statuses.has('heavycover')) && !opposingActor.effects.some(e => e.statuses.has('fullcover'))) {
                                fufillsRequirements = false;
                            }
                        } else {
                            if (!opposingActor.effects.some(e => e.statuses.has(cleanedValue))) {
                                fufillsRequirements = false;
                            }
                        }
                    }

                    break;
                case 'targetMissingStatus':
                    if (!opposingActor) {
                        fufillsRequirements = false;
                    }
                    else {
                        if (cleanedValue === 'anycover') {
                            if (opposingActor.effects.some(e => e.statuses.has('ightcover')) || opposingActor.effects.some(e => e.statuses.has('heavycover')) || opposingActor.effects.some(e => e.statuses.has('fullcover'))) {
                                fufillsRequirements = false;
                            }
                        } else {
                            if (opposingActor.effects.some(e => e.statuses.has(cleanedValue))) {
                                fufillsRequirements = false;
                            }
                        }
                    }
                    break;
                case 'targetIsBattlegroup':
                    if (!opposingActor) {
                        fufillsRequirements = false;
                    }
                    else if ((opposingActor.system.battlegroup ?? false) !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'targetHasClassification':
                case 'targetHasCustomClassification':
                    if (!opposingActor) {
                        fufillsRequirements = false;
                    }
                    if (!opposingActor.system.traits.classifications.value.includes(cleanedValue)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'targetTakenTurn':
                    let opposingCombatant = null;
                    if (!opposingActor) {
                        fufillsRequirements = false;
                    } else {
                        if (opposingActor?.id) {
                            opposingCombatant = game.combat?.combatants?.find(c => c.actorId === opposingActor.id) || null;
                        }
                        if (opposingCombatant) {
                            if (cleanedValue) {
                                if (opposingCombatant?.system.acted !== true) {
                                    fufillsRequirements = false;
                                }
                            } else {
                                if (!opposingCombatant?.system.acted) {
                                    fufillsRequirements = false;
                                }
                            }
                        }
                    }
                    break;
                case 'range':
                    if (this.object.range !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'initiativeDamageDealt':
                case 'damageLevelsDealt':
                    if ((this.object.damageSuccesses || 0) < this._getFormulaValue(cleanedValue, bonusType === "opposed" ? triggerActor : null)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'rollSucceeded':
                    if (this._isAttackRoll()) {
                        if (this.object.diceRollTotal < this.object.defense && cleanedValue === true) {
                            fufillsRequirements = false;
                        } else if (this.object.diceRollTotal >= this.object.defense && cleanedValue === false) {
                            fufillsRequirements = false;
                        }
                    } else {
                        if (this.object.diceRollTotal < this.object.difficulty && cleanedValue === true) {
                            fufillsRequirements = false;
                        } else if (this.object.diceRollTotal >= this.object.difficulty && cleanedValue === false) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
                case 'decisiveAttackSucceeded':
                    if (this.object.failedDecisives) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'gambitSucceeded':
                    if ((this.object.attackSuccess ?? false) !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'booleanPrompt':
                    if (!display) {
                        const result = requirementObject.value.replace(/\${(.*?)}/g, (_, key) => this.object[key.trim()] || `\${${key}}`);
                        const value = await foundry.applications.api.DialogV2.confirm({
                            window: { title: game.i18n.localize('Ex3.Requirement') },
                            content: `<p>${result}</p>`,
                            classes: ["dialog", this.actor ? this.actor.getSheetBackground() : `${game.settings.get("exaltedthird", "sheetStyle")}-background`],
                            modal: true
                        });
                        if (!value) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
                case 'upgradeActive':
                    if (!Object.values(charm.system.upgrades).some(upgrade => upgrade.id === requirementObject.value && upgrade.active)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'hasItemName':
                case 'hasActiveItemName':
                    if (!triggerActor.items.some(item => item.name === requirementObject.value && (requirementObject.requirement === 'hasItemName' || item.system.active))) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'hasActiveEffectName':
                    if (![...triggerActor.allApplicableEffects()].some(effect => !effect.disabled && effect.name === requirementObject.value)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'devilBodyActive':
                    if (!triggerActor.system.devilbody?.active) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'currentModeActive':
                    if (charm.system.modes?.currentmodeid !== requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'noTriggersActivated':
                    if (!(typeof cleanedValue === "boolean" ? cleanedValue : true) && !triggerHasBeenActivatedOnItem) {
                        fufillsRequirements = false;
                    }
                    if ((typeof cleanedValue === "boolean" ? cleanedValue : true) && triggerHasBeenActivatedOnItem) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'craftProjectType':
                    if (this.object.craftType !== requirementObject.value) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'hasSpecialAttack':
                    if (!this.object.specialAttacksList.some(attack => attack.added && attack.id === requirementObject.value)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'missingSpecialAttack':
                    if (this.object.specialAttacksList.some(attack => attack.added && attack.id === requirementObject.value)) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'isControlSpell':
                    if (charm?.type !== 'spell') {
                        fufillsRequirements = false;
                    } else if (charm.system.controlspell !== cleanedValue) {
                        fufillsRequirements = false;
                    }
                    break;
                case 'rollBotch':
                    if (typeof cleanedValue === "boolean" ? cleanedValue : true) {
                        if (this.object.roll && this.object.roll.dice[0].results.some((die) => die.result === 1)) {
                            console.log("Botch");
                        }
                        if (this.object.diceRollTotal === null || !this.object.roll || this.object.diceRollTotal > 0 || this.object.roll.dice[0].results.every(die => die.result !== 1)) {
                            fufillsRequirements = false;
                        }
                    } else {
                        if (!this.object.diceRollTotal || !this.object.roll || (this.object.diceRollTotal === 0 && this.object.roll.dice[0].results.some((die) => die.result === 1))) {
                            fufillsRequirements = false;
                        }
                    }
                    break;
            }
            if ((trigger.requirementMode || 'and') === 'or' && fufillsRequirements) {
                return true;
            }
        }
        return fufillsRequirements;
    }

    _specificDieFaceEffect(diceRoll, dieFaceTrigger, diceModifiers = null) {
        // let dieFaceAmount = diceRoll.filter(die => (dieFaceTrigger.triggerOnRerolledDice || (!die.rerolled && !die.successCanceled)) && die.result === dieFaceTrigger.face).length;
        let dieFaceAmount = diceRoll.filter(die => {
            // Parse the face string to check for a "+" or "-" and determine the range
            const face = dieFaceTrigger.face;
            let match = false;

            if (face.endsWith("+")) {
                // Check for all numbers from the given number up to 10
                const minValue = parseInt(face.slice(0, -1), 10);
                match = die.result >= minValue && die.result <= 10;
            } else if (face.endsWith("-")) {
                // Check for all numbers from the given number down to 1
                const maxValue = parseInt(face.slice(0, -1), 10);
                match = die.result >= 1 && die.result <= maxValue;
            } else {
                // Default behavior: match the specific number
                const targetValue = parseInt(face, 10);
                match = die.result === targetValue;
            }

            // Apply additional filters
            return match && (dieFaceTrigger.triggerOnRerolledDice || (!die.rerolled && !die.successCanceled));
        }).length;

        if (dieFaceTrigger.cap) {
            dieFaceAmount = Math.min((dieFaceTrigger.cap - (dieFaceTrigger.diceCurrentlyUsed ?? 0)), dieFaceAmount);
        }
        if (dieFaceAmount < 0) {
            dieFaceAmount = 0;
        }
        // Existance of DiceModifiers in the parameters means its happening in the middle of the roll
        // Otherwise this happens after the roll
        if (diceModifiers) {
            switch (dieFaceTrigger.effect.toLowerCase()) {
                case 'rerollsuccesses':
                    diceModifiers.rerollSuccesses += dieFaceAmount;
                    dieFaceTrigger.diceCurrentlyUsed += dieFaceAmount;
                    break;
            }
        } else {
            switch (dieFaceTrigger.effect.toLowerCase()) {
                case 'damage':
                    this.object.damage.damageDice += dieFaceAmount;
                    break;
                case 'postsoakdamage':
                    this.object.damage.postSoakDamage += dieFaceAmount;
                    break;
                case 'extrasuccess':
                    if (this.object.diceRollTotal) {
                        this.object.diceRollTotal += dieFaceAmount;
                    } else {
                        this.object.successModifier += dieFaceAmount;
                    }
                    break;
                case 'ignorehardness':
                    this.object.damage.ignoreHardness += dieFaceAmount;
                    break;
                case 'restoremote':
                    this.object.restore.motes += dieFaceAmount;
                    break;
                case 'gaininitiative':
                    this.object.restore.initiative += dieFaceAmount;
                    break;
                case 'soak':
                    this.object.soak += dieFaceAmount;
                    break;
                case 'defense':
                    this.object.defense += dieFaceAmount;
                    break;
                case 'subtractinitiative':
                    if (this.object.characterInitiative) {
                        this.object.characterInitiative -= dieFaceAmount;
                    }
                    break;
                case 'subtractsuccesses':
                    if (this.object.diceRollTotal) {
                        this.object.diceRollTotal -= dieFaceAmount;
                    } else {
                        this.object.successModifier -= dieFaceAmount;
                    }
                    break;
                case 'reducedamage':
                    this.object.damage.damageDice = Math.max(0, this.object.damage.damageDice - dieFaceAmount);
                    break;
                case 'subtracttargetinitiative':
                    this._subtractTargetInitiative(dieFaceAmount);
                    break;
                case 'subtractdamagesuccesses':
                    if (this.object.rollType === 'damageResults') {
                        this.object.damageSuccesses = Math.max(0, this.object.damageSuccesses - dieFaceAmount);
                    } else {
                        this.object.damage.damageSuccessModifier -= dieFaceAmount;
                    }
                    break;
                case 'gainsilverxp':
                    this.object.restore.silverxp += dieFaceAmount;
                    break;
                case 'restoregoldxp':
                    this.object.restore.goldxp += dieFaceAmount;
                    break;
                case 'restorewhitexp':
                    this.object.restore.whitexp += dieFaceAmount;
                    break;
                case 'restoretargetinitiative':
                    this.object.restoreOnTarget.initiative += dieFaceAmount;
                    break;
            }
        }
    }

    _addOnslaught(number = 1, magicInflicted = false) {
        if (!this.object.target?.actor || number <= 0) {
            return;
        }
        if (!this.object.target.actor.system.immunities.onslaught && ((this.object.target.actor.system.sizecategory || 'standard') !== 'legendary' && !magicInflicted)) {
            this.object.updateTargetActorData = true;
            const onslaught = this.object.newTargetData.effects.find(i => i.flags.exaltedthird?.statusId === "onslaught");
            if (onslaught) {
                onslaught.system.changes[0].value = onslaught.system.changes[0].value - number;
                onslaught.system.changes[1].value = onslaught.system.changes[1].value - number;
                onslaught.name = `${game.i18n.localize("Ex3.Onslaught")} (${onslaught.system.changes[0].value - number})`;
            }
            else {
                this.object.newTargetData.effects.push({
                    name: `${game.i18n.localize('Ex3.Onslaught')} (-${number})`,
                    img: 'systems/exaltedthird/assets/icons/surrounded-shield.svg',
                    origin: this.object.target.actor.uuid,
                    disabled: false,
                    duration: {
                        rounds: 5,
                    },
                    flags: {
                        "exaltedthird": {
                            statusId: 'onslaught',
                        }
                    },
                    system: {
                        changes: [
                            {
                                "key": "system.evasion.value",
                                "value": number * -1,
                                "mode": 2
                            },
                            {
                                "key": "system.parry.value",
                                "value": number * -1,
                                "mode": 2
                            }
                        ]
                    }
                });
            }
        }
    }

    _addTargetDefensePenalty(number = 1) {
        this.object.updateTargetActorData = true;
        const existingPenalty = this.object.newTargetData.effects.find(i => i.flags.exaltedthird?.statusId == "defensePenalty");
        if (existingPenalty) {
            existingPenalty.system.changes[0].value = existingPenalty.system.changes[0].value - number;
            existingPenalty.system.changes[1].value = existingPenalty.system.changes[1].value - number;
            existingPenalty.name = `${game.i18n.localize("Ex3.DefensePenalty")} (${existingPenalty.system.changes[0].value - number})`;
        }
        else {
            this.object.newTargetData.effects.push({
                name: `${game.i18n.localize("Ex3.DefensePenalty")} (-${number})`,
                img: 'systems/exaltedthird/assets/icons/slashed-shield.svg',
                origin: this.object.target.actor.uuid,
                disabled: false,
                duration: {
                    rounds: 5,
                },
                flags: {
                    "exaltedthird": {
                        statusId: 'defensePenalty',
                    }
                },
                system: {
                    changes: [
                        {
                            "key": "system.evasion.value",
                            "value": number * -1,
                            "mode": 2
                        },
                        {
                            "key": "system.parry.value",
                            "value": number * -1,
                            "mode": 2
                        }
                    ]
                }
            });
        }
    }

    dealHealthDamage(characterDamage, targetBattlegroup = false) {
        if (!this.object.newTargetData) {
            return 0;
        }
        let sizeDamaged = 0;
        let healthType = 'system';
        let targetedHealth = this.object.newTargetData.system.health;
        if (this.object.newTargetData.system.warstrider?.equipped) {
            targetedHealth = this.object.newTargetData.system.warstrider.health;
        } else if (this.object.newTargetData.system.devilbody?.active) {
            targetedHealth = this.object.newTargetData.system.devilbody.health;
        }
        if (this.object.target && game.combat && characterDamage > 0) {
            this.object.updateTargetActorData = true;
            let totalHealth = 0;
            if (targetBattlegroup) {
                totalHealth = this.object.newTargetData.system.health.levels.zero.value + this.object.newTargetData.system.size.value;
            }
            else {
                for (let [key, healthLevel] of Object.entries(targetedHealth.levels)) {
                    totalHealth += healthLevel.value;
                }
            }
            if (targetBattlegroup) {
                let remainingHealth = totalHealth - this.object.newTargetData.system.health.bashing - this.object.newTargetData.system.health.lethal - this.object.newTargetData.system.health.aggravated;
                while (remainingHealth <= characterDamage && this.object.newTargetData.system.size.value > 0) {
                    sizeDamaged++;
                    this.object.newTargetData.system.health.bashing = 0;
                    this.object.newTargetData.system.health.lethal = 0;
                    this.object.newTargetData.system.health.aggravated = 0;
                    characterDamage -= remainingHealth;
                    remainingHealth = Math.max(0, totalHealth - 1) - this.object.newTargetData.system.health.bashing - this.object.newTargetData.system.health.lethal - this.object.newTargetData.system.health.aggravated;
                    this.object.newTargetData.system.size.value -= 1;
                }
            }
            if (this.object.damage.type === 'bashing') {
                targetedHealth.bashing = Math.min(totalHealth - targetedHealth.aggravated - targetedHealth.lethal, targetedHealth.bashing + characterDamage);
            }
            if (this.object.damage.type === 'lethal') {
                targetedHealth.lethal = Math.min(totalHealth - targetedHealth.bashing - targetedHealth.aggravated, targetedHealth.lethal + characterDamage);
            }
            if (this.object.damage.type === 'aggravated') {
                targetedHealth.aggravated = Math.min(totalHealth - targetedHealth.bashing - targetedHealth.lethal, targetedHealth.aggravated + characterDamage);
            }
            if (targetBattlegroup && sizeDamaged) {
                return sizeDamaged;
            }
        }
        return 0;
    }

    _subtractTargetInitiative(amount) {
        if (this.object.newTargetInitiative) {
            this.object.updateTargetInitiative = true;
            this.object.newTargetInitiative -= amount;
            if ((this.object.newTargetInitiative <= 0 && this.object.targetCombatant.initiative > 0)) {
                this.object.crashed = true;
            }
        }
    }

    calculateSizeDamage(damage) {
        let sizeDamaged = 0;
        if (this.object.newTargetData) {
            let totalHealth = this.object.newTargetData.system.health.levels.zero.value + this.object.newTargetData.system.size.value;
            let targetSize = this.object.newTargetData.system.size.value;
            let remainingHealth = totalHealth - this.object.newTargetData.system.health.bashing - this.object.newTargetData.system.health.lethal - this.object.newTargetData.system.health.aggravated;
            while (remainingHealth <= damage && targetSize > 0) {
                sizeDamaged++;
                damage -= remainingHealth;
                remainingHealth = Math.max(0, totalHealth - 1);
                targetSize -= 1;
            }
        }
        return sizeDamaged;
    }

    async _updateTargetActor() {
        if (game.user.isGM) {
            await this.object.target.actor.update(this.object.newTargetData);
            for (const status of this.object.addStatuses) {
                const effectExists = this.object.target.actor.effects.find(e => e.statuses.has(status));
                if (!effectExists) {
                    await this.object.target.actor.toggleStatusEffect(status);
                }
            }
            if (this.object.deleteEffects) {
                await this.object.target.actor.deleteEmbeddedDocuments('ActiveEffect', this.object.deleteEffects);
            }
        }
        else {
            game.socket.emit('system.exaltedthird', {
                type: 'updateTargetData',
                id: this.object.target.id,
                data: this.object.newTargetData,
                addStatuses: this.object.addStatuses,
                deleteEffects: this.object.deleteEffects
            });
        }
    }

    async _updateTargetInitiative() {
        let crasherId = null;
        if (this.object.actorCombatant && this.object.crashed) {
            crasherId = this.object.actorCombatant.id;
        }
        if (this.object.targetCombatant?.id) {
            if (game.user.isGM) {
                game.combat.setInitiative(this.object.targetCombatant.id, this.object.newTargetInitiative, crasherId);
            }
            else {
                game.socket.emit('system.exaltedthird', {
                    type: 'updateInitiative',
                    id: this.object.targetCombatant.id,
                    data: this.object.newTargetInitiative,
                    crasherId: crasherId,
                });
            }
        }
    }

    async _completeCraftProject() {
        await this._baseOrAbilityDieRoll();
        let resultString = ``;
        let projectStatus = ``;
        let craftFailed = false;
        let craftSuccess = false;
        let goalNumberLeft = this.object.goalNumber;
        let extendedTest = ``;
        const thresholdSuccesses = Math.max(0, this.object.diceRollTotal - this.object.difficulty);
        if (this.object.goalNumber > 0) {
            extendedTest = `<h4 class="dice-total dice-total-middle">Goal Number: ${this.object.goalNumber}</h4><h4 class="dice-total">Goal Number Left: ${goalNumberLeft}</h4>`;
        }
        if (this.object.diceRollTotal < this.object.difficulty) {
            resultString = `<h4 class="dice-total dice-total-middle">Difficulty: ${this.object.difficulty}</h4><h4 class="dice-total">Check Failed</h4>${extendedTest}`;
            if (this.object.diceRollTotal === 0 && this.object.roll.dice[0].results.some((die) => die.result === 1)) {
                this.object.finished = true;
                resultString = `<h4 class="dice-total dice-total-middle">Difficulty: ${this.object.difficulty}</h4><h4 class="dice-total">Botch</h4>`;
                craftFailed = true;
            }
            if (this.object.rollType === 'prophecy') {
                resultString += `<h4 class="dice-total" style="margin-top:5px;">Complication</h4>`;
            }
        }
        else {
            if (this.object.goalNumber > 0) {
                goalNumberLeft = Math.max(this.object.goalNumber - thresholdSuccesses - 1, 0);
                extendedTest = `<h4 class="dice-total dice-total-middle">Goal Number: ${this.object.goalNumber}</h4><h4 class="dice-total">Goal Number Left: ${goalNumberLeft}</h4>`;
                if (goalNumberLeft > 0 && this.object.intervals === 0) {
                    craftFailed = true;
                }
                else if (goalNumberLeft === 0) {
                    craftSuccess = true;
                }
            }
            else {
                craftSuccess = true;
                this.object.finished = true;
            }
            resultString = `<h4 class="dice-total dice-total-middle">Difficulty: ${this.object.difficulty}</h4><h4 class="dice-total dice-total-middle">${thresholdSuccesses} Threshhold Successes</h4>${extendedTest}`;
        }
        if (this.object.rollType === 'craft') {
            if (craftFailed) {
                projectStatus = `<h4 class="dice-total">Craft Project Failed</h4>`;
            }
            if (craftSuccess) {
                const actorData = foundry.utils.duplicate(this.actor);
                var silverXPGained = 0;
                var goldXPGained = 0;
                var whiteXPGained = 0;
                if (this.object.craftType === 'basic') {
                    if (thresholdSuccesses >= 3) {
                        silverXPGained = 3 * this.object.objectivesCompleted;
                    }
                    else {
                        silverXPGained = 2 * this.object.objectivesCompleted;
                    }
                    projectStatus = `<h4 class="dice-total dice-total-middle">Craft Project Success</h4><h4 class="dice-total">${silverXPGained} Silver XP Gained</h4>`;
                }
                else if (this.object.craftType === "major") {
                    if (thresholdSuccesses >= 3) {
                        silverXPGained = this.object.objectivesCompleted;
                        goldXPGained = 3 * this.object.objectivesCompleted;
                    }
                    else {
                        silverXPGained = this.object.objectivesCompleted;
                        goldXPGained = 2 * this.object.objectivesCompleted;
                    }
                    projectStatus = `<h4 class="dice-total dice-total-middle">Craft Project Success</h4><h4 class="dice-total">${silverXPGained} Silver XP Gained (-10)</h4><h4 class="dice-total">${goldXPGained} Gold XP Gained</h4>`;
                    silverXPGained -= 10;
                }
                else if (this.object.craftType === "superior") {
                    if (this.object.objectivesCompleted > 0) {
                        whiteXPGained = (parseInt(this.object.craftRating) * 2) + 1;
                        goldXPGained = (parseInt(this.object.craftRating) * 2) * this.object.intervals;
                    }
                    projectStatus = `<h4 class="dice-total dice-total-middle">Craft Project Success</h4><h4 class="dice-total">${goldXPGained} Gold XP Gained (-10)</h4><h4 class="dice-total">${whiteXPGained} White XP Gained</h4>`;
                }
                else if (this.object.craftType === "legendary") {
                    if (this.object.objectivesCompleted > 0) {
                        whiteXPGained += 10;
                    }
                    projectStatus = `<h4 class="dice-total dice-total-middle">Craft Project Success</h4><h4 class="dice-total">${whiteXPGained} White XP Gained (-10)</h4>`;
                }
                else {
                    projectStatus = `<h4 class="dice-total">Craft Project Success</h4>`;
                }
                actorData.system.craft.experience.silver.value += silverXPGained;
                actorData.system.craft.experience.gold.value += goldXPGained;
                actorData.system.craft.experience.white.value += whiteXPGained;
                this.actor.update(actorData);
            }
        }
        if (this.object.rollType === 'working') {
            if (craftFailed) {
                projectStatus = `<h4 class="dice-total">Working Failed</h4>`;
            }
            if (craftSuccess) {
                projectStatus = `<h4 class="dice-total">Working Success</h4>`;
            }
        }
        if (this.object.rollType === 'prophecy') {
            if (craftFailed) {
                projectStatus += `<h4 class="dice-total">Prophecy Failed</h4>`;
            }
            if (craftSuccess) {
                projectStatus += `<h4 class="dice-total">Prophecy Success</h4>`;
            }
        }


        let messageContent = `
            <div class="dice-roll">
                <div class="dice-result">
                    <h4 class="dice-total">${this.object.dice} Dice + ${this.object.successes} ${this.object.successes === 1 ? `success` : 'successes'}</h4>
                    <div class="dice-tooltip">
                        ${this._getDiceRollDisplay()}
                    </div>
                    <h4 class="dice-total dice-total-middle">${this.object.diceRollTotal} Successes</h4>
                    ${resultString}
                    ${projectStatus}
                </div>
            </div>
        `

        this.object.finished = craftFailed || craftSuccess;
        await this._createChatMessageContent(messageContent, `${this.object.rollType.capitalize()} Roll`, [this.object.roll], {
            "exaltedthird": {
                dice: this.object.dice,
                successes: this.object.successes,
                successModifier: this.object.successModifier,
                total: this.object.diceRollTotal
            }
        });
        this.object.goalNumber = goalNumberLeft;
        if (this.object.intervals > 0) {
            this.render();
        }
    }

    _isAttackRoll() {
        return this.object.rollType === 'accuracy' || this.object.rollType === 'damage' || this.object.rollType === 'damageResults';
    }

    _getActorCombatant() {
        if (game.combat && (this.actor?.token || this.actor?.getActiveTokens()[0])) {
            const tokenId = this.actor.token?.id || this.actor.getActiveTokens()[0]?.id;
            return game.combat.combatants.find(c => c.tokenId === tokenId);
        }
        return null;
    }

    _getActorToken() {
        if (this.actor.token || this.actor.getActiveTokens()[0]) {
            const tokenId = this.actor.token?.id || this.actor.getActiveTokens()[0]?.id;
            return canvas.tokens.placeables.filter(x => x.id === tokenId)[0];
        }
        return null;
    }

    _getCraftDifficulty() {
        if (game.settings.get("exaltedthird", "simplifiedCrafting")) {
            this.object.intervals = 1;
        }
        else {
            if (this.object.craftType === 'superior') {
                this.object.intervals = 6;
                this.object.difficulty = 5;
                if (parseInt(this.object.craftRating) === 2) {
                    this.object.goalNumber = 30;
                }
                if (parseInt(this.object.craftRating) === 3) {
                    this.object.goalNumber = 50;
                }
                if (parseInt(this.object.craftRating) === 4) {
                    this.object.goalNumber = 75;
                }
                if (parseInt(this.object.craftRating) === 5) {
                    this.object.goalNumber = 100;
                }
            }
            else if (this.object.craftType === 'legendary') {
                this.object.intervals = 6;
                this.object.difficulty = 5;
                this.object.goalNumber = 200;
            }
        }

    }

    _getRangedAccuracy() {
        let accuracyModifier = 0;
        let ranges = {
            "bolt-close": 1,
            "bolt-medium": -1,
            "bolt-long": -4,
            "bolt-extreme": -6,

            "ranged-close": -6,
            "ranged-medium": -2,
            "ranged-long": -4,
            "ranged-extreme": -6,

            "thrown-close": 1,
            "thrown-medium": -1,
            "thrown-long": -4,
            "thrown-extreme": -6,

            "siege-close": -2,
            "siege-medium": 7,
            "siege-long": 5,
            "siege-extreme": 3,
        };

        let key = `${this.object.weaponType}-${this.object.range}`;
        accuracyModifier = ranges[key];
        if (this.object.weaponTags["flame"] && this.object.range === 'close') {
            accuracyModifier += 2;
        }
        return accuracyModifier;
    }

    _useLegendarySize(effectType) {
        if (this.object.settings.ignoreLegendarySize) {
            return false;
        }
        if (this.object.target) {
            if (effectType === 'onslaught') {
                return (this.object.target.actor.system.sizecategory === 'legendary' && this.object.target.actor.system.warstrider.equipped) && this.actor.system.sizecategory !== 'legendary' && !this.actor.system.warstrider.equipped;
            }
            if (effectType === 'withering') {
                return (this.object.target.actor.system.sizecategory === 'legendary' || this.object.target.actor.system.warstrider.equipped) && this.actor.system.sizecategory !== 'legendary' && !this.actor.system.warstrider.equipped && this.object.finalDamageDice < 10;
            }
            if (effectType === 'decisive') {
                return (this.object.target.actor.system.sizecategory === 'legendary' || this.object.target.actor.system.warstrider.equipped) && this.actor.system.sizecategory !== 'legendary' && !this.actor.system.warstrider.equipped;
            }
        }
        return false;
    }

    async _createChatMessageContent(content, cardName = 'Roll', rollArray = [], flags = null) {
        let actionName = '';
        let martialArtName = '';
        let craftRollName = '';
        let abilityName = this.object.ability;
        let showSpecialAttacks = false;
        let initiative = "No Initiative";
        let turnTaken = false;
        let combatStats = {
            inCombat: false,
            actorInitiative: "No Initiative",
            targetInitiative: "No Target Initiative",
            turnTaken: "Turn not taken",
            targetTurnTaken: "Turn not taken",
        }
        if (game.combat) {
            if (this.object.actorCombatant) {
                combatStats.inCombat = true;
                if (this.object.actorCombatant?.initiative !== null) {
                    combatStats.actorInitiative = this.object.actorCombatant.initiative;
                    combatStats.turnTaken = this.object.actorCombatant.system.acted;
                }
            }
            if (this.object.targetCombatant) {
                if (this.object.targetCombatant?.initiative !== null) {
                    combatStats.targetInitiative = this.object.targetCombatant.initiative;
                    combatStats.targetTurnTaken = this.object.targetCombatant.system.acted;
                }
            }
        }
        if (this.object.rollType === 'action') {
            actionName = this.actor.actions.find(x => x._id === this.object.actionId).name;
        }
        for (var specialAttack of this.object.specialAttacksList) {
            if (specialAttack.added) {
                showSpecialAttacks = true
            }
        }
        const attackTypeValue = this._isAttackRoll() ? this.object.attackType : '';
        const messageData = {
            name: cardName,
            rollTypeImgUrl: CONFIG.exaltedthird.rollTypeTargetImages[this.object.rollType] || CONFIG.exaltedthird.rollTypeTargetImages[attackTypeValue] || CONFIG.exaltedthird.rollTypeTargetImages[this.object.ability] || "systems/exaltedthird/assets/icons/d10.svg",
            rollTypeLabel: CONFIG.exaltedthird.rollTypeTargetLabels[this.object.rollType] || CONFIG.exaltedthird.rollTypeTargetLabels[this.object.ability] || "Ex3.Roll",
            messageContent: content,
            rollData: this.object,
            isAttack: this._isAttackRoll(),
            actionName: actionName,
            abilityName: abilityName,
            showSpecialAttacks: showSpecialAttacks,
            rollingActor: this.actor,
            combatStats: combatStats,
        }
        const messageContent = await foundry.applications.handlebars.renderTemplate("systems/exaltedthird/templates/chat/roll-card.html", messageData);
        const chatMessage = ChatMessage.applyMode(
            { user: game.user.id, speaker: this.actor !== null ? ChatMessage.getSpeaker({ actor: this.actor }) : {}, content: messageContent, style: CONST.CHAT_MESSAGE_STYLES.OTHER, rolls: rollArray, flags: flags },
            game.settings.get('core', 'messageMode')
        );
        ChatMessage.create(chatMessage);
        return await foundry.applications.handlebars.renderTemplate("systems/exaltedthird/templates/chat/roll-card.html", messageData);
    }

    _getDiceRollDisplay(type = 'roll') {
        let rollDisplay = `
            <div class="dice">
                <ol class="dice-rolls">${type === 'roll' ? this.object.diceDisplay : this.object.damageDiceRollResults.diceDisplay}</ol>
            </div>
            ${type === 'roll' && this.object.unusedDiceRollDisplay ? `<div class="flex-center resource-label">Unused Roll</div><div class="dice">
                <ol class="dice-rolls">${this.object.unusedDiceRollDisplay}</ol>
            </div>` : ''}
            ${type === 'damageRoll' && this.object.unusedDamageDiceRollResults?.diceDisplay ? `<div class="flex-center resource-label">Unused Damage Roll</div><div class="dice">
                <ol class="dice-rolls">${this.object.unusedDamageDiceRollResults.diceDisplay}</ol>
            </div>` : ''}`
        for (const roll of this.object.triggerRolls) {
            rollDisplay += `<div class="flex-center resource-label">${roll.label}</div><div class="dice">
                <ol class="dice-rolls">${roll.display}</ol>
            </div>`
        }
        return rollDisplay;
    }

    _createDiceDisplay(diceRoll, targetNumber = 7) {
        let diceDisplay = "";
        diceRoll.sort((a, b) => a.originalIndex - b.originalIndex);

        for (let dice of sortDice(diceRoll)) {
            if (dice.successCanceled) { diceDisplay += `<li class="roll die d10 rerolled">${dice.result}</li>`; }
            else if (dice.doubled) {
                diceDisplay += `<li class="roll die d10 success double-success">${dice.result}</li>`;
            }
            else if (dice.result >= targetNumber) { diceDisplay += `<li class="roll die d10 success">${dice.result}</li>`; }
            else if (dice.rerolled) { diceDisplay += `<li class="roll die d10 rerolled">${dice.result}</li>`; }
            else if (dice.result == 1) { diceDisplay += `<li class="roll die d10 failure">${dice.result}</li>`; }
            else { diceDisplay += `<li class="roll die d10">${dice.result}</li>`; }
        }
        return diceDisplay;
    }

    async _assembleDicePool(display) {
        let dicePool = 0;
        let rollButtonTooltip = "<h5>Dice</h5>";
        let totalPenalties = this.object.penaltyModifier;
        let totalIgnorePenalties = this.object.ignorePenalties;
        let targetAppearanceBonus = this.object.appearanceBonus;
        let rangeModifier = 0;

        if (display && this.object.showTargets && !this.object.target) {
            if (Object.values(this.object.targets)[0].rollData.applyAppearance) {
                targetAppearanceBonus = Object.values(this.object.targets)[0].rollData.appearanceBonus;
            }
        }

        if (this._isAttackRoll()) {
            if (this.object.weaponType !== 'melee' && (this.actor.type === 'npc' || this.object.attackType === 'withering')) {
                if (this.object.range !== 'short') {
                    rangeModifier = this._getRangedAccuracy();
                }
            }
        }

        if (this.actor.type === 'character') {
            if (this.actor.system.attributes[this.object.attribute]) {
                dicePool += (this.actor.system.attributes[this.object.attribute]?.value || 0) + (this.actor.system.attributes[this.object.attribute]?.upgrade || 0);
                rollButtonTooltip += `<p>Attribute: ${(this.actor.system.attributes[this.object.attribute]?.value || 0) + (this.actor.system.attributes[this.object.attribute]?.upgrade || 0)}</p>`;
            }
            dicePool += this.actor.getCharacterAbilityValue(this.object.ability);
            rollButtonTooltip += `<p>Ability: ${this.actor.getCharacterAbilityValue(this.object.ability)}</p>`;
        }
        else if (this.actor.type === 'npc' && !this._isAttackRoll()) {
            if (this.object.actions.some(action => action._id === this.object.pool)) {
                dicePool += this.actor.actions.find(x => x._id === this.object.pool).system.value;
                rollButtonTooltip += `<p>Pool: ${this.actor.actions.find(x => x._id === this.object.pool).system.value}</p>`;
            }
            else if (this.object.pool === 'fever') {
                dicePool += this.actor.system.fever.value;
                rollButtonTooltip += `<p>Fever: ${this.actor.system.fever.value}</p>`;
            }
            else if (this.object.pool === 'willpower') {
                dicePool += this.actor.system.willpower.max;
                rollButtonTooltip += `<p>Willpower: ${this.actor.system.willpower.max}</p>`;
            } else {
                dicePool += this.actor.system.pools[this.object.pool].value;
                rollButtonTooltip += `<p>Pool: ${this.actor.system.pools[this.object.pool].value}</p>`;
            }
        }

        if (this.object.specialty) {
            dicePool++;
            rollButtonTooltip += `<p>Specialty: 1</p>`;
        }

        if (this.actor.system.mount.mounted && (this.object.rollType === 'rush' || this.object.rollType === 'disengage')) {
            dicePool += this.actor.system.mount.speedbonus.value;
            rollButtonTooltip += `<p>Mount Speed: ${this.actor.system.mount.speedbonus.value}</p>`;
        }

        if (this.actor.system.battlegroup) {
            dicePool += this.actor.system.commandbonus.value;
            rollButtonTooltip += `<p>Command Bonus: ${this.actor.system.commandbonus.value}</p>`;
            if (this._isAttackRoll()) {
                dicePool += (this.actor.system.size.value + this.actor.system.might.value);
                rollButtonTooltip += `<p>Size: ${this.actor.system.size.value}</p>`;
                rollButtonTooltip += `<p>Might: ${this.actor.system.might.value}</p>`;
            }
        }
        if (this.object.stunt !== 'none' && this.object.stunt !== 'bank') {
            dicePool += 2;
            rollButtonTooltip += `<p>Stunt: 2</p>`;
        }

        let miscDiceValues = this.object.diceModifier;

        if (this.object.diceModifier) {
            dicePool += this.object.diceModifier;
        }

        if (this.object.weaponAccuracy) {
            rollButtonTooltip += `<p>Weapon Accuracy: ${this.object.weaponAccuracy}</p>`;
            miscDiceValues -= this.object.weaponAccuracy;
        }

        if (this.object.targetSpecificDiceMod) {
            dicePool += this.object.targetSpecificDiceMod;
            rollButtonTooltip += `<p>Target Specific: ${this.object.targetSpecificDiceMod}</p>`;
        }

        if (this.object.diceToSuccesses > 0) {
            dicePool = Math.max(0, dicePool - this.object.diceToSuccesses);
        }

        if (this.object.rollType === 'social') {
            if (this.object.applyAppearance) {
                dicePool += targetAppearanceBonus;
                rollButtonTooltip += `<p>Appearance: ${targetAppearanceBonus}</p>`;
            }
        }

        if (this.object.rollType === 'sailStratagem' && this.object.shipTrait) {
            if (this.object.shipTrait === 'speedAndManeuverability') {
                dicePool += (this.actor.system.ship.speed.value + this.actor.system.ship.maneuverability.value);
                rollButtonTooltip += `<p>Ship Speed: ${this.actor.system.ship.speed.value}</p>`;
                rollButtonTooltip += `<p>Ship Maneuverability: ${this.actor.system.ship.maneuverability.value}</p>`;
            }
            else {
                dicePool += this.actor.system.ship[this.object.shipTrait].value;
                rollButtonTooltip += `<p>Ship Bonus: ${this.actor.system.ship[this.object.shipTrait].value}</p>`;
            }
        }

        if (rangeModifier) {
            dicePool += rangeModifier;
        }
        if (rangeModifier > 0) {
            rollButtonTooltip += `<p>Range: ${rangeModifier}</p>`;
        }
        if (display && this.object.showTargets === 1) {
            dicePool += Object.values(this.object.targets)[0]?.rollData.diceModifier || 0;
            if (Object.values(this.object.targets)[0]?.rollData.diceModifier || 0) {
                rollButtonTooltip += `<p>Other Modifiers: ${Object.values(this.object.targets)[0]?.rollData.diceModifier || 0}</p>`;
            }
        }
        if (display) {
            for (const charm of this.object.addedCharms) {
                let diceAddedFromCharm = 0;
                if (charm.system.diceroller?.bonusdice) {
                    diceAddedFromCharm += this._getFormulaValue(charm.system.diceroller.bonusdice, null) * (charm.timesAdded || 1);
                }
                if (charm.system.diceroller?.diceToSuccesses) {
                    diceAddedFromCharm -= this._getFormulaValue(charm.system.diceroller.diceToSuccesses, null) * (charm.timesAdded || 1);
                }
                for (const trigger of Object.values(charm.system.triggers.dicerollertriggers).filter(trigger => trigger.triggerTime === 'beforeRoll')) {
                    try {
                        for (let triggerAmountIndex = 1; triggerAmountIndex < (charm.timesAdded || 1) + 1; triggerAmountIndex++) {
                            if (await this._triggerRequirementsMet(charm, trigger, "benefit", triggerAmountIndex, true, false, this.actor)) {
                                for (const bonus of Object.values(trigger.bonuses)) {
                                    let cleanedValue = bonus.value.toLowerCase().trim();
                                    switch (bonus.effect) {
                                        case 'diceModifier':
                                            diceAddedFromCharm += this._getFormulaValue(cleanedValue, null);
                                            dicePool += this._getFormulaValue(cleanedValue, null);
                                            break;
                                        case 'diceToSuccesses':
                                            diceAddedFromCharm -= this._getFormulaValue(cleanedValue, null);
                                            dicePool -= this._getFormulaValue(cleanedValue, null);
                                            break;
                                    }
                                }
                            }
                        }
                    } catch (e) {
                        ui.notifications.error(`<p>Error in Trigger:</p><pre>${trigger?.name || 'No Name Trigger'}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                }
                if (diceAddedFromCharm) {
                    rollButtonTooltip += `<p>${charm.name}: ${diceAddedFromCharm}</p>`;
                    miscDiceValues -= diceAddedFromCharm;
                }
            }
        }
        if (miscDiceValues > 0) {
            rollButtonTooltip += `<p>Misc Dice: ${miscDiceValues}</p>`;
        }
        rollButtonTooltip += '<h5>Penalties</h5>';
        if (this.object.target && this.object.weaponTags) {
            if (this.object.weaponTags["bombard"]) {
                if (!this.object.target.actor.system.battlegroup && this.object.target.actor.system.sizecategory !== 'legendary' && !this.object.target.actor.system.warstrider.equipped) {
                    totalPenalties += 4;
                    rollButtonTooltip += `<p>Bomard Penalty: 4</p>`;
                }
            }
        }
        if (this.object.armorPenalty) {
            for (let armor of this.actor.armor) {
                if (armor.system.equipped && armor.system.penalty) {
                    totalPenalties += Math.abs(armor.system.penalty);
                    rollButtonTooltip += `<p>${armor.name}: ${Math.abs(armor.system.penalty)}</p>`;
                }
            }
        }
        if (this.object.woundPenalty) {
            if (this.actor.system.warstrider.equipped) {
                totalPenalties += this.actor.system.warstrider.health.penalty;
                rollButtonTooltip += `<p>Warstrider Wounds: ${this.actor.system.warstrider.health.penalty}</p>`;
            }
            else if (!this.actor.system.devilbody.active) {
                totalPenalties += this.actor.system.health.penalty === 'inc' ? 4 : this.actor.system.health.penalty;
                totalIgnorePenalties += Math.min(this.actor.system.health.penaltymod, this.actor.system.health.penalty === 'inc' ? 4 : this.actor.system.health.penalty);
                if (this.actor.system.health.penalty) {
                    rollButtonTooltip += `<p>Wounds: ${this.actor.system.health.penalty === 'inc' ? 4 : this.actor.system.health.penalty}</p>`;
                }
            }
        }
        if (this.object.isFlurry) {
            totalPenalties += 3;
            rollButtonTooltip += `<p>Flurry: 3</p>`;
        }
        if (rangeModifier < 0) {
            rollButtonTooltip += `<p>Range: ${rangeModifier}</p>`;
        }
        if (this.object.penaltyModifier) {
            rollButtonTooltip += `<p>Other Penalties: ${this.object.penaltyModifier}</p>`;
        }
        if (totalIgnorePenalties) {
            rollButtonTooltip += `<p>Penalties Negated: ${totalIgnorePenalties}</p>`;
        }
        if (totalPenalties) {
            dicePool -= Math.max(0, totalPenalties - totalIgnorePenalties);
        }
        else {
            rollButtonTooltip += `<p>None</p>`;
        }
        if (display) {
            this.object.rollButtonTooltip = rollButtonTooltip;
        }

        return dicePool;
    }

    async _assembleDamagePool(display) {
        let damageDicePool = this.object.damage.damageDice;
        let defense = this.object.defense;
        let soak = this.object.soak;
        let attackSuccesses = this.object.attackSuccesses;
        let targetSpecificDamageMod = this.object.targetSpecificDamageMod;
        let rollButtonTooltip = "<h5>Damage</h5>";
        if (this.object.attackType === 'withering' && this.actor.type === 'character') {
            if (this.object.weaponTags["flame"] || this.object.weaponTags["crossbow"]) {
                rollButtonTooltip += `<p>Flame/Crossbow: 4</p>`;
                damageDicePool += 4;
            }
            else if (this.object.weapon) {
                rollButtonTooltip += `<p>Attribute: ${(this.actor.system.attributes[this.object.weapon?.damageattribute ?? 'strength']?.value || 0) + (this.actor.system.attributes[this.object.weapon?.damageattribute ?? 'strength']?.upgrade || 0)}</p>`;
                damageDicePool += (this.actor.system.attributes[this.object.weapon?.damageattribute ?? 'strength']?.value || 0) + (this.actor.system.attributes[this.object.weapon?.damageattribute ?? 'strength']?.upgrade || 0);
            }
        }
        if (this.object.weaponDamage && this.object.attackType === 'withering') {
            rollButtonTooltip += `<p>Weapon Damage ${this.object.weaponDamage}</p>`;
        }
        if (this.object.attackType !== 'withering') {
            rollButtonTooltip += `<p>Base Damage ${this.object.damage.damageDice}</p>`;
        }

        if (display && this.object.showTargets === 1) {
            defense = Object.values(this.object.targets)[0].rollData.defense;
            soak = Object.values(this.object.targets)[0].rollData.soak;
            attackSuccesses = Object.values(this.object.targets)[0].rollData.attackSuccesses;
            targetSpecificDamageMod = Object.values(this.object.targets)[0].rollData.damageModifier;
        }

        if (display && defense > attackSuccesses) {
            return "0 (Miss)";
        }

        if (this.object.damage.stuntToDamage) {
            if (this.object.stunt !== 'none') {
                rollButtonTooltip += `<p>Stunt: 2</p>`;
                damageDicePool += 2;
            }
        }

        if (this.actor.system.battlegroup && this.object.attackType === 'withering') {
            rollButtonTooltip += `<p>Size: ${this.actor.system.size.value}</p>`;
            rollButtonTooltip += `<p>Might: ${this.actor.system.might.value}</p>`;
            damageDicePool += (this.actor.system.size.value + this.actor.system.might.value);
        }

        if (this.object.attackType === 'decisive' && this.object.damage.decisiveDamageType === 'initiative') {
            if (this.object.cost.initiative) {
                damageDicePool -= this.object.cost.initiative;
                rollButtonTooltip += `<p>Initiative Cost: ${this.object.cost.initiative}</p>`;
            }
            if (this.object.showTargets) {
                if (this.object.damage.decisiveDamageCalculation === 'evenSplit') {
                    if (this.object.showTargets > 1) {
                        rollButtonTooltip += `<p>Initiative Divided Between Targets</p>`;
                    }
                    damageDicePool = Math.ceil(damageDicePool / this.object.showTargets);
                }
                else if (this.object.damage.decisiveDamageCalculation === 'half') {
                    if (this.object.showTargets > 1) {
                        rollButtonTooltip += `<p>Initiative / 2 for each target</p>`;
                    }
                    damageDicePool = Math.ceil(damageDicePool / 2);
                }
                else if (this.object.damage.decisiveDamageCalculation === 'thirds') {
                    if (this.object.showTargets > 1) {
                        rollButtonTooltip += `<p>Initiative / 3 for each target</p>`;
                    }
                    damageDicePool = Math.ceil(damageDicePool / 3);
                }
            }
        }

        if (this.object.rollType === 'damage' && (this.object.attackType === 'withering' || this.object.damage.threshholdToDamage)) {
            rollButtonTooltip += `<p>Threshold Successes: ${Math.max(0, attackSuccesses - defense)}</p>`;
            damageDicePool += Math.max(0, attackSuccesses - defense);
        }
        else if (this.object.attackType === 'withering' || this.object.damage.threshholdToDamage) {
            rollButtonTooltip += `<p>Threshold Successes: ${this.object.thresholdSuccesses}</p>`;
            damageDicePool += this.object.thresholdSuccesses;
        }
        if (this.object.damage.cappedThreshholdToDamage && defense < attackSuccesses) {
            rollButtonTooltip += `<p>Capped Threshold Successes: ${Math.min(this.object.damage.cappedThreshholdToDamage, attackSuccesses - defense)}</p>`;
            damageDicePool += Math.min(this.object.damage.cappedThreshholdToDamage, attackSuccesses - defense);
        }
        if (targetSpecificDamageMod) {
            rollButtonTooltip += `<p>Target Specific Mod: ${targetSpecificDamageMod}</p>`;
            damageDicePool += targetSpecificDamageMod;
        }
        this.object.baseDamage = damageDicePool;
        if (this.object.attackType === 'withering') {
            if (soak) {
                rollButtonTooltip += `<p>Soak: -${soak}</p>`;
            }
            if (this.object.damage.ignoreSoak) {
                rollButtonTooltip += `<p>Ignore Soak: ${this.object.damage.ignoreSoak}</p>`;
            }
            damageDicePool -= Math.max(0, soak - this.object.damage.ignoreSoak);
            if (damageDicePool < this.object.overwhelming) {
                if (this.object.overwhelming) {
                    rollButtonTooltip += `<p>Overwhelming Minimum: ${this.object.overwhelming}</p>`;
                }
                damageDicePool = Math.max(damageDicePool, this.object.overwhelming);
            }
            damageDicePool += this.object.damage.postSoakDamage;
            if (this.object.damage.postSoakDamage) {
                rollButtonTooltip += `<p>Post Soak Damage: ${this.object.damage.postSoakDamage}</p>`;
            }
        }
        if (this.object.damage.doublePreRolledDamage) {
            rollButtonTooltip += `<p>Double Pre Rolled Soak</p>`;
            damageDicePool *= 2;
        }
        if (this.object.damage.halfPostSoakDamage) {
            rollButtonTooltip += `<p>Half Post Soak Damage</p>`;
            damageDicePool = Math.ceil(damageDicePool / 2);
        }
        if (damageDicePool < 0) {
            damageDicePool = 0;
        }
        if (this.object.damage.diceToSuccesses > 0) {
            rollButtonTooltip += `<p>Dice to Successes: -${this.object.damage.diceToSuccesses}</p>`;
            damageDicePool = Math.max(0, damageDicePool - this.object.damage.diceToSuccesses);
        }

        if (display) {
            for (const charm of this.object.addedCharms) {
                let damageAddedFromCharm = 0;
                for (const trigger of Object.values(charm.system.triggers.dicerollertriggers).filter(trigger => trigger.triggerTime === 'beforeDamage' || trigger.triggerTime === 'beforeDamage')) {
                    if (charm.system.diceroller?.damage.bonusdice) {
                        diceAddedFromCharm += this._getFormulaValue(charm.system.diceroller.damage.bonusdice, null) * (charm.timesAdded || 1);
                    }
                    if (charm.system.diceroller?.damage.dicetosuccesses) {
                        diceAddedFromCharm -= this._getFormulaValue(charm.system.diceroller.damage.dicetosuccesses, null) * (charm.timesAdded || 1);
                    }
                    try {
                        for (let triggerAmountIndex = 1; triggerAmountIndex < (charm.timesAdded || 1) + 1; triggerAmountIndex++) {
                            if (await this._triggerRequirementsMet(charm, trigger, "benefit", triggerAmountIndex, true, false, this.actor)) {
                                for (const bonus of Object.values(trigger.bonuses)) {
                                    let cleanedValue = bonus.value.toLowerCase().trim();
                                    switch (bonus.effect) {
                                        case 'damageDice':
                                            dicePool += this._getFormulaValue(cleanedValue, null);
                                            damageAddedFromCharm += this._getFormulaValue(cleanedValue, null);
                                            break;
                                        case 'diceToSuccesses-damage':
                                            dicePool -= this._getFormulaValue(cleanedValue, null);
                                            damageAddedFromCharm -= this._getFormulaValue(cleanedValue, null);
                                            break;
                                    }
                                }
                            }
                        }
                    } catch (e) {
                        ui.notifications.error(`<p>Error in Trigger:</p><pre>${trigger?.name || 'No Name Trigger'}</pre><p>See the console (F12) for details</p>`);
                        console.error(e);
                    }
                }
                if (damageAddedFromCharm) {
                    rollButtonTooltip += `<p>${charm.name}: ${damageAddedFromCharm}</p>`;
                }
            }
            this.object.rollButtonTooltip = rollButtonTooltip;
        }
        return damageDicePool;
    }

    _getDiceCap(getLunarFormCharmDice = false) {
        if (this.object.rollType !== "base") {
            if (!this.actor?.system.lunarform?.enabled && getLunarFormCharmDice) {
                return 0;
            }
            if (this.actor.type === "character" && this.actor.system.attributes[this.object.attribute]) {
                return this.actor.getCharacterDiceCapValue(this.object.ability, this.object.attribute, this.object.specialty, this.object.excellencyBonus)?.dice || 0;
            }
            else if (this.actor.system.lunarform?.enabled) {
                const lunar = game.actors.get(this.actor.system.lunarform.actorid);
                let diceCap = 'Connected Lunar could not be found';
                if (lunar) {
                    let lunarPool = 0;
                    let animalPool = 0;
                    let lunarAttributeValue = 0;
                    const action = this.object.actions.find(action => action._id === this.object.pool);
                    if (lunar.type === 'npc') {
                        if (action) {
                            const lunarAction = lunar.items.filter(item => item.type === 'action').find(lunarActionItem => lunarActionItem.name === action.name);
                            if (lunarAction) {
                                lunarPool = lunarAction.system.value;
                            }
                        }
                        else if (this._isAttackRoll()) {
                            lunarPool = 0;
                        }
                        else {
                            lunarPool = lunar.system.pools[this.object.pool].value;
                        }
                    }
                    else {
                        if (action) {
                            lunarPool = (lunar.system.attributes[action.system.lunarstats.attribute]?.value || 0) + this.actor.getCharacterAbilityValue(action.system.lunarstats.ability);
                            lunarAttributeValue = lunar.system.attributes[action.system.lunarstats.attribute]?.value;
                        }
                        else if (this._isAttackRoll()) {
                            lunarPool = lunar.system.attributes[lunar.system.settings.rollsettings.attacks.attribute]?.value + this.actor.getCharacterAbilityValue('brawl');
                            lunarAttributeValue = lunar.system.attributes[lunar.system.settings.rollsettings.attacks.attribute]?.value;
                        }
                        else if (this.object.pool === 'grapple') {
                            lunarPool = lunar.system.attributes[lunar.system.settings.rollsettings.grapplecontrol.attribute]?.value + this.actor.getCharacterAbilityValue(lunar.system.settings.rollsettings.grapplecontrol.ability);
                            lunarAttributeValue = lunar.system.attributes[lunar.system.settings.rollsettings.grapplecontrol.attribute]?.value;
                        }
                        else if (this.object.rollType === 'disengage') {
                            lunarPool = lunar.system.attributes[lunar.system.settings.rollsettings.disengage.attribute]?.value + this.actor.getCharacterAbilityValue(lunar.system.settings.rollsettings.disengage.ability);
                            lunarAttributeValue = lunar.system.attributes[lunar.system.settings.rollsettings.disengage.attribute]?.value;
                        }
                        else if (this.object.pool === 'movement') {
                            lunarPool = lunar.system.attributes[lunar.system.settings.rollsettings.rush.attribute]?.value + this.actor.getCharacterAbilityValue(lunar.system.settings.rollsettings.rush.ability);
                            lunarAttributeValue = lunar.system.attributes[lunar.system.settings.rollsettings.rush.attribute]?.value;
                        }
                        else {
                            lunarPool = lunar.system.attributes[lunar.system.settings.rollsettings[this.object.pool].attribute]?.value + this.actor.getCharacterAbilityValue(lunar.system.settings.rollsettings[this.object.pool].ability);
                            lunarAttributeValue = lunar.system.attributes[lunar.system.settings.rollsettings[this.object.pool].attribute]?.value;
                        }
                        if (this.object.specialty) {
                            lunarPool++;
                        }
                    }
                    if (this.object.actions.some(action => action._id === this.object.pool)) {
                        animalPool = this.actor.actions.find(x => x._id === this.object.pool).system.value;
                    }
                    else if (this._isAttackRoll()) {
                        animalPool = this.object.weaponAccuracy || 0;
                    }
                    else {
                        animalPool = this.actor.system.pools[this.object.pool].value;
                    }
                    let currentCharmDice = 0;
                    for (const charm of this.object.addedCharms) {
                        if (charm.system.diceroller) {
                            if (charm.system.diceroller.settings.noncharmdice) {
                                currentCharmDice += this._getFormulaValue(charm.system.diceroller.bonusdice);
                            }
                            if (charm.system.diceroller.settings.noncharmsuccesses) {
                                currentCharmDice += (this._getFormulaValue(charm.system.diceroller.bonussuccesses) * 2);
                            }
                        }
                    }
                    if (getLunarFormCharmDice) {
                        return Math.max(currentCharmDice, currentCharmDice + (animalPool - lunarPool));
                    }
                    diceCap = lunarAttributeValue + (lunar.system.attributes[this.object.excellencyBonus]?.value || 0);
                }
                return diceCap;
            }
            else if (this.actor.type === "npc" && this.actor.system.creaturetype === 'exalt') {
                return this.actor.getQcDiceCap(this.object.pool, this.object.baseAccuracy);
            }
        }
        return "";
    }

    _getTNCap() {
        let tnChange = '';
        var abilityValue = 0;
        if (this.actor && this.actor.type === 'character') {
            abilityValue = this.actor.getCharacterAbilityValue(this.object.ability);
            if (this.actor.system.details.exalt === "sidereal") {
                tnChange = "";
                if (abilityValue === 5) {
                    if (this.actor.system.essence.value >= 3) {
                        tnChange = "3";
                    }
                    else {
                        tnChange = "2";
                    }
                }
                else if (abilityValue >= 3) {
                    tnChange = "1";
                }
            }
        }
        return tnChange;
    }

    _getDamageCap() {
        if (this._isAttackRoll() && this.object.attackType === 'withering') {
            let actorData = this.actor;
            if (this.actor.system.lunarform?.enabled && this.actor.system.lunarform?.actorid) {
                actorData = game.actors.get(this.actor.system.lunarform.actorid) || actorData;
            }
            if (actorData.type === 'character' && actorData.system.attributes.strength.excellency) {
                let newValueLow = Math.floor((actorData.system.attributes.strength.value) / 2);
                let newValueHigh = Math.floor((actorData.system.attributes.strength.value + this._getHighestAttributeNumber(actorData.system.attributes)) / 2);
                if (actorData.system.details.exalt === 'alchemical') {
                    newValueLow = Math.floor(Math.min(10, actorData.system.attributes.strength.value + actorData.system.essence.value) / 2);
                }
                if (actorData.system.details.exalt === 'lunar') {
                    return `(+${newValueLow}-${newValueHigh} for ${newValueLow}-${newValueHigh}m)`;
                }
                return `(+${newValueLow} for ${newValueLow}m)`;
            }
        }
        return '';
    }

    _setBattlegroupBonuses() {
        this.object.diceModifier += this.actor.system.commandbonus.value;
        if (this._isAttackRoll()) {
            this.object.diceModifier += (this.actor.system.size.value + this.actor.system.might.value);
            if (this.object.attackType === 'withering') {
                this.object.damage.damageDice += (this.actor.system.size.value + this.actor.system.might.value);
            }
        }
    }

    _getHighestAttribute(attributes, syncedLunar = false) {
        var highestAttributeNumber = 0;
        var highestAttribute = "strength";
        for (let [name, attribute] of Object.entries(attributes)) {
            if (attribute.value > highestAttributeNumber && (!syncedLunar || name !== this.object.attribute)) {
                highestAttributeNumber = attribute.value;
                highestAttribute = name;
            }
        }
        return highestAttribute;
    }

    _getHighestAttributeNumber(attributes, syncedLunar = false) {
        var highestAttributeNumber = 0;
        var highestAttribute = "strength";
        for (let [name, attribute] of Object.entries(attributes)) {
            if (attribute.value > highestAttributeNumber && (!syncedLunar || name !== this.object.attribute)) {
                highestAttributeNumber = attribute.value;
                highestAttribute = name;
            }
        }
        return highestAttributeNumber;
    }

    _calculateAnimaGain() {
        let newLevel = this.actor.system.anima.level;
        if (this.object.cost.anima > 0) {
            for (var i = 0; i < this.object.cost.anima; i++) {
                if (newLevel === "Transcendent") {
                    newLevel = "Bonfire";
                }
                else if (newLevel === "Bonfire") {
                    newLevel = "Burning";
                }
                else if (newLevel === "Burning") {
                    newLevel = "Glowing";
                }
                if (newLevel === "Glowing") {
                    newLevel = "Dim";
                }
            }
        }
        if (game.settings.get("exaltedthird", "gloryOverwhelming")) {
            let animaLevels = ["Dim", "Glowing", "Burning", "Bonfire"];

            if (this.actor.system.anima.max === 4) {
                animaLevels = ["Dim", "Glowing", "Burning", "Bonfire", "Transcendent"];
            }
            let moteCost = this.object.cost.motes;
            const levelCosts = {
                Dim: 5,
                Glowing: 10,
                Burning: 15,
                Bonfire: 15,
            };

            let currentIndex = animaLevels.indexOf(newLevel);
            while (moteCost > 0 && currentIndex < animaLevels.length - 1) {
                const costToNextLevel = levelCosts[animaLevels[currentIndex]] || Infinity;

                if (moteCost >= costToNextLevel) {
                    moteCost -= costToNextLevel;
                    currentIndex++;
                } else {
                    break;
                }
            }

            // Update the new level and new value
            newLevel = animaLevels[currentIndex];
        } else {
            if (this.object.motePool === 'peripheral') {
                if (this.object.cost.motes > 4) {
                    for (var i = 0; i < Math.floor((this.object.cost.motes) / 5); i++) {
                        if (newLevel === "Dim") {
                            newLevel = "Glowing";
                        }
                        else if (newLevel === "Glowing") {
                            newLevel = "Burning";
                        }
                        else if (newLevel === "Burning") {
                            newLevel = "Bonfire";
                        }
                        else if (this.actor.system.anima.max === 4) {
                            newLevel = "Transcendent";
                        }
                    }
                }
            }
        }
        this.object.newAnima = newLevel;
    }

    _migrateNewData(data) {
        if (this.object.cost === undefined) {
            this.object.cost = {
                motes: 0,
                muteMotes: 0,
                peripheralMotes: 0,
                personalMotes: 0,
                willpower: 0,
                initiative: 0,
                anima: 0,
                healthbashing: 0,
                healthlethal: 0,
                healthaggravated: 0,
                grappleControl: 0,
                silverxp: 0,
                goldxp: 0,
                whitexp: 0,
                aura: "",
                momentum: 0,
            }
        }
        if (this.object.cost.grapplecontrol === undefined) {
            this.object.cost.grapplecontrol = 0;
        }
        if (this.object.restore === undefined) {
            this.object.restore = {
                motes: 0,
                willpower: 0,
                capBreakingWillpower: 0,
                health: 0,
                initiative: 0,
                silverxp: 0,
                goldxp: 0,
                whitexp: 0,
                xp: 0,
            };
        }
        if (this.object.restore.grappleControl === undefined) {
            this.object.restore.grappleControl = 0;
        }
        if (this.object.cost.limit === undefined) {
            this.object.cost.limit = 0;
        }
        if (this.object.restore.limit === undefined) {
            this.object.restore.limit = 0;
        }
        if (this.object.restore.capBreakingWillpower) {
            this.object.restore.capBreakingWillpower = 0;
        }
        if (this.object.rerollNumberDescending === undefined) {
            this.object.rerollNumberDescending = 0;
            this.object.damage.rerollNumberDescending = 0;
        }
        if (this.object.steal === undefined) {
            this.object.steal = {
                motes: {
                    max: 0,
                    gained: 0,
                },
                personalMotes: {
                    max: 0,
                    gained: 0,
                },
                peripheralMotes: {
                    max: 0,
                    gained: 0,
                },
                willpower: {
                    max: 0,
                    gained: 0,
                },
                health: {
                    max: 0,
                    gained: 0,
                },
                initiative: {
                    max: 0,
                    gained: 0,
                },
            };
        }
        if (this.object.subtract === undefined) {
            this.object.subtract = {
                motes: 0,
                peripheralMotes: 0,
                personalMotes: 0,
                willpower: 0,
                initiative: 0,
            };
        }
        if (this.object.restoreOnTarget === undefined) {
            this.object.restoreOnTarget = {
                motes: 0,
                willpower: 0,
                initiative: 0,
            };
        }
        if (this.object.triggerRolls === undefined) {
            this.object.triggerRolls = [];
        }

        if (this.object.damage.type === undefined) {
            this.object.damage.type = 'lethal';
        }

        if (this.object.penaltyModifier === undefined) {
            this.object.penaltyModifier = 0;
            this.object.ignorePenalties = 0;
        }
        if (this.object.craft === undefined) {
            this.object.craft = {
                divineInsperationTechnique: false,
                holisticMiracleUnderstanding: false,
            }
        }
        if (this.object.damage.threshholdToDamage === undefined) {
            this.object.damage.threshholdToDamage = false;
        }
        if (this.object.damage.cappedThreshholdToDamage === undefined) {
            this.object.damage.cappedThreshholdToDamage = 0;
        }
        if (this.object.weaponTags === undefined) {
            this.object.weaponTags = {};
        }
        if (this.object.damage.resetInit === undefined) {
            this.object.damage.resetInit = true;
        }
        if (this.object.damage.doubleRolledDamage === undefined) {
            this.object.damage.doubleRolledDamage = false;
        }
        if (this.object.damage.maxInitiative === undefined) {
            this.object.damage.maxInitiative = 0;
        }
        if (this.object.damage.ignoreSoak === undefined) {
            this.object.damage.ignoreSoak = 0;
            this.object.triggerSelfDefensePenalty = 0;
            this.object.triggerKnockdown = false;
        }
        if (this.object.triggerTargetDefensePenalty === undefined) {
            this.object.triggerTargetDefensePenalty = 0;
        }
        if (this.object.onslaughtAddition === undefined) {
            this.object.onslaughtAddition = 1;
            this.object.magicOnslaughtAddition = 0;
        }
        if (this.object.damage.ignoreHardness === undefined) {
            this.object.damage.ignoreHardness = 0;
        }
        if (this.object.damage.gainInitiative === undefined) {
            this.object.damage.gainInitiative = true;
        }
        if (this.object.addedCharms === undefined) {
            this.object.addedCharms = [];
        }
        if (this.object.opposingCharms === undefined) {
            this.object.opposingCharms = [];
        }
        if (this.object.damage.decisiveDamageType === undefined) {
            this.object.damage.decisiveDamageType = 'initiative';
            this.object.damage.decisiveDamageCalculation = 'evenSplit';
            this.object.gambit = 'none';
        }
        if (this.object.socialType === undefined) {
            this.object.socialType = 'persuade';
        }

        if (this.object.addStatuses === undefined) {
            this.object.addStatuses = [];
        }
        if (this.object.addSelfStatuses === undefined) {
            this.object.addSelfStatuses = [];
        }
        if (this.object.baseInitiativeModifier === undefined) {
            this.object.baseInitiativeModifier = 0;
        }
        else {
            for (const addedCharm of this.object.addedCharms) {
                if (!addedCharm.timesAdded) {
                    addedCharm.timesAdded = 1;
                }
                if (addedCharm.saveId) {
                    addedCharm.id = addedCharm.saveId;
                }
                else {
                    var actorItem = this.actor.items.find((item) => item.name == addedCharm.name && item.type == 'charm');
                    if (actorItem) {
                        addedCharm.id = actorItem.id;
                    }
                }
            }
        }
        if (this.object.settings === undefined) {
            this.object.settings = {
                doubleSucccessCaps: {
                    sevens: 0,
                    eights: 0,
                    nines: 0,
                    tens: 0
                },
                excludeOnesFromRerolls: false,
                triggerOnOnes: 'none',
                triggerOnesCap: 0,
                triggerOnTens: 'none',
                triggerTensCap: 0,
                doubleThresholdSuccessCap: 0,
                damage: {
                    doubleSucccessCaps: {
                        sevens: 0,
                        eights: 0,
                        nines: 0,
                        tens: 0
                    },
                    excludeOnesFromRerolls: false,
                    triggerOnTens: 'none',
                    alsoTriggerNines: false,
                    triggerTensCap: 0,
                    triggerOnOnes: '',
                    alsoTriggerTwos: false,
                    triggerOnesCap: 0,
                }
            }
            this.object.damage.rerollNumber = 0;
            this.object.damage.rerollFailed = false;
            this.object.damage.rollTwice = false;
            this.object.damage.triggerOnTens = 'none';
            this.object.damage.triggerTensCap = 'none';
            this.object.activateAura = '';
            for (var rerollValue in this.object.reroll) {
                this.object.reroll[rerollValue].cap = 0;
            }
            for (var rerollValue in this.object.damage.reroll) {
                this.object.damage.reroll[rerollValue].cap = 0;
            }
        }
        if (this.object.settings.triggerOnTens === undefined) {
            this.object.settings.triggerOnTens = 'none';
        }
        if (this.object.settings.ignoreLegendarySize === undefined) {
            this.object.settings.ignoreLegendarySize = false;
        }
        if (this.object.specialAttacksList === undefined) {
            this.object.specialAttacksList = [
                { id: 'aim', name: "Aim", added: false, show: false, description: '+3 Attack Dice', img: 'systems/exaltedthird/assets/icons/targeting.svg' },
                { id: 'clash', name: "Clash", added: false, show: false, description: 'On successful attack gain +3 initiative withering damage or +1 level of Decisive damage.  Inflict a -2 defense penalty on the target.', img: 'systems/exaltedthird/assets/icons/sword-clash.svg' },
                { id: 'chopping', name: "Chopping", added: false, show: false, description: 'Cost: 1i and reduce defense by 1. Increase damage by 3 on withering.  -2 hardness on decisive', img: 'systems/exaltedthird/assets/icons/battered-axe.svg' },
                { id: 'flurry', name: "Flurry", added: false, show: this._isAttackRoll(), description: 'Cost: 3 dice and reduce defense by 1.', img: 'systems/exaltedthird/assets/icons/spinning-blades.svg' },
                { id: 'fulldefense', name: "Flurry Full Defense", added: false, show: false, description: '3 Dice and 2 Initiative cost and add the full defense effect to token.  -1 Defense for flurrying', img: 'icons/svg/shield.svg' },
                { id: 'piercing', name: "Piercing", added: false, show: false, description: 'Cost: 1i and reduce defense by 1.  Ignore 4 soak', img: 'systems/exaltedthird/assets/icons/fast-arrow.svg' },
                { id: 'knockdown', name: "Smashing (Knockdown)", added: false, show: false, description: 'Cost: 2i and reduce defense by 1. Knock opponent down', img: 'icons/svg/falling.svg' },
                { id: 'knockback', name: "Smashing (Knockback)", added: false, show: false, description: 'Cost: 2i and reduce defense by 1.  Knock opponent back 1 range band', img: 'systems/exaltedthird/assets/icons/hammer-drop.svg' },
                { id: 'impale', name: "Impale", added: false, show: false, description: 'If moved 2 consecutive range bands toward target while mounted.  Deal +5 withering or +3 decisive damage', img: 'systems/exaltedthird/assets/icons/spiked-tail.svg' },
                { id: 'unexpectedattack', name: "Unexpected Attack", added: false, show: false, description: '-2 To targets Defense', img: 'icons/svg/daze.svg' },
            ];
        }
        if (this.object.charmDiceAdded === undefined) {
            this.object.charmDiceAdded = 0;
        }
        if (this.object.diceCap === undefined) {
            this.object.diceCap = this._getDiceCap();
            if (this.actor?.system.settings.dicecap.iscustom && this.actor?.system.settings.dicecap.extratext) {
                this.object.diceCap += ` + ${this.actor.system.settings.dicecap.extratext}`;
            }
        }
        if (this.object.TNCap === undefined) {
            this.object.TNCap = this._getTNCap();
        }
        if (this.object.damageDiceCap === undefined) {
            this.object.damageDiceCap = this._getDamageCap();
        }
        if (this.object.diceToSuccesses === undefined) {
            this.object.diceToSuccesses = 0;
        }
        if (this.object.damage.diceToSuccesses === undefined) {
            this.object.damage.diceToSuccesses = 0;
        }
        if (this.object.rollTwice === undefined) {
            this.object.rollTwice = false;
        }
        if (this.object.rollTwiceLowest === undefined) {
            this.object.rollTwiceLowest = false;
            this.object.damage.rollTwiceLowest = false;
        }
        if (this.object.attackEffect === undefined) {
            this.object.attackEffectPreset = data.attackEffectPreset || 'none';
            this.object.attackEffect = data.attackEffect || '';
        }
        if (this.object.applyAppearance === undefined) {
            this.object.applyAppearance = false;
            this.object.appearanceBonus = 0;
        }
        if (this.object.hardness === undefined) {
            this.object.hardness = 0;
        }
        if (this.object.reduceGambitCost === undefined) {
            this.object.reduceGambitCost = 0;
        }
        if (this.object.shieldInitiative === undefined) {
            this.object.shieldInitiative = 0;
        }
        if (this.object.spell === undefined) {
            this.object.spell = "";
        }
        if (this.object.rollType !== 'base' && this.actor.type === 'npc' && !this.actor.system.pools[this.object.pool]) {
            const findPool = this.actor.actions.find((action) => action.system.oldKey === this.object.pool);
            if (findPool) {
                this.object.pool = findPool._id;
                this.object.actions = this.actor.actions;
            }
        }
        if (this.object.doubleThresholdSuccesses === undefined) {
            this.object.doubleThresholdSuccesses = false;
        }
        if (this.object.effectsOnSpecificDice === undefined) {
            this.object.effectsOnSpecificDice = []
        }
        if (this.object.modifierUpdates === undefined) {
            this.object.modifierUpdates = []
        }
        if (this.object.damage.attackDealsDamage === undefined) {
            this.object.damage.attackDealsDamage = true;
        }
    }

    async _updateRollerResources() {
        let combat = game.combat;
        let combatant = combat ? this.object.actorCombatant : null;

        if (this.object.rollType === 'sorcery') {
            this.object.previousSorceryMotes = this.actor.system.sorcery.motes.value;
            let actorSorceryMotes = this.actor.system.sorcery.motes.value;
            let actorSorceryMoteCap = this.actor.system.sorcery.motes.max;
            let crashed = false;
            if (combatant && combatant?.initiative !== null && combatant.initiative <= 0) {
                crashed = true;
            }
            actorSorceryMotes += this.object.diceRollTotal;
            if (this.object.spell) {
                const activeSpell = this.actor.items?.find(item => item.system?.shaping);
                if (activeSpell && activeSpell.id !== this.object.spell) {
                    actorSorceryMotes = this.object.diceRollTotal;
                    actorSorceryMoteCap = 0;
                    this.object.previousSorceryMotes = 0;
                }
                for (const spell of this.actor.items.filter(spell => spell.type === 'spell')) {
                    if (spell.id === this.object.spell) {
                        await spell.update({ [`system.shaping`]: true });
                        actorSorceryMoteCap = (parseInt(spell.system.cost) + (crashed ? 3 : 0));
                    }
                    if (spell.system.shaping && spell.id !== this.object.spell) {
                        await spell.update({ [`system.shaping`]: false });
                    }
                }
                if (actorSorceryMoteCap && (actorSorceryMotes >= actorSorceryMoteCap)) {
                    this.object.spellCast = true;
                    actorSorceryMotes = 0;
                    actorSorceryMoteCap = 0;
                    if (this.object.spell && !crashed) {
                        this.object.restore.willpower++;
                    }
                    for (const spell of this.actor.items.filter(spell => spell.type === 'spell')) {
                        await spell.update({ [`system.shaping`]: false });
                    }
                }
            }
            await this.actor.update({
                [`system.sorcery.motes.value`]: actorSorceryMotes,
                [`system.sorcery.motes.max`]: actorSorceryMoteCap
            });
        }
        const actorData = foundry.utils.duplicate(this.actor);
        let newLevel = actorData.system.anima.level;
        let newValue = actorData.system.anima.value;
        if (this.object.cost.anima > 0) {
            for (let i = 0; i < this.object.cost.anima; i++) {
                if (newLevel === "Transcendent") {
                    newLevel = "Bonfire";
                    newValue = 3;
                }
                else if (newLevel === "Bonfire") {
                    newLevel = "Burning";
                    newValue = 2;
                }
                else if (newLevel === "Burning") {
                    newLevel = "Glowing";
                    newValue = 1;
                }
                if (newLevel === "Glowing") {
                    newLevel = "Dim";
                    newValue = 0;
                }
            }
        }
        actorData.system.anima.level = newLevel;
        actorData.system.anima.value = newValue;

        let totalMoteCost = this.object.cost.motes + this.object.cost.muteMotes;
        let moteResults = this.actor.spendMotes(totalMoteCost, actorData, this.object.motePool, this.object.cost.muteMotes, this.object.cost.personalMotes, this.object.cost.peripheralMotes);
        actorData.system.motes.personal.value = moteResults.newPersonalMotes;
        actorData.system.motes.peripheral.value = moteResults.newPeripheralMotes;
        actorData.system.motes.glorymotecap.value = moteResults.newGloryMotes;
        actorData.system.anima.level = moteResults.newAnimaLevel;
        actorData.system.anima.value = moteResults.newAnimaValue;
        if (moteResults.feverGain) {
            actorData.system.fever.value += moteResults.feverGain;
        }

        actorData.system.anima.value = newValue;
        actorData.system.penumbra.value = Math.max(0, actorData.system.penumbra.value - this.object.cost.penumbra);
        actorData.system.willpower.value = Math.max(0, actorData.system.willpower.value - this.object.cost.willpower);
        actorData.system.grapplecontrolrounds.value = Math.max(0, actorData.system.grapplecontrolrounds.value - this.object.cost.grappleControl + this.object.restore.grappleControl);
        actorData.system.limit.value = Math.max(0, actorData.system.limit.value - this.object.cost.limit + this.object.restore.limit);
        actorData.system.ship.momentum.value = Math.max(0, actorData.system.ship.momentum.value - this.object.cost.momentum);

        if (this.actor.type === 'character') {
            actorData.system.craft.experience.silver.value = Math.max(0, actorData.system.craft.experience.silver.value - this.object.cost.silverxp);
            actorData.system.craft.experience.gold.value = Math.max(0, actorData.system.craft.experience.gold.value - this.object.cost.goldxp);
            actorData.system.craft.experience.white.value = Math.max(0, actorData.system.craft.experience.white.value - this.object.cost.whitexp);
        }
        if (actorData.system.details.aura === this.object.cost.aura || this.object.cost.aura === 'any') {
            actorData.system.details.aura = "none";
        }
        let totalHealth = 0;
        for (let [key, health_level] of Object.entries(actorData.system.health.levels)) {
            totalHealth += health_level.value;
        }
        if (this.object.cost.healthbashing > 0) {
            actorData.system.health.bashing = Math.min(totalHealth - actorData.system.health.aggravated - actorData.system.health.lethal, actorData.system.health.bashing + this.object.cost.healthbashing);
        }
        if (this.object.cost.healthlethal > 0) {
            actorData.system.health.lethal = Math.min(totalHealth - actorData.system.health.bashing - actorData.system.health.aggravated, actorData.system.health.lethal + this.object.cost.healthlethal);
        }
        if (this.object.cost.healthaggravated > 0) {
            actorData.system.health.aggravated = Math.min(totalHealth - actorData.system.health.bashing - actorData.system.health.lethal, actorData.system.health.aggravated + this.object.cost.healthaggravated);
        }
        if (this.actor.system.anima.value !== newValue) {
            animaTokenMagic(this.actor, newValue);
        }
        if (this.object.activateAura && this.object.activateAura !== 'none') {
            actorData.system.details.aura = this.object.activateAura;
        }
        let restoreMotes = this.object.restore.motes + this.object.steal.motes.gained;
        if (this.object.motePool === 'personal') {
            actorData.system.motes.personal.value = Math.min(actorData.system.motes.personal.max, actorData.system.motes.personal.value + restoreMotes);
        }
        else {
            actorData.system.motes.peripheral.value = Math.min(actorData.system.motes.peripheral.max, actorData.system.motes.peripheral.value + restoreMotes);
        }
        actorData.system.willpower.value = Math.min(Math.max(actorData.system.willpower.max, actorData.system.willpower.value), actorData.system.willpower.value + this.object.restore.willpower);
        actorData.system.willpower.value += this.object.restore.capBreakingWillpower;

        if (this.object.restore.health > 0) {
            const bashingHealed = this.object.restore.health - actorData.system.health.lethal;
            actorData.system.health.lethal = Math.max(0, actorData.system.health.lethal - this.object.restore.health);
            if (bashingHealed > 0) {
                actorData.system.health.bashing = Math.max(0, actorData.system.health.bashing - bashingHealed);
            }
        }
        if (actorData.type === 'character') {
            actorData.system.craft.experience.silver.value += this.object.restore.silverxp;
            actorData.system.craft.experience.gold.value += this.object.restore.goldxp;
            actorData.system.craft.experience.white.value += this.object.restore.whitexp;
        }
        if (this.object.stunt === 'bank') {
            actorData.system.stuntdice.value += 2;
        }
        // Update initiative through various effects
        if (combatant && combatant.initiative !== null) {
            if (this.object.characterInitiative === undefined) {
                this.object.characterInitiative = combatant.initiative;
            }
            if (this.object.cost.initiative > 0) {
                this.object.characterInitiative -= this.object.cost.initiative;
                if (combatant.initiative > 0 && this.object.characterInitiative <= 0) {
                    this.object.characterInitiative -= 5;
                }
            }
            if (this.object.crashed) {
                if (!this.object.targetCombatant?.flags?.crashRecovery) {
                    this.object.gainedInitiative += (this.object.damage.crashBonus ?? 5);
                }
            }
            if (this._isAttackRoll()) {
                const triggerMissedAttack = this.object.missedAttacks > 0 && (this.object.missedAttacks >= this.object.showTargets);
                if (triggerMissedAttack) {
                    if ((this.object.attackType === 'decisive' || this.object.attackType === 'gambit') && !game.settings.get("exaltedthird", "forgivingDecisives")) {
                        if (this.object.characterInitiative < 11) {
                            this.object.characterInitiative -= 2;
                        }
                        else {
                            this.object.characterInitiative -= 3;
                        }
                    }
                } else {
                    if (this.object.attackType === 'withering' && !this.actor.system.battlegroup) {
                        if (game.settings.get("exaltedthird", "automaticWitheringDamage") && this.object.gainedInitiative && this.object.damage.gainInitiative) {
                            if (this.object.damage.maxAttackInitiativeGain) {
                                this.object.gainedInitiative = Math.min(this.object.damage.maxAttackInitiativeGain, this.object.gainedInitiative);
                            }
                            if (!triggerMissedAttack) {
                                this.object.gainedInitiative += 1;
                            }
                            if (this.object.damage.maxInitiativeGain) {
                                this.object.gainedInitiative = Math.min(this.object.damage.maxInitiativeGain, this.object.gainedInitiative);
                            }
                            this.object.characterInitiative += this.object.gainedInitiative;
                            if (this.object.initiativeShift && this.object.characterInitiative < this.actor.system.baseinitiative.value) {
                                this.object.characterInitiative = (this.actor.system.baseinitiative.value + this.object.baseInitiativeModifier);
                            }
                        }
                    }
                    if (this.object.attackType === 'decisive') {
                        if (!triggerMissedAttack && this.object.attackType === 'decisive' && this.object.damage.resetInit) {
                            this.object.characterInitiative = (this.actor.system.baseinitiative.value + this.object.baseInitiativeModifier);
                        }
                    }
                    if (this.object.attackType === 'gambit') {
                        const finalGambitCost = Math.max(0, (this.object.gambitDifficulty + 1 - this.object.reduceGambitCost));
                        if (this.object.characterInitiative > 0 && (this.object.characterInitiative - finalGambitCost <= 0)) {
                            this.object.characterInitiative -= 5;
                        }
                        this.object.characterInitiative -= finalGambitCost;
                    }
                }
            }
            if (this.object.restore.initiative !== 0) {
                this.object.characterInitiative += this.object.restore.initiative;
            }
            game.combat.setInitiative(combatant.id, this.object.characterInitiative);
        }

        this.actor.update(actorData);
        for (const modifierUpdate of this.object.modifierUpdates) {
            for (const modifier of this.actor.items.filter(item => item.type === "modifier" && item.system.formulaKey === modifierUpdate.key)) {
                await modifier.update({ [`system.value`]: modifier.system.value += modifierUpdate.value });
            }
        }
        if (combatant) {
            if (this.object.rollType === "joinBattle") {
                if (combatant.initiative === null) {
                    combat.setInitiative(combatant.id, this.object.diceRollTotal + 3);
                }
                else {
                    combat.setInitiative(combatant.id, combatant.initiative + this.object.diceRollTotal);
                }
            }
            if (this.object.rollType === 'steady') {
                if (combatant.initiative != null) {
                    combat.setInitiative(combatant.id, combatant.initiative + this.object.thresholdSuccesses);
                }
            }
        }
    }

    _lowerMotes(actor, value, motePool = null) {
        let spentPersonal = 0;
        let spentPeripheral = 0;
        if (!motePool) {
            motePool = this.object.motePool;
        }
        if (motePool === 'personal') {
            let remainingPersonal = actor.system.motes.personal.value - value;
            if (remainingPersonal < 0) {
                spentPersonal = value + remainingPersonal;
                spentPeripheral = Math.min(actor.system.motes.peripheral.value, Math.abs(remainingPersonal));
            }
            else {
                spentPersonal = value;
            }
        }
        else {
            let remainingPeripheral = actor.system.motes.peripheral.value - value;
            if (remainingPeripheral < 0) {
                spentPeripheral = value + remainingPeripheral;
                spentPersonal = Math.min(actor.system.motes.personal.value, Math.abs(remainingPeripheral));
            }
            else {
                spentPeripheral = value;
            }
        }
        return {
            spentPeripheral,
            spentPersonal,
        };
    }

    _addStatusEffect(name, statusType = "addStatuses") {
        this.object[statusType].push(name);
    }

}