const common = {
  "baseTone": "light",
  "body": "#44372e",
  "input": {
    "enabled": true,
    "idle": "写一封春天的信…",
    "color": "#776550",
    "size": 16
  },
  "composer": {
    "minHeight": 44,
    "color": "#52393a",
    "background": {
      "enabled": true,
      "color": "#fffdf7",
      "opacity": 88,
      "radius": 0
    }
  },
  "sendTools": {
    "size": 36,
    "gap": 5,
    "iconSize": 22
  },
  "sendIcons": {
    "buttons": {
      "options_button": {
        "kind": "image",
        "id": "reading-flat-input-options_button"
      },
      "extensionsMenuButton": {
        "kind": "image",
        "id": "reading-flat-input-extensionsmenubutton"
      },
      "send_but": {
        "kind": "image",
        "id": "reading-flat-input-send_but"
      },
      "mes_stop": {
        "kind": "image",
        "id": "reading-flat-input-mes_stop"
      }
    },
    "images": {
      "reading-flat-input-options_button": {
        "name": "春日藏书 · 菜单",
        "image": "@spring/options_button.png"
      },
      "reading-flat-input-extensionsmenubutton": {
        "name": "春日藏书 · 魔棒",
        "image": "@spring/extensionsMenuButton.png"
      },
      "reading-flat-input-send_but": {
        "name": "春日藏书 · 发送",
        "image": "@spring/send_but.png"
      },
      "reading-flat-input-mes_stop": {
        "name": "春日藏书 · 停止",
        "image": "@spring/mes_stop.png"
      }
    }
  },
  "cardAppearance": {
    "base": {
      "color": "#fffdf7",
      "opacity": 100
    },
    "radius": 0,
    "border": {
      "range": "all",
      "source": "custom",
      "style": "solid",
      "edges": [
        "top",
        "right",
        "bottom",
        "left"
      ],
      "color": "#d9cbb2",
      "width": 1
    },
    "shadow": false,
    "accent": "#874d44"
  },
  "bodyPanel": {
    "enabled": true,
    "artwork": {
      "slots": {
        "corner": "reading-desktop-portrait-body-leaves"
      },
      "images": {
        "reading-desktop-portrait-body-leaves": {
          "name": "小头像阅读 · 正文角叶",
          "image": "@desktop-portrait/body-leaves.png"
        }
      },
      "veil": 38
    },
    "color": "#fffdf7",
    "borderColor": "#fffdf7",
    "radius": 0,
    "paddingY": 10
  },
  "footerArt": {
    "layers": [
      {
        "id": "spring-rule",
        "kind": "shape",
        "name": "书页细线",
        "width": 98,
        "widthUnit": "percent",
        "side": "center",
        "vertical": "top",
        "x": 0,
        "y": 0,
        "offsetUnit": "px",
        "rotation": 0,
        "opacity": 62,
        "shape": "line",
        "height": 1,
        "heightUnit": "px",
        "cornerRadius": 0,
        "fillMode": "solid",
        "color": "#bdab8a",
        "color2": "#d9cbb2",
        "gradientAngle": 90,
        "scope": "both"
      }
    ],
    "images": {}
  },
  "sharedText": {
    "size": 14,
    "color": "#44372e",
    "muted": "#776550",
    "accent": "#874d44"
  },
  "sharedPanel": {
    "background": "#fffdf7",
    "borderColor": "#d9cbb2",
    "borderWidth": 1,
    "radius": 0
  },
  "sharedTitles": {
    "size": 16,
    "weight": 600,
    "color": "#44372e",
    "radius": 0,
    "background": "#f4efe4"
  },
  "sharedButtons": {
    "color": "#44372e",
    "background": "#fffdf7",
    "borderColor": "#d9cbb2",
    "hover": "#f6f0e3",
    "radius": 0
  },
  "sharedFields": {
    "color": "#44372e",
    "background": "#fffdf7",
    "borderColor": "#d9cbb2",
    "focusColor": "#874d44",
    "radius": 0
  },
  "avatarDecorAssets": {
    "images": {
      "reading-desktop-portrait-quill-line-long": {
        "name": "小头像阅读 · 姓名羽笔长线",
        "image": "@desktop-portrait/quill-line-long.png"
      },
      "reading-desktop-portrait-bookmark": {
        "name": "藏书 · 烫金书花",
        "image": "@spring/mark.png"
      },
      "reading-desktop-portrait-avatar-rim": {
        "name": "小头像阅读 · 头像白粉描边",
        "image": "@desktop-portrait/avatar-rim.png"
      }
    }
  }
};
const desktop = {
  "messageGrid": {
    "art": "@desktop-portrait/banner.png",
    "artAlign": 0,
    "artBase": 690,
    "alignThink": 0,
    "customThink": 0,
    "thinkWidth": 80,
    "thinkTop": 8,
    "thinkBottom": 0,
    "rt0": 0,
    "rt1": 0,
    "rt2": 0,
    "rt3": 0,
    "showArrow": true,
    "rtLink": true,
    "artFlow": true,
    "artSerif": true,
    "t": 3,
    "style": 1,
    "pose": 4,
    "shape": 0,
    "size": 88,
    "head": 228,
    "tail": 56,
    "space": 14,
    "before": 7,
    "after": 8,
    "ca": 100,
    "ba": 0,
    "font": 13,
    "nameFS": 23,
    "bodyFS": 18,
    "timeFS": 15,
    "actionFS": 14,
    "leading": 176,
    "para": 9,
    "paper": 1,
    "wall": 0,
    "ref": 0,
    "auto": 1,
    "family": 0,
    "digits": 3,
    "pgFormat": 0,
    "rc0": 0,
    "rc1": 0,
    "rc2": 0,
    "rc3": 0,
    "ra0": 5,
    "ra1": 5,
    "ra2": 5,
    "ra3": 5,
    "rb0": 0,
    "rb1": 0,
    "rb2": 0,
    "rb3": 0,
    "ct": 12,
    "cr": 14,
    "cb": 6,
    "cl": 14,
    "pt": 9,
    "pr": 19,
    "pb": 9,
    "pl": 19,
    "icon": false,
    "expand": false,
    "collapse": false,
    "rcLink": true,
    "rbLink": true,
    "raLink": true,
    "cardColor": "#fffdf7",
    "bodyColor": "#fffdf7",
    "solid": "#3d4877",
    "text": "#44372e",
    "manual": "#314368",
    "headerInk": "#44372e",
    "bodyInk": "#44372e",
    "footerInk": "#776550",
    "show": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "pg": [
      [
        false,
        false,
        false
      ],
      [
        true,
        true,
        true
      ]
    ],
    "off": [
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ]
    ],
    "g": [
      {
        "r": 2,
        "c": 3,
        "a": [
          null,
          null,
          5,
          6,
          null,
          null
        ]
      },
      {
        "r": 2,
        "c": 5,
        "a": [
          0,
          1,
          2,
          3,
          4,
          7,
          null,
          8,
          null,
          9
        ]
      }
    ]
  },
  "reasoningStyle": {
    "title": {
      "content": "查看思维",
      "arrow": false,
      "overlay": {
        "mode": "avatar",
        "center": 11,
        "rise": 23,
        "size": 32,
        "minWidth": 300
      },
      "background": {
        "mode": "image",
        "color": "#eeeeee",
        "asset": "reading-desktop-portrait-reasoning-flower",
        "fit": "contain",
        "focalX": 50,
        "focalY": 50,
        "opacity": 78
      },
      "size": 14
    },
    "body": {
      "background": "color",
      "radius": 8,
      "borderWidth": 1,
      "borderColor": "#ebcfd1",
      "borderStyle": "solid",
      "paddingX": 14,
      "paddingY": 11,
      "backgroundColor": "#fffcf9",
      "size": 15,
      "colorSource": "custom",
      "color": "#52393a"
    },
    "images": {
      "reading-desktop-portrait-reasoning-flower": {
        "name": "小头像阅读 · 思维入口粉花",
        "image": "@desktop-portrait/reasoning-flower.png"
      }
    }
  },
  "messageButtons": {
    "roles": {
      "common": {
        "appearance": {
          "fontSize": 13,
          "colorSource": "custom",
          "color": "#776550"
        }
      }
    },
    "buttons": {},
    "images": {}
  },
  "nativeStats": {
    "roles": {
      "common": {
        "floor": {
          "appearance": {
            "source": "custom",
            "size": 13,
            "colorSource": "custom",
            "color": "#776550",
            "weight": "500"
          },
          "region": "footer",
          "before": "NO.",
          "after": "",
          "icon": {
            "style": "maiden",
            "size": 17
          }
        },
        "tokens": {
          "appearance": {
            "source": "custom",
            "size": 13,
            "colorSource": "custom",
            "color": "#776550",
            "weight": "500"
          },
          "region": "footer",
          "icon": {
            "style": "maiden",
            "size": 17
          }
        },
        "time": {
          "appearance": {
            "source": "custom",
            "size": 13,
            "colorSource": "custom",
            "color": "#776550",
            "weight": "500"
          },
          "region": "footer",
          "icon": {
            "style": "maiden",
            "size": 17
          }
        }
      }
    }
  },
  "sendFrame": {
    "layout": "inline",
    "padX": 16,
    "padY": 8,
    "borderWidth": 1,
    "radius": 0,
    "color": "#fffdf7",
    "borderColor": "#d9cbb2",
    "borderColorMode": "solid"
  },
  "bodyText": {
    "fontSource": "library",
    "font": "source-han-serif-cn",
    "size": 18,
    "lineHeight": 1.8,
    "paragraphGap": 8,
    "inset": 0,
    "paddingLeft": 48,
    "paddingRight": 34,
    "indent": false
  },
  "cardArt": {
    "layers": [
      {
        "id": "spring-mist",
        "kind": "image",
        "name": "春日 · 透光纸与金线",
        "width": 100,
        "widthUnit": "percent",
        "side": "left",
        "vertical": "top",
        "x": 0,
        "y": 0,
        "offsetUnit": "px",
        "rotation": 0,
        "opacity": 100,
        "asset": "spring-mist",
        "cover": false,
        "imageSizing": {
          "mode": "manual",
          "fit": "fill",
          "height": 196,
          "heightUnit": "px",
          "lockRatio": false,
          "ratio": 3.520408163265306,
          "driver": "width",
          "focalX": 50,
          "focalY": 50
        },
        "scope": "both"
      }
    ],
    "images": {
      "spring-mist": {
        "name": "春日 · 透光纸与金线",
        "image": "@spring/vellum.png"
      }
    }
  },
  "topbarAppearance": {
    "iconSize": 21,
    "buttonSize": 36,
    "gap": 4,
    "padY": 4,
    "borderWidth": 1,
    "radius": 0,
    "background": "#fffdf7",
    "borderColor": "#d9cbb2",
    "border": "show",
    "shadow": "hide"
  },
  "avatarDecor": {
    "text": [
      {
        "id": "default-caption",
        "content": "拾一页春光",
        "letterSpacing": 1.4,
        "scope": "both",
        "visible": true,
        "widthMode": "custom",
        "fontSource": "library",
        "weight": 500,
        "font": "source-han-serif-cn",
        "width": 30,
        "scaleX": 1,
        "x": 61,
        "y": 194,
        "size": 16,
        "lineHeight": 1.25,
        "color": "#874d44"
      },
      {
        "id": "spring-title",
        "content": "春日藏书",
        "align": "center",
        "letterSpacing": 6,
        "scope": "both",
        "visible": true,
        "widthMode": "custom",
        "fontSource": "library",
        "weight": 500,
        "font": "source-han-serif-cn",
        "width": 30,
        "scaleX": 1,
        "x": 0,
        "y": 51,
        "size": 36,
        "lineHeight": 1.15,
        "color": "#44372e"
      },
      {
        "id": "spring-issue",
        "content": "THE SPRING ISSUE",
        "align": "center",
        "letterSpacing": 2.2,
        "scope": "both",
        "visible": true,
        "widthMode": "custom",
        "fontSource": "library",
        "weight": 500,
        "font": "bodoni-moda",
        "width": 30,
        "scaleX": 1,
        "x": 0,
        "y": 18,
        "size": 13,
        "lineHeight": 1.15,
        "color": "#80582e"
      }
    ],
    "art": [
      {
        "id": "reading-desktop-portrait-quill-line-long",
        "kind": "image",
        "name": "姓名羽笔和细线",
        "width": 61,
        "widthUnit": "px",
        "side": "left",
        "vertical": "top",
        "x": 32,
        "y": 82,
        "offsetUnit": "percent",
        "rotation": 0,
        "opacity": 76,
        "asset": "reading-desktop-portrait-quill-line-long",
        "cover": false,
        "imageSizing": {
          "mode": "manual",
          "fit": "fill",
          "height": 24,
          "heightUnit": "px",
          "lockRatio": false,
          "ratio": 4.4,
          "driver": "width",
          "focalX": 0,
          "focalY": 50
        },
        "scope": "both"
      },
      {
        "id": "reading-desktop-portrait-bookmark",
        "kind": "image",
        "name": "文案书签",
        "width": 55,
        "widthUnit": "percent",
        "side": "left",
        "vertical": "top",
        "x": 43,
        "y": 79,
        "offsetUnit": "percent",
        "rotation": 0,
        "opacity": 100,
        "asset": "reading-desktop-portrait-bookmark",
        "cover": false,
        "imageSizing": {
          "mode": "manual",
          "fit": "fill",
          "height": 36,
          "heightUnit": "px",
          "lockRatio": false,
          "ratio": 9.421686746987952,
          "driver": "width",
          "focalX": 50,
          "focalY": 50
        },
        "scope": "both"
      }
    ],
    "order": [
      "art:reading-desktop-portrait-quill-line-long",
      "art:reading-desktop-portrait-bookmark",
      "text:default-caption",
      "text:spring-title",
      "text:spring-issue"
    ],
    "attached": {
      "layers": [
        {
          "id": "reading-desktop-portrait-avatar-rim",
          "kind": "image",
          "name": "头像白粉描边",
          "width": 88,
          "widthUnit": "px",
          "side": "left",
          "vertical": "top",
          "x": 0,
          "y": 0,
          "offsetUnit": "px",
          "rotation": 0,
          "opacity": 100,
          "asset": "reading-desktop-portrait-avatar-rim",
          "cover": false,
          "imageSizing": {
            "mode": "manual",
            "fit": "fill",
            "height": 88,
            "heightUnit": "px",
            "lockRatio": false,
            "ratio": 1,
            "driver": "width",
            "focalX": 50,
            "focalY": 50
          },
          "scope": "both"
        }
      ],
      "order": [
        "avatar",
        "reading-desktop-portrait-avatar-rim"
      ]
    }
  }
};
const phone = {
  "messageGrid": {
    "art": "@desktop-portrait/banner.png",
    "artAlign": 0,
    "artBase": 360,
    "alignThink": 0,
    "customThink": 0,
    "thinkWidth": 80,
    "thinkTop": 8,
    "thinkBottom": 0,
    "rt0": 0,
    "rt1": 0,
    "rt2": 0,
    "rt3": 0,
    "showArrow": true,
    "rtLink": true,
    "artFlow": true,
    "artSerif": true,
    "t": 3,
    "style": 1,
    "pose": 4,
    "shape": 0,
    "size": 52,
    "head": 126,
    "tail": 50,
    "space": 14,
    "before": 7,
    "after": 8,
    "ca": 100,
    "ba": 0,
    "font": 13,
    "nameFS": 14,
    "bodyFS": 16,
    "timeFS": 10,
    "actionFS": 14,
    "leading": 176,
    "para": 6,
    "paper": 1,
    "wall": 0,
    "ref": 0,
    "auto": 1,
    "family": 0,
    "digits": 3,
    "pgFormat": 0,
    "rc0": 0,
    "rc1": 0,
    "rc2": 0,
    "rc3": 0,
    "ra0": 5,
    "ra1": 5,
    "ra2": 5,
    "ra3": 5,
    "rb0": 0,
    "rb1": 0,
    "rb2": 0,
    "rb3": 0,
    "ct": 12,
    "cr": 14,
    "cb": 6,
    "cl": 14,
    "pt": 9,
    "pr": 8,
    "pb": 9,
    "pl": 8,
    "icon": false,
    "expand": false,
    "collapse": false,
    "rcLink": true,
    "rbLink": true,
    "raLink": true,
    "cardColor": "#fffdf7",
    "bodyColor": "#fffdf7",
    "solid": "#3d4877",
    "text": "#44372e",
    "manual": "#314368",
    "headerInk": "#44372e",
    "bodyInk": "#44372e",
    "footerInk": "#776550",
    "show": [
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true,
      true
    ],
    "pg": [
      [
        false,
        false,
        false
      ],
      [
        true,
        true,
        true
      ]
    ],
    "off": [
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ],
      [
        0,
        0
      ]
    ],
    "g": [
      {
        "r": 2,
        "c": 3,
        "a": [
          null,
          null,
          5,
          6,
          null,
          null
        ]
      },
      {
        "r": 2,
        "c": 5,
        "a": [
          0,
          1,
          2,
          3,
          4,
          7,
          null,
          8,
          null,
          9
        ]
      }
    ]
  },
  "reasoningStyle": {
    "title": {
      "content": "查看思维",
      "arrow": false,
      "overlay": {
        "mode": "avatar",
        "center": 12,
        "rise": 17,
        "size": 20,
        "minWidth": 300
      },
      "background": {
        "mode": "image",
        "color": "#eeeeee",
        "asset": "reading-desktop-portrait-reasoning-flower",
        "fit": "contain",
        "focalX": 50,
        "focalY": 50,
        "opacity": 78
      },
      "size": 14
    },
    "body": {
      "background": "color",
      "radius": 8,
      "borderWidth": 1,
      "borderColor": "#ebcfd1",
      "borderStyle": "solid",
      "paddingX": 14,
      "paddingY": 11,
      "backgroundColor": "#fffcf9",
      "size": 15,
      "colorSource": "custom",
      "color": "#52393a"
    },
    "images": {
      "reading-desktop-portrait-reasoning-flower": {
        "name": "小头像阅读 · 思维入口粉花",
        "image": "@desktop-portrait/reasoning-flower.png"
      }
    }
  },
  "messageButtons": {
    "roles": {
      "common": {
        "appearance": {
          "fontSize": 12,
          "colorSource": "custom",
          "color": "#776550"
        }
      }
    },
    "buttons": {},
    "images": {}
  },
  "nativeStats": {
    "roles": {
      "common": {
        "floor": {
          "appearance": {
            "source": "custom",
            "size": 12,
            "colorSource": "custom",
            "color": "#776550",
            "weight": "500"
          },
          "region": "footer",
          "before": "NO.",
          "after": "",
          "icon": {
            "style": "maiden",
            "size": 12
          }
        },
        "tokens": {
          "appearance": {
            "source": "custom",
            "size": 12,
            "colorSource": "custom",
            "color": "#776550",
            "weight": "500"
          },
          "region": "footer",
          "icon": {
            "style": "maiden",
            "size": 12
          }
        },
        "time": {
          "appearance": {
            "source": "custom",
            "size": 12,
            "colorSource": "custom",
            "color": "#776550",
            "weight": "500"
          },
          "region": "footer",
          "icon": {
            "style": "maiden",
            "size": 12
          }
        }
      }
    }
  },
  "sendFrame": {
    "layout": "inline",
    "padX": 9,
    "padY": 8,
    "borderWidth": 1,
    "radius": 0,
    "color": "#fffdf7",
    "borderColor": "#d9cbb2",
    "borderColorMode": "solid"
  },
  "bodyText": {
    "fontSource": "library",
    "font": "source-han-serif-cn",
    "size": 16,
    "lineHeight": 1.8,
    "paragraphGap": 6,
    "inset": 0,
    "paddingLeft": 14,
    "paddingRight": 14,
    "indent": false
  },
  "cardArt": {
    "layers": [
      {
        "id": "spring-mist",
        "kind": "image",
        "name": "春日 · 透光纸与金线",
        "width": 100,
        "widthUnit": "percent",
        "side": "left",
        "vertical": "top",
        "x": 0,
        "y": 0,
        "offsetUnit": "px",
        "rotation": 0,
        "opacity": 100,
        "asset": "spring-mist",
        "cover": false,
        "imageSizing": {
          "mode": "manual",
          "fit": "fill",
          "height": 112,
          "heightUnit": "px",
          "lockRatio": false,
          "ratio": 3.520408163265306,
          "driver": "width",
          "focalX": 50,
          "focalY": 50
        },
        "scope": "both"
      }
    ],
    "images": {
      "spring-mist": {
        "name": "春日 · 透光纸与金线",
        "image": "@spring/vellum.png"
      }
    }
  },
  "topbarAppearance": {
    "iconSize": 19,
    "buttonSize": 32,
    "gap": 2,
    "padY": 4,
    "borderWidth": 1,
    "radius": 0,
    "background": "#fffdf7",
    "borderColor": "#d9cbb2",
    "border": "show",
    "shadow": "hide"
  },
  "avatarDecor": {
    "text": [
      {
        "id": "default-caption",
        "content": "拾一页春光",
        "letterSpacing": 0,
        "scope": "both",
        "visible": true,
        "widthMode": "custom",
        "fontSource": "library",
        "weight": 500,
        "font": "source-han-serif-cn",
        "width": 30,
        "scaleX": 1,
        "x": 63,
        "y": 107,
        "size": 9,
        "lineHeight": 1.25,
        "color": "#874d44"
      },
      {
        "id": "spring-title",
        "content": "春日藏书",
        "align": "center",
        "letterSpacing": 3,
        "scope": "both",
        "visible": true,
        "widthMode": "custom",
        "fontSource": "library",
        "weight": 500,
        "font": "source-han-serif-cn",
        "width": 30,
        "scaleX": 1,
        "x": -1,
        "y": 20,
        "size": 19,
        "lineHeight": 1.15,
        "color": "#44372e"
      },
      {
        "id": "spring-issue",
        "content": "THE SPRING ISSUE",
        "align": "center",
        "letterSpacing": 0.8,
        "scope": "both",
        "visible": true,
        "widthMode": "custom",
        "fontSource": "library",
        "weight": 500,
        "font": "bodoni-moda",
        "width": 30,
        "scaleX": 1,
        "x": -1,
        "y": 3,
        "size": 8,
        "lineHeight": 1.15,
        "color": "#80582e"
      }
    ],
    "art": [
      {
        "id": "reading-desktop-portrait-quill-line-long",
        "kind": "image",
        "name": "姓名羽笔和细线",
        "width": 31,
        "widthUnit": "px",
        "side": "left",
        "vertical": "top",
        "x": 35,
        "y": 82,
        "offsetUnit": "percent",
        "rotation": 0,
        "opacity": 76,
        "asset": "reading-desktop-portrait-quill-line-long",
        "cover": false,
        "imageSizing": {
          "mode": "manual",
          "fit": "fill",
          "height": 15,
          "heightUnit": "px",
          "lockRatio": false,
          "ratio": 4.4,
          "driver": "width",
          "focalX": 0,
          "focalY": 50
        },
        "scope": "both"
      },
      {
        "id": "reading-desktop-portrait-bookmark",
        "kind": "image",
        "name": "文案书签",
        "width": 54,
        "widthUnit": "percent",
        "side": "left",
        "vertical": "top",
        "x": 45,
        "y": 78,
        "offsetUnit": "percent",
        "rotation": 0,
        "opacity": 100,
        "asset": "reading-desktop-portrait-bookmark",
        "cover": false,
        "imageSizing": {
          "mode": "manual",
          "fit": "fill",
          "height": 20,
          "heightUnit": "px",
          "lockRatio": false,
          "ratio": 9.421686746987952,
          "driver": "width",
          "focalX": 50,
          "focalY": 50
        },
        "scope": "both"
      }
    ],
    "order": [
      "art:reading-desktop-portrait-quill-line-long",
      "art:reading-desktop-portrait-bookmark",
      "text:default-caption",
      "text:spring-title",
      "text:spring-issue"
    ],
    "attached": {
      "layers": [
        {
          "id": "reading-desktop-portrait-avatar-rim",
          "kind": "image",
          "name": "头像白粉描边",
          "width": 52,
          "widthUnit": "px",
          "side": "left",
          "vertical": "top",
          "x": 0,
          "y": 0,
          "offsetUnit": "px",
          "rotation": 0,
          "opacity": 100,
          "asset": "reading-desktop-portrait-avatar-rim",
          "cover": false,
          "imageSizing": {
            "mode": "manual",
            "fit": "fill",
            "height": 52,
            "heightUnit": "px",
            "lockRatio": false,
            "ratio": 1,
            "driver": "width",
            "focalX": 50,
            "focalY": 50
          },
          "scope": "both"
        }
      ],
      "order": [
        "avatar",
        "reading-desktop-portrait-avatar-rim"
      ]
    }
  }
};
export const reference = mobile=>structuredClone({...common,...(mobile?phone:desktop)});
