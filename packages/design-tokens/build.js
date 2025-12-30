import StyleDictionary from 'style-dictionary';
import { formats, transformGroups } from 'style-dictionary/enums';
import { COLOR_SCHEME_NAMES, PLATFORMS_NAMES, TYPE_NAMES, TYPEA_THEME_NAMES, TYPEB_THEMES_NAMES } from './constants.js'

const TYPES_CONFIG = [
    {
        name: TYPE_NAMES.TYPEA,
        themes: [
            {
                name: TYPEA_THEME_NAMES.TEST,
                colorSchemes: [COLOR_SCHEME_NAMES.LIGHT],
                platforms: [PLATFORMS_NAMES.WEB]
            },
            {
                name: TYPEB_THEMES_NAMES.OTHER,
                colorSchemes: [COLOR_SCHEME_NAMES.LIGHT],
                platforms: [PLATFORMS_NAMES.WEB]
            }
        ]
    },
    {
        name: TYPE_NAMES.TYPEB,
        themes: [{
            name: TYPEB_THEMES_NAMES.TEST,
            colorSchemes: [COLOR_SCHEME_NAMES.LIGHT, COLOR_SCHEME_NAMES.DARK],
            platforms: [PLATFORMS_NAMES.WEB, PLATFORMS_NAMES.ANDROID]
        },
        {
            name: TYPEB_THEMES_NAMES.LEGACY,
            colorSchemes: [COLOR_SCHEME_NAMES.LIGHT],
            platforms: [PLATFORMS_NAMES.WEB, PLATFORMS_NAMES.ANDROID]
        },
        {
            name: TYPEB_THEMES_NAMES.OTHER,
            colorSchemes: [COLOR_SCHEME_NAMES.LIGHT, COLOR_SCHEME_NAMES.DARK],
            platforms: [PLATFORMS_NAMES.WEB, PLATFORMS_NAMES.ANDROID]
        }]
    }   
]

function getStyleDictionaryConfig({ typeName, themeName, colorSchemeName }) {
    console.log(`Processing tokens/${typeName}/${themeName}/${colorSchemeName}/*.json`)
    
    return {
        "source": [
        `tokens/${typeName}/${themeName}/${colorSchemeName}/*.json`,
        ],
        "platforms": {
            "web": {
                "transformGroup": transformGroups.web,
                "buildPath": `build/${typeName}/web/${themeName}/${colorSchemeName}`,
                "files": [{
                    "destination": "tokens.scss",
                    "format": formats.scssVariables
                }]
            },
            "android": {
                "transformGroup": transformGroups.android,
                "buildPath": `build/${typeName}/android/${themeName}/${colorSchemeName}`,
                "files": [
                    {
                        "destination": "font_dimens.xml",
                        "format": formats.androidFontDimens
                    },
                    {
                        "destination": "colors.xml",
                        "format": formats.androidColors
                    }
                ]
            }
        }
    };
}

TYPES_CONFIG.map(function (type) {
  type.themes.map(function (theme) {
        theme.colorSchemes.map(function (colorScheme) {
            const GeneratedStyleDictionnary = new StyleDictionary(
                getStyleDictionaryConfig({ 
                    themeName: theme.name,
                    typeName: type.name,
                    colorSchemeName: colorScheme
                })
            )
      
            theme.platforms.map(function (platform) {
                GeneratedStyleDictionnary.buildPlatform(platform);
            })
        })
    });
});