export const exaltedthird = {};

//Localization doesn't work here for some reason
// exaltedthird.languages = {
//     "lowrealm": "Ex3.LowRealm",
//     "highrealm": "Ex3.HighRealm",
//     "oldrealm": "Ex3.OldRealm",
//     "dragontongue": "Ex3.Dragontongue",
//     "riverspeak": "Ex3.Riverspeak",
//     "skytongue": "Ex3.Skytongue",
//     "flametongue": "Ex3.Flametongue",
//     "foresttongue": "Ex3.Foresttongue",
//     "seatongue": "Ex3.Seatongue",
//     "guildcant": "Ex3.GuildCant",
//     "localtongue": "Ex3.LocalTongue",
// };


exaltedthird.itemIcons = {
  intimacy: "systems/exaltedthird/assets/icons/hearts.svg",
  spell: "systems/exaltedthird/assets/icons/magic-swirl.svg",
  ritual: "icons/svg/book.svg",
  merit: "icons/svg/coins.svg",
  weapon: "icons/svg/sword.svg",
  armor: "systems/exaltedthird/assets/icons/breastplate.svg",
  customability: "systems/exaltedthird/assets/icons/d10.svg",
  charm: "icons/svg/explosion.svg",
  modifier: "icons/svg/aura.svg",
  specialability: "icons/svg/aura.svg",
  craftproject: "systems/exaltedthird/assets/icons/anvil-impact.svg",
  shape: "icons/svg/mystery-man.svg"
};

exaltedthird.diceRollActiveEffects = [
  'system.damage.round.initiative.lethal',
  'system.damage.round.initiative.bashing',
  'system.damage.round.bashing',
  'system.damage.round.lethal',
  'system.damage.round.aggravated',
]

exaltedthird.excellencyIcons = {
  solar: "icons/magic/light/explosion-star-large-orange.webp",
  sidereal: "icons/magic/light/explosion-star-glow-blue-purple.webp",
  abyssal: "systems/exaltedthird/assets/icons/abyssal-excellency.webp",
  infernal: "systems/exaltedthird/assets/icons/infernal-excellency.webp",
  dragonblooded: "systems/exaltedthird/assets/icons/db-excellency.webp",
  alchemical: "systems/exaltedthird/assets/icons/alchemical-excellency.webp",
  lunar: "systems/exaltedthird/assets/icons/lunar-excellency.webp",
}

exaltedthird.exaltTypes = {
  abyssal: "Ex3.Abyssal",
  alchemical: "Ex3.Alchemical",
  dragonblooded: "Ex3.Dragonblooded",
  dreamsouled: "Ex3.DreamSouled",
  exigent: "Ex3.Exigent",
  customExigent: "Ex3.CustomExigent",
  getimian: "Ex3.Getimian",
  hearteater: "Ex3.Hearteater",
  infernal: "Ex3.Infernal",
  liminal: "Ex3.Liminal",
  lunar: "Ex3.Lunar",
  marchlord: "Ex3.MarchLord",
  mortal: "Ex3.Mortal",
  sidereal: "Ex3.Sidereal",
  solar: "Ex3.Solar",
  sovereign: "Ex3.Sovereign",
  umbral: "Ex3.Umbral",
  other: "Ex3.Other"
};

exaltedthird.exaltTypesWithHomebrew = {
  abyssal: "Ex3.Abyssal",
  alchemical: "Ex3.Alchemical",
  dragonblooded: "Ex3.Dragonblooded",
  dreamsouled: "Ex3.DreamSouled",
  exigent: "Ex3.Exigent",
  customExigent: "Ex3.CustomExigent",
  getimian: "Ex3.Getimian",
  hearteater: "Ex3.Hearteater",
  infernal: "Ex3.Infernal",
  liminal: "Ex3.Liminal",
  lunar: "Ex3.Lunar",
  marchlord: "Ex3.MarchLord",
  mortal: "Ex3.Mortal",
  sidereal: "Ex3.Sidereal",
  solar: "Ex3.Solar",
  sovereign: "Ex3.Sovereign",
  umbral: "Ex3.Umbral",
  unbound: "Ex3.Unbound",
  other: "Ex3.Other"
};

exaltedthird.activeEffectChangesList = [
  { value: "", label: "Ex3.None", group: "Ex3.None" },

  { value: "system.attributes.strength.value", label: "Ex3.Strength", group: "Ex3.Attributes" },
  { value: "system.attributes.dexterity.value", label: "Ex3.Dexterity", group: "Ex3.Attributes" },
  { value: "system.attributes.stamina.value", label: "Ex3.Stamina", group: "Ex3.Attributes" },
  { value: "system.attributes.charisma.value", label: "Ex3.Charisma", group: "Ex3.Attributes" },
  { value: "system.attributes.manipulation.value", label: "Ex3.Manipulation", group: "Ex3.Attributes" },
  { value: "system.attributes.appearance.value", label: "Ex3.Appearance", group: "Ex3.Attributes" },
  { value: "system.attributes.perception.value", label: "Ex3.Perception", group: "Ex3.Attributes" },
  { value: "system.attributes.intelligence.value", label: "Ex3.Intelligence", group: "Ex3.Attributes" },
  { value: "system.attributes.wits.value", label: "Ex3.Wits", group: "Ex3.Attributes" },

  { value: "system.attributes.strength.upgrade", label: "Ex3.StrengthUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.dexterity.upgrade", label: "Ex3.DexterityUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.stamina.upgrade", label: "Ex3.StaminaUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.charisma.upgrade", label: "Ex3.CharismaUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.manipulation.upgrade", label: "Ex3.ManipulationUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.appearance.upgrade", label: "Ex3.AppearanceUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.perception.upgrade", label: "Ex3.PerceptionUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.intelligence.upgrade", label: "Ex3.IntelligenceUpgrade", group: "Ex3.AttributeUpgrades" },
  { value: "system.attributes.wits.upgrade", label: "Ex3.WitsUpgrade", group: "Ex3.AttributeUpgrades" },

  { value: "system.abilities.archery.value", label: "Ex3.Archery", group: "Ex3.Abilities" },
  { value: "system.abilities.athletics.value", label: "Ex3.Athletics", group: "Ex3.Abilities" },
  { value: "system.abilities.awareness.value", label: "Ex3.Awareness", group: "Ex3.Abilities" },
  { value: "system.abilities.brawl.value", label: "Ex3.Brawl", group: "Ex3.Abilities" },
  { value: "system.abilities.bureaucracy.value", label: "Ex3.Bureaucracy", group: "Ex3.Abilities" },
  { value: "system.abilities.craft.value", label: "Ex3.Craft", group: "Ex3.Abilities" },
  { value: "system.abilities.dodge.value", label: "Ex3.Dodge", group: "Ex3.Abilities" },
  { value: "system.abilities.integrity.value", label: "Ex3.Integrity", group: "Ex3.Abilities" },
  { value: "system.abilities.investigation.value", label: "Ex3.Investigation", group: "Ex3.Abilities" },
  { value: "system.abilities.larceny.value", label: "Ex3.Larceny", group: "Ex3.Abilities" },
  { value: "system.abilities.linguistics.value", label: "Ex3.Linguistics", group: "Ex3.Abilities" },
  { value: "system.abilities.lore.value", label: "Ex3.Lore", group: "Ex3.Abilities" },
  { value: "system.abilities.martialarts.value", label: "Ex3.MartialArts", group: "Ex3.Abilities" },
  { value: "system.abilities.medicine.value", label: "Ex3.Medicine", group: "Ex3.Abilities" },
  { value: "system.abilities.melee.value", label: "Ex3.Melee", group: "Ex3.Abilities" },
  { value: "system.abilities.occult.value", label: "Ex3.Occult", group: "Ex3.Abilities" },
  { value: "system.abilities.performance.value", label: "Ex3.Performance", group: "Ex3.Abilities" },
  { value: "system.abilities.presence.value", label: "Ex3.Presence", group: "Ex3.Abilities" },
  { value: "system.abilities.resistance.value", label: "Ex3.Resistance", group: "Ex3.Abilities" },
  { value: "system.abilities.ride.value", label: "Ex3.Ride", group: "Ex3.Abilities" },
  { value: "system.abilities.sail.value", label: "Ex3.Sail", group: "Ex3.Abilities" },
  { value: "system.abilities.socialize.value", label: "Ex3.Socialize", group: "Ex3.Abilities" },
  { value: "system.abilities.stealth.value", label: "Ex3.Stealth", group: "Ex3.Abilities" },
  { value: "system.abilities.survival.value", label: "Ex3.Survival", group: "Ex3.Abilities" },
  { value: "system.abilities.thrown.value", label: "Ex3.Thrown", group: "Ex3.Abilities" },
  { value: "system.abilities.war.value", label: "Ex3.War", group: "Ex3.Abilities" },

  { value: "system.health.levels.temp.value", label: "Ex3.TemporaryHealth", group: "Ex3.Health" },
  { value: "system.health.levels.zero.value", label: "Ex3.PenaltyZeroHealth", group: "Ex3.Health" },
  { value: "system.health.levels.one.value", label: "Ex3.PenaltyOneHealth", group: "Ex3.Health" },
  { value: "system.health.levels.two.value", label: "Ex3.PenaltyTwoHealth", group: "Ex3.Health" },
  { value: "system.health.levels.four.value", label: "Ex3.PenaltyFourHealth", group: "Ex3.Health" },
  { value: "system.health.penaltymod", label: "Ex3.HealthPenaltyModifier", group: "Ex3.Health" },

  { value: "system.appearance.value", label: "Ex3.Appearance(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.command.value", label: "Ex3.Command(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.grapple.value", label: "Ex3.GrappleControl(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.joinbattle.value", label: "Ex3.JoinBattle(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.movement.value", label: "Ex3.Movement(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.readintentions.value", label: "Ex3.ReadIntentions(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.resistance.value", label: "Ex3.Resistance(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.pools.social.value", label: "Ex3.Social(NPC)", group: "Ex3.NPCAbilities" },
  { value: "system.sorcery.value", label: "Ex3.Sorcery(NPC)", group: "Ex3.NPCAbilities" },

  { value: "system.settings.rollsettings.attacks.bonus", label: "Ex3.Attacks", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.withering.bonus", label: "Ex3.WitheringAttacks", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.decisive.bonus", label: "Ex3.DecisiveAttacks", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.gambit.bonus", label: "Ex3.Gambits", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.withering.damage", label: "Ex3.WitheringAttackDamage", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.decisive.damage", label: "Ex3.DecisiveAttackDamage", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.gambit.damage", label: "Ex3.GambitInitiative", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.attackrollsettings.withering.overwhelming", label: "Ex3.Overwhelming", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.command.bonus", label: "Ex3.Command", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.craft.bonus", label: "Ex3.Craft", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.disengage.bonus", label: "Ex3.Disengage", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.grapplecontrol.bonus", label: "Ex3.GrappleControl", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.joinbattle.bonus", label: "Ex3.JoinBattle", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.readintentions.bonus", label: "Ex3.ReadIntentions", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.rush.bonus", label: "Ex3.Rush", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.social.bonus", label: "Ex3.Social", group: "Ex3.RollBonus" },
  { value: "system.settings.rollsettings.sorcery.bonus", label: "Ex3.Sorcery", group: "Ex3.RollBonus" },

  { value: "system.resolve.value", label: "Ex3.Resolve", group: "Ex3.Defenses" },
  { value: "system.guile.value", label: "Ex3.Guile", group: "Ex3.Defenses" },
  { value: "system.parry.value", label: "Ex3.Parry", group: "Ex3.Defenses" },
  { value: "system.evasion.value", label: "Ex3.Evasion", group: "Ex3.Defenses" },
  { value: "system.soak.value", label: "Ex3.Soak", group: "Ex3.Defenses" },
  { value: "system.naturalsoak.value", label: "Ex3.NaturalSoak", group: "Ex3.Defenses" },
  { value: "system.armoredsoak.value", label: "Ex3.ArmoredSoak", group: "Ex3.Defenses" },
  { value: "system.hardness.value", label: "Ex3.Hardness", group: "Ex3.Defenses" },

  { value: "system.ship.speed.value", label: "Ex3.ShipSpeed", group: "Ex3.Ship" },
  { value: "system.ship.speed.maneuverability", label: "Ex3.ShipManeuverability", group: "Ex3.Ship" },

  { value: "system.baseinitiative.value", label: "Ex3.BaseInitiative", group: "Ex3.OtherModifiers" },
  { value: "system.crashbonus.value", label: "Ex3.CrashBonus", group: "Ex3.OtherModifiers" },
  { value: "system.effectivestrength.value", label: "Ex3.EffectiveStrength", group: "Ex3.OtherModifiers" },
  { value: "system.penaltymodifier.value", label: "Ex3.DicePenalty", group: "Ex3.OtherModifiers" },
  { value: "system.dicemodifier.value", label: "Ex3.DiceModifier", group: "Ex3.OtherModifiers" },
  { value: "system.settings.martialartsmastery", label: "Ex3.MartialArtsMastery", group: "Ex3.OtherModifiers" },
  { value: "system.mount.speedbonus.value", label: "Ex3.MountSpeedBonus", group: "Ex3.OtherModifiers" },
  { value: "system.negateevasionpenalty.value", label: "Ex3.NegateEvasionPenalty", group: "Ex3.OtherModifiers" },
  { value: "system.negateparrypenalty.value", label: "Ex3.NegateParryPenalty", group: "Ex3.OtherModifiers" },
  { value: "system.turnorderinitiative.value", label: "Ex3.TurnOrderInitiative", group: "Ex3.OtherModifiers" },

  { value: "system.motes.cost.round", label: "Ex3.MoteCostPerRound", group: "Ex3.Cost" },
  { value: "system.motes.cost.turn", label: "Ex3.MoteCostPerTurn", group: "Ex3.Cost" },
  { value: "system.initiative.cost.round", label: "Ex3.InitiativeCostPerRound", group: "Ex3.Cost" },

  { value: "system.motes.gain.round", label: "Ex3.MoteGainPerRound", group: "Ex3.Gain" },
  { value: "system.motes.gain.turn", label: "Ex3.MoteGainPerTurn", group: "Ex3.Gain" },
  { value: "system.motes.recovery.noncombat.value", label: "Ex3.MoteGainPerHour", group: "Ex3.Gain" },
  { value: "system.initiative.gain.round", label: "Ex3.InitiativeGainPerRound", group: "Ex3.Gain" },
  { value: "system.initiative.gain.turn", label: "Ex3.InitiativeGainPerTurn", group: "Ex3.Gain" },

  { value: "system.immunities.onslaught", label: "Ex3.ImmuneOnslaught", group: "Ex3.Immunities" },

  { value: "system.damage.round.initiative.bashing", label: "Ex3.InitiativeDamageRoundBashing", group: "Ex3.DamageDice" },
  { value: "system.damage.round.initiative.lethal", label: "Ex3.InitiativeDamageRoundLethal", group: "Ex3.DamageDice" },
  { value: "system.damage.round.bashing", label: "Ex3.BashingDamageRound", group: "Ex3.DamageDice" },
  { value: "system.damage.round.lethal", label: "Ex3.LethalDamageRound", group: "Ex3.DamageDice" },
  { value: "system.damage.round.aggravated", label: "Ex3.AggravatedDamageRound", group: "Ex3.DamageDice" },
];
// essencePools: {
//   label: "Ex3.EssencePools",
//   effectList: {
//     'system.motes.personal.max': 'Ex3.PersonalMax',
//     'system.motes.peripheral.max': 'Ex3.PeripheralMax',
//     'system.motes.personal.committed': 'Ex3.PersonalCommitted',
//     'system.motes.peripheral.committed': 'Ex3.PeripheralCommitted',
//   }
// },

exaltedthird.equipmentStats = {
  light: {
    accuracy: 4,
    damage: 7,
    defense: 0,
    overwhelming: 1,
    attunement: 5,
    soak: 3,
    hardness: 0,
    penalty: 0,
  },
  medium: {
    accuracy: 2,
    damage: 9,
    defense: 1,
    overwhelming: 1,
    attunement: 5,
    soak: 5,
    hardness: 0,
    penalty: 1,
  },
  heavy: {
    accuracy: 0,
    damage: 11,
    defense: -1,
    overwhelming: 1,
    attunement: 5,
    soak: 7,
    hardness: 0,
    penalty: 2,
  },
  siege: {
    accuracy: -3,
    damage: 15,
    defense: 0,
    overwhelming: 3,
    attunement: 5,
  },
  bolt: {
    accuracy: 5,
    damage: 10,
    defense: 0,
    overwhelming: 1,
    attunement: 0,
  }
};
exaltedthird.artifactEquipmentStats = {
  light: {
    accuracy: 5,
    damage: 10,
    defense: 0,
    overwhelming: 3,
    attunement: 5,
    soak: 5,
    hardness: 4,
    penalty: 0,
  },
  medium: {
    accuracy: 3,
    damage: 12,
    defense: 1,
    overwhelming: 4,
    attunement: 5,
    soak: 8,
    hardness: 7,
    penalty: 1,
  },
  heavy: {
    accuracy: 1,
    damage: 14,
    defense: 0,
    overwhelming: 5,
    attunement: 5,
    soak: 11,
    hardness: 10,
    penalty: 2,
  },
  siege: {
    accuracy: -2,
    damage: 20,
    defense: 0,
    overwhelming: 5,
    attunement: 5,
  },
};

exaltedthird.targetableRollTypes = [
  'readIntentions',
  'social',
  'command',
  'accuracy',
  'damage',
  'withering',
  'decisive',
  'gambit',
]

exaltedthird.rollTypeTargetLabels = {
  readIntentions: "Ex3.ReadIntentions",
  social: "Ex3.Social",
  command: "Ex3.Command",
  grappleControl: "Ex3.GrappleControl",
  accuracy: "Ex3.Accuracy",
  damage: "Ex3.Damage",
  withering: "Ex3.Withering",
  decisive: "Ex3.Decisive",
  gambit: "Ex3.Gambit",
  'sorcery': "Ex3.Sorcery",
  'working': "Ex3.SorcerousWorking",
  'rush': 'Ex3.Movement',
  'disengage': 'Ex3.Dodge',
  'prophecy': 'Ex3.Prophecy',
  'steady': 'Ex3.Steady',
  'simpleCraft': 'Ex3.Craft',
  'craft': 'Ex3.Craft',
  'rout': 'Ex3.Rout',
  'joinBattle': 'Ex3.JoinBattle',
  'archery': 'Ex3.Archery',
  'athletics': 'Ex3.Athletics',
  'awareness': 'Ex3.Awareness',
  'brawl': 'Ex3.Brawl',
  'bureaucracy': 'Ex3.Bureaucracy',
  'dodge': 'Ex3.Dodge',
  'integrity': 'Ex3.Integrity',
  'investigation': 'Ex3.Investigation',
  'larceny': 'Ex3.Larceny',
  'linguistics': 'Ex3.Linguistics',
  'lore': 'Ex3.Lore',
  'martialarts': 'Ex3.MartialArts',
  'medicine': 'Ex3.Medicine',
  'melee': 'Ex3.Melee',
  'occult': 'Ex3.Occult',
  'performance': 'Ex3.Performance',
  'presence': 'Ex3.Presence',
  'resistance': 'Ex3.Resistance',
  'ride': 'Ex3.Ride',
  'sail': 'Ex3.Sail',
  'socialize': 'Ex3.Socialize',
  'stealth': 'Ex3.Stealth',
  'survival': 'Ex3.Survival',
  'thrown': 'Ex3.Thrown',
  'war': 'Ex3.War',
  'fever': "Ex3.Fever",
  'willpower': "Ex3.Willpower",
}

exaltedthird.rollTypeTargetImages = {
  readIntentions: "systems/exaltedthird/assets/icons/spy.svg",
  social: "systems/exaltedthird/assets/icons/heartburn.svg",
  command: "systems/exaltedthird/assets/icons/rally-the-troops.svg",
  grappleControl: "systems/exaltedthird/assets/icons/grab.svg",
  withering: "systems/exaltedthird/assets/icons/sword-clash.svg",
  decisive: "systems/exaltedthird/assets/icons/bloody-sword.svg",
  gambit: "systems/exaltedthird/assets/icons/punch-blast.svg",
  'sorcery': 'systems/exaltedthird/assets/icons/magic-swirl.svg',
  'working': 'systems/exaltedthird/assets/icons/magic-portal.svg',
  'rush': 'systems/exaltedthird/assets/icons/sprint.svg',
  'disengage': 'systems/exaltedthird/assets/icons/dodging.svg',
  'prophecy': 'systems/exaltedthird/assets/icons/magic-portal.svg',
  'sailStratagem': 'systems/exaltedthird/assets/icons/trireme.svg',
  'steady': 'icons/svg/upgrade.svg',
  'simpleCraft': 'systems/exaltedthird/assets/icons/anvil-impact.svg',
  'craft': 'systems/exaltedthird/assets/icons/anvil-impact.svg',
  'rout': 'systems/exaltedthird/assets/icons/tattered-banner.svg',
  'joinBattle': 'icons/svg/combat.svg',

  //Abilities
  'archery': 'systems/exaltedthird/assets/icons/striking-arrows.svg',
  'athletics': 'systems/exaltedthird/assets/icons/sprint.svg',
  'awareness': 'systems/exaltedthird/assets/icons/semi-closed-eye.svg',
  'brawl': 'systems/exaltedthird/assets/icons/fist.svg',
  'bureaucracy': 'systems/exaltedthird/assets/icons/progression.svg',
  'dodge': 'systems/exaltedthird/assets/icons/dodging.svg',
  'integrity': 'systems/exaltedthird/assets/icons/meditation.svg',
  'investigation': 'systems/exaltedthird/assets/icons/magnifying-glass.svg',
  'larceny': 'systems/exaltedthird/assets/icons/hooded-figure.svg',
  'linguistics': 'systems/exaltedthird/assets/icons/scroll-quill.svg',
  'lore': 'systems/exaltedthird/assets/icons/spell-book.svg',
  'martialarts': 'systems/exaltedthird/assets/icons/fist.svg',
  'medicine': 'systems/exaltedthird/assets/icons/caduceus.svg',
  'melee': 'icons/svg/sword.svg',
  'occult': 'systems/exaltedthird/assets/icons/magic-swirl.svg',
  'performance': 'systems/exaltedthird/assets/icons/musical-notes.svg',
  'presence': 'systems/exaltedthird/assets/icons/deadly-strike.svg',
  'resistance': 'systems/exaltedthird/assets/icons/fire-silhouette.svg',
  'ride': 'systems/exaltedthird/assets/icons/horse-head.svg',
  'sail': 'systems/exaltedthird/assets/icons/trireme.svg',
  'socialize': "systems/exaltedthird/assets/icons/heartburn.svg",
  'stealth': 'systems/exaltedthird/assets/icons/hidden.svg',
  'survival': 'systems/exaltedthird/assets/icons/forest-camp.svg',
  'thrown': 'systems/exaltedthird/assets/icons/thrown-daggers.svg',
  'war': "systems/exaltedthird/assets/icons/rally-the-troops.svg",
  'fever': "systems/exaltedthird/assets/icons/burning-passion.svg",

  'strength': 'systems/exaltedthird/assets/icons/strong.svg',
  'dexterity': 'systems/exaltedthird/assets/icons/acrobatic.svg',
  'stamina': 'systems/exaltedthird/assets/icons/heart-beats.svg',
  'charisma': 'systems/exaltedthird/assets/icons/shining-heart.svg',
  'manipulation': 'systems/exaltedthird/assets/icons/psychic-waves.svg',
  'appearance': 'systems/exaltedthird/assets/icons/beams-aura.svg',
  'perception': 'systems/exaltedthird/assets/icons/dead-eye.svg',
  'intelligence': 'systems/exaltedthird/assets/icons/brain.svg',
  'wits': 'systems/exaltedthird/assets/icons/sundial.svg',
}

exaltedthird.exaltCharmTypes = {
  abyssal: "Ex3.Abyssal",
  alchemical: "Ex3.Alchemical",
  architect: "Ex3.Architect",
  bleakWarden: "Ex3.BleakWarden",
  dice: "Ex3.ChosenOfDice",
  dragonblooded: "Ex3.Dragonblooded",
  dreamsouled: "Ex3.DreamSouled",
  eclipse: "Ex3.Eclipse",
  evocation: "Ex3.Evocation",
  exigent: "Ex3.Exigent",
  foxbinder: "Ex3.Foxbinder",
  getimian: "Ex3.Getimian",
  godAdmiral: "Ex3.GodAdmiral",
  hearteater: "Ex3.Hearteater",
  knives: "Ex3.ChosenOfKnives",
  infernal: "Ex3.Infernal",
  liminal: "Ex3.Liminal",
  lunar: "Ex3.Lunar",
  masks: "Ex3.ChosenOfMasks",
  marchlord: "Ex3.MarchLord",
  martialarts: "Ex3.MartialArts",
  mysteries: "Ex3.ChosenOfMysteries",
  necromancy: "Ex3.Necromancy",
  puppeteer: "Ex3.Puppeteer",
  reaver: "Ex3.Reaver",
  sidereal: "Ex3.Sidereal",
  solar: "Ex3.Solar",
  sorcery: "Ex3.Sorcery",
  sovereign: "Ex3.Sovereign",
  strawmaiden: "Ex3.Strawmaiden",
  torchbearer: "Ex3.Torchbearer",
  venoms: "Ex3.ThousandVenomsMistress",
  umbral: "Ex3.Umbral",
  universal: "Ex3.Universal",
  wounds: "Ex3.ChosenOfWounds",
  other: "Ex3.Other"
};

exaltedthird.exaltCharmTypesWithHomebrew = {
  abyssal: "Ex3.Abyssal",
  alchemical: "Ex3.Alchemical",
  architect: "Ex3.Architect",
  bleakWarden: "Ex3.BleakWarden",
  dice: "Ex3.ChosenOfDice",
  dragonblooded: "Ex3.Dragonblooded",
  dreamsouled: "Ex3.DreamSouled",
  eclipse: "Ex3.Eclipse",
  evocation: "Ex3.Evocation",
  exigent: "Ex3.Exigent",
  foxbinder: "Ex3.Foxbinder",
  getimian: "Ex3.Getimian",
  godAdmiral: "Ex3.GodAdmiral",
  hearteater: "Ex3.Hearteater",
  knives: "Ex3.ChosenOfKnives",
  infernal: "Ex3.Infernal",
  liminal: "Ex3.Liminal",
  lunar: "Ex3.Lunar",
  masks: "Ex3.ChosenOfMasks",
  marchlord: "Ex3.MarchLord",
  martialarts: "Ex3.MartialArts",
  mysteries: "Ex3.ChosenOfMysteries",
  necromancy: "Ex3.Necromancy",
  puppeteer: "Ex3.Puppeteer",
  reaver: "Ex3.Reaver",
  sidereal: "Ex3.Sidereal",
  solar: "Ex3.Solar",
  sorcery: "Ex3.Sorcery",
  sovereign: "Ex3.Sovereign",
  strawmaiden: "Ex3.Strawmaiden",
  torchbearer: "Ex3.Torchbearer",
  venoms: "Ex3.ThousandVenomsMistress",
  umbral: "Ex3.Umbral",
  unbound: "Ex3.Unbound",
  universal: "Ex3.Universal",
  wounds: "Ex3.ChosenOfWounds",
  other: "Ex3.Other"
};

// mysteries: "Ex3.ChosenOfMysteries",
// bleakWarden: "Ex3.BleakWarden",
// dice: "Ex3.ChosenOfDice",
// godAdmiral: "Ex3.GodAdmiral",
// torchbearer: "Ex3.Torchbearer",
// venoms: "Ex3.ThousandVenomsMistress",
// masks: "Ex3.ChosenOfMasks",
// reaver: "Ex3.Reaver"
// foxbinder: "Ex3.FoxBinder"

exaltedthird.rolltypes = {
  attacks: "Ex3.Attacks",
  command: "Ex3.Command",
  craft: "Ex3.Craft",
  disengage: "Ex3.Disengage",
  grapplecontrol: "Ex3.GrappleControl",
  joinbattle: "Ex3.JoinBattle",
  readintentions: "Ex3.ReadIntentions",
  rush: "Ex3.Rush",
  sailstratagem: "Ex3.SailStratagem",
  social: "Ex3.Social",
  sorcery: "Ex3.Sorcery",
  steady: "Ex3.Steady",
};

exaltedthird.attackrolltypes = {
  "withering": "Ex3.Withering",
  "decisive": "Ex3.Decisive",
  "gambit": "Ex3.Gambit",
};

exaltedthird.statictypes = {
  "parry": "Ex3.Parry",
  "evasion": "Ex3.Evasion",
  "resolve": "Ex3.Resolve",
  "guile": "Ex3.Guile",
  "soak": "Ex3.Soak",
};

exaltedthird.castes = {
  solar: {
    dawn: 'Ex3.Dawn',
    zenith: 'Ex3.Zenith',
    twilight: 'Ex3.Twilight',
    night: 'Ex3.Night',
    eclipse: 'Ex3.Eclipse',
  },
  lunar: {
    fullmoon: 'Ex3.FullMoon',
    changingmoon: 'Ex3.ChangingMoon',
    nomoon: 'Ex3.NoMoon',
    casteless: 'Ex3.Casteless',
  },
  dragonblooded: {
    air: 'Ex3.Air',
    earth: 'Ex3.Earth',
    fire: 'Ex3.Fire',
    water: 'Ex3.Water',
    wood: 'Ex3.Wood',
  },
  sidereal: {
    journeys: 'Ex3.Journeys',
    serenity: 'Ex3.Serenity',
    battles: 'Ex3.Battles',
    secrets: 'Ex3.Secrets',
    endings: 'Ex3.Endings',
  },
  abyssal: {
    dusk: 'Ex3.Dusk',
    midnight: 'Ex3.Midnight',
    daybreak: 'Ex3.Daybreak',
    day: 'Ex3.Day',
    moonshadow: 'Ex3.Moonshadow',
  },
  alchemical: {
    adamant: 'Ex3.Adamant',
    jade: 'Ex3.Jade',
    moonsilver: 'Ex3.Moonsilver',
    orichalcum: 'Ex3.Orichalcum',
    soulsteel: 'Ex3.Soulsteel',
    starmetal: 'Ex3.Starmetal',
  },
  getimian: {
    spring: 'Ex3.Spring',
    summer: 'Ex3.Summer',
    autumn: 'Ex3.Autumn',
    winter: 'Ex3.Winter',
  },
  infernal: {
    azimuth: 'Ex3.Azimuth',
    ascendant: 'Ex3.Ascendant',
    horizon: 'Ex3.Horizon',
    nadir: 'Ex3.Nadir',
    penumbra: 'Ex3.Penumbra',
  },
  sovereign: {
    diamond: 'Ex3.Diamond',
    emerald: 'Ex3.Emerald',
    opal: 'Ex3.Opal',
    ruby: 'Ex3.Ruby',
    sapphire: 'Ex3.Sapphire',
  },
  liminal: {
    blood: 'Ex3.Blood',
    breath: 'Ex3.Breath',
    flesh: 'Ex3.Flesh',
    marrow: 'Ex3.Marrow',
    soil: 'Ex3.Soil',
  },
  marchlord: {
    north: 'Ex3.North',
    south: 'Ex3.South',
    east: 'Ex3.East',
    west: 'Ex3.West',
  },
  unbound: {
    banshee: "Ex3.Banshee",
    ghoul: "Ex3.Ghoul",
    lich: "Ex3.Lich",
    wight: "Ex3.Wight",
    wraith: "Ex3.Wraith",
  }
};

exaltedthird.attributes = {
  strength: 'Ex3.Strength',
  dexterity: 'Ex3.Dexterity',
  stamina: 'Ex3.Stamina',
  charisma: 'Ex3.Charisma',
  manipulation: 'Ex3.Manipulation',
  appearance: 'Ex3.Appearance',
  perception: 'Ex3.Perception',
  intelligence: 'Ex3.Intelligence',
  wits: 'Ex3.Wits',
};

exaltedthird.abilities = {
  archery: 'Ex3.Archery',
  athletics: 'Ex3.Athletics',
  awareness: 'Ex3.Awareness',
  brawl: 'Ex3.Brawl',
  bureaucracy: 'Ex3.Bureaucracy',
  craft: 'Ex3.Craft',
  dodge: 'Ex3.Dodge',
  integrity: 'Ex3.Integrity',
  investigation: 'Ex3.Investigation',
  larceny: 'Ex3.Larceny',
  linguistics: 'Ex3.Linguistics',
  lore: 'Ex3.Lore',
  martialarts: 'Ex3.MartialArts',
  medicine: 'Ex3.Medicine',
  melee: 'Ex3.Melee',
  occult: 'Ex3.Occult',
  performance: 'Ex3.Performance',
  presence: 'Ex3.Presence',
  resistance: 'Ex3.Resistance',
  ride: 'Ex3.Ride',
  sail: 'Ex3.Sail',
  socialize: 'Ex3.Socialize',
  stealth: 'Ex3.Stealth',
  survival: 'Ex3.Survival',
  thrown: 'Ex3.Thrown',
  war: 'Ex3.War',
};

exaltedthird.abilityMaidens = {
  archery: 'battles',
  athletics: 'endings',
  awareness: 'endings',
  brawl: 'battles',
  bureaucracy: 'endings',
  craft: 'serenity',
  dodge: 'serenity',
  integrity: 'endings',
  investigation: 'secrets',
  larceny: 'secrets',
  linguistics: 'serenity',
  lore: 'secrets',
  martialarts: '',
  medicine: 'endings',
  melee: 'battles',
  occult: 'secrets',
  performance: 'serenity',
  presence: 'battles',
  resistance: 'journeys',
  ride: 'journeys',
  sail: 'journeys',
  socialize: 'serenity',
  stealth: 'secrets',
  survival: 'journeys',
  thrown: 'journeys',
  war: 'battles',
};

exaltedthird.abilitiesList = [
  'archery',
  'athletics',
  'awareness',
  'brawl',
  'bureaucracy',
  'craft',
  'dodge',
  'integrity',
  'investigation',
  'larceny',
  'linguistics',
  'lore',
  'medicine',
  'melee',
  'occult',
  'performance',
  'presence',
  'resistance',
  'ride',
  'sail',
  'socialize',
  'stealth',
  'survival',
  'thrown',
  'war',
];

exaltedthird.attributeExalts = [
  'alchemical',
  'architect',
  'lunar',
  'wounds',
  'liminal',
]

exaltedthird.secondaryStuntKeywords = {
  janest: {
    athletics: "Ex3.Athletics",
    awareness: "Ex3.Awareness",
    presence: "Ex3.Presence",
    resistance: "Ex3.Resistance",
    survival: "Ex3.Survival",
  },
  strawmaiden: {
    athletics: "Ex3.Athletics",
    awareness: "Ex3.Awareness",
    presence: "Ex3.Presence",
    resistance: "Ex3.Resistance",
    survival: "Ex3.Survival",
  },
  "shala assai": {
    craft: "Ex3.Craft",
    medicine: "Ex3.Medicine",
    melee: "Ex3.Melee",
    survival: "Ex3.Survival",
    thrown: "Ex3.Thrown",
  },
  knives: {
    craft: "Ex3.Craft",
    medicine: "Ex3.Medicine",
    melee: "Ex3.Melee",
    survival: "Ex3.Survival",
    thrown: "Ex3.Thrown",
  },
  foxbinder: {
    dexterity: "Ex3.DexterityPhysical",
    charisma: "Ex3.CharismaSocial",
    wits: "Ex3.WitsMental",
  },
  godAdmiral: {
    strength: "Ex3.StrengthPhysical",
    appearance: "Ex3.AppearanceSocial",
    charisma: "Ex3.CharismaSocial",
    Perception: "Ex3.PerceptionMental",
  },
  venoms: {
    stamina: "Ex3.StaminaPhysical",
    manipulation: "Ex3.ManipulationSocial",
    intelligence: "Ex3.IntelligenceMental",
    perception: "Ex3.PerceptionMental",
  },
  mysteries: {
    investigation: "Ex3.Investigation",
    lore: "Ex3.Lore",
    occult: "Ex3.Occult",
    socialize: "Ex3.Socialize",
    stealth: "Ex3.Stealth",
  },
  reaver: {
    otherCharacter: "Ex3.OtherCharacter",
    intimacy: "Ex3.OtherCharacterIntimacy"
  },
  architect: {
    inCity: "Ex3.InCity",
  },
  hearteater: {
    minorIntimacy: "Ex3.MinorIntimacy",
    majorIntimacy: "Ex3.MajorIntimacy",
    definingIntimacy: "Ex3.DefiningIntimacy",
  },
  dreamsouled: {
    upholdIdeal: "Ex3.UpholdIdeal"
  },
  lunar: {
    strength: 'Ex3.Strength',
    dexterity: 'Ex3.Dexterity',
    stamina: 'Ex3.Stamina',
    charisma: 'Ex3.Charisma',
    manipulation: 'Ex3.Manipulation',
    appearance: 'Ex3.Appearance',
    perception: 'Ex3.Perception',
    intelligence: 'Ex3.Intelligence',
    wits: 'Ex3.Wits',
  }
}

exaltedthird.exigentTiers = {
  'strawmaiden': 'celestial',
  'knives': 'celestial',
  'puppeteer': 'terrestrial',
  'architect': 'terrestrial',
  'wounds': 'celestial',
  'foxbinder': 'terrestrial',
  'venoms': 'terrestrial',
  'dice': 'celestial',
  'godAdmiral': 'terrestrial',
  'torchbearer': 'terrestrial',
  'reaver': 'celestial',
  'masks': 'celestial',
  'mysteries': 'celestial',
  'bleakWarden': 'celestial',
}

exaltedthird.abilityExalts = [
  'solar',
  'sidereal',
  'abyssal',
  'infernal'
];

exaltedthird.abilityExigents = [
  'janest',
  'knives',
  'bleakWarden',
  'mysteries'
];

exaltedthird.allExcellencyExigents = [
  'dice',
  'reaver',
  'masks',
  'bleakWarden',
]

exaltedthird.npcpools = {
  command: 'Ex3.Command',
  grapple: 'Ex3.GrappleControl',
  joinbattle: 'Ex3.JoinBattle',
  movement: 'Ex3.Movement',
  resistance: 'Ex3.Resistance',
  readintentions: 'Ex3.ReadIntentions',
  social: 'Ex3.Social',
  sorcery: 'Ex3.Sorcery',
};

exaltedthird.charmabilities = {
  offensive: 'Ex3.Offensive',
  defensive: 'Ex3.Defensive',
  social: 'Ex3.Social',
  mobility: 'Ex3.Mobility',
  strength: 'Ex3.Strength',
  dexterity: 'Ex3.Dexterity',
  stamina: 'Ex3.Stamina',
  charisma: 'Ex3.Charisma',
  manipulation: 'Ex3.Manipulation',
  appearance: 'Ex3.Appearance',
  perception: 'Ex3.Perception',
  intelligence: 'Ex3.Intelligence',
  wits: 'Ex3.Wits',
  archery: 'Ex3.Archery',
  athletics: 'Ex3.Athletics',
  awareness: 'Ex3.Awareness',
  battles: 'Ex3.Battles',
  brawl: 'Ex3.Brawl',
  bureaucracy: 'Ex3.Bureaucracy',
  craft: 'Ex3.Craft',
  dodge: 'Ex3.Dodge',
  endings: 'Ex3.Endings',
  integrity: 'Ex3.Integrity',
  investigation: 'Ex3.Investigation',
  journeys: 'Ex3.Journeys',
  larceny: 'Ex3.Larceny',
  linguistics: 'Ex3.Linguistics',
  lore: 'Ex3.Lore',
  martialarts: 'Ex3.MartialArts',
  medicine: 'Ex3.Medicine',
  melee: 'Ex3.Melee',
  occult: 'Ex3.Occult',
  performance: 'Ex3.Performance',
  presence: 'Ex3.Presence',
  resistance: 'Ex3.Resistance',
  ride: 'Ex3.Ride',
  sail: 'Ex3.Sail',
  secrets: 'Ex3.Secrets',
  serenity: 'Ex3.Serenity',
  socialize: 'Ex3.Socialize',
  stealth: 'Ex3.Stealth',
  survival: 'Ex3.Survival',
  thrown: 'Ex3.Thrown',
  war: 'Ex3.War',
  evocation: 'Ex3.Evocation',
  other: 'Ex3.Other',
  universal: 'Ex3.Universal',
};

exaltedthird.siderealMaidenCharms = {
  archery: 'battles',
  athletics: 'endings',
  awareness: 'endings',
  brawl: 'battles',
  bureaucracy: 'endings',
  craft: 'serenity',
  dodge: 'serenity',
  integrity: 'endings',
  investigation: 'secrets',
  larceny: 'secrets',
  linguistics: 'serenity',
  lore: 'secrets',
  medicine: 'endings',
  melee: 'battles',
  occult: 'secrets',
  performance: 'serenity',
  presence: 'battles',
  resistance: 'journeys',
  ride: 'journeys',
  sail: 'journeys',
  socialize: 'serenity',
  stealth: 'secrets',
  survival: 'journeys',
  thrown: 'journeys',
  war: 'battles',
  battles: 'battles',
  journeys: 'journeys',
  secrets: 'secrets',
  serenity: 'serenity',
  endings: 'endings',
}

exaltedthird.charmAbilitiesSectioned = {
  abilities: {
    label: "Ex3.Abilities",
    entries: {
      archery: 'Ex3.Archery',
      athletics: 'Ex3.Athletics',
      awareness: 'Ex3.Awareness',
      brawl: 'Ex3.Brawl',
      bureaucracy: 'Ex3.Bureaucracy',
      craft: 'Ex3.Craft',
      dodge: 'Ex3.Dodge',
      integrity: 'Ex3.Integrity',
      investigation: 'Ex3.Investigation',
      larceny: 'Ex3.Larceny',
      linguistics: 'Ex3.Linguistics',
      lore: 'Ex3.Lore',
      martialarts: 'Ex3.MartialArts',
      medicine: 'Ex3.Medicine',
      melee: 'Ex3.Melee',
      occult: 'Ex3.Occult',
      performance: 'Ex3.Performance',
      presence: 'Ex3.Presence',
      resistance: 'Ex3.Resistance',
      ride: 'Ex3.Ride',
      sail: 'Ex3.Sail',
      socialize: 'Ex3.Socialize',
      stealth: 'Ex3.Stealth',
      survival: 'Ex3.Survival',
      thrown: 'Ex3.Thrown',
      war: 'Ex3.War',
    },
  },
  attributes: {
    label: "Ex3.Attributes",
    entries: {
      strength: 'Ex3.Strength',
      dexterity: 'Ex3.Dexterity',
      stamina: 'Ex3.Stamina',
      charisma: 'Ex3.Charisma',
      manipulation: 'Ex3.Manipulation',
      appearance: 'Ex3.Appearance',
      perception: 'Ex3.Perception',
      intelligence: 'Ex3.Intelligence',
      wits: 'Ex3.Wits',
    },
  },
  maidens: {
    label: "Ex3.Maidens",
    entries: {
      journeys: 'Ex3.Journeys',
      serenity: 'Ex3.Serenity',
      battles: 'Ex3.Battles',
      secrets: 'Ex3.Secrets',
      endings: 'Ex3.Endings',
    },
  },
  npc: {
    label: "Ex3.NPC",
    entries: {
      offensive: 'Ex3.Offensive',
      defensive: 'Ex3.Defensive',
      mobility: 'Ex3.Mobility',
      social: 'Ex3.Social',
    },
  },
  other: {
    label: "Ex3.Other",
    entries: {
      evocation: 'Ex3.Evocation',
      universal: 'Ex3.Universal',
      other: 'Ex3.Other',
    },
  },
  custom: {
    label: "Ex3.Custom",
    entries: {},
  }
};

exaltedthird.circles = {
  terrestrial: 'Ex3.Terrestrial',
  celestial: 'Ex3.Celestial',
  solar: 'Ex3.Solar',
  ivory: 'Ex3.Ivory',
  shadow: 'Ex3.Shadow',
  void: 'Ex3.Void',
};

exaltedthird.meritTypes = {
  flaw: "Ex3.Flaw",
  story: "Ex3.Story",
  innate: "Ex3.Innate",
  purchased: "Ex3.Purchased",
  sorcery: "Ex3.Sorcery",
  thaumaturgy: "Ex3.Thaumaturgy",
};

exaltedthird.weightTypes = {
  light: "Ex3.Light",
  medium: "Ex3.Medium",
  heavy: "Ex3.Heavy",
  other: "Ex3.Other",
};

exaltedthird.itemTypes = {
  item: "Ex3.Item",
  artifact: "Ex3.Artifact",
  hearthstone: "Ex3.Hearthstone",
  warstrider: "Ex3.Warstrider",
};

exaltedthird.martialArtsArmorAllowances = {
  'none': "Ex3.None",
  'light': "Ex3.Light",
  'medium': "Ex3.Medium",
  'heavy': "Ex3.Heavy",
  '': "Ex3.NotSet",
};

exaltedthird.exaltMotePools = {
  personal: {
    base: {
      default: 11,
      solar: 10,
      abyssal: 10,
      infernal: 10,
      lunar: 15,
      getimian: 15,
      sovereign: 4,
      sidereal: 9,
      liminal: 10,
      unbound: 50,
      other: 0,
    },
    essenceLevelMultiplier: {
      default: 1,
      solar: 3,
      abyssal: 3,
      infernal: 3,
      celestialExigent: 2,
      alchemical: 2,
      liminal: 3,
      sidereal: 2,
      unbound: 10,
      other: 0,
    }
  },
  peripheral: {
    base: {
      default: 23,
      solar: 26,
      abyssal: 26,
      infernal: 26,
      lunar: 34,
      celestialExigent: 27,
      hearteater: 27,
      umbral: 27,
      alchemical: 27,
      getimian: 25,
      sovereign: 30,
      sidereal: 25,
      other: 0,
      unbound: 0,
      mortal: 0,
    },
    // Base 4
    essenceLevelMultiplier: {
      default: 4,
      solar: 7,
      abyssal: 7,
      infernal: 7,
      celestialExigent: 6,
      hearteater: 6,
      umbral: 6,
      alchemical: 6,
      getimian: 6,
      sidereal: 6,
      other: 0,
      unbound: 0,
      mortal: 0,
    }
  }
}

exaltedthird.languages = {
  "lowrealm": "Low Realm",
  "highrealm": "High Realm",
  "oldrealm": "Old Realm",
  "dragontongue": "Dragontongue",
  "riverspeak": "Riverspeak",
  "skytongue": "Skytongue",
  "flametongue": "Flametongue",
  "foresttongue": "Foresttongue",
  "seatongue": "Seatongue",
  "guildcant": "Guild Cant",
  "localtongue": "Local Tongue",
};

exaltedthird.resonance = {
  "adamant": "Adamant",
  "orichalcum": "Orichalcum",
  "moonsilver": "Moonsilver",
  "starmetal": "Starmetal",
  "soulsteel": "Soulsteel",
  "blackjade": "Black Jade",
  "bluejade": "Blue Jade",
  "greenjade": "Green Jade",
  "redjade": "Red Jade",
  "whitejade": "White Jade",
};

exaltedthird.dissonance = {
  "adamant": "Adamant",
  "orichalcum": "Orichalcum",
  "moonsilver": "Moonsilver",
  "starmetal": "Starmetal",
  "soulsteel": "Soulsteel",
  "blackjade": "Black Jade",
  "bluejade": "Blue Jade",
  "greenjade": "Green Jade",
  "redjade": "Red Jade",
  "whitejade": "White Jade",
};

exaltedthird.classifications = {
  "creatureofdarkness": "Creature of Darkness",
  "demon": "Demon",
  "enemyoffate": "Enemy of Fate",
  "fae": "Fae",
  "gremlin": "Gremlin",
  "ghost": "Ghost",
  "mortal": "Mortal",
  "spirit": "Spirit",
  "undead": "Undead",
};

exaltedthird.weapons = {
  "axes": "Axes",
  "batons": "Batons",
  "bows": "Bows",
  "cestus": "Cestus",
  "chakrams": "Chakrams",
  "choppingswords": "Chopping Swords",
  "crossbows": "Crossbows",
  "dualswords": "Dual Swords",
  "flame": "Flame Weapons",
  "fightingchains": "Fighting Chains",
  "garrotes": "Garrotes",
  "greatswords": "Greatswords",
  "handneedles": "Hand-Needles",
  "hookswords": "Hook Swords",
  "improvised": "Improvised Weapons",
  "ironboots": "Iron Boots",
  "kamas": "Kamas",
  "khatars": "Khatars",
  "kiais": "Kiais",
  "knives": "Knives",
  "kusarigamas": "Kusarigamas",
  "melee": "Melee Weapons",
  "meteorhammers": "Meteor Hammers",
  "nunchakus": "Nunchakus",
  "pairedswords": "Paired Swords",
  "ropedarts": "Rope Darts",
  "sais": "Sais",
  "scythes": "Scythes",
  "sevenectionstaffs": "Seven-Section Staffs",
  "shortswords": "Short Swords",
  "straightswords": "Straight Swords",
  "spears": "Spears",
  "staffs": "Staffs",
  "slashingswords": "Slashing Swords",
  "tetsubos": "Tetsubos",
  "tigerclaws": "Tiger Claws",
  "unarmed": "Unarmed",
  "warfans": "War Fans",
  "windandfirewheels": "Wind-and-Fire Wheels",
  "whips": "Whips"
};

exaltedthird.weapontags = {
  "aggravated": "Aggravated",
  "archery": "Archery",
  "artifact": "Artifact",
  "balanced": "Balanced",
  "bashing": "Bashing",
  "binding": "Binding",
  "bombard": "Bombard",
  "brawl": "Brawl",
  "chopping": "Chopping",
  "concealable": "Concealable",
  "crossbow": "Crossbow",
  "cutting": "Cutting",
  "disarming": "Disarming",
  "extreme": "Extreme Range",
  "flame": "Flame",
  "flexible": "Flexible",
  "improvised": "Improvised",
  "grappling": "Grappling",
  "lance": "Lance",
  "lethal": "Lethal",
  "long": "Long Range",
  "magicdamage": "Magic Damage",
  "martialarts": "Martial Arts",
  "medium": "Medium Range",
  "melee": "Melee",
  "mounted": "Mounted",
  "natural": "Natural",
  "onehande": "One-Handed",
  "piercing": "Piercing",
  "poisonable": "Poisonable",
  "powerful": "Powerful",
  "reaching": "Reaching",
  "shield": "Shield",
  "short": "Short Range",
  "slow": "Slow",
  "siege": "Siege",
  "smashing": "Smashing",
  "special": "Special",
  "subtle": "Subtle",
  "thrown": "Thrown",
  "twohanded": "Two-Handed",
  "unblockable": "Unblockable",
  "undodgeable": "Undodgeable",
  "worn": "Worn",
};

exaltedthird.armortags = {
  "artifact": "Artifact",
  "buoyant": "Buoyant",
  "concealable": "Concealable",
  "silent": "Silent",
  "special": "Special",
};

exaltedthird.martialarts = [
  "Snake Style",
  "Tiger Style",
  "Single Point Shining Into the Void Style",
  "White Reaper Style",
  "Ebon Shadow Style",
  "Crane Style",
  "Silver-Voiced Nightingale Style",
  "Righteous Devil Style",
  "Black Claw Style",
  "Dreaming Pearl Courtesan Style",
  "Steel Devil Style",
  "Air Dragon Style",
  "Earth Dragon Style",
  "Fire Dragon Style",
  "Water Dragon Style",
  "Wood Dragon Style",
  "Golden Janissary Style",
  "Mantis Style",
  "White Veil Style",
  "Centipede Style",
  "Falcon Style",
  "Laughing Monster Style",
  "Swaying Grass Style",
  "Throne Shadow Style",
  "Violet Bier of Sorrows Style",
  "Hungry Ghost Style",
];

exaltedthird.castesPerExalt = {
  "solar": {
    "dawn": ["archery", "awareness", "brawl", "martialarts", "dodge", "melee", "resistance", "thrown", "war"],
    "zenith": ["athletics", "integrity", "performance", "lore", "presence", "resistance", "survival", "war"],
    "twilight": ["bureaucracy", "craft", "integrity", "investigation", "linguistics", "lore", "medicine", "occult"],
    "night": ["athletics", "awareness", "dodge", "investigation", "larceny", "ride", "stealth", "socialize"],
    "eclipse": ["bureaucracy", "larceny", "linguistics", "occult", "presence", "ride", "sail", "socialize"]
  },
  "dragonblooded": {
    "air": ["linguistics", "lore", "occult", "stealth", "thrown"],
    "earth": ["awareness", "craft", "integrity", "resistance", "war"],
    "fire": ["athletics", "dodge", "melee", "presence", "socialize"],
    "water": ["brawl", "martialarts", "bureaucracy", "investigation", "larceny", "sail"],
    "wood": ["archery", "medicine", "performance", "ride", "survival"]
  },
  "lunar": {
    "fullmoon": ["dexterity", "stamina", "strength"],
    "changingmoon": ["appearance", "charisma", "manipulation"],
    "nomoon": ["intelligence", "perception", "wits"]
  },
  "sidereal": {
    "journeys": ["resistance", "ride", "sail", "survival", "thrown", "martialarts"],
    "serenity": ["craft", "dodge", "linguistics", "performance", "socialize", "martialarts"],
    "battles": ["archery", "brawl", "melee", "presence", "war", "martialarts"],
    "secrets": ["investigation", "larceny", "lore", "occult", "stealth", "martialarts"],
    "endings": ["athletics", "awareness", "bureaucracy", "integrity", "medicine", "martialarts"]
  },
  "alchemical": {
    "orichalcum": ["charisma", "intelligence", "strength"],
    "moonsilver": ["appearance", "dexterity", "wits"],
    "jade": ["charisma", "stamina", "wits"],
    "starmetal": ["dexterity", "intelligence", "manipulation"],
    "soulsteel": ["manipulation", "perception", "stamina"],
    "adamant": ["appearance", "perception", "strength"]
  },
  "abyssal": {
    "dusk": ["archery", "athletics", "brawl", "melee", "resistance", "ride", "thrown", "war"],
    "midnight": ["integrity", "larceny", "linguistics", "lore", "performance", "presence", "resistance", "survival"],
    "daybreak": ["awareness", "bureaucracy", "craft", "investigation", "lore", "medicine", "occult", "sail"],
    "day": ["athletics", "awareness", "investigation", "dodge", "larceny", "socialize", "stealth", "survival"],
    "moonshadow": ["bureaucracy", "integrity", "linguistics", "occult", "presence", "ride", "sail", "socialize"]
  },
  "infernal": {
    'azimuth': ['archery', 'athletics', 'awareness', 'brawl', 'melee', 'resistance', 'thrown', 'war'],
    'ascendant': ['integrity', 'lore', 'medicine', 'occult', 'performance', 'presence', 'resistance', 'survival'],
    'horizon': ['bureaucracy', 'craft', 'investigation', 'linguistics', 'lore', 'medicine', 'occult', 'war'],
    'nadir': ['athletics', 'awareness', 'dodge', 'integrity', 'larceny', 'ride', 'sail', 'stealth'],
    'penumbra': ['bureaucracy', 'investigation', 'larceny', 'linguistics', 'performance', 'presence', 'stealth', 'socialize']
  },
  "other": {
    "janest": ["athletics", "awareness", "presence", "resistance", "survival"],
    "strawmaiden": ["athletics", "awareness", "presence", "resistance", "survival"],
    "knives": ["craft", "medicine", "melee", "survival", "thrown"],
    "sovereign": ["craft", "integrity", "performance", "socialize", "war"],
    "puppeteer": ["craft", "larceny", "performance"]
  }
}


exaltedthird.casteabilitiesmap = {
  'dawn': [
    'archery', 'awareness', 'brawl', 'martialarts', 'dodge', 'melee', 'resistance', 'thrown', 'war'
  ],
  'zenith': [
    'athletics', 'integrity', 'performance', 'lore', 'presence', 'resistance', 'survival', 'war',
  ],
  'twilight': [
    'bureaucracy', 'craft', 'integrity', 'investigation', 'linguistics', 'lore', 'medicine', 'occult'
  ],
  'night': [
    'athletics', 'awareness', 'dodge', 'investigation', 'larceny', 'ride', 'stealth', 'socialize'
  ],
  'eclipse': [
    'bureaucracy', 'larceny', 'linguistics', 'occult', 'presence', 'ride', 'sail', 'socialize'
  ],
  'air': [
    'linguistics', 'lore', 'occult', 'stealth', 'thrown'
  ],
  'earth': [
    'awareness', 'craft', 'integrity', 'resistance', 'war'
  ],
  'fire': [
    'athletics', 'dodge', 'melee', 'presence', 'socialize'
  ],
  'water': [
    'brawl', 'martialarts', 'bureaucracy', 'investigation', 'larceny', 'sail'
  ],
  'wood': [
    'archery', 'medicine', 'performance', 'ride', 'survival'
  ],
  'fullmoon': [
    'dexterity', 'stamina', 'strength'
  ],
  'changingmoon': [
    'appearance', 'charisma', 'manipulation'
  ],
  'nomoon': [
    'intelligence', 'perception', 'wits'
  ],
  'journeys': [
    'resistance', 'ride', 'sail', 'survival', 'thrown', 'martialarts'
  ],
  'serenity': [
    'craft', 'dodge', 'linguistics', 'performance', 'socialize', 'martialarts'
  ],
  'battles': [
    'archery', 'brawl', 'melee', 'presence', 'war', 'martialarts'
  ],
  'secrets': [
    'investigation', 'larceny', 'lore', 'occult', 'stealth', 'martialarts'
  ],
  'endings': [
    'athletics', 'awareness', 'bureaucracy', 'integrity', 'medicine', 'martialarts'
  ],
  'janest': [
    'athletics', 'awareness', 'presence', 'resistance', 'survival'
  ],
  'strawmaiden': [
    'athletics', 'awareness', 'presence', 'resistance', 'survival'
  ],
  'knives': [
    'craft', 'medicine', 'melee', 'survival', 'thrown'
  ],
  'sovereign': [
    'craft', 'integrity', 'performance', 'socialize', 'war'
  ],
  'puppeteer': [
    'craft', 'larceny', 'performance'
  ],
  'dusk': [
    'archery', 'athletics', 'brawl', 'melee', 'resistance', 'ride', 'thrown', 'war',
  ],
  'midnight': [
    'integrity', 'larceny', 'linguistics', 'lore', 'performance', 'presence', 'resistance', 'survival',
  ],
  'daybreak': [
    'awareness', 'bureaucracy', 'craft', 'investigation', 'lore', 'medicine', 'occult', 'sail'
  ],
  'day': [
    'athletics', 'awareness', 'investigation', 'dodge', 'larceny', 'socialize', 'stealth', 'survival',
  ],
  'moonshadow': [
    'bureaucracy', 'integrity', 'linguistics', 'occult', 'presence', 'ride', 'sail', 'socialize'
  ],
  'orichalcum': [
    'charisma', 'intelligence', 'strength'
  ],
  'moonsilver': [
    'appearance', 'dexterity', 'wits'
  ],
  'jade': [
    'charisma', 'stamina', 'wits'
  ],
  'starmetal': [
    'dexterity', 'intelligence', 'manipulation'
  ],
  'soulsteel': [
    'manipulation', 'perception', 'stamina'
  ],
  'adamant': [
    'appearance', 'perception', 'strength'
  ],
  'foxbinder': [
    'dodge', 'integrity', 'investigation'
  ],
  'godAdmiral': [
    'appearance', 'charisma', 'perception', 'strength'
  ],
  'venoms': ['intelligence', 'stamina', 'manipulation', 'perception'],
  'torchbearer': [
    'awareness', 'integrity', 'linguistics', 'lore', 'resistance'
  ],
  'bleakWarden': ['occult', 'presence', 'stealth'],
  'mysteries': ['investigation', 'lore', 'occult', 'socialize', 'stealth'],
  'reaver': ['athletics', 'sail', 'war'],
  'dice': ['dodge', 'larceny', 'socialize'],
  'azimuth': ['archery', 'athletics', 'awareness', 'brawl', 'melee', 'resistance', 'thrown', 'war'],
  'ascendant': ['integrity', 'lore', 'medicine', 'occult', 'performance', 'presence', 'resistance', 'survival'],
  'horizon': ['bureaucracy', 'craft', 'investigation', 'linguistics', 'lore', 'medicine', 'occult', 'war'],
  'nadir': ['athletics', 'awareness', 'dodge', 'integrity', 'larceny', 'ride', 'sail', 'stealth'],
  'penumbra': ['bureaucracy', 'investigation', 'larceny', 'linguistics', 'performance', 'presence', 'stealth', 'socialize'],
  'banshee': ['archery', 'athletics', 'dodge', 'investigation', 'larceny', 'performance', 'stealth', 'thrown'],
  'ghoul': ['brawl', 'craft', 'melee', 'resistance', 'ride', 'sail', 'survival', 'war'],
  'lich': ['bureaucracy', 'craft', 'integrity', 'investigation', 'linguistics', 'lore', 'medicine', 'occult'],
  'wight': ['bureaucracy', 'integrity', 'linguistics', 'lore', 'performance', 'presence', 'socialize', 'war'],
  'wraith': ['awareness', 'brawl', 'larceny', 'melee', 'occult', 'sail', 'stealth', 'survival'],
  'blood': ['appearance', 'manipulation', 'stamina'],
  'breath': ['dexterity', 'perception', 'wits'],
  'flesh': ['charisma', 'stamina', 'strength'],
  'marrow': ['intelligence', 'manipulation', 'wits'],
  'soil': ['intelligence', 'perception', 'strength'],
};

exaltedthird.maidenabilities = {
  'journeys': [
    'resistance', 'ride', 'sail', 'survival', 'thrown', 'journeys'
  ],
  'serenity': [
    'craft', 'dodge', 'linguistics', 'performance', 'socialize', 'serenity'
  ],
  'battles': [
    'archery', 'brawl', 'melee', 'presence', 'war', 'battles'
  ],
  'secrets': [
    'investigation', 'larceny', 'lore', 'occult', 'stealth', 'secrets'
  ],
  'endings': [
    'athletics', 'awareness', 'bureaucracy', 'integrity', 'medicine', 'endings'
  ],
}

exaltedthird.statusEffects = [
  {
    img: 'systems/exaltedthird/assets/icons/targeting.svg',
    id: 'aiming',
    name: 'Ex3.Aiming',
    description: '<p>Character is aiming, can make ranged attacked beyond short range.  Aiming again or at short range gives +3 dice to attack rolls.</p>',
    tooltip: '<p>Character is aiming, can make ranged attacked beyond short range.  Aiming again or at short range gives +3 dice to attack rolls.</p>',
  },
  {
    img: 'icons/svg/falling.svg',
    id: 'prone',
    name: 'Ex3.Prone',
    description: '<p>Character suffers a -3 penalty to attack rolls, -1 to Parry, and -2 to Evasion</p>',
    tooltip: '<p>Character suffers a -3 penalty to attack rolls, -1 to Parry, and -2 to Evasion</p>',
  },
  {
    img: 'icons/svg/ruins.svg',
    id: 'lightcover',
    name: 'Ex3.LightCover',
    description: "<p>Character is behind light cover, Character adds +1 to Defense</p>",
    tooltip: "<p>Character is behind light cover, Character adds +1 to Defense</p>"
  },
  {
    img: 'icons/svg/castle.svg',
    id: 'heavycover',
    name: 'Ex3.HeavyCover',
    description: "<p>Character is behind heavy cover, +2 to Defense</p>",
    tooltip: "<p>Character is behind heavy cover, +2 to Defense</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/brick-wall.svg',
    id: 'fullcover',
    name: 'Ex3.FullCover',
    description: "<p>Character cannot be targeted, if a opponent has an ability to target her anyway add +3 to Defense</p>",
    tooltip: "<p>Character cannot be targeted, if a opponent has an ability to target her anyway add +3 to Defense</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/grab.svg',
    id: 'grappled',
    name: 'Ex3.Grappled',
    description: "<p>Character is grapped by an opponent, -2 to Defense and -1 die to attack rolls</p>",
    tooltip: "<p>Character is grapped by an opponent, -2 to Defense and -1 die to attack rolls</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/shaking-hands.svg',
    id: 'grappling',
    name: 'Ex3.Grappling',
    description: "<p>Character has initiated a grapple, -2 to Defense</p>",
    tooltip: "<p>Character has initiated a grapple, -2 to Defense</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/drop-weapon.svg',
    id: 'disarmed',
    name: 'Ex3.Disarmed',
    tooltip: "<p>Character has dropped or lost her weapon.</p>",
  },
  {
    img: 'icons/svg/shield.svg',
    id: 'fulldefense',
    name: 'Ex3.FullDefense',
    description: "<p>Character has taken the Full Defense action, +2 to Defense</p>",
    tooltip: "<p>Character has taken the Full Defense action, +2 to Defense</p>",
  },
  {
    img: 'icons/svg/daze.svg',
    id: 'surprised',
    name: 'Ex3.Surprised',
    description: "<p>Characer is aware of potential attacks but doesn't know the location of them, -2 Defense</p>",
    tooltip: "<p>Characer is aware of potential attacks but doesn't know the location of them, -2 Defense</p>",
  },
  {
    img: 'icons/svg/blood.svg',
    id: 'bleeding',
    name: 'EFFECT.StatusBleeding',
    description: "Take 1L damage each minute until healed.",
    tooltip: "Take 1L damage each minute until healed.",
  },
  {
    img: 'icons/svg/poison.svg',
    id: 'poisoned',
    name: 'EFFECT.StatusPoison',
    tooltip: "Poisoned, different poisons have different effects.",
  },
  {
    img: 'icons/svg/fire.svg',
    id: 'burning',
    name: 'EFFECT.StatusBurning',
    tooltip: "On fire.",
  },
  {
    img: 'icons/svg/invisible.svg',
    id: 'dematerialized',
    name: 'Ex3.Dematerialized',
    description: "<p>Character is dematerialized, cannot be attacked without special techniques or magic.</p>",
    tooltip: "<p>Character is dematerialized, cannot be attacked without special techniques or magic.</p>",
  },
  {
    img: 'icons/svg/blind.svg',
    id: 'blind',
    name: 'EFFECT.StatusBlind',
    description: "<p>Character is blinded, -3 Dice to all rolls</p>",
    tooltip: "<p>Character is blinded, -3 Dice to all rolls</p>",
  },
  {
    img: 'icons/svg/paralysis.svg',
    id: 'paralyzed',
    name: 'Ex3.Paralyzed',
    tooltip: "<p>Character cannot move</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/cobweb.svg',
    id: 'entangled',
    name: 'Ex3.Entangled',
    description: "<p>Character is entangled, +1 Mobility Penalty.</p>",
    tooltip: "<p>Character is entangled, +1 Mobility Penalty.</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/hidden.svg',
    id: 'hidden',
    name: 'Ex3.Hidden',
    tooltip: "<p>Character is hidden</p>",
  },
  {
    img: 'icons/svg/angel.svg',
    id: 'flyingPenalty',
    name: 'Ex3.FlyingPenalty',
    tooltip: "<p>Characters that fly using the wings merit suffer a -3 penalty on dexterous/precision based actions (Including Attacks)</p>",
  },
  {
    img: 'systems/exaltedthird/assets/icons/screaming.svg',
    id: 'routing',
    name: 'Ex3.Routing',
    tooltip: "<p>A battlegroup is routing, can be subject to slaughter actions before the battlegroup fully disolves.</p>",
  },
  {
    img: 'icons/svg/skull.svg',
    id: 'incapacitated',
    name: 'Ex3.Incapacitated',
    tooltip: "<p>Character is unconscious or dying</p>",
  },
]

exaltedthird.siderealSigns = {
  journeys: {
    label: "Journeys",
    signs: {
      captain: "Ex3.Captain",
      gull: "Ex3.Gull",
      mast: "Ex3.Mast",
      messenger: "Ex3.Messenger",
      shipswheel: "Ex3.ShipsWheel",
    },
  },
  serenity: {
    label: "Serenity",
    signs: {
      ewer: "Ex3.Ewer",
      lovers: "Ex3.Lovers",
      musician: "Ex3.Musician",
      peacock: "Ex3.Peacock",
      pillar: "Ex3.Pillar",
    },
  },
  battles: {
    label: "Battles",
    signs: {
      banner: "Ex3.Banner",
      gauntlet: "Ex3.Gauntlet",
      quiver: "Ex3.Quiver",
      shield: "Ex3.Shield",
      spear: "Ex3.Spear",
    },
  },
  secrets: {
    label: "Secrets",
    signs: {
      guardians: "Ex3.Guardians",
      key: "Ex3.Key",
      mask: "Ex3.Mask",
      sorcerer: "Ex3.Sorcerer",
      treasuretrove: "Ex3.TreasureTrove",
    },
  },
  endings: {
    label: "Endings",
    signs: {
      corpse: "Ex3.Corpse",
      crow: "Ex3.Crow",
      haywain: "Ex3.Haywain",
      risingsmoke: "Ex3.RisingSmoke",
      sword: "Ex3.Sword",
    },
  },
  none: {
    label: "None",
    signs: {
      '': 'Ex3.None',
    }
  }
}

exaltedthird.oxBody = {
  'alchemical': {
    zero: {
      zero: 0,
      one: 0,
      two: 2,
      four: 0,
    },
    three: {
      zero: 0,
      one: 1,
      two: 1,
      four: 0,
    },
    five: {
      zero: 0,
      one: 1,
      two: 2,
      four: 0,
    },
    six: {
      zero: 0,
      one: 1,
      two: 3,
      four: 0,
    },
    nine: {
      zero: 0,
      one: 2,
      two: 2,
      four: 0,
    },
  },
  'solar': {
    zero: {
      zero: 0,
      one: 1,
      two: 1,
      four: 0,
    },
    three: {
      zero: 0,
      one: 1,
      two: 2,
      four: 0,
    },
    five: {
      zero: 1,
      one: 1,
      two: 1,
      four: 0,
    },
  },
  'abyssal': {
    zero: {
      zero: 0,
      one: 1,
      two: 1,
      four: 0,
    },
    three: {
      zero: 0,
      one: 1,
      two: 2,
      four: 0,
    },
    five: {
      zero: 1,
      one: 1,
      two: 1,
      four: 0,
    },
  },
  'lunar': {
    zero: {
      zero: 0,
      one: 0,
      two: 2,
      four: 0,
    },
    three: {
      zero: 0,
      one: 0,
      two: 2,
      four: 1,
    },
    five: {
      zero: 0,
      one: 0,
      two: 2,
      four: 2,
    },
  },
  'dragonblooded': {
    zero: {
      zero: 0,
      one: 0,
      two: 2,
      four: 0,
    },
    three: {
      zero: 0,
      one: 1,
      two: 1,
      four: 0,
    },
    five: {
      zero: 0,
      one: 1,
      two: 2,
      four: 0,
    },
  },
  'sidereal': {
    zero: {
      zero: 1,
      one: 0,
      two: 0,
      four: 0,
    },
    three: {
      zero: 1,
      one: 1,
      two: 0,
      four: 0,
    },
    five: {
      zero: 2,
      one: 0,
      two: 0,
      four: 0,
    },
  },
  'puppeteer': {
    zero: {
      zero: 0,
      one: 0,
      two: 2,
      four: 0,
    },
    three: {
      zero: 0,
      one: 1,
      two: 1,
      four: 0,
    },
    five: {
      zero: 0,
      one: 2,
      two: 0,
      four: 0,
    },
  },
  'architect': {
    zero: {
      zero: 0,
      one: 0,
      two: 2,
      four: 0,
    },
    three: {
      zero: 0,
      one: 0,
      two: 2,
      four: 1,
    },
    five: {
      zero: 0,
      one: 1,
      two: 2,
      four: 0,
    },
  },
  'sovereign': {
    zero: {
      zero: 0,
      one: 0,
      two: 1,
      four: 1,
    },
    three: {
      zero: 0,
      one: 0,
      two: 1,
      four: 2,
    },
    five: {
      zero: 0,
      one: 0,
      two: 1,
      four: 3,
    },
  },
};

exaltedthird.weaponStats = {
  light: {
    accuracy: 4,
    damage: 7,
    defense: 0,
    overwhelming: 1,
    attunement: 5,
  },
  medium: {
    accuracy: 2,
    damage: 9,
    defense: 1,
    overwhelming: 1,
    attunement: 5,
  },
  heavy: {
    accuracy: 0,
    damage: 11,
    defense: -1,
    overwhelming: 1,
    attunement: 5,
  },
  siege: {
    accuracy: -3,
    damage: 15,
    defense: 0,
    overwhelming: 3,
    attunement: 5,
  },
};
exaltedthird.artifactWeaponStats = {
  light: {
    accuracy: 5,
    damage: 10,
    defense: 0,
    overwhelming: 3,
    attunement: 5,
  },
  medium: {
    accuracy: 3,
    damage: 12,
    defense: 1,
    overwhelming: 4,
    attunement: 5,
  },
  heavy: {
    accuracy: 1,
    damage: 14,
    defense: 0,
    overwhelming: 5,
    attunement: 5,
  },
  siege: {
    accuracy: -2,
    damage: 20,
    defense: 0,
    overwhelming: 5,
    attunement: 5,
  },
};

exaltedthird.armorStats = {
  light: {
    attunement: 0,
    soak: 3,
    hardness: 0,
    penalty: 0,
  },
  medium: {
    attunement: 0,
    soak: 5,
    hardness: 0,
    penalty: 1,
  },
  heavy: {
    attunement: 0,
    soak: 7,
    hardness: 0,
    penalty: 2,
  },
};
exaltedthird.artifactArmorStats = {
  light: {
    attunement: 4,
    soak: 5,
    hardness: 4,
    penalty: 0,
  },
  medium: {
    attunement: 5,
    soak: 8,
    hardness: 7,
    penalty: 1,
  },
  heavy: {
    attunement: 6,
    soak: 11,
    hardness: 10,
    penalty: 2,
  },
};

exaltedthird.maidens = [
  "journeys",
  "serenity",
  "battles",
  "secrets",
  "endings"
];

exaltedthird.booleanTriggers = [
  'rollTwice',
  'rollTwiceLowest',
  'excludeOnes',
  'triggerNinesAndTens',
  'triggerOnesAndTwos',
  'doubleThresholdSuccesses',
  'rollTwice-damage',
  'rollTwiceLowest-damage',
  'triggerNinesAndTens-damage',
  'triggerOnesAndTwos-damage',
  'threshholdToDamage',
  'doubleRolledDamage',
  'doublePreRolledDamage',
  'doubleThresholdSuccesses-damage',
  'rerollFailed-damage',
  'resetInit',
  'attackDealsDamage',
  'gainInitiative',
  'stuntToDamage',
  'halfPostSoakDamage',
  'rollAccuracyOnce',
  'ignoreLegendarySize',
  'smaEnlightenment',
  'targetIsCrashed',
  'targetTakenTurn',
  'rollSucceeded',
  'decisiveAttackSucceeded',
  'gambitSucceeded',
  'crashedTheTarget',
  'incapacitatedTarget',
  'noTriggersActivated',
  'doubleSuccesses',
  'rerollFailed',
  'attackUnblockable',
  'attackUndodgeable',
  'attackClash',
  'targetIsBattlegroup',
  'isControlSpell',
  'devilBodyActive',
  'rollBotch',
];

exaltedthird.triggerBonusTypes = {
  none: {
    label: "Ex3.None",
    bonuses: {
      "": "Ex3.None",
    }
  },
  diceRoll: {
    label: "Ex3.DiceRoll",
    bonuses: {
      diceModifier: "Ex3.DiceModifier",
      nonCharmDiceModifier: "Ex3.NonCharmDice",
      successModifier: "Ex3.SuccessModifier",
      nonCharmSuccessModifier: "Ex3.NonCharmSuccesses",
      penaltyModifier: "Ex3.PenaltyModifier",
      ignorePenalties: "Ex3.IgnorePenalties",
      doubleSuccess: "Ex3.DoubleSuccess",
      decreaseTargetNumber: "Ex3.DecreaseTargetNumber",
      rerollNumber: "Ex3.RerollNumberDice",
      rerollNumberDescending: "Ex3.RerollNumberDiceDescending",
      diceToSuccesses: "Ex3.DicetoSuccesses",
      reduceDifficulty: "Ex3.ReduceDifficulty",
      goalNumber: "Ex3.GoalNumber",
      rerollDieFace: "Ex3.RerollDieFace",
      rollTwice: "Ex3.RollTwiceKeepHighest",
      rollTwiceLowest: "Ex3.RollTwiceKeepLowest",
      excludeOnes: "Ex3.ExcludeOnesFromRerolls",
      rerollFailed: "Ex3.RerollFailed",
      triggerOnTens: "Ex3.TriggerTens",
      triggerNinesAndTens: "Ex3.TriggerNines&Tens",
      triggerTensCap: "Ex3.TriggerTensCap",
      triggerOnOnes: "Ex3.TriggerOnOnes",
      triggerOnesAndTwos: "Ex3.TriggerOnes&Twos",
      triggerOnesCap: "Ex3.TriggerOnesCap",
      fullExcellency: "Ex3.FullExcellency",
      doubleSuccesses: "Ex3.DoubleSuccesses",
      doubleThresholdSuccesses: "Ex3.DoubleThresholdSuccesses",
      specificDieFaceEffect: "Ex3.SpecificDieFaceEffect",
      opposedDieFaceEffect: "Ex3.OpposedDieFaceEffect",
      intervals: "Ex3.Intervals",
    },
  },
  attack: {
    label: "Ex3.Attack",
    bonuses: {
      attackUnblockable: "Ex3.AttackUnblockable",
      attackUndodgeable: "Ex3.AttackUndodgeable",
      attackClash: "Ex3.AttackClash",
      setRange: "Ex3.SetRange",
      ignoreLegendarySize: "Ex3.IgnoreLegendarySize",
      rollAccuracyOnce: "Ex3.RollAccuracyOnce",
    }
  },
  damage: {
    label: "Ex3.AttackDamage",
    bonuses: {
      damageDice: "Ex3.DamageDiceModifier",
      damageSuccessModifier: "Ex3.DamageSuccessModifier",
      'doubleSuccess-damage': "Ex3.DamageDoubleSuccess",
      'diceToSuccesses-damage': "Ex3.DamageDicetoSuccesses",
      'decreaseTargetNumber-damage': "Ex3.DamageDecreaseTargetNumber",
      'rerollDieFace-damage': "Ex3.DamageRerollDieFace",
      'rerollNumber-damage': "Ex3.DamageRerollNumberDice",
      'rerollNumberDescending-damage': "Ex3.DamageRerollNumberDiceDescending",
      cappedThreshholdToDamage: "Ex3.CappedThreshholdToDamage",
      'rollTwice-damage': "Ex3.DamageRollTwiceKeepHighest",
      'rollTwiceLowest-damage': "Ex3.DamageRollTwiceKeepLowest",
      'excludeOnes-damage': "Ex3.DamageExcludeOnesFromRerolls",
      'rerollFailed-damage': "Ex3.DamageRerollFailed",
      'triggerOnTens-damage': "Ex3.DamageTriggerTens",
      'triggerTensCap-damage': "Ex3.DamageTriggerTensCap",
      'triggerNinesAndTens-damage': "Ex3.DamageTriggerNines&Tens",
      'triggerOnOnes-damage': "Ex3.DamageTriggerOnes",
      'triggerOnesCap-damage': "Ex3.DamageTriggerOnesCap",
      'triggerOnesAndTwos-damage': "Ex3.DamageTriggerOnes&Twos",
      threshholdToDamage: "Ex3.ThreshholdToDamage",
      doubleRolledDamage: "Ex3.DoubleRolledDamage",
      doublePreRolledDamage: "Ex3.DoublePreRolledDamage",
      'specificDieFaceEffect-damage': "Ex3.SpecificDieFaceEffectDamage",
      'doubleThresholdSuccesses-damage': "Ex3.DoubleThresholdSuccessesDamage",
      crashBonus: "Ex3.CrashBonus",
      resetInit: "Ex3.ResetInitiative",
      ignoreSoak: "Ex3.IgnoreSoak",
      ignoreHardness: "Ex3.IgnoreHardness",
      overwhelming: "Ex3.Overwhelming",
      postSoakDamage: "Ex3.PostSoakDamage",
      reduceGambitDifficulty: "Ex3.ReduceGambitDifficulty",
      reduceGambitCost: "Ex3.ReduceGambitCost",
      setDamageType: "Ex3.SetDamageType",
      gainInitiative: "Ex3.GainInitiativeAttack",
      modifyRolledDamage: "Ex3.ModifyRolledDamage",
      attackDealsDamage: "Ex3.AttackDealsDamage",
      maxAttackInitiativeGain: "Ex3.MaxAttackInitiativeGain",
      capDamageSuccesses: "Ex3.CapDamageSuccesses",
      maxInitiativeGain: "Ex3.MaxInitiativeGain",
      stuntToDamage: "Ex3.StuntToDamage",
      halfPostSoakDamage: "Ex3.HalfPostSoakDamage",
      multiDecisiveSplit: "Ex3.MultiDecisiveSplit",
      setStaticDecisiveDamage: "Ex3.SetStaticDecisiveDamage"
    }
  },
  nonAttackDamage: {
    label: "Ex3.NonAttackDamage",
    bonuses: {
      initiativeDamageDice: "Ex3.InitiativeDamageDice",
      healthDamageDice: "Ex3.HealthDamageDice",
      decisiveDamageDice: "Ex3.DecisiveDamageDice",
      healthDamageLevels: "Ex3.HealthDamageLevels",
    },
  },
  spend: {
    label: "Ex3.Spend",
    bonuses: {
      'motes-spend': "Ex3.SpendMotes",
      'muteMotes-spend': "Ex3.SpendMuteMotes",
      'motesDialog-spend': "Ex3.SpendMotesDialog",
      'initiative-spend': "Ex3.SpendInitiative",
      'anima-spend': "Ex3.SpendAnima",
      'willpower-spend': "Ex3.SpendWillpower",
      'grappleControl-spend': "Ex3.SpendGrappleControl",
      'limit-spend': "Ex3.SpendLimit",
      'health-spend': "Ex3.SpendHealth",
      'aura-spend': "Ex3.SpendAura",
      'penumbra-spend': "Ex3.SpendPenumbra",
      'silverxp-spend': "Ex3.SpendSilverXP",
      'goldxp-spend': "Ex3.SpendGoldXP",
      'whitexp-spend': "Ex3.SpendWhiteXP",
    }
  },
  restore: {
    label: "Ex3.Restore",
    bonuses: {
      'motes-restore': "Ex3.RestoreMotes",
      'willpower-restore': "Ex3.RestoreWillpower",
      'capBreakingWillpower-restore': "Ex3.RestoreWillpowerCapBreaking",
      'health-restore': "Ex3.RestoreHealth",
      'initiative-restore': "Ex3.GainInitiative",
      'silverxp-restore': "Ex3.GainSilverXP",
      'goldxp-restore': "Ex3.GainGoldXP",
      'whitexp-restore': "Ex3.GainWhiteXP",
      'grappleControl-restore': "Ex3.GrappleControlRestore",
      'limit-restore': "Ex3.GainLimit",
    }
  },
  steal: {
    label: "Ex3.Steal",
    bonuses: {
      'motes-steal': "Ex3.StealMotes",
      'initiative-steal': "Ex3.StealInitiative",
    }
  },
  restoreTarget: {
    label: "Ex3.RestoreTarget",
    bonuses: {
      'initiative-restore-target': "Ex3.RestoreTargetInitiative",
      'motes-restore-target': "Ex3.RestoreTargetMotes",
      'willpower-restore-target': "Ex3.RestoreTargetWillpower",
    }
  },
  subtract: {
    label: "Ex3.SubtractTarget",
    bonuses: {
      'motes-subtract': "Ex3.SubtractTargetMotes",
      'initiative-subtract': "Ex3.SubtractTargetInitiative",
      'willpower-subtract': "Ex3.SubtractTargetWillpower",
    }
  },
  target: {
    label: "Ex3.Target",
    bonuses: {
      inflictStatus: "Ex3.InflictStatus",
      magicOnslaughtAddition: "Ex3.AddMagicOnslaught",
      onslaughtAddition: "Ex3.AddOnslaught",
      triggerTargetDefensePenalty: "Ex3.ApplyTargetDefensePenalty",
      inflictActiveEffectOnTarget: "Ex3.InflictActiveEffect",
    }
  },
  other: {
    label: "Ex3.Other",
    bonuses: {
      activateAura: "Ex3.ActivateAura",
      displayMessage: "Ex3.DisplayMessage",
      triggerSelfDefensePenalty: "Ex3.ApplySelfDefensePenalty",
      specificCharm: "Ex3.SpecificCharm",
      otherEffect: "Ex3.OtherEffect",
      baseInitiativeModifier: "Ex3.BaseInitiativeModifier",
      updateModifier: "Ex3.UpdateModifier",
      addSpecialAttack: "Ex3.AddSpecialAttack"
    }
  },
  defense: {
    label: "Ex3.Defense",
    bonuses: {
      defense: "Ex3.Defense",
      soak: "Ex3.Soak",
      hardness: "Ex3.Hardness",
      resolve: "Ex3.Resolve",
      guile: "Ex3.Guile",
      rerollSuccesses: "Ex3.RerollSuccesses",
      specialDefenseEffect: "Ex3.SpecialDefenseEffect",
    }
  }
};

exaltedthird.numberBonusTypeLabels = {
  diceModifier: "Ex3.DiceModifier",
  successModifier: "Ex3.SuccessModifier",
  penaltyModifier: "Ex3.PenaltyModifier",
  ignorePenalties: "Ex3.IgnorePenalties",
  doubleSuccess: "Ex3.DoubleSuccess",
  decreaseTargetNumber: "Ex3.DecreaseTargetNumber",
  rerollNumber: "Ex3.RerollNumberDice",
  rerollNumberDescending: "Ex3.RerollNumberDiceDescending",
  diceToSuccesses: "Ex3.DicetoSuccesses",
  reduceDifficulty: "Ex3.ReduceDifficulty",
  rerollDieFace: "Ex3.RerollDieFace",
  triggerTensCap: "Ex3.TriggerTensCap",
  triggerOnesCap: "Ex3.TriggerOnesCap",
  damageDice: "Ex3.DamageDiceModifier",
  damageSuccessModifier: "Ex3.DamageSuccessModifier",
  'doubleSuccess-damage': "Ex3.DamageDoubleSuccess",
  'diceToSuccesses-damage': "Ex3.DamageDicetoSuccesses",
  'decreaseTargetNumber-damage': "Ex3.DamageDecreaseTargetNumber",
  'rerollDieFace-damage': "Ex3.DamageRerollDieFace",
  'rerollNumber-damage': "Ex3.DamageRerollNumberDice",
  'rerollNumberDescending-damage': "Ex3.DamageRerollNumberDiceDescending",
  cappedThreshholdToDamage: "Ex3.CappedThreshholdToDamage",
  'rerollFailed-damage': "Ex3.DamageRerollFailed",
  'triggerTensCap-damage': "Ex3.DamageTriggerTensCap",
  'triggerOnesCap-damage': "Ex3.DamageTriggerOnesCap",
  ignoreSoak: "Ex3.IgnoreSoak",
  ignoreHardness: "Ex3.IgnoreHardness",
  overwhelming: "Ex3.Overwhelming",
  postSoakDamage: "Ex3.PostSoakDamage",
  reduceGambitDifficulty: "Ex3.ReduceGambitDifficulty",
  reduceGambitCost: "Ex3.ReduceGambitCost",
  gainInitiative: "Ex3.GainInitiativeAttack",
  modifyRolledDamage: "Ex3.ModifyRolledDamage",
  'motes-spend': "Ex3.SpendMotes",
  'muteMotes-spend': "Ex3.SpendMuteMotes",
  'initiative-spend': "Ex3.SpendInitiative",
  'anima-spend': "Ex3.SpendAnima",
  'willpower-spend': "Ex3.SpendWillpower",
  'grappleControl-spend': "Ex3.SpendGrappleControl",
  'health-spend': "Ex3.SpendHealth",
  'penumbra-spend': "Ex3.SpendPenumbra",
  'silverxp-spend': "Ex3.SpendSilverXP",
  'goldxp-spend': "Ex3.SpendGoldXP",
  'whitexp-spend': "Ex3.SpendWhiteXP",
  'motes-restore': "Ex3.RestoreMotes",
  'willpower-restore': "Ex3.RestoreWillpower",
  'grappleControl-restore': "Ex3.GrappleControlRestore",
  'health-restore': "Ex3.RestoreHealth",
  'initiative-restore': "Ex3.GainInitiative",
  'motes-steal': "Ex3.StealMotes",
  'initiative-steal': "Ex3.StealInitiative",
  magicOnslaughtAddition: "Ex3.AddMagicOnslaught",
  onslaughtAddition: "Ex3.AddOnslaught",
  triggerSelfDefensePenalty: "Ex3.SelfDefensePenalty",
  triggerTargetDefensePenalty: "Ex3.TargetDefensePenalty",
  defense: "Ex3.Defense",
  soak: "Ex3.Soak",
  hardness: "Ex3.Hardness",
  resolve: "Ex3.Resolve",
  guile: "Ex3.Guile",
}

exaltedthird.triggerBonusDropdowns = {
  triggerOnTensOptions: {
    'damage': "Ex3.Damage",
    'extraSuccess': "Ex3.ExtraSuccess",
    'ignoreHardness': "Ex3.IgnoreHardness",
    'postSoakDamage': "Ex3.PostSoakDamage",
    'rerolllDie': "Ex3.RerollDie",
    'restoreMote': "Ex3.RestoreMote",
  },
  triggerOnOnesOptions: {
    'soak': "Ex3.IncreaseSoak",
    'defense': "Ex3.IncreaseDefense",
    'rerollSuccesses': "Ex3.RerollSuccesses",
    'subtractInitiative': "Ex3.SubtractEnemyInitiative",
    'subtractSuccesses': "Ex3.SubtractEnemySuccesses",
  },
  triggerOnTensDamageOptions: {
    'subtractTargetInitiative': "Ex3.SubtractTargetInitiative",
  },
  triggerOnOnesDamageOptions: {
    'subtractDamageSuccesses': "Ex3.SubtractEnemyDamageSuccesses",
  },
  elements: {
    air: 'Ex3.Air',
    earth: 'Ex3.Earth',
    fire: 'Ex3.Fire',
    water: 'Ex3.Water',
    wood: 'Ex3.Wood',
  },
  statuses: {
    aiming: "Ex3.Aiming",
    prone: "Ex3.Prone",
    anycover: "Ex3.AnyCover",
    lightcover: "Ex3.LightCover",
    heavycover: "Ex3.HeavyCover",
    fullcover: "Ex3.FullCover",
    grappled: "Ex3.Grappled",
    grappling: "Ex3.Grappling",
    disarmed: "Ex3.Disarmed",
    fulldefense: "Ex3.FullDefense",
    surprised: "Ex3.Surprised",
    bleeding: "EFFECT.StatusBleeding",
    poisoned: "EFFECT.StatusPoison",
    burning: "EFFECT.StatusBurning",
    dematerialized: "Ex3.Dematerialized",
    blind: "EFFECT.StatusBlind",
    paralyzed: "Ex3.Paralyzed",
    entangled: "Ex3.Entangled",
    mounted: "Ex3.Mounted",
    hidden: "Ex3.Hidden",
    routing: "Ex3.Routing",
    incapacitated: "Ex3.Incapacitated"
  },
  otherEffects: {
    targetDoesntResetOnslaught: "Ex3.TargetDoesntResetOnslaughtNextTurn",
  },
  fullExcellency: {
    "true": "Ex3.True",
    "free": "Ex3.Free",
  },
  specificCharmTriggers: {
    none: {
      label: "Ex3.None",
      charms: {
        "": "Ex3.None"
      }
    },
    solar: {
      label: "Ex3.Solar",
      charms: {
        divineInspirationTechnique: "Ex3.DivineInspirationTechnique",
        holisticMiracleUnderstanding: "Ex3.HolisticMiracleUnderstanding",
        risingSunSlash: "Ex3.RisingSunSlash",
        firstMovementoftheDemiurge: "Ex3.FirstMovementoftheDemiurge",
      }
    },
    goldenCalibration: {
      label: "Ex3.GoldenCalibration",
      charms: {
        risingSunSlashGc: "Ex3.RisingSunSlash",
      }
    },
  }
};

exaltedthird.requirementTypes = {
  none: {
    label: "Ex3.None",
    requirements: {
      "": "Ex3.None"
    }
  },
  roll: {
    label: "Ex3.Roll",
    requirements: {
      rollType: "Ex3.RollType",
      gambitType: "Ex3.GambitType",
      charmFunctionType: "Ex3.CharmFunctionType",
      attackType: "Ex3.AttackType",
      defenseType: "Ex3.DefenseType",
      charmAddedAmount: "Ex3.ItemAddedAmount",
      capTriggerActivations: "Ex3.CapTriggerActivations",
      range: "Ex3.Range",
      craftProjectType: "Ex3.CraftProjectType",
      hasSpecialAttack: "Ex3.HasSpecialAttack",
      missingSpecialAttack: "Ex3.MissingSpecialAttack",
      attribute: "Ex3.Attribute",
      ability: "Ex3.Ability",
    },
  },
  character: {
    label: "Ex3.Character",
    requirements: {
      hasAura: 'Ex3.HasAura',
      martialArtsLevel: "Ex3.MartialArtsTier",
      smaEnlightenment: "Ex3.SMAEnlightenment",
      materialResonance: "Ex3.MaterialResonance",
      materialStandard: "Ex3.MaterialStandard",
      materialDissonance: "Ex3.MaterialDissonance",
      hasClassification: "Ex3.HasClassification",
      formula: "Ex3.Formula",
      hasStatus: "Ex3.HasStatus",
      missingStatus: "Ex3.MissingStatus",
      hasItemName: "Ex3.HasItemName",
      hasActiveItemName: "Ex3.HasActiveItemName",
      hasActiveEffectName: "Ex3.HasActiveEffectName",
      devilBodyActive: "Ex3.DevilBodyActive",
    },
  },
  target: {
    label: "Ex3.Target",
    requirements: {
      targetHasStatus: "Ex3.TargetHasStatus",
      targetMissingStatus: "Ex3.TargetMissingStatus",
      targetIsBattlegroup: "Ex3.TargetIsBattlegroup",
      targetIsCrashed: "Ex3.TargetIsCrashed",
      targetHasClassification: "Ex3.TargetHasClassification",
      targetHasCustomClassification: "Ex3.TargetHasCustomClassification",
      targetTakenTurn: "Ex3.TargetTakenTurn",
    },
  },
  rollResults: {
    label: "Ex3.RollResults",
    requirements: {
      rollSucceeded: "Ex3.RollSucceeded",
      decisiveAttackSucceeded: "Ex3.DecisiveAttackSucceeded",
      gambitSucceeded: "Ex3.GambitSucceeded",
      thresholdSuccesses: "Ex3.ThresholdSuccesses",
      initiativeDamageDealt: "Ex3.InitiativeDamageDealt",
      damageLevelsDealt: "Ex3.DamageLevelsDealt",
      crashedTheTarget: "Ex3.CrashedTheTarget",
      incapacitatedTarget: "Ex3.IncapacitatedTarget",
      rollBotch: "Ex3.IsRollBotch",
    },
  },
  other: {
    label: "Ex3.Other",
    requirements: {
      booleanPrompt: "Ex3.YesOrNoPrompt",
      upgradeActive: "Ex3.UpgradeActive",
      currentModeActive: "Ex3.ModeActive",
      noTriggersActivated: "Ex3.NoTriggersActivated",
      isControlSpell: "Ex3.IsControlSpell",
    },
  }
}

exaltedthird.selects = {
  booleanSelects: {
    yes: "Ex3.Yes",
    "": "Ex3.No",
  },
  booleanTriggerSelects: {
    true: "Ex3.True",
    false: "Ex3.False",
  },
  exaltTypes: {
    abyssal: "Ex3.Abyssal",
    alchemical: "Ex3.Alchemical",
    dragonblooded: "Ex3.Dragonblooded",
    dreamsouled: "Ex3.DreamSouled",
    exigent: "Ex3.Exigent",
    customExigent: "Ex3.CustomExigent",
    getimian: "Ex3.Getimian",
    hearteater: "Ex3.Hearteater",
    infernal: "Ex3.Infernal",
    liminal: "Ex3.Liminal",
    lunar: "Ex3.Lunar",
    marchlord: "Ex3.MarchLord",
    mortal: "Ex3.Mortal",
    sidereal: "Ex3.Sidereal",
    solar: "Ex3.Solar",
    sovereign: "Ex3.Sovereign",
    umbral: "Ex3.Umbral",
    other: "Ex3.Other"
  },
  exigentNames: {
    "architect": "Ex3.Architect",
    "bleakWarden": "Ex3.BleakWarden",
    "dice": "Ex3.ChosenOfDice",
    "foxbinder": "Ex3.Foxbinder",
    "godAdmiral": "Ex3.GodAdmiral",
    "knives": "Ex3.ChosenOfKnives",
    "masks": "Ex3.ChosenOfMasks",
    "mysteries": "Ex3.ChosenOfMysteries",
    "puppeteer": "Ex3.Puppeteer",
    "reaver": "Ex3.Reaver",
    "strawmaiden": "Ex3.Strawmaiden",
    "venoms": "Ex3.ThousandVenomsMistress",
    "torchbearer": "Ex3.Torchbearer",
    "wounds": "Ex3.ChosenOfWounds",
  },
  attributePriority: {
    primary: 'Ex3.Primary',
    secondary: 'Ex3.Secondary',
    tertiary: "Ex3.Tertiary"
  },
  elements: {
    '': 'Ex3.None',
    air: 'Ex3.Air',
    earth: 'Ex3.Earth',
    fire: 'Ex3.Fire',
    water: 'Ex3.Water',
    wood: 'Ex3.Wood',
  },
  costElements: {
    '': 'Ex3.None',
    any: 'Ex3.Any',
    air: 'Ex3.Air',
    earth: 'Ex3.Earth',
    fire: 'Ex3.Fire',
    water: 'Ex3.Water',
    wood: 'Ex3.Wood',
  },
  sizeCategory: {
    standard: 'Ex3.Standard',
    legendary: 'Ex3.Legendary',
    tiny: 'Ex3.Tiny',
    minuscule: 'Ex3.Minuscule',
  },
  attributes: {
    strength: 'Ex3.Strength',
    dexterity: 'Ex3.Dexterity',
    stamina: 'Ex3.Stamina',
    charisma: 'Ex3.Charisma',
    manipulation: 'Ex3.Manipulation',
    appearance: 'Ex3.Appearance',
    perception: 'Ex3.Perception',
    intelligence: 'Ex3.Intelligence',
    wits: 'Ex3.Wits',
  },
  customAbilityattributes: {
    '': 'Ex3.None',
    default: 'Ex3.Default',
    strength: 'Ex3.Strength',
    dexterity: 'Ex3.Dexterity',
    stamina: 'Ex3.Stamina',
    charisma: 'Ex3.Charisma',
    manipulation: 'Ex3.Manipulation',
    appearance: 'Ex3.Appearance',
    perception: 'Ex3.Perception',
    intelligence: 'Ex3.Intelligence',
    wits: 'Ex3.Wits',
  },
  abilities: {
    '': 'Ex3.None',
    archery: 'Ex3.Archery',
    athletics: 'Ex3.Athletics',
    awareness: 'Ex3.Awareness',
    brawl: 'Ex3.Brawl',
    bureaucracy: 'Ex3.Bureaucracy',
    craft: 'Ex3.Craft',
    dodge: 'Ex3.Dodge',
    integrity: 'Ex3.Integrity',
    investigation: 'Ex3.Investigation',
    larceny: 'Ex3.Larceny',
    linguistics: 'Ex3.Linguistics',
    lore: 'Ex3.Lore',
    martialarts: 'Ex3.MartialArts',
    medicine: 'Ex3.Medicine',
    melee: 'Ex3.Melee',
    occult: 'Ex3.Occult',
    performance: 'Ex3.Performance',
    presence: 'Ex3.Presence',
    resistance: 'Ex3.Resistance',
    ride: 'Ex3.Ride',
    sail: 'Ex3.Sail',
    socialize: 'Ex3.Socialize',
    stealth: 'Ex3.Stealth',
    survival: 'Ex3.Survival',
    thrown: 'Ex3.Thrown',
    war: 'Ex3.War',
  },
  characterTypes: {
    character: 'Ex3.Character',
    npc: 'Ex3.NPC',
  },
  creatureTypes: {
    animal: 'Ex3.Animal',
    behemoth: 'Ex3.Behemoth',
    construct: 'Ex3.Construct',
    demon: 'Ex3.Demon',
    elemental: 'Ex3.Elemental',
    exalt: 'Ex3.Exalt',
    fae: 'Ex3.Fae',
    god: 'Ex3.God',
    machineSpirit: 'Ex3.MachineSpirit',
    magiccreature: 'Ex3.MagicCreature',
    mortal: 'Ex3.Mortal',
    undead: 'Ex3.Undead',
    wyldmonster: 'Ex3.WyldMonster',
    other: 'Ex3.Other',
  },
  demons: {
    first: 'Ex3.FirstCircle',
    second: 'Ex3.SecondCircle',
    third: 'Ex3.ThirdCircle',
    other: 'Ex3.Other',
  },
  wyldCreatures: {
    creature: 'Ex3.Creature',
    raksha: 'Ex3.Raksha',
    other: 'Ex3.Other',
  },
  drill: {
    "0": 'Ex3.Poor',
    "1": 'Ex3.Average',
    "2": 'Ex3.Elite',
  },
  motePools: {
    personal: "Ex3.Personal",
    peripheral: "Ex3.Peripheral",
  },
  maxAnima: {
    "3": "Ex3.Bonfire",
    "4": "Ex3.Transcendent",
  },
  martialArtsMastery: {
    terrestrial: "Ex3.Terrestrial",
    standard: "Ex3.Standard",
    mastery: "Ex3.Mastery",
  },
  martialArtsMasteryTriggers: {
    terrestrial: "Ex3.Terrestrial",
    standard: "Ex3.Standard",
    mastery: "Ex3.Mastery",
    notterrestrial: "Ex3.NotTerrestrial",
    notstandard: "Ex3.NotStandard",
    notmastery: "Ex3.NotMastery",
  },
  sheetBackgrounds: {
    default: "Ex3.Default",
    abyssal: "Ex3.Abyssal",
    alchemical: "Ex3.Alchemical",
    db: "Ex3.Dragonblooded",
    exigent: "Ex3.Exigent",
    janest: "Ex3.Janest",
    leaves: "Ex3.Leaves",
    lunar: "Ex3.Lunar",
    mountain: "Ex3.Mountain",
    none: "Ex3.None",
    puppeteer: "Ex3.Puppeteer",
    sidereal: "Ex3.Sidereal",
    solar: "Ex3.Solar",
    sovereign: "Ex3.Sovereign",
    tree: "Ex3.Tree",
  },
  allSpellCircles: {
    terrestrial: "Ex3.Terrestrial",
    celestial: "Ex3.Celestial",
    solar: "Ex3.Solar",
    ivory: "Ex3.Ivory",
    shadow: "Ex3.Shadow",
    void: "Ex3.Void",
  },
  sorceryCircles: {
    none: "Ex3.None",
    terrestrial: "Ex3.Terrestrial",
    celestial: "Ex3.Celestial",
    solar: "Ex3.Solar",
  },
  necromancyCircles: {
    none: "Ex3.None",
    ivory: "Ex3.Ivory",
    shadow: "Ex3.Shadow",
    void: "Ex3.Void",
  },
  exigentTypes: {
    '': "Ex3.None",
    terrestrial: "Ex3.Terrestrial",
    celestial: "Ex3.Celestial",
  },
  endTriggers: {
    'none': 'Ex3.None',
    'startturn': 'Ex3.StartTurn',
    'endturn': 'Ex3.EndTurn',
    'endscene': 'Ex3.EndScene',
  },
  meritTypes: {
    flaw: "Ex3.Flaw",
    story: "Ex3.Story",
    innate: "Ex3.Innate",
    purchased: "Ex3.Purchased",
    sorcery: "Ex3.Sorcery",
    thaumaturgy: "Ex3.Thaumaturgy",
  },
  ritualTypes: {
    necromancy: "Ex3.Necromancy",
    sorcery: "Ex3.Sorcery",
  },
  damageTypes: {
    'bashing': "Ex3.Bashing",
    'lethal': "Ex3.Lethal",
    'aggravated': "Ex3.Aggravated",
  },
  essenceLevels: {
    "0": "0",
    "1": "1",
    "2": "2",
    "3": "3",
    "4": "4",
    "5": "5",
    "6": "6",
    "7": "7",
    "8": "8",
    "9": "9",
    "10": "10",
  },
  abilityRequirementLevels: {
    "0": "0",
    "1": "1",
    "2": "2",
    "3": "3",
    "4": "4",
    "5": "5",
    "6": "6",
    "7": "7",
    "8": "8",
    "9": "9",
    "10": "10",
  },
  triggerOnTensOptions: {
    'none': "Ex3.None",
    'damage': "Ex3.Damage",
    'extraSuccess': "Ex3.ExtraSuccess",
    'ignoreHardness': "Ex3.IgnoreHardness",
    'postSoakDamage': "Ex3.PostSoakDamage",
    'rerolllDie': "Ex3.RerollDie",
    'restoreMote': "Ex3.RestoreMote",
  },
  triggerOnTensDamageOptions: {
    'none': "Ex3.None",
    'subtractTargetInitiative': "Ex3.SubtractTargetInitiative",
  },
  triggerOnOnesOptions: {
    'none': "Ex3.None",
    'soak': "Ex3.IncreaseSoak",
    'defense': "Ex3.IncreaseDefense",
    'rerollSuccesses': "Ex3.RerollSuccesses",
    'subtractInitiative': "Ex3.SubtractEnemyInitiative",
    'subtractSuccesses': "Ex3.SubtractEnemySuccesses",
    'reduceDamage': "Ex3.ReduceDamage"
  },
  specialAbilityTypes: {
    'devilBodyPower': "Ex3.DevilBodyPower",
  },
  autoAddToRollOptions: {
    '': "Ex3.None",
    'all': "Ex3.AllRolls",
    'action': "Ex3.CharacterRolls",
    'disengage': "Ex3.Disengage",
    'opposedRolls': "Ex3.OpposedRolls",
    'sameAbility': "Ex3.SameAbilityAttribute",
    'whenTargeted': "Ex3.WhenTargetedByRoll",
    'attacks': "Ex3.Attacks",
    'witheringAttacks': "Ex3.WitheringAttacks",
    'decisiveAttacks': "Ex3.DecisiveAttacks",
    'witheringDecisive': "Ex3.WitheringDecisive",
    'gambits': "Ex3.Gambits",
    'command': "Ex3.Command",
    'grapple': "Ex3.Grapple",
    'joinBattle': "Ex3.JoinBattle",
    'movement': "Ex3.Movement",
    'readIntentions': "Ex3.ReadIntentions",
    'resistance': "Ex3.Resistance",
    'social': "Ex3.Social",
    'sorcery': "Ex3.Sorcery",
    'rush': "Ex3.Rush"
  },
  previousCharmsPrerequisitesOptions: {
    '': "Ex3.None",
    'combat': "Ex3.AnyCombatAbility",
    'physicalAttribute': "Ex3.PhysicalAttribute",
    'mentalAttribute': "Ex3.MentalAttribute",
    'socialAttribute': "Ex3.SocialAttribute",
  },
  uniqueArchetypeAbilityOptions: {
    '': "Ex3.None",
    'combat': "Ex3.AnyCombatAbility",
    'physicalAttribute': "Ex3.PhysicalAttribute",
    'mentalAttribute': "Ex3.MentalAttribute",
    'socialAttribute': "Ex3.SocialAttribute",
  },
  craftTypes: {
    'basic': "Ex3.Basic",
    'major': "Ex3.Major",
    'superior': "Ex3.Superior",
    'legendary': "Ex3.Legendary",
  },
  armorWeights: {
    'light': "Ex3.Light",
    'medium': "Ex3.Medium",
    'heavy': "Ex3.Heavy",
    'other': "Ex3.Other",
  },
  customAbilityTypes: {
    'craft': "Ex3.Craft",
    'martialart': "Ex3.MartialArt",
    'other': "Ex3.Other",
  },
  martialArtsArmorAllowances: {
    'none': "Ex3.NoArmor",
    'light': "Ex3.Light",
    'medium': "Ex3.Medium",
    'heavy': "Ex3.Heavy",
    '': "Ex3.NotSet",
  },
  smaNatures: {
    '': "Ex3.None",
    'flowing': "Ex3.Flowing",
    'still': "Ex3.Still",
    'both': "Ex3.Both",
  },
  maidens: {
    '': "Ex3.None",
    'journeys': "Ex3.Journeys",
    'serenity': "Ex3.Serenity",
    'battles': "Ex3.Battles",
    'secrets': "Ex3.Secrets",
    'endings': "Ex3.Endings",
  },
  intimacyStrengths: {
    'minor': "Ex3.Minor",
    'major': "Ex3.Major",
    'defining': "Ex3.Defining",
  },
  intimacyTypes: {
    'tie': "Ex3.Tie",
    'principle': "Ex3.Principle",
  },
  itemTypes: {
    'item': "Ex3.Item",
    'artifact': "Ex3.Artifact",
    'hearthstone': "Ex3.Hearthstone",
    'warstrider': "Ex3.Warstrider",
  },
  weaponTypes: {
    'melee': "Ex3.MeleeWeapon",
    'bolt': "Ex3.Bolt",
    'ranged': "Ex3.RangedWeapon",
    'siege': "Ex3.SiegeWeapon",
    'thrown': "Ex3.ThrownWeapon",
  },
  decisiveDamageTypes: {
    'initiative': "Ex3.Initiative",
    'static': "Ex3.Static",
  },
  weaponWeightTypes: {
    'light': "Ex3.Light",
    'medium': "Ex3.Medium",
    'heavy': "Ex3.Heavy",
    'bolt': "Ex3.Bolt",
    'siege': "Ex3.Siege",
    'other': "Ex3.Other",
  },
  targetDefenseStats: {
    'defense': "Ex3.Defense",
    'resolve': "Ex3.Resolve",
    'guile': "Ex3.Guile",
  },
  poisonDamageTypes: {
    'none': "Ex3.None",
    'initiative.bashing': "Ex3.InitiativeBashing",
    'initiative.lethal': "Ex3.InitiativeLethal",
    'bashing': "Ex3.Bashing",
    'lethal': "Ex3.Lethal",
    'aggravated': "Ex3.Aggravated",
  },
  attackEffectPresets: {
    'arrow': "Ex3.Arrow",
    'bite': "Ex3.Bite",
    'brawl': "Ex3.Brawl",
    'claws': "Ex3.Claws",
    'fireball': "Ex3.Fireball",
    'firebreath': "Ex3.Firebreath",
    'flamepiece': "Ex3.Flamepiece",
    'glaive': "Ex3.Glaive",
    'goremaul': "Ex3.Goremaul",
    'greatsaxe': "Ex3.Greataxe",
    'greatsword': "Ex3.Greatsword",
    'handaxe': "Ex3.Handaxe",
    'lightning': "Ex3.Lightning",
    'quarterstaff': "Ex3.Quarterstaff",
    'rapier': "Ex3.Rapier",
    'scimitar': "Ex3.Scimitar",
    'shortsword': "Ex3.Shortsword",
    'spear': "Ex3.Spear",
    'throwdagger': "Ex3.ThrownDagger",
    'none': "Ex3.None",
  },
  //Template Importer
  templateItemTypes: {
    'armor': "Ex3.Armor",
    'devilbodypower': "Ex3.DevilBodyPower",
    'hearthstone': "Ex3.Hearthstone",
    'item': "Ex3.Item",
    'martialArt': "Ex3.MartialArt",
    'merit': "Ex3.Merit",
    'ritual': "Ex3.ShapingRitual",
    'weapon': "Ex3.Weapon",
    'warstrider': "Ex3.Warstrider",
  },
  //Prophecies
  ambitionLevels: {
    "1": "1",
    "2": "2",
    "3": "3",
    "4": "4",
    "5": "5",
  },
  cooperationLevels: {
    "0": "0",
    "1": "1",
    "2": "2",
  },
  intervalTimesLevels: {
    "0": "0",
    "1": "1",
    "2": "2",
    "3": "3",
  },
  //NPC Generator
  npcTemplates: {
    'custom': "Ex3.Custom",
    'assassin': "Ex3.Assassin",
    'detective': "Ex3.Detective",
    'eliteWarrior': "Ex3.EliteWarrior",
    'godOrDemon': "Ex3.God/Demon",
    'merchant': "Ex3.Merchant",
    'mortalSorcerer': "Ex3.MortalSorcerer",
    'socialite': "Ex3.Socialite",
    'trainedSoldier': "Ex3.TrainedSoldier",
    'wyldMutantWarrior': "Ex3.WyldMutantWarrior",
  },
  poolNumberTypes: {
    'low': "Ex3.Low",
    'mid': "Ex3.Middle",
    'high': "Ex3.High",
  },
  skillLevels: {
    'weak': "Ex3.Weak",
    'skilled': "Ex3.Skilled",
    'exceptional': "Ex3.Exceptional",
    'legendary': "Ex3.Legendary",
  },
  npcItemCategory: {
    random: "Ex3.Random",
    set: "Ex3.Set",
    none: "Ex3.None",
  },
  npcWeaponType: {
    any: "Ex3.Any",
    melee: "Ex3.Melee",
    ranged: "Ex3.Ranged",
    thrown: "Ex3.Thrown",
  },
  npcWeaponWeight: {
    any: "Ex3.Any",
    light: "Ex3.Light",
    medium: "Ex3.Medium",
    heavy: "Ex3.Heavy",
    siege: "Ex3.Siege",
  },
  npcArmorType: {
    any: "Ex3.Any",
    light: "Ex3.Light",
    medium: "Ex3.Medium",
    heavy: "Ex3.Heavy",
  },
  //Template importer
  templateImporterTypes: {
    character: "Ex3.Character",
    folder: "Ex3.Folder",
  },
  templateImporterMainTextOptions: {
    description: "Ex3.Description",
    summary: "Ex3.Summary",
  },
  //Dice Roller
  ranges: {
    "close": "Ex3.CloseRange",
    "short": "Ex3.ShortRange",
    "medium": "Ex3.MediumRange",
    "long": "Ex3.LongRange",
    "extreme": "Ex3.ExtremeRange",
  },
  attackTypes: {
    "withering": "Ex3.Withering",
    "decisive": "Ex3.Decisive",
    "gambit": "Ex3.Gambit",
  },
  defenseTypes: {
    "clash": "Ex3.Clash",
    "evasion": "Ex3.Evasion",
    "parry": "Ex3.Parry",
    "resolve": "Ex3.Resolve",
    "guile": "Ex3.Guile",
  },
  decisiveSplits: {
    "evenSplit": "Ex3.EvenSplit",
    "full": "Ex3.Full",
    "half": "Ex3.Half",
    "thirds": "Ex3.Thirds",
  },
  craftRatings: {
    "2": "2",
    "3": "3",
    "4": "4",
    "5": "5",
  },
  craftFinesseRatings: {
    "1": "1",
    "3": "3",
    "5": "5",
  },
  craftAmbitionRatings: {
    "5": "Ex3.Terrestrial1",
    "10": "Ex3.Terrestrial2",
    "20": "Ex3.Terrestrial3",
    "25": "Ex3.Celestial1",
    "30": "Ex3.Celestial2",
    "35": "Ex3.Celestial3",
    "40": "Ex3.Solar1",
    "50": "Ex3.Solar2",
    "75": "Ex3.Solar3",
  },
  supportingIntimacyValues: {
    "0": "Ex3.None",
    "1": "Ex3.Minor",
    "2": "Ex3.Major",
    "3": "Ex3.Defining",
  },
  opposedIntimacyValues: {
    "0": "Ex3.None",
    "2": "Ex3.Minor",
    "3": "Ex3.Major",
    "4": "Ex3.Defining",
  },
  gambits: {
    standard: {
      label: "Standard",
      gambitTypes: {
        grapple: "Ex3.Grapple",
        disarm: "Ex3.Disarm",
        distract: "Ex3.Distract",
        unhorse: "Ex3.Unhorse",
      },
    },
    essence: {
      label: "Essence",
      gambitTypes: {
        knockback: "Ex3.Knockback",
        knockdown: "Ex3.Knockdown",
        pilfer: "Ex3.Pilfer",
        pull: "Ex3.Pull",
        revealWeakness: "Ex3.RevealWeakness",
      },
    },
    adversaries: {
      label: "Adversaries",
      gambitTypes: {
        bind: "Ex3.Bind",
        detonate: "Ex3.Detonate",
        goad: "Ex3.Goad",
        leech: "Ex3.Leech",
        pileon: "Ex3.PileOn",
        riposte: "Ex3.Riposte",
      },
    },
    warstrider: {
      label: "Warstrider",
      gambitTypes: {
        blockvision: "Ex3.BlockVision",
        disablearm: "Ex3.DisableArm",
        disableleg: "Ex3.DisableLeg",
        breachframe: "Ex3.BreachFrame",
      },
    },
    exaltSpecific: {
      label: "Exalt Specific",
      gambitTypes: {
        entangle: "Ex3.Entangle",
      },
    },
    none: {
      label: "None",
      gambitTypes: {
        none: "Ex3.None",
      },
    },
  },
  triggerTimes: {
    beforeRoll: "Ex3.BeforeRoll",
    afterRoll: "Ex3.AfterRoll",
    beforeDefense: "Ex3.BeforeDefenseApplied",
    attackMissed: "Ex3.OnAttackMiss",
    beforeDamageRoll: "Ex3.BeforeDamageRoll",
    afterDamageRoll: "Ex3.AfterDamageRoll",
    beforeDamageApplied: "Ex3.BeforeDamageApplies",
    afterDamageApplied: "Ex3.AfterDamageApplied",
    itemAdded: "Ex3.WhenItemAdded"
  },
  artifactTypes: {
    mundane: "Ex3.Mundane",
    artifact: "Ex3.Artifact",
  },
  statblockTemplateTypes: {
    firstCircleMachineSpirit: "Ex3.FirstCircleMachineSpirit",
    secondCircleMachineSpirit: "Ex3.SecondCircleMachineSpirit",
    drone: "Ex3.Drone",
  },
  triggerActorTypes: {
    itemOwner: "Ex3.ItemOwner",
    target: "Ex3.TargetAttacker",
  },
  triggerRequirementModes: {
    and: "Ex3.RequirementAND",
    or: "Ex3.RequirementOR",
  },
  rollTypes: {
    abilityRoll: "Ex3.AbilityRoll",
    attack: "Ex3.Attack",
    command: "Ex3.Command",
    craft: "Ex3.Craft",
    disengage: "Ex3.Disengage",
    grapplecontrol: "Ex3.GrappleControl",
    joinbattle: "Ex3.JoinBattle",
    prophecy: "Ex3.Prophecy",
    readintentions: "Ex3.ReadIntentions",
    rout: "Ex3.Rout",
    rush: "Ex3.Rush",
    sailstratagem: "Ex3.SailStratagem",
    social: "Ex3.Social",
    sorcery: "Ex3.Sorcery",
    steady: "Ex3.Steady",
    working: "Ex3.SorcerousWorking",
    useOpposingCharms: "Ex3.UseOpposingCharms",
  },
  socialTypes: {
    persuade: "Ex3.Persuade",
    bargain: "Ex3.Bargain",
    threaten: "Ex3.Threaten",
    inspire: "Ex3.Inspire",
    instill: "Ex3.Instill",
    other: "Ex3.Other",
  },
  charmFunctionTypes: {
    benefit: "Ex3.Benefit",
    opposed: "Ex3.Opposed",
  },
  shipTraits: {
    speed: "Ex3.Speed",
    maneuverability: "Ex3.Maneuverability",
    speedAndManeuverability: "Ex3.SpeedAndManeuverability",
  },
  specialAttacks: {
    aim: "Ex3.Aim",
    clash: "Ex3.Clash",
    chopping: "Ex3.Chopping",
    flurry: "Flurry",
    fulldefense: "Ex3.FlurryFullDefense",
    piercing: "Ex3.Piercing",
    knockdown: "Ex3.SmashingKnockdown",
    knockback: "Ex3.SmashingKnockback",
    impale: "Ex3.Impale",
    unexpectedattack: "Ex3.UnexpectedAttack"
  },
  experienceTypes: {
    standard: "Ex3.Standard",
    exalt: "Ex3.Exalt",
  },
  specialDefenseEffects: {
    parryunblockable: "Ex3.ParryUnblockable",
    dodgeundodgable: "Ex3.DodgeUnblockable"
  }
};

exaltedthird.tripleActionStatblocks = {
  firstCircleMachineSpirit: {
    primary: 9,
    secondary: 6,
    tertiary: 3,
  },
  secondCircleMachineSpirit: {
    primary: 12,
    secondary: 8,
    tertiary: 6,
  },
  drone: {
    primary: 10,
    secondary: 7,
    tertiary: 4,
  },
}

exaltedthird.printedTemplateNames = {
  // Machine Spirits
  "Goleiok, the Fix Beetles": 'firstCircleMachineSpirit',
  "Golgin, the Singing Dreams": 'firstCircleMachineSpirit',
  "Mandilom, the Crawling Iron": 'firstCircleMachineSpirit',
  "Zio, the Crystal Flies": 'firstCircleMachineSpirit',
  "Jovan Kash, Prophet of the Reaches": 'drone',
  "Auvua, Keeper of the Eternal Tabernacle": 'secondCircleMachineSpirit',
  "Vex Seretika, Perpetual Overseer of the Meres": 'secondCircleMachineSpirit',
  // Demons
}