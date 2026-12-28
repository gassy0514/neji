export const GENERATOR_META = {
  "seed": 20261229,
  "trials": 25,
  "band": "all",
  "limit": null,
  "totalTries": 278
};

export const STAGES = [
  {
    "id": 1,
    "band": 1,
    "layoutType": "shelf_cascade",
    "seed": 20361291,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 199.8,
        "cy": 204.1,
        "length": 209.4,
        "thickness": 65,
        "rotation": -19.1,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 133,
        "y": 8,
        "w": 219,
        "h": 144,
        "arm": 74,
        "variant": "TL",
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 194,
        "h": 82,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 386,
        "w": 283,
        "h": 56,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 211.2,
        "y": 184.9,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 143.4,
        "y": 223.6,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 256.2,
        "y": 184.6,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 211.3,
        "y": 28.6,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 165.9,
        "y": 29,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 165.8,
        "y": 106.9,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 188.3,
        "y": 67.7,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 143.6,
        "y": 67.5,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 121.3,
        "y": 28.5,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 98.4,
        "y": 67.6,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 53.8,
        "y": 67.7,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 30.9,
        "y": 28.5,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 211.1,
        "y": 419,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 76,
        "y": 418.7,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 31.2,
        "y": 418.5,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 120.8,
        "y": 418.7,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 166,
        "y": 418.5,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 255.9,
        "y": 418.8,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      1,
      2,
      0,
      2,
      1
    ],
    "solution": [
      "s13",
      "s0",
      "s11",
      "s8",
      "s2",
      "s3",
      "s7",
      "s9",
      "s12",
      "s6",
      "s15",
      "s16",
      "s17",
      "s4",
      "s1",
      "s14",
      "s10",
      "s5"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 4,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1111,
      "initialBoxReadyRatio": 0.6875,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 2,
      "naiveBufferMean": 0.24,
      "pivotSwingCount": 7,
      "plateLandingCount": 0,
      "swingUncoverCount": 3,
      "chainDropCount": 0
    }
  },
  {
    "id": 2,
    "band": 1,
    "layoutType": "pendulum_gate",
    "seed": 20361353,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 119,
        "y": 216,
        "w": 233,
        "h": 226,
        "arm": 70,
        "variant": "BR",
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 232.6,
        "cy": 261.3,
        "length": 218.2,
        "thickness": 67,
        "rotation": 41,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 142.6,
        "cy": 144.7,
        "length": 280,
        "thickness": 71,
        "rotation": 19.1,
        "z": 2,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 255.1,
        "y": 417.5,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 209.8,
        "y": 417.6,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 165,
        "y": 417.3,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 322.5,
        "y": 378.5,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 300.2,
        "y": 339.6,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 322.7,
        "y": 300.4,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 277.6,
        "y": 300.3,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 255.2,
        "y": 261.4,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 210.3,
        "y": 261.2,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 254.9,
        "y": 183.6,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 210.2,
        "y": 183.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 142.7,
        "y": 144.5,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 187.5,
        "y": 144.3,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 97.6,
        "y": 144.3,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 30.2,
        "y": 105.7,
        "color": 0
      }
    ],
    "boxQueue": [
      2,
      0,
      1,
      0,
      1
    ],
    "solution": [
      "s12",
      "s3",
      "s7",
      "s1",
      "s8",
      "s11",
      "s13",
      "s5",
      "s2",
      "s9",
      "s10",
      "s14",
      "s6",
      "s0",
      "s4"
    ],
    "metrics": {
      "screwCount": 15,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.0667,
      "initialBoxReadyRatio": 0.6429,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 3,
      "plateLandingCount": 0,
      "swingUncoverCount": 0,
      "chainDropCount": 0
    }
  },
  {
    "id": 3,
    "band": 1,
    "layoutType": "bars_weave",
    "seed": 20361415,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 224.8,
        "cy": 86.5,
        "length": 206.9,
        "thickness": 66,
        "rotation": -19,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 198.1,
        "y": 8,
        "w": 151,
        "h": 155,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 157.2,
        "cy": 203.7,
        "length": 340,
        "thickness": 65,
        "rotation": 51,
        "z": 2,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 235.8,
        "y": 67.4,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 213.2,
        "y": 106.2,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 168.6,
        "y": 105.9,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 258.4,
        "y": 106.1,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 281,
        "y": 67.1,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 303.3,
        "y": 105.8,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 303.6,
        "y": 28.3,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 258.2,
        "y": 28.3,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 326.1,
        "y": 67.3,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 101.1,
        "y": 145.1,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 191,
        "y": 223.1,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 123.2,
        "y": 184.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 213.5,
        "y": 261.9,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 236.1,
        "y": 301.1,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 78.2,
        "y": 106.3,
        "color": 1
      }
    ],
    "boxQueue": [
      0,
      1,
      2,
      1,
      2
    ],
    "solution": [
      "s11",
      "s4",
      "s12",
      "s8",
      "s9",
      "s14",
      "s13",
      "s2",
      "s3",
      "s10",
      "s7",
      "s5",
      "s6",
      "s1",
      "s0"
    ],
    "metrics": {
      "screwCount": 15,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1333,
      "initialBoxReadyRatio": 0.6923,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 3,
      "plateLandingCount": 0,
      "swingUncoverCount": 1,
      "chainDropCount": 0
    }
  },
  {
    "id": 4,
    "band": 1,
    "layoutType": "shelf_cascade",
    "seed": 20361477,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 210.9,
        "cy": 144.6,
        "length": 267.2,
        "thickness": 66,
        "rotation": -0.1,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 100.6,
        "y": 8,
        "w": 231,
        "h": 205,
        "arm": 60,
        "variant": "BR",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 344.2,
        "w": 318,
        "h": 69,
        "r": 10,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 188.4,
        "y": 144.7,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 98.3,
        "y": 144.8,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 278.3,
        "y": 144.6,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 233.7,
        "y": 144.5,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 323.5,
        "y": 144.4,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 143.3,
        "y": 144.8,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 165.7,
        "y": 183.3,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 210.9,
        "y": 183.5,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 301.1,
        "y": 105.6,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 256.1,
        "y": 183.7,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 121.2,
        "y": 183.6,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 301,
        "y": 183.5,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 278.6,
        "y": 378.5,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 188.7,
        "y": 378.5,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 233.7,
        "y": 378.4,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 98.6,
        "y": 378.7,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 143.4,
        "y": 378.8,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 53.5,
        "y": 378.4,
        "color": 2
      }
    ],
    "boxQueue": [
      2,
      0,
      1,
      0,
      2,
      1
    ],
    "solution": [
      "s12",
      "s14",
      "s17",
      "s7",
      "s16",
      "s15",
      "s3",
      "s0",
      "s9",
      "s13",
      "s8",
      "s5",
      "s1",
      "s6",
      "s11",
      "s10",
      "s4",
      "s2"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1111,
      "initialBoxReadyRatio": 0.75,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 4,
      "plateLandingCount": 0,
      "swingUncoverCount": 2,
      "chainDropCount": 0
    }
  },
  {
    "id": 5,
    "band": 1,
    "layoutType": "pendulum_gate",
    "seed": 20361508,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 95,
        "y": 124.3,
        "w": 203,
        "h": 95,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 97.2,
        "cy": 339.9,
        "length": 205.8,
        "thickness": 68,
        "rotation": 41.1,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 162,
        "y": 84.7,
        "w": 190,
        "h": 212,
        "arm": 70,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 86,
        "cy": 125.2,
        "length": 214.1,
        "thickness": 55,
        "rotation": 60,
        "z": 3,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 232.2,
        "y": 144.5,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 254.5,
        "y": 183.8,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 277.4,
        "y": 144.5,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 164.6,
        "y": 183.6,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 119.8,
        "y": 339.4,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 141.9,
        "y": 378.9,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 52.4,
        "y": 300.8,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 187,
        "y": 222.9,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 209.9,
        "y": 261.4,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 187,
        "y": 144.8,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 209.5,
        "y": 183.8,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 97.2,
        "y": 144.7,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 119.8,
        "y": 183.7,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 52.2,
        "y": 66.7,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 74.9,
        "y": 105.6,
        "color": 0
      }
    ],
    "boxQueue": [
      0,
      1,
      0,
      2,
      1
    ],
    "solution": [
      "s2",
      "s4",
      "s0",
      "s13",
      "s11",
      "s1",
      "s6",
      "s5",
      "s14",
      "s8",
      "s10",
      "s7",
      "s9",
      "s12",
      "s3"
    ],
    "metrics": {
      "screwCount": 15,
      "plateCount": 4,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.0667,
      "initialBoxReadyRatio": 0.7857,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 6,
      "plateLandingCount": 0,
      "swingUncoverCount": 0,
      "chainDropCount": 0
    }
  },
  {
    "id": 6,
    "band": 2,
    "layoutType": "pendulum_gate",
    "seed": 20461260,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 122,
        "y": 277,
        "w": 230,
        "h": 165,
        "arm": 58,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 15.7,
        "y": 111.9,
        "w": 209,
        "h": 94,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 212,
        "y": 8,
        "w": 140,
        "h": 221,
        "arm": 63,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 258.9,
        "cy": 145.7,
        "length": 201,
        "thickness": 69,
        "rotation": -41.1,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 236.6,
        "cy": 106.6,
        "length": 211.9,
        "thickness": 69,
        "rotation": -40.9,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 124,
        "cy": 340.4,
        "length": 160.1,
        "thickness": 50,
        "rotation": -60.1,
        "z": 5,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 146.6,
        "y": 379.3,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 281.4,
        "y": 301.7,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 326.2,
        "y": 301.7,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 191.7,
        "y": 301.7,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 79.1,
        "y": 184.5,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 146.2,
        "y": 145.9,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 56.7,
        "y": 145.8,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 101.7,
        "y": 145.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 124,
        "y": 184.7,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 169.1,
        "y": 184.4,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 236.6,
        "y": 145.9,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 259,
        "y": 184.7,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 236.2,
        "y": 67.6,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 304,
        "y": 184.5,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 214,
        "y": 184.8,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 281.5,
        "y": 145.7,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 191.7,
        "y": 145.5,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 213.8,
        "y": 106.3,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 259,
        "y": 106.6,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p5",
        "x": 101.5,
        "y": 379.4,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 146.5,
        "y": 301.3,
        "color": 3
      }
    ],
    "boxQueue": [
      2,
      3,
      0,
      2,
      1,
      0,
      1
    ],
    "solution": [
      "s14",
      "s8",
      "s19",
      "s20",
      "s4",
      "s1",
      "s15",
      "s11",
      "s16",
      "s3",
      "s2",
      "s17",
      "s7",
      "s5",
      "s18",
      "s10",
      "s13",
      "s6",
      "s12",
      "s9",
      "s0"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1905,
      "initialBoxReadyRatio": 0.5294,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 2,
      "naiveBufferMean": 0.16,
      "pivotSwingCount": 8,
      "plateLandingCount": 3,
      "swingUncoverCount": 1,
      "chainDropCount": 3
    }
  },
  {
    "id": 7,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 20461446,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 85,
        "cy": 242.7,
        "length": 207.1,
        "thickness": 59,
        "rotation": -60.1,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 163.6,
        "cy": 340.2,
        "length": 223.3,
        "thickness": 69,
        "rotation": -60.2,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 208.6,
        "cy": 262,
        "length": 340,
        "thickness": 72,
        "rotation": 79.2,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 264.7,
        "cy": 203.6,
        "length": 278.9,
        "thickness": 68,
        "rotation": 59.9,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 91.4,
        "y": 154.4,
        "w": 194,
        "h": 154,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 118.7,
        "y": 184.1,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 51.3,
        "y": 301.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 73.3,
        "y": 262,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 95.8,
        "y": 223.3,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 141,
        "y": 379.1,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 118.8,
        "y": 418.4,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 208.3,
        "y": 261.9,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 163.8,
        "y": 340,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 186.1,
        "y": 301.2,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 208.3,
        "y": 340,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 231.1,
        "y": 301.3,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 185.7,
        "y": 222.9,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 230.8,
        "y": 379,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 208.6,
        "y": 184.1,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 186.3,
        "y": 145,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 276.1,
        "y": 223,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 298.8,
        "y": 261.9,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 321,
        "y": 300.9,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 231.1,
        "y": 145.4,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 208.3,
        "y": 106.3,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 253.4,
        "y": 184.3,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 163.4,
        "y": 262.4,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 253.6,
        "y": 262.3,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 163.7,
        "y": 184,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 231,
        "y": 223.4,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 118.4,
        "y": 262,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 140.7,
        "y": 223.2,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      2,
      1,
      2,
      1,
      3,
      1,
      0,
      3
    ],
    "solution": [
      "s14",
      "s22",
      "s23",
      "s2",
      "s5",
      "s26",
      "s17",
      "s1",
      "s19",
      "s12",
      "s24",
      "s16",
      "s4",
      "s9",
      "s18",
      "s21",
      "s11",
      "s15",
      "s20",
      "s25",
      "s10",
      "s7",
      "s13",
      "s0",
      "s8",
      "s6",
      "s3"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.5556,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.36,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.16,
      "pivotSwingCount": 4,
      "plateLandingCount": 0,
      "swingUncoverCount": 7,
      "chainDropCount": 0
    }
  },
  {
    "id": 8,
    "band": 2,
    "layoutType": "shelf_cascade",
    "seed": 20461508,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 137,
        "y": 155.1,
        "w": 215,
        "h": 114,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 381,
        "w": 293,
        "h": 61,
        "r": 10,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 140,
        "y": 8,
        "w": 212,
        "h": 209,
        "arm": 56,
        "variant": "TL",
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 125.1,
        "y": 36.6,
        "w": 189,
        "h": 115,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 310.3,
        "w": 271,
        "h": 66,
        "r": 10,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 309.8,
        "cy": 167.5,
        "length": 213.4,
        "thickness": 50,
        "rotation": 78.9,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 253.6,
        "y": 186.9,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 163.6,
        "y": 187.3,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 276.4,
        "y": 226,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 186.1,
        "y": 225.8,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 298.3,
        "y": 187,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 163.7,
        "y": 421,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 208.4,
        "y": 421.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 118.7,
        "y": 421.1,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 253.7,
        "y": 421.2,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 73.9,
        "y": 420.8,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 28.5,
        "y": 420.9,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 163.6,
        "y": 109.2,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 208.6,
        "y": 30.9,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 163.5,
        "y": 31.2,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 253.4,
        "y": 30.8,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 208.6,
        "y": 109.1,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 253.6,
        "y": 109.3,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 231.3,
        "y": 70.3,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 186.3,
        "y": 70,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 208.5,
        "y": 343.3,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 118.7,
        "y": 343.2,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 253.9,
        "y": 342.8,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 163.5,
        "y": 343.2,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 28.7,
        "y": 342.8,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 73.9,
        "y": 343.3,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 321.3,
        "y": 226.1,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 298.3,
        "y": 108.9,
        "color": 2
      }
    ],
    "boxQueue": [
      3,
      0,
      3,
      0,
      1,
      2,
      3,
      2,
      1
    ],
    "solution": [
      "s6",
      "s20",
      "s9",
      "s13",
      "s0",
      "s12",
      "s15",
      "s25",
      "s16",
      "s22",
      "s5",
      "s21",
      "s3",
      "s19",
      "s17",
      "s26",
      "s8",
      "s2",
      "s18",
      "s23",
      "s4",
      "s14",
      "s24",
      "s1",
      "s10",
      "s11",
      "s7"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1111,
      "initialBoxReadyRatio": 0.5833,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.32,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 7,
      "plateLandingCount": 8,
      "swingUncoverCount": 2,
      "chainDropCount": 8
    }
  },
  {
    "id": 9,
    "band": 2,
    "layoutType": "pendulum_gate",
    "seed": 20461570,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 271,
        "w": 235,
        "h": 171,
        "arm": 64,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 49.8,
        "y": 297,
        "w": 191,
        "h": 145,
        "arm": 67,
        "variant": "BL",
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 131.4,
        "cy": 205,
        "length": 204,
        "thickness": 67,
        "rotation": 19.1,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 221.6,
        "cy": 282.9,
        "length": 234.1,
        "thickness": 72,
        "rotation": 18.9,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 199,
        "y": 8,
        "w": 153,
        "h": 173,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 165,
        "cy": 146.5,
        "length": 239.4,
        "thickness": 72,
        "rotation": -41,
        "z": 5,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 30.2,
        "y": 419.3,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 187.8,
        "y": 302.4,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 52.7,
        "y": 302.6,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 97.7,
        "y": 302.4,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 142.4,
        "y": 302.3,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 75.1,
        "y": 341.6,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 97.5,
        "y": 380.5,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 120.1,
        "y": 419.2,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 75,
        "y": 419.5,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 210.4,
        "y": 419.6,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 165.3,
        "y": 419.4,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 187.6,
        "y": 224.4,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 142.4,
        "y": 224.3,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 75.1,
        "y": 185.5,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 232.8,
        "y": 302.3,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 277.9,
        "y": 302.1,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 165.2,
        "y": 263.6,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 300.4,
        "y": 107.4,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 300.3,
        "y": 29.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 255,
        "y": 107.2,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 277.6,
        "y": 68.3,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 254.8,
        "y": 29.2,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 232.9,
        "y": 146.1,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 142.8,
        "y": 146,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 119.9,
        "y": 185.6,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 187.5,
        "y": 146.4,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 210.1,
        "y": 107.3,
        "color": 3
      }
    ],
    "boxQueue": [
      1,
      3,
      0,
      2,
      1,
      0,
      3,
      2,
      0
    ],
    "solution": [
      "s24",
      "s20",
      "s11",
      "s26",
      "s4",
      "s18",
      "s21",
      "s15",
      "s23",
      "s14",
      "s10",
      "s25",
      "s8",
      "s17",
      "s6",
      "s22",
      "s7",
      "s19",
      "s16",
      "s1",
      "s9",
      "s13",
      "s2",
      "s5",
      "s3",
      "s12",
      "s0"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.2222,
      "initialBoxReadyRatio": 0.5238,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.16,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.8,
      "pivotSwingCount": 6,
      "plateLandingCount": 3,
      "swingUncoverCount": 4,
      "chainDropCount": 3
    }
  },
  {
    "id": 10,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 20461632,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 121.8,
        "cy": 67.9,
        "length": 225.6,
        "thickness": 59,
        "rotation": 0.3,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 223,
        "cy": 282.5,
        "length": 305.1,
        "thickness": 66,
        "rotation": 60,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 94.6,
        "y": 61.8,
        "w": 217,
        "h": 178,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 76.9,
        "cy": 340.8,
        "length": 173.5,
        "thickness": 57,
        "rotation": -60,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 121.9,
        "cy": 341,
        "length": 217.6,
        "thickness": 67,
        "rotation": -60.1,
        "z": 4,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 189.1,
        "y": 68.2,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 144.2,
        "y": 67.7,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 54.5,
        "y": 67.6,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 99.5,
        "y": 67.9,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 166.8,
        "y": 185,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 189.5,
        "y": 224.2,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 211.9,
        "y": 263.1,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 234.3,
        "y": 302.2,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 256.7,
        "y": 340.9,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 279.2,
        "y": 380,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 121.6,
        "y": 107.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 144.1,
        "y": 145.8,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 211.9,
        "y": 184.8,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 121.6,
        "y": 184.8,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 256.6,
        "y": 185.2,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 189.1,
        "y": 145.7,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 99.5,
        "y": 301.6,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 76.7,
        "y": 340.7,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 54.2,
        "y": 380,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 77.1,
        "y": 418.9,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 121.6,
        "y": 340.8,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 99.5,
        "y": 379.9,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 166.6,
        "y": 263.2,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 144.3,
        "y": 302,
        "color": 1
      }
    ],
    "boxQueue": [
      0,
      1,
      2,
      0,
      3,
      2,
      1,
      3
    ],
    "solution": [
      "s22",
      "s15",
      "s13",
      "s20",
      "s2",
      "s23",
      "s12",
      "s19",
      "s6",
      "s8",
      "s21",
      "s17",
      "s16",
      "s14",
      "s10",
      "s0",
      "s3",
      "s11",
      "s18",
      "s4",
      "s1",
      "s5",
      "s9",
      "s7"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.2083,
      "initialBoxReadyRatio": 0.5263,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 2,
      "naiveBufferMean": 0.12,
      "pivotSwingCount": 6,
      "plateLandingCount": 0,
      "swingUncoverCount": 3,
      "chainDropCount": 0
    }
  },
  {
    "id": 11,
    "band": 2,
    "layoutType": "shelf_cascade",
    "seed": 20461725,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 37.6,
        "y": 8,
        "w": 196,
        "h": 103,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 32,
        "y": 311.9,
        "w": 320,
        "h": 63,
        "r": 10,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 170,
        "y": 100.5,
        "w": 182,
        "h": 112,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 143,
        "y": 8,
        "w": 209,
        "h": 198,
        "arm": 62,
        "variant": "TL",
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 107.4,
        "cy": 167.8,
        "length": 225.9,
        "thickness": 55,
        "rotation": 59.9,
        "z": 4,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 118.6,
        "y": 31.2,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 96.4,
        "y": 70.3,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 73.9,
        "y": 31.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 186.2,
        "y": 70.5,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 163.7,
        "y": 31.4,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 208.8,
        "y": 31.3,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 118.5,
        "y": 343.4,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 163.7,
        "y": 343,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 208.6,
        "y": 343.5,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 253.6,
        "y": 343.4,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 73.6,
        "y": 343,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 298.4,
        "y": 343.4,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 208.7,
        "y": 187,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 230.9,
        "y": 148.4,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 253.8,
        "y": 187.4,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 276.2,
        "y": 148.5,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 298.6,
        "y": 187.5,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 320.9,
        "y": 148,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 163.7,
        "y": 187.3,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 186.1,
        "y": 148.1,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 163.7,
        "y": 109,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 298.4,
        "y": 31.4,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 253.4,
        "y": 31,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 118.7,
        "y": 187.1,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 96.2,
        "y": 148.3,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 141.2,
        "y": 226.1,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 73.6,
        "y": 109.4,
        "color": 2
      }
    ],
    "boxQueue": [
      1,
      0,
      2,
      3,
      1,
      2,
      0,
      3,
      2
    ],
    "solution": [
      "s18",
      "s25",
      "s9",
      "s11",
      "s10",
      "s0",
      "s13",
      "s7",
      "s12",
      "s22",
      "s17",
      "s23",
      "s6",
      "s21",
      "s15",
      "s19",
      "s1",
      "s5",
      "s14",
      "s4",
      "s24",
      "s20",
      "s8",
      "s16",
      "s26",
      "s2",
      "s3"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1111,
      "initialBoxReadyRatio": 0.4583,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 6,
      "plateLandingCount": 1,
      "swingUncoverCount": 2,
      "chainDropCount": 1
    }
  },
  {
    "id": 12,
    "band": 2,
    "layoutType": "pendulum_gate",
    "seed": 20461756,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 117.1,
        "cy": 302.2,
        "length": 205.7,
        "thickness": 68,
        "rotation": -0.1,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 151.2,
        "cy": 88,
        "length": 219,
        "thickness": 62,
        "rotation": 19.1,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 126.1,
        "y": 49.4,
        "w": 200,
        "h": 210,
        "arm": 57,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 141.9,
        "y": 302.1,
        "w": 180,
        "h": 101,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 106,
        "y": 8,
        "w": 191,
        "h": 217,
        "arm": 68,
        "variant": "BR",
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 94.6,
        "cy": 380.1,
        "length": 164.3,
        "thickness": 70,
        "rotation": 0.1,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 139.9,
        "y": 302.5,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 94.9,
        "y": 302.2,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 184.4,
        "y": 302.1,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 49.7,
        "y": 302.3,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 95,
        "y": 68.5,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 207.4,
        "y": 107.5,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p2",
        "x": 162.4,
        "y": 185.2,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 184.9,
        "y": 224.3,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 229.4,
        "y": 224.6,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 162.2,
        "y": 107.5,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p3",
        "x": 207.4,
        "y": 341.4,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 161.9,
        "y": 341.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 229.6,
        "y": 380.3,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 184.9,
        "y": 380.6,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 252.3,
        "y": 341.4,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 297.3,
        "y": 341.6,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 207.3,
        "y": 185.5,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 252.1,
        "y": 185.4,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 274.4,
        "y": 146.4,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 252.2,
        "y": 107.2,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 274.8,
        "y": 68.4,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 49.4,
        "y": 380,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 139.7,
        "y": 380.1,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 94.6,
        "y": 380.3,
        "color": 2
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      3,
      2,
      0,
      1,
      3
    ],
    "solution": [
      "s10",
      "s5",
      "s22",
      "s17",
      "s13",
      "s16",
      "s20",
      "s21",
      "s11",
      "s9",
      "s0",
      "s15",
      "s23",
      "s18",
      "s1",
      "s6",
      "s3",
      "s14",
      "s4",
      "s19",
      "s12",
      "s2",
      "s7",
      "s8"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1667,
      "initialBoxReadyRatio": 0.6,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.04,
      "pivotSwingCount": 5,
      "plateLandingCount": 3,
      "swingUncoverCount": 1,
      "chainDropCount": 4
    }
  },
  {
    "id": 13,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 20461787,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 156.9,
        "cy": 244.6,
        "length": 282.4,
        "thickness": 72,
        "rotation": 36.4,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 145.7,
        "cy": 342.2,
        "length": 268.8,
        "thickness": 67,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 190.6,
        "cy": 186.3,
        "length": 309.4,
        "thickness": 61,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 157,
        "y": 280,
        "w": 195,
        "h": 162,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 111.9,
        "cy": 88.5,
        "length": 170.9,
        "thickness": 56,
        "rotation": 60,
        "z": 4,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 213.3,
        "y": 264.1,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 167.8,
        "y": 264.1,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 235.9,
        "y": 302.9,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 145.8,
        "y": 225.4,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 100.7,
        "y": 225.2,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 168,
        "y": 342.3,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 123.2,
        "y": 342.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 33.3,
        "y": 342.2,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 213.3,
        "y": 342,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 258.1,
        "y": 342.2,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 78.3,
        "y": 341.9,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 257.8,
        "y": 186.1,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 123.4,
        "y": 186.1,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 167.8,
        "y": 186.3,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 77.9,
        "y": 186.2,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 213.3,
        "y": 186.1,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 303.3,
        "y": 186.3,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 190.8,
        "y": 303.4,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 280.4,
        "y": 303.1,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 190.4,
        "y": 381.2,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 325.5,
        "y": 303.4,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 280.3,
        "y": 381.2,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 302.8,
        "y": 342,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 145.6,
        "y": 146.9,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 123.4,
        "y": 108.1,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 100.4,
        "y": 69.1,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 78.2,
        "y": 30.1,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      3,
      2,
      0,
      2,
      3,
      1,
      3,
      1
    ],
    "solution": [
      "s22",
      "s19",
      "s15",
      "s3",
      "s23",
      "s6",
      "s12",
      "s17",
      "s25",
      "s16",
      "s21",
      "s1",
      "s26",
      "s0",
      "s18",
      "s24",
      "s5",
      "s8",
      "s10",
      "s9",
      "s7",
      "s13",
      "s11",
      "s20",
      "s14",
      "s4",
      "s2"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1481,
      "initialBoxReadyRatio": 0.5652,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 6,
      "plateLandingCount": 1,
      "swingUncoverCount": 4,
      "chainDropCount": 1
    }
  },
  {
    "id": 14,
    "band": 2,
    "layoutType": "shelf_cascade",
    "seed": 20461849,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 109.3,
        "cy": 163.1,
        "length": 202,
        "thickness": 66,
        "rotation": 18.9,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 58.9,
        "w": 164,
        "h": 107,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 171,
        "w": 195,
        "h": 108,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 79,
        "y": 269.6,
        "w": 273,
        "h": 60,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 152.8,
        "y": 8,
        "w": 173,
        "h": 145,
        "arm": 55,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 53,
        "y": 143.8,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 165.6,
        "y": 182.4,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 120.6,
        "y": 182.5,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 98.1,
        "y": 143.4,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 143,
        "y": 143.9,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 75.2,
        "y": 104.6,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 120.6,
        "y": 104.4,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 30.6,
        "y": 104.6,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 97.7,
        "y": 221.5,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 142.7,
        "y": 221.7,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 52.7,
        "y": 221.6,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 165.4,
        "y": 260.7,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 97.8,
        "y": 299.8,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 142.7,
        "y": 299.4,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 233,
        "y": 299.7,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 188.1,
        "y": 299.6,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 278.1,
        "y": 299.6,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 323.2,
        "y": 299.7,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 188.1,
        "y": 65.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 210.3,
        "y": 26.7,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 255.1,
        "y": 26.9,
        "color": 3
      }
    ],
    "boxQueue": [
      1,
      2,
      3,
      0,
      3,
      1,
      0
    ],
    "solution": [
      "s19",
      "s13",
      "s14",
      "s3",
      "s4",
      "s12",
      "s7",
      "s9",
      "s18",
      "s17",
      "s11",
      "s8",
      "s10",
      "s20",
      "s15",
      "s6",
      "s5",
      "s2",
      "s16",
      "s0",
      "s1"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1429,
      "initialBoxReadyRatio": 0.4444,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 6,
      "plateLandingCount": 1,
      "swingUncoverCount": 3,
      "chainDropCount": 1
    }
  },
  {
    "id": 15,
    "band": 2,
    "layoutType": "pendulum_gate",
    "seed": 20461880,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 265.8,
        "cy": 242,
        "length": 230,
        "thickness": 62,
        "rotation": -60.1,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 135.9,
        "y": 164,
        "w": 180,
        "h": 215,
        "arm": 69,
        "variant": "BL",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 254.7,
        "cy": 144.2,
        "length": 177.8,
        "thickness": 61,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 136,
        "y": 323,
        "w": 216,
        "h": 119,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 119.5,
        "cy": 66.4,
        "length": 221.1,
        "thickness": 59,
        "rotation": -0.1,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 11.4,
        "y": 198.4,
        "w": 150,
        "h": 204,
        "arm": 58,
        "variant": "TL",
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 232.1,
        "y": 300.5,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 254.9,
        "y": 261.3,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 277.2,
        "y": 222.4,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 299.4,
        "y": 183.5,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 209.8,
        "y": 339.2,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 164.7,
        "y": 261.1,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 164.8,
        "y": 183.6,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 164.8,
        "y": 339.3,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 254.4,
        "y": 339.2,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 322.1,
        "y": 144.2,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 277.4,
        "y": 144.3,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 232.3,
        "y": 144.3,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 187.3,
        "y": 144.2,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 186.9,
        "y": 378.3,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 277.2,
        "y": 378.5,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 232.2,
        "y": 378.1,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 209.8,
        "y": 417.1,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 299.9,
        "y": 417.5,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 141.9,
        "y": 66,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 97.2,
        "y": 66.4,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 187,
        "y": 66.2,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 51.9,
        "y": 66.5,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 141.8,
        "y": 222.1,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 96.9,
        "y": 222.1,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 52.4,
        "y": 222.1,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 29.5,
        "y": 261.1,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 29.7,
        "y": 339.3,
        "color": 1
      }
    ],
    "boxQueue": [
      2,
      1,
      3,
      1,
      3,
      2,
      0,
      2,
      0
    ],
    "solution": [
      "s19",
      "s25",
      "s16",
      "s26",
      "s12",
      "s11",
      "s9",
      "s23",
      "s20",
      "s17",
      "s6",
      "s13",
      "s1",
      "s24",
      "s10",
      "s3",
      "s15",
      "s18",
      "s21",
      "s4",
      "s7",
      "s2",
      "s5",
      "s22",
      "s14",
      "s8",
      "s0"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1111,
      "initialBoxReadyRatio": 0.625,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 8,
      "plateLandingCount": 4,
      "swingUncoverCount": 4,
      "chainDropCount": 4
    }
  },
  {
    "id": 16,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 20561477,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 156.5,
        "cy": 321.1,
        "length": 219.2,
        "thickness": 66,
        "rotation": -79.1,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 246.3,
        "cy": 321.2,
        "length": 201.2,
        "thickness": 67,
        "rotation": 19.1,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 201.4,
        "cy": 203.9,
        "length": 340,
        "thickness": 71,
        "rotation": 51,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 190.3,
        "cy": 223.6,
        "length": 340,
        "thickness": 68,
        "rotation": -40.8,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 179,
        "cy": 360.3,
        "length": 220,
        "thickness": 71,
        "rotation": 19.2,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 148,
        "y": 193.3,
        "w": 204,
        "h": 145,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 145,
        "cy": 67.9,
        "length": 258.7,
        "thickness": 66,
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 145,
        "y": 301.8,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 145.2,
        "y": 379.6,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 167.8,
        "y": 340.9,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 234.8,
        "y": 301.7,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 190,
        "y": 301.6,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 257.4,
        "y": 340.9,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 302.6,
        "y": 340.7,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 280.3,
        "y": 301.4,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 257.6,
        "y": 262.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 234.8,
        "y": 223.7,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 167.7,
        "y": 184.5,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 145,
        "y": 145.6,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 122.5,
        "y": 106.3,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 122.5,
        "y": 262.5,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 280.4,
        "y": 145.6,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 212.8,
        "y": 184.7,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 100.1,
        "y": 301.5,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 167.8,
        "y": 262.6,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 257.5,
        "y": 184.4,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 122.8,
        "y": 340.7,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 235.2,
        "y": 379.9,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 190.3,
        "y": 379.8,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 212.3,
        "y": 262.5,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 190,
        "y": 223.5,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 279.8,
        "y": 223.8,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 325.1,
        "y": 301.5,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 302.7,
        "y": 262.6,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 325.2,
        "y": 223.3,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 190.2,
        "y": 67.9,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 55.1,
        "y": 67.9,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 145.2,
        "y": 67.8,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 100.3,
        "y": 67.6,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 234.8,
        "y": 67.8,
        "color": 0
      }
    ],
    "boxQueue": [
      4,
      3,
      1,
      3,
      2,
      1,
      0,
      2,
      0,
      4,
      3
    ],
    "solution": [
      "s26",
      "s31",
      "s20",
      "s6",
      "s11",
      "s12",
      "s27",
      "s25",
      "s28",
      "s22",
      "s18",
      "s10",
      "s29",
      "s15",
      "s24",
      "s14",
      "s19",
      "s16",
      "s30",
      "s32",
      "s8",
      "s23",
      "s13",
      "s0",
      "s17",
      "s21",
      "s2",
      "s5",
      "s4",
      "s1",
      "s3",
      "s9",
      "s7"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.303,
      "initialBoxReadyRatio": 0.4348,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 8,
      "plateLandingCount": 6,
      "swingUncoverCount": 2,
      "chainDropCount": 6
    }
  },
  {
    "id": 17,
    "band": 3,
    "layoutType": "shelf_cascade",
    "seed": 20561539,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 35.6,
        "y": 26.5,
        "w": 231,
        "h": 203,
        "arm": 71,
        "variant": "BR",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 348.9,
        "w": 300,
        "h": 62,
        "r": 10,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 179,
        "y": 164,
        "w": 173,
        "h": 115,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 219.2,
        "cy": 126.8,
        "length": 224.7,
        "thickness": 70,
        "rotation": 19,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 386,
        "w": 305,
        "h": 56,
        "r": 10,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 89.5,
        "w": 186,
        "h": 119,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 230.2,
        "y": 68.4,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 73.1,
        "y": 185,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 117.9,
        "y": 185.1,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 207.7,
        "y": 184.9,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 230.4,
        "y": 146,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 140.5,
        "y": 379.9,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 185.6,
        "y": 380.5,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 50.3,
        "y": 380.1,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 230.3,
        "y": 380,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 95.3,
        "y": 379.9,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 275.3,
        "y": 380.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 297.8,
        "y": 185.3,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 253.1,
        "y": 184.9,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 320.5,
        "y": 224.3,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 275.6,
        "y": 224,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 230.3,
        "y": 224.4,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 275.3,
        "y": 146.1,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 207.7,
        "y": 107.1,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 163,
        "y": 107.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 252.7,
        "y": 419.3,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 208,
        "y": 419.5,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 162.7,
        "y": 419,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 117.7,
        "y": 419.5,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 28.1,
        "y": 418.9,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 72.7,
        "y": 419.2,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 163,
        "y": 185.4,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 140.6,
        "y": 146.4,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 95.5,
        "y": 146,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 50.1,
        "y": 146.1,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 28,
        "y": 185.4,
        "color": 4
      }
    ],
    "boxQueue": [
      0,
      2,
      0,
      2,
      3,
      4,
      1,
      3,
      4,
      1
    ],
    "solution": [
      "s22",
      "s13",
      "s20",
      "s6",
      "s27",
      "s12",
      "s26",
      "s10",
      "s15",
      "s5",
      "s28",
      "s16",
      "s8",
      "s17",
      "s4",
      "s11",
      "s24",
      "s29",
      "s7",
      "s3",
      "s9",
      "s18",
      "s25",
      "s23",
      "s19",
      "s14",
      "s1",
      "s2",
      "s0",
      "s21"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2,
      "initialBoxReadyRatio": 0.5,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 7,
      "plateLandingCount": 6,
      "swingUncoverCount": 5,
      "chainDropCount": 6
    }
  },
  {
    "id": 18,
    "band": 3,
    "layoutType": "pendulum_gate",
    "seed": 20561570,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 187.5,
        "cy": 145.9,
        "length": 340,
        "thickness": 67,
        "rotation": 19.1,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 65.4,
        "y": 220,
        "w": 142,
        "h": 222,
        "arm": 71,
        "variant": "BR",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 221.6,
        "cy": 282.6,
        "length": 340,
        "thickness": 69,
        "rotation": 60,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 157.9,
        "y": 213,
        "w": 193,
        "h": 229,
        "arm": 71,
        "variant": "TR",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 210.4,
        "cy": 67.8,
        "length": 274.7,
        "thickness": 63,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 266,
        "w": 161,
        "h": 176,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 75.2,
        "y": 106.9,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 187.9,
        "y": 145.9,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 120,
        "y": 106.8,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 142.6,
        "y": 146,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 232.9,
        "y": 146,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 299.9,
        "y": 184.8,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 165.5,
        "y": 263.1,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 187.7,
        "y": 301.8,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 165.4,
        "y": 341.3,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 187.4,
        "y": 380.3,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 165.4,
        "y": 418.9,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 120.5,
        "y": 418.9,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 187.6,
        "y": 223.8,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 165.1,
        "y": 184.8,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 209.9,
        "y": 263.1,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 255.1,
        "y": 341,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 232.9,
        "y": 302.1,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 278,
        "y": 380.3,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 255.3,
        "y": 263.2,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 300.3,
        "y": 263.1,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 300.3,
        "y": 341.1,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 322.5,
        "y": 379.8,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 322.7,
        "y": 302.2,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 300.2,
        "y": 418.8,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 143,
        "y": 68.2,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 232.7,
        "y": 68,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 187.8,
        "y": 68,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 277.6,
        "y": 68.2,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 322.7,
        "y": 67.8,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 98,
        "y": 67.7,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 75.3,
        "y": 418.9,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 53,
        "y": 302.2,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 30.5,
        "y": 341.3,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 120.4,
        "y": 340.7,
        "color": 2
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 97.9,
        "y": 380.1,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 142.9,
        "y": 302.1,
        "color": 0
      }
    ],
    "boxQueue": [
      2,
      0,
      3,
      2,
      0,
      4,
      0,
      3,
      4,
      1,
      3,
      1
    ],
    "solution": [
      "s19",
      "s7",
      "s33",
      "s13",
      "s2",
      "s31",
      "s5",
      "s16",
      "s30",
      "s9",
      "s32",
      "s17",
      "s35",
      "s8",
      "s24",
      "s26",
      "s21",
      "s4",
      "s25",
      "s28",
      "s23",
      "s27",
      "s22",
      "s18",
      "s0",
      "s6",
      "s1",
      "s12",
      "s29",
      "s14",
      "s34",
      "s20",
      "s10",
      "s3",
      "s11",
      "s15"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1944,
      "initialBoxReadyRatio": 0.4828,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.48,
      "pivotSwingCount": 10,
      "plateLandingCount": 4,
      "swingUncoverCount": 9,
      "chainDropCount": 3
    }
  },
  {
    "id": 19,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 20561725,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 145.4,
        "cy": 302.2,
        "length": 327.6,
        "thickness": 70,
        "rotation": 40.9,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 167.8,
        "cy": 146.3,
        "length": 319,
        "thickness": 67,
        "rotation": -0.1,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 280.4,
        "cy": 224.4,
        "length": 160.1,
        "thickness": 54,
        "rotation": 60.1,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 156.8,
        "cy": 243.7,
        "length": 225.7,
        "thickness": 54,
        "rotation": 60,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 224,
        "cy": 282.7,
        "length": 331.9,
        "thickness": 65,
        "rotation": 60,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 145.3,
        "cy": 68.4,
        "length": 273.1,
        "thickness": 65,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 161,
        "h": 179,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 122.9,
        "y": 263.2,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 213.1,
        "y": 341.1,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 235.5,
        "y": 380.3,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 145.3,
        "y": 302.2,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 55.2,
        "y": 224,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 77.6,
        "y": 263.3,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 145.3,
        "y": 146.1,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 100.6,
        "y": 145.8,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 190.1,
        "y": 146.1,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 55.3,
        "y": 146.4,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 235.4,
        "y": 146.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 280.3,
        "y": 146.1,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 257.9,
        "y": 185.3,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 280.1,
        "y": 224,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 302.9,
        "y": 263.4,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 168,
        "y": 262.8,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 123.1,
        "y": 185.3,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 145.6,
        "y": 223.8,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 190.4,
        "y": 302,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 190.4,
        "y": 224.1,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 167.8,
        "y": 185.3,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 212.9,
        "y": 263,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 235.2,
        "y": 302.1,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 258.1,
        "y": 340.9,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 280.1,
        "y": 380.1,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 235.3,
        "y": 68.4,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 190.1,
        "y": 68.3,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 145.3,
        "y": 68.1,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 100.2,
        "y": 68,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 55.2,
        "y": 68.3,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 78.1,
        "y": 107.1,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 123,
        "y": 107.2,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 33,
        "y": 29.1,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 32.6,
        "y": 106.9,
        "color": 2
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 77.9,
        "y": 29.2,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 122.6,
        "y": 29.1,
        "color": 4
      }
    ],
    "boxQueue": [
      3,
      1,
      0,
      3,
      2,
      4,
      3,
      4,
      1,
      2,
      4,
      0
    ],
    "solution": [
      "s34",
      "s10",
      "s23",
      "s20",
      "s14",
      "s15",
      "s32",
      "s26",
      "s22",
      "s21",
      "s31",
      "s5",
      "s30",
      "s33",
      "s17",
      "s12",
      "s0",
      "s35",
      "s27",
      "s4",
      "s2",
      "s24",
      "s6",
      "s3",
      "s11",
      "s19",
      "s9",
      "s28",
      "s25",
      "s7",
      "s16",
      "s8",
      "s18",
      "s29",
      "s13",
      "s1"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2222,
      "initialBoxReadyRatio": 0.4643,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 6,
      "naiveBufferMean": 1.56,
      "pivotSwingCount": 7,
      "plateLandingCount": 0,
      "swingUncoverCount": 2,
      "chainDropCount": 0
    }
  },
  {
    "id": 20,
    "band": 3,
    "layoutType": "shelf_cascade",
    "seed": 20561756,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 104.4,
        "y": 352.4,
        "w": 246,
        "h": 59,
        "r": 10,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 35.7,
        "y": 368,
        "w": 310,
        "h": 74,
        "r": 10,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 151,
        "y": 8,
        "w": 201,
        "h": 178,
        "arm": 74,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 188.1,
        "cy": 108.8,
        "length": 208.9,
        "thickness": 54,
        "rotation": 0.2,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 111.2,
        "y": 162.7,
        "w": 192,
        "h": 92,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 135.5,
        "y": 8,
        "w": 191,
        "h": 114,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 109.5,
        "cy": 167.1,
        "length": 230.9,
        "thickness": 69,
        "rotation": 60,
        "z": 6,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 143,
        "y": 381.7,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 323.4,
        "y": 382.1,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 188.1,
        "y": 381.8,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 233.4,
        "y": 381.9,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 278.1,
        "y": 381.7,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 255.7,
        "y": 420.6,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 300.9,
        "y": 421.1,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 210.8,
        "y": 420.9,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 165.7,
        "y": 420.9,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 75.6,
        "y": 420.7,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 188.2,
        "y": 148.1,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 278.2,
        "y": 147.6,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 233.1,
        "y": 148.1,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 323.5,
        "y": 147.8,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 188.4,
        "y": 69.9,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 210.9,
        "y": 108.8,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 255.5,
        "y": 109,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 165.9,
        "y": 109,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 120.6,
        "y": 108.6,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 233.2,
        "y": 225.7,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 188,
        "y": 225.9,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 255.9,
        "y": 187,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 210.6,
        "y": 186.8,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 278.5,
        "y": 225.7,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 278.4,
        "y": 69.5,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 233.5,
        "y": 69.7,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 211,
        "y": 30.5,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 301,
        "y": 31.1,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 255.5,
        "y": 30.8,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 143.2,
        "y": 225.5,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 120.8,
        "y": 186.8,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 98.1,
        "y": 147.5,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 75.8,
        "y": 108.6,
        "color": 4
      }
    ],
    "boxQueue": [
      2,
      1,
      4,
      3,
      0,
      4,
      1,
      3,
      4,
      0,
      2
    ],
    "solution": [
      "s9",
      "s13",
      "s10",
      "s5",
      "s11",
      "s6",
      "s29",
      "s25",
      "s32",
      "s21",
      "s24",
      "s19",
      "s27",
      "s31",
      "s8",
      "s23",
      "s28",
      "s7",
      "s18",
      "s30",
      "s3",
      "s2",
      "s0",
      "s4",
      "s1",
      "s12",
      "s20",
      "s22",
      "s26",
      "s14",
      "s15",
      "s17",
      "s16"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2727,
      "initialBoxReadyRatio": 0.3333,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.2,
      "pivotSwingCount": 10,
      "plateLandingCount": 1,
      "swingUncoverCount": 4,
      "chainDropCount": 1
    }
  },
  {
    "id": 21,
    "band": 3,
    "layoutType": "pendulum_gate",
    "seed": 20561911,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 73.8,
        "y": 8,
        "w": 231,
        "h": 202,
        "arm": 62,
        "variant": "BR",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 83.6,
        "cy": 164.1,
        "length": 221.1,
        "thickness": 72,
        "rotation": 79,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 162.5,
        "cy": 300.5,
        "length": 212.5,
        "thickness": 67,
        "rotation": -40.9,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 209,
        "y": 316,
        "w": 143,
        "h": 126,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 173.7,
        "cy": 281.1,
        "length": 210,
        "thickness": 57,
        "rotation": 19,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 108.8,
        "y": 8,
        "w": 205,
        "h": 173,
        "arm": 74,
        "variant": "BL",
        "rotation": 0,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 230,
        "cy": 261.3,
        "length": 225.6,
        "thickness": 53,
        "rotation": 0,
        "z": 6,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 162.4,
        "y": 183.2,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 274.9,
        "y": 66.5,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 274.6,
        "y": 144.4,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 207.4,
        "y": 183.4,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 252.2,
        "y": 183.5,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 117.6,
        "y": 183.7,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 95,
        "y": 222.5,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 94.9,
        "y": 144.7,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 72.5,
        "y": 183.7,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 207.6,
        "y": 261.4,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 185,
        "y": 300.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 117.3,
        "y": 339.7,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 139.6,
        "y": 300.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 297.2,
        "y": 339.4,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 252.5,
        "y": 339.5,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 274.7,
        "y": 378.4,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 230.2,
        "y": 378.3,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 319.7,
        "y": 378.2,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 297.4,
        "y": 417.7,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 229.9,
        "y": 300.5,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 117.4,
        "y": 261.7,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 139.6,
        "y": 144.2,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 139.7,
        "y": 66.8,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 230.1,
        "y": 144.6,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 162.7,
        "y": 27.2,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 162.7,
        "y": 105.8,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 184.7,
        "y": 144.2,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 162.7,
        "y": 261.2,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 297.3,
        "y": 261.3,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 252.3,
        "y": 261.2,
        "color": 1
      }
    ],
    "boxQueue": [
      2,
      0,
      2,
      3,
      4,
      1,
      4,
      1,
      0,
      3
    ],
    "solution": [
      "s12",
      "s26",
      "s16",
      "s6",
      "s17",
      "s23",
      "s7",
      "s3",
      "s11",
      "s25",
      "s1",
      "s8",
      "s14",
      "s5",
      "s21",
      "s13",
      "s15",
      "s22",
      "s18",
      "s27",
      "s19",
      "s28",
      "s20",
      "s29",
      "s24",
      "s9",
      "s10",
      "s4",
      "s2",
      "s0"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1667,
      "initialBoxReadyRatio": 0.4,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.12,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.68,
      "pivotSwingCount": 9,
      "plateLandingCount": 3,
      "swingUncoverCount": 2,
      "chainDropCount": 3
    }
  },
  {
    "id": 22,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 20562035,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 236.3,
        "cy": 148.6,
        "length": 267.4,
        "thickness": 65,
        "rotation": 60.1,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 204,
        "y": 296,
        "w": 148,
        "h": 146,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 135.1,
        "cy": 246,
        "length": 309.4,
        "thickness": 72,
        "rotation": -60,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 146.4,
        "cy": 148.6,
        "length": 335,
        "thickness": 72,
        "rotation": 41,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 214,
        "cy": 109.6,
        "length": 280,
        "thickness": 71,
        "rotation": 19.2,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 270.2,
        "cy": 284.9,
        "length": 167.6,
        "thickness": 72,
        "rotation": 19.2,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 123.9,
        "cy": 226.6,
        "length": 225.5,
        "thickness": 69,
        "rotation": 41.1,
        "z": 6,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 191.3,
        "y": 70.4,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 213.6,
        "y": 109.6,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 258.6,
        "y": 187.2,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 236.4,
        "y": 148.7,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 281.3,
        "y": 226.7,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 258.9,
        "y": 343.5,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 304.1,
        "y": 343.5,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 236.4,
        "y": 382.2,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 326.1,
        "y": 382.8,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 304.1,
        "y": 421.6,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 281.6,
        "y": 382.6,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 123.6,
        "y": 265.7,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 101.3,
        "y": 304.8,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 191.5,
        "y": 148.4,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 78.7,
        "y": 343.5,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 146.2,
        "y": 226.2,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 168.8,
        "y": 187.7,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 56.5,
        "y": 70.6,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 236.2,
        "y": 226.7,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 214.1,
        "y": 187.6,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 146.4,
        "y": 148.3,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 124.1,
        "y": 109.4,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 78.6,
        "y": 109.3,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 168.9,
        "y": 109.2,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 281.3,
        "y": 148.8,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 258.8,
        "y": 109.8,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 326.4,
        "y": 148.7,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 146.6,
        "y": 70.6,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 101.6,
        "y": 70.5,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 214.2,
        "y": 265.4,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 259,
        "y": 265.6,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 281.6,
        "y": 304.5,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 326.2,
        "y": 304.3,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 78.8,
        "y": 187.3,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 101.2,
        "y": 226.5,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 168.9,
        "y": 265.8,
        "color": 3
      }
    ],
    "boxQueue": [
      4,
      0,
      1,
      2,
      3,
      4,
      1,
      3,
      0,
      2,
      1,
      0
    ],
    "solution": [
      "s22",
      "s28",
      "s32",
      "s6",
      "s8",
      "s30",
      "s10",
      "s4",
      "s23",
      "s24",
      "s7",
      "s27",
      "s33",
      "s9",
      "s25",
      "s0",
      "s31",
      "s26",
      "s21",
      "s1",
      "s12",
      "s3",
      "s35",
      "s17",
      "s34",
      "s5",
      "s11",
      "s29",
      "s18",
      "s20",
      "s15",
      "s14",
      "s19",
      "s13",
      "s2",
      "s16"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.25,
      "initialBoxReadyRatio": 0.4074,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.68,
      "pivotSwingCount": 9,
      "plateLandingCount": 3,
      "swingUncoverCount": 6,
      "chainDropCount": 3
    }
  },
  {
    "id": 23,
    "band": 3,
    "layoutType": "shelf_cascade",
    "seed": 20562066,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 28.6,
        "w": 199,
        "h": 222,
        "arm": 73,
        "variant": "TR",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 36,
        "y": 382,
        "w": 316,
        "h": 60,
        "r": 10,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 255.5,
        "cy": 106.8,
        "length": 164.4,
        "thickness": 52,
        "rotation": -0.3,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 69,
        "y": 343.2,
        "w": 283,
        "h": 73,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 160,
        "y": 8,
        "w": 192,
        "h": 108,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 74.8,
        "w": 159,
        "h": 94,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 188.1,
        "y": 145.9,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 165.5,
        "y": 106.9,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 53.1,
        "y": 68.1,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 98.1,
        "y": 68.1,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 143.3,
        "y": 67.8,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 188.1,
        "y": 223.9,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 75.6,
        "y": 418.7,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 120.8,
        "y": 418.9,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 165.7,
        "y": 418.7,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 210.3,
        "y": 419.1,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 255.7,
        "y": 418.7,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 300.2,
        "y": 418.8,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 210.3,
        "y": 107,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 255.8,
        "y": 106.7,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 300.7,
        "y": 106.6,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 188.1,
        "y": 379.9,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 97.9,
        "y": 379.6,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 233,
        "y": 379.6,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 278.3,
        "y": 379.6,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 143,
        "y": 379.7,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 323.3,
        "y": 379.7,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 188.1,
        "y": 67.9,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 233.2,
        "y": 67.8,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 255.3,
        "y": 28.6,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 300.6,
        "y": 29,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 277.9,
        "y": 67.6,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 210.4,
        "y": 28.8,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 120.7,
        "y": 106.6,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 98,
        "y": 145.8,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 143.2,
        "y": 146,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 52.7,
        "y": 146.1,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 75.2,
        "y": 107,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 30.3,
        "y": 106.7,
        "color": 3
      }
    ],
    "boxQueue": [
      2,
      3,
      0,
      1,
      4,
      1,
      4,
      0,
      3,
      2,
      4
    ],
    "solution": [
      "s8",
      "s15",
      "s20",
      "s32",
      "s16",
      "s24",
      "s18",
      "s28",
      "s30",
      "s27",
      "s5",
      "s11",
      "s17",
      "s4",
      "s0",
      "s23",
      "s22",
      "s9",
      "s21",
      "s3",
      "s19",
      "s25",
      "s14",
      "s2",
      "s6",
      "s29",
      "s10",
      "s7",
      "s31",
      "s26",
      "s13",
      "s12",
      "s1"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1212,
      "initialBoxReadyRatio": 0.4138,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 4,
      "naiveBufferMean": 0.28,
      "pivotSwingCount": 8,
      "plateLandingCount": 0,
      "swingUncoverCount": 1,
      "chainDropCount": 0
    }
  },
  {
    "id": 24,
    "band": 3,
    "layoutType": "pendulum_gate",
    "seed": 20562128,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 135.2,
        "cy": 319,
        "length": 199.8,
        "thickness": 67,
        "rotation": 79.2,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 191.5,
        "cy": 221.6,
        "length": 289.7,
        "thickness": 69,
        "rotation": -0.1,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 165,
        "h": 174,
        "arm": 70,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 169,
        "cy": 104.6,
        "length": 278.4,
        "thickness": 70,
        "rotation": -0.1,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 152,
        "y": 268.6,
        "w": 200,
        "h": 164,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 235,
        "h": 207,
        "arm": 58,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 124,
        "y": 338.8,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 124,
        "y": 260.6,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 146.3,
        "y": 377.3,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 101.7,
        "y": 221.7,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 146.3,
        "y": 221.5,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 236.7,
        "y": 221.3,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 281.4,
        "y": 221.5,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 191.6,
        "y": 221.6,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 34.1,
        "y": 104.8,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 101.4,
        "y": 143.5,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 33.7,
        "y": 26.5,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 56.2,
        "y": 65.7,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 56.4,
        "y": 143.6,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 146.3,
        "y": 143.7,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 213.8,
        "y": 104.8,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 78.8,
        "y": 104.8,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 168.9,
        "y": 104.7,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 123.7,
        "y": 104.6,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 259.2,
        "y": 104.4,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 191.5,
        "y": 299.6,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 281.6,
        "y": 299.4,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 236.4,
        "y": 299.5,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 214.1,
        "y": 338.6,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 259,
        "y": 338.5,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 236.5,
        "y": 377.7,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 123.7,
        "y": 26.7,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 213.9,
        "y": 182.5,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 213.7,
        "y": 26.5,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 169.1,
        "y": 26.6,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 78.7,
        "y": 26.8,
        "color": 3
      }
    ],
    "boxQueue": [
      3,
      1,
      3,
      1,
      4,
      2,
      4,
      0,
      2,
      0
    ],
    "solution": [
      "s13",
      "s19",
      "s20",
      "s6",
      "s3",
      "s1",
      "s16",
      "s29",
      "s0",
      "s21",
      "s24",
      "s22",
      "s18",
      "s5",
      "s23",
      "s17",
      "s28",
      "s7",
      "s9",
      "s26",
      "s27",
      "s4",
      "s15",
      "s10",
      "s25",
      "s11",
      "s2",
      "s12",
      "s8",
      "s14"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1333,
      "initialBoxReadyRatio": 0.4615,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0,
      "pivotSwingCount": 8,
      "plateLandingCount": 1,
      "swingUncoverCount": 3,
      "chainDropCount": 1
    }
  },
  {
    "id": 25,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 20562221,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 136,
        "h": 181,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 129.1,
        "cy": 321.7,
        "length": 262.2,
        "thickness": 72,
        "rotation": -60.1,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 185,
        "cy": 146.2,
        "length": 284,
        "thickness": 61,
        "rotation": 60,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 241.4,
        "cy": 282.7,
        "length": 305.5,
        "thickness": 61,
        "rotation": -60,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 196.5,
        "cy": 88,
        "length": 293.9,
        "thickness": 71,
        "rotation": 10.9,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 275.2,
        "cy": 302.3,
        "length": 243.5,
        "thickness": 61,
        "rotation": -60.1,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 27.7,
        "y": 107.2,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 50.4,
        "y": 68.5,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 95.4,
        "y": 146,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 117.9,
        "y": 29.5,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 27.8,
        "y": 29.3,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 117.9,
        "y": 107.1,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 185.2,
        "y": 224.1,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 162.9,
        "y": 263.4,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 140.4,
        "y": 302.4,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 117.7,
        "y": 341.3,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 95.1,
        "y": 380.2,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 72.9,
        "y": 419.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 207.9,
        "y": 185.3,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 230,
        "y": 224.1,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 185.3,
        "y": 146.3,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 139.9,
        "y": 68.3,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 162.4,
        "y": 107.1,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 230.4,
        "y": 302.1,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 252.8,
        "y": 263.2,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 297.7,
        "y": 185,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 275.4,
        "y": 224,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 207.7,
        "y": 341.4,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 185.1,
        "y": 380.4,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 207.7,
        "y": 107.3,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 297.6,
        "y": 107.4,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 252.6,
        "y": 107,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 95.4,
        "y": 68.5,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 185.4,
        "y": 68.5,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 297.5,
        "y": 263.4,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 275.3,
        "y": 302,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 320.1,
        "y": 224,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 252.5,
        "y": 341.2,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 230.2,
        "y": 380.5,
        "color": 0
      }
    ],
    "boxQueue": [
      4,
      3,
      2,
      1,
      0,
      3,
      1,
      0,
      4,
      2,
      0
    ],
    "solution": [
      "s20",
      "s4",
      "s7",
      "s25",
      "s21",
      "s19",
      "s29",
      "s2",
      "s23",
      "s14",
      "s31",
      "s9",
      "s17",
      "s10",
      "s32",
      "s1",
      "s18",
      "s8",
      "s22",
      "s26",
      "s30",
      "s27",
      "s24",
      "s11",
      "s15",
      "s6",
      "s13",
      "s28",
      "s5",
      "s0",
      "s16",
      "s12",
      "s3"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1212,
      "initialBoxReadyRatio": 0.3793,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 4,
      "naiveBufferMean": 0.28,
      "pivotSwingCount": 6,
      "plateLandingCount": 2,
      "swingUncoverCount": 4,
      "chainDropCount": 2
    }
  },
  {
    "id": 26,
    "band": 4,
    "layoutType": "shelf_cascade",
    "seed": 20661322,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 184,
        "y": 105.3,
        "w": 168,
        "h": 97,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 225.5,
        "cy": 280.5,
        "length": 340,
        "thickness": 70,
        "rotation": 60.2,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 60.8,
        "y": 8,
        "w": 185,
        "h": 205,
        "arm": 61,
        "variant": "TL",
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 370,
        "w": 276,
        "h": 72,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 163,
        "y": 18.1,
        "w": 189,
        "h": 124,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 38,
        "y": 263.7,
        "w": 314,
        "h": 72,
        "r": 10,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 147,
        "cy": 300,
        "length": 321.1,
        "thickness": 68,
        "rotation": 40.9,
        "z": 6,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 214.3,
        "y": 182.8,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 281.8,
        "y": 144,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 237.1,
        "y": 144,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 259,
        "y": 182.8,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 327,
        "y": 144.1,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 304.4,
        "y": 182.8,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 191.9,
        "y": 221.8,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 214.4,
        "y": 261.2,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 236.8,
        "y": 299.8,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 169.5,
        "y": 182.7,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 259.4,
        "y": 338.8,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 281.5,
        "y": 378.2,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 79.4,
        "y": 182.7,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 102,
        "y": 144.3,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 214.4,
        "y": 26.8,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 79.2,
        "y": 104.9,
        "color": 5
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 124.3,
        "y": 26.8,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 169.2,
        "y": 26.8,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 259.1,
        "y": 416.9,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 214.5,
        "y": 417,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 124.3,
        "y": 417.3,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 169.5,
        "y": 416.7,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 34.3,
        "y": 417.3,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 79.4,
        "y": 416.8,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 191.7,
        "y": 65.9,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 214.4,
        "y": 104.9,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 259.4,
        "y": 104.9,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 304,
        "y": 104.8,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 237,
        "y": 66.1,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 281.6,
        "y": 66.1,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 146.6,
        "y": 300,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 281.8,
        "y": 299.8,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 191.6,
        "y": 299.7,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 101.8,
        "y": 300.1,
        "color": 0
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 56.9,
        "y": 300,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 327,
        "y": 300,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 124.2,
        "y": 261.1,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 214.4,
        "y": 338.8,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 56.9,
        "y": 222.1,
        "color": 1
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 79.3,
        "y": 261.1,
        "color": 4
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 169,
        "y": 339,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 237,
        "y": 377.9,
        "color": 0
      }
    ],
    "boxQueue": [
      0,
      5,
      1,
      0,
      4,
      2,
      3,
      2,
      4,
      3,
      1,
      5,
      0,
      3
    ],
    "solution": [
      "s41",
      "s36",
      "s31",
      "s20",
      "s15",
      "s23",
      "s7",
      "s5",
      "s38",
      "s2",
      "s35",
      "s40",
      "s34",
      "s39",
      "s9",
      "s18",
      "s22",
      "s12",
      "s30",
      "s29",
      "s28",
      "s24",
      "s13",
      "s27",
      "s21",
      "s0",
      "s11",
      "s3",
      "s16",
      "s26",
      "s32",
      "s25",
      "s14",
      "s37",
      "s4",
      "s19",
      "s1",
      "s33",
      "s10",
      "s8",
      "s6",
      "s17"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1667,
      "initialBoxReadyRatio": 0.4,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.12,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.92,
      "pivotSwingCount": 12,
      "plateLandingCount": 1,
      "swingUncoverCount": 10,
      "chainDropCount": 1
    }
  },
  {
    "id": 27,
    "band": 4,
    "layoutType": "pendulum_gate",
    "seed": 20661415,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 235.2,
        "cy": 261.6,
        "length": 331.5,
        "thickness": 67,
        "rotation": -69,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 100.1,
        "cy": 222.7,
        "length": 321.4,
        "thickness": 70,
        "rotation": 79,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 178.7,
        "cy": 86.4,
        "length": 334.5,
        "thickness": 65,
        "rotation": 9,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 230,
        "w": 205,
        "h": 212,
        "arm": 60,
        "variant": "BL",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 223.7,
        "cy": 242.4,
        "length": 340,
        "thickness": 67,
        "rotation": 51.1,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 39.5,
        "y": 8,
        "w": 214,
        "h": 161,
        "arm": 68,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 128,
        "y": 34.6,
        "w": 198,
        "h": 172,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 257.8,
        "y": 183.7,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 280.1,
        "y": 144.7,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 190.3,
        "y": 378.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 212.7,
        "y": 339.5,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 235.3,
        "y": 222.5,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 235,
        "y": 300.7,
        "color": 5
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 122.7,
        "y": 339.7,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 100,
        "y": 222.5,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 122.4,
        "y": 261.6,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 100.1,
        "y": 301,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 77.8,
        "y": 184,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 99.8,
        "y": 144.6,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 55,
        "y": 66.9,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 302.4,
        "y": 105.9,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 257.7,
        "y": 105.8,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 212.4,
        "y": 105.6,
        "color": 5
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 99.9,
        "y": 66.9,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 144.9,
        "y": 67,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 32.7,
        "y": 261.5,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 32.6,
        "y": 339.7,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 122.7,
        "y": 417.5,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 167.6,
        "y": 417.5,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 77.3,
        "y": 417.7,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 32.3,
        "y": 417.7,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 190,
        "y": 222.6,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 167.5,
        "y": 183.9,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 257.4,
        "y": 261.7,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 145,
        "y": 144.8,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 280,
        "y": 300.8,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 302.3,
        "y": 340,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 212.8,
        "y": 27.4,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 235,
        "y": 66.5,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 167.5,
        "y": 27.7,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 235.3,
        "y": 144.5,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 122.8,
        "y": 27.9,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 77.6,
        "y": 27.7,
        "color": 1
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 190,
        "y": 144.6,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 212.9,
        "y": 183.7,
        "color": 4
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 167.6,
        "y": 105.6,
        "color": 2
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 302.7,
        "y": 184,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 190.2,
        "y": 66.7,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 280.1,
        "y": 67,
        "color": 3
      }
    ],
    "boxQueue": [
      2,
      3,
      0,
      4,
      1,
      2,
      0,
      1,
      4,
      1,
      3,
      5,
      2,
      5
    ],
    "solution": [
      "s2",
      "s38",
      "s22",
      "s41",
      "s39",
      "s34",
      "s3",
      "s24",
      "s23",
      "s11",
      "s37",
      "s19",
      "s7",
      "s21",
      "s6",
      "s26",
      "s8",
      "s10",
      "s40",
      "s9",
      "s36",
      "s28",
      "s0",
      "s33",
      "s31",
      "s18",
      "s13",
      "s35",
      "s32",
      "s12",
      "s16",
      "s30",
      "s1",
      "s15",
      "s17",
      "s29",
      "s20",
      "s25",
      "s14",
      "s4",
      "s5",
      "s27"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.3929,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.84,
      "pivotSwingCount": 7,
      "plateLandingCount": 2,
      "swingUncoverCount": 7,
      "chainDropCount": 2
    }
  },
  {
    "id": 28,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 20662283,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 120.7,
        "cy": 187.1,
        "length": 287.3,
        "thickness": 60,
        "rotation": -60.2,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 120.9,
        "cy": 303.9,
        "length": 216.1,
        "thickness": 64,
        "rotation": -0.1,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 210.8,
        "cy": 265,
        "length": 264.1,
        "thickness": 69,
        "rotation": -0.1,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 312.1,
        "cy": 245.6,
        "length": 161.6,
        "thickness": 59,
        "rotation": 79,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 255.6,
        "cy": 70.1,
        "length": 180,
        "thickness": 68,
        "rotation": 0.1,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 140.3,
        "y": 110.6,
        "w": 198,
        "h": 95,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 65.2,
        "y": 8,
        "w": 187,
        "h": 121,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 143.5,
        "cy": 343.2,
        "length": 276,
        "thickness": 72,
        "rotation": -23.4,
        "z": 7,
        "material": "darkWood"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 233.3,
        "cy": 226.1,
        "length": 228.4,
        "thickness": 71,
        "rotation": -0.1,
        "z": 8,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 98.3,
        "y": 226.1,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 165.5,
        "y": 108.9,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 121,
        "y": 186.8,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 143.4,
        "y": 148,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 75.8,
        "y": 265.3,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 53.3,
        "y": 304,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 143,
        "y": 304.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 98.2,
        "y": 304,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 188.4,
        "y": 303.8,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 120.7,
        "y": 265.1,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 166,
        "y": 265.3,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 210.6,
        "y": 264.8,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 256.1,
        "y": 264.8,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 300.8,
        "y": 264.8,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 300.6,
        "y": 186.9,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 323.5,
        "y": 304.3,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 188.1,
        "y": 70,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 233,
        "y": 70,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 278,
        "y": 69.8,
        "color": 5
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 323.1,
        "y": 70.2,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 211,
        "y": 186.9,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 165.9,
        "y": 187.3,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 188.3,
        "y": 148.1,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 255.5,
        "y": 186.8,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 233.4,
        "y": 148.1,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 278.1,
        "y": 147.9,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 120.6,
        "y": 109,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 211,
        "y": 109.2,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 143.4,
        "y": 70.2,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 165.7,
        "y": 30.9,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 120.7,
        "y": 31.3,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 210.5,
        "y": 31.3,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 233.4,
        "y": 304.2,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 165.8,
        "y": 342.8,
        "color": 2
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 98.1,
        "y": 382.2,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 120.7,
        "y": 343,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 53.5,
        "y": 382.1,
        "color": 1
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 188.3,
        "y": 225.8,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 233.5,
        "y": 226.1,
        "color": 0
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 143.1,
        "y": 226.2,
        "color": 5
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 278.4,
        "y": 225.9,
        "color": 1
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 323.5,
        "y": 225.9,
        "color": 5
      }
    ],
    "boxQueue": [
      3,
      0,
      2,
      1,
      5,
      2,
      0,
      3,
      1,
      2,
      4,
      5,
      4,
      5
    ],
    "solution": [
      "s9",
      "s24",
      "s37",
      "s19",
      "s2",
      "s12",
      "s23",
      "s11",
      "s0",
      "s22",
      "s36",
      "s28",
      "s39",
      "s29",
      "s41",
      "s31",
      "s33",
      "s4",
      "s35",
      "s38",
      "s32",
      "s5",
      "s25",
      "s6",
      "s21",
      "s27",
      "s40",
      "s15",
      "s3",
      "s7",
      "s10",
      "s34",
      "s30",
      "s17",
      "s18",
      "s26",
      "s16",
      "s20",
      "s8",
      "s14",
      "s1",
      "s13"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1905,
      "initialBoxReadyRatio": 0.3235,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.16,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 7,
      "naiveBufferMean": 0.6,
      "pivotSwingCount": 10,
      "plateLandingCount": 6,
      "swingUncoverCount": 6,
      "chainDropCount": 6
    }
  },
  {
    "id": 29,
    "band": 4,
    "layoutType": "shelf_cascade",
    "seed": 20662314,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 104,
        "w": 172,
        "h": 220,
        "arm": 71,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 190,
        "y": 93.6,
        "w": 162,
        "h": 121,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 218.4,
        "cy": 89.1,
        "length": 224.9,
        "thickness": 68,
        "rotation": -19,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 274.1,
        "w": 312,
        "h": 60,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 162.3,
        "cy": 225.9,
        "length": 208.1,
        "thickness": 55,
        "rotation": -0.2,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 66.6,
        "y": 8,
        "w": 174,
        "h": 214,
        "arm": 66,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 155,
        "h": 82,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "metal"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 31.9,
        "y": 308.5,
        "w": 307,
        "h": 69,
        "r": 10,
        "rotation": 0,
        "z": 7,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 49.5,
        "y": 226,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 49.9,
        "y": 147.9,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 49.6,
        "y": 303.7,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 27.5,
        "y": 264.8,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 230,
        "y": 147.8,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 252,
        "y": 186.9,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 274.5,
        "y": 147.5,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 297.2,
        "y": 187.1,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 319.6,
        "y": 147.5,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 162.2,
        "y": 108.5,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 207.3,
        "y": 108.5,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 229.5,
        "y": 69.6,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 184.9,
        "y": 304.1,
        "color": 5
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 139.5,
        "y": 303.9,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 229.7,
        "y": 303.9,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 94.9,
        "y": 303.7,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 274.5,
        "y": 303.7,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 139.6,
        "y": 226,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 229.8,
        "y": 225.7,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 184.7,
        "y": 225.6,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 94.7,
        "y": 226.1,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 207.5,
        "y": 186.9,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 207.2,
        "y": 31,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 162.1,
        "y": 30.9,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 117.4,
        "y": 30.7,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p6",
        "x": 139.8,
        "y": 69.7,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 94.8,
        "y": 69.6,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 50,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 72.4,
        "y": 30.8,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 27,
        "y": 30.6,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p7",
        "x": 117.5,
        "y": 342.5,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 162.1,
        "y": 342.6,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 252.5,
        "y": 342.9,
        "color": 3
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 207.4,
        "y": 343,
        "color": 0
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 72.3,
        "y": 343,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 297.1,
        "y": 343,
        "color": 4
      }
    ],
    "boxQueue": [
      4,
      1,
      0,
      2,
      4,
      3,
      0,
      2,
      5,
      1,
      5,
      3
    ],
    "solution": [
      "s19",
      "s28",
      "s25",
      "s0",
      "s14",
      "s26",
      "s21",
      "s1",
      "s13",
      "s27",
      "s9",
      "s7",
      "s31",
      "s30",
      "s35",
      "s32",
      "s3",
      "s5",
      "s33",
      "s34",
      "s16",
      "s29",
      "s22",
      "s6",
      "s8",
      "s17",
      "s12",
      "s23",
      "s15",
      "s18",
      "s11",
      "s2",
      "s24",
      "s20",
      "s10",
      "s4"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1667,
      "initialBoxReadyRatio": 0.3667,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.24,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.16,
      "pivotSwingCount": 10,
      "plateLandingCount": 2,
      "swingUncoverCount": 3,
      "chainDropCount": 2
    }
  },
  {
    "id": 30,
    "band": 4,
    "layoutType": "pendulum_gate",
    "seed": 20662407,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 157.6,
        "y": 155.1,
        "w": 164,
        "h": 136,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 100.8,
        "cy": 69.6,
        "length": 166,
        "thickness": 62,
        "rotation": 0.1,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 224.8,
        "cy": 361.9,
        "length": 209,
        "thickness": 68,
        "rotation": 19.4,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 158,
        "y": 84.1,
        "w": 194,
        "h": 162,
        "arm": 59,
        "variant": "TL",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 100.8,
        "cy": 264.3,
        "length": 173.7,
        "thickness": 61,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 145.9,
        "cy": 303.4,
        "length": 264.4,
        "thickness": 69,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 101.7,
        "y": 8,
        "w": 222,
        "h": 192,
        "arm": 52,
        "variant": "TL",
        "rotation": 0,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 123.4,
        "cy": 186.4,
        "length": 165.9,
        "thickness": 58,
        "rotation": -59.7,
        "z": 7,
        "material": "midWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 45.7,
        "y": 266,
        "w": 199,
        "h": 176,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 213.1,
        "y": 264.4,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 303.4,
        "y": 186.2,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 280.9,
        "y": 225.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 213.6,
        "y": 186.1,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 303.4,
        "y": 264.5,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 236.1,
        "y": 225.2,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 145.8,
        "y": 69.6,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 55.8,
        "y": 69.5,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 100.9,
        "y": 69.4,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 213.3,
        "y": 342.3,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 168.6,
        "y": 342.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 280.9,
        "y": 381.6,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 235.9,
        "y": 381.1,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 190.7,
        "y": 225.5,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 191.1,
        "y": 147.3,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 213.5,
        "y": 108.5,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 258.4,
        "y": 108.3,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 303.3,
        "y": 108.2,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 168.1,
        "y": 264.3,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 33.4,
        "y": 264.3,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 78.3,
        "y": 264.4,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 123.6,
        "y": 264.2,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 145.6,
        "y": 303.6,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 55.7,
        "y": 303.3,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 236.1,
        "y": 303.4,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 100.7,
        "y": 303.3,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 191.2,
        "y": 303.5,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 258.2,
        "y": 30.1,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 213.7,
        "y": 30.4,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 303.4,
        "y": 30.1,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 123.6,
        "y": 108.2,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 123.2,
        "y": 30,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 168.5,
        "y": 30.5,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 123.4,
        "y": 186.5,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 146,
        "y": 147.6,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 100.7,
        "y": 225.2,
        "color": 5
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 168.2,
        "y": 420.6,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 123.2,
        "y": 420.4,
        "color": 0
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 100.9,
        "y": 381.4,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 78.7,
        "y": 420.5,
        "color": 2
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 213.6,
        "y": 420.2,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 146,
        "y": 381.3,
        "color": 4
      }
    ],
    "boxQueue": [
      0,
      4,
      2,
      5,
      3,
      1,
      4,
      5,
      1,
      3,
      2,
      1,
      0,
      5
    ],
    "solution": [
      "s1",
      "s37",
      "s36",
      "s30",
      "s41",
      "s7",
      "s15",
      "s39",
      "s19",
      "s11",
      "s13",
      "s35",
      "s40",
      "s33",
      "s21",
      "s5",
      "s29",
      "s31",
      "s18",
      "s32",
      "s14",
      "s0",
      "s17",
      "s27",
      "s28",
      "s23",
      "s34",
      "s20",
      "s38",
      "s10",
      "s2",
      "s25",
      "s12",
      "s26",
      "s4",
      "s9",
      "s22",
      "s16",
      "s3",
      "s8",
      "s6",
      "s24"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2381,
      "initialBoxReadyRatio": 0.3125,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.64,
      "pivotSwingCount": 11,
      "plateLandingCount": 3,
      "swingUncoverCount": 12,
      "chainDropCount": 3
    }
  },
  {
    "id": 31,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 20662717,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 128.1,
        "cy": 284.5,
        "length": 249.2,
        "thickness": 70,
        "rotation": 60,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 60.8,
        "cy": 128.6,
        "length": 231.2,
        "thickness": 69,
        "rotation": 79.1,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 215.6,
        "y": 324,
        "w": 133,
        "h": 118,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 184.4,
        "cy": 108.8,
        "length": 227.4,
        "thickness": 62,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 61.5,
        "y": 115.3,
        "w": 192,
        "h": 155,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 207.1,
        "cy": 265.1,
        "length": 300,
        "thickness": 71,
        "rotation": -19.2,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 184.6,
        "cy": 69.9,
        "length": 263.3,
        "thickness": 61,
        "rotation": -0.1,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 297,
        "cy": 186.7,
        "length": 280,
        "thickness": 68,
        "rotation": 79.2,
        "z": 7,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 139.1,
        "y": 303.7,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 116.8,
        "y": 264.9,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 94.3,
        "y": 225.9,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 161.9,
        "y": 343,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 72.1,
        "y": 187.1,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 49.6,
        "y": 148,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 71.8,
        "y": 108.7,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 252.2,
        "y": 342.7,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 296.8,
        "y": 342.9,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 251.8,
        "y": 420.8,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 297.1,
        "y": 420.9,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 274.3,
        "y": 381.6,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 319.2,
        "y": 381.6,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 117.2,
        "y": 108.8,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 162.2,
        "y": 109.1,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 207,
        "y": 108.9,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 251.6,
        "y": 108.8,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 184.5,
        "y": 147.8,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 207.1,
        "y": 186.8,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 139.6,
        "y": 226.1,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 161.7,
        "y": 186.8,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 229.3,
        "y": 148.2,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 184.6,
        "y": 225.9,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 161.7,
        "y": 264.8,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 206.7,
        "y": 264.7,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 251.8,
        "y": 265.1,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 319.7,
        "y": 225.9,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 274.7,
        "y": 225.6,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 94.5,
        "y": 304.2,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 184.5,
        "y": 70,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 139.2,
        "y": 69.7,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 229.3,
        "y": 69.7,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 94.4,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 274.3,
        "y": 147.9,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 297.1,
        "y": 187.2,
        "color": 5
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 296.8,
        "y": 264.6,
        "color": 1
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 319.4,
        "y": 303.6,
        "color": 2
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 296.7,
        "y": 109,
        "color": 0
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 274.7,
        "y": 69.7,
        "color": 4
      }
    ],
    "boxQueue": [
      2,
      1,
      4,
      3,
      0,
      5,
      4,
      1,
      0,
      3,
      2,
      5,
      2
    ],
    "solution": [
      "s23",
      "s17",
      "s14",
      "s35",
      "s22",
      "s24",
      "s38",
      "s30",
      "s33",
      "s3",
      "s10",
      "s21",
      "s37",
      "s12",
      "s13",
      "s28",
      "s34",
      "s19",
      "s25",
      "s7",
      "s8",
      "s9",
      "s26",
      "s15",
      "s29",
      "s27",
      "s5",
      "s31",
      "s0",
      "s11",
      "s32",
      "s36",
      "s20",
      "s16",
      "s1",
      "s4",
      "s18",
      "s2",
      "s6"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2051,
      "initialBoxReadyRatio": 0.3871,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.2,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 6,
      "naiveBufferMean": 2.28,
      "pivotSwingCount": 9,
      "plateLandingCount": 3,
      "swingUncoverCount": 10,
      "chainDropCount": 3
    }
  },
  {
    "id": 32,
    "band": 4,
    "layoutType": "shelf_cascade",
    "seed": 20662748,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 223.5,
        "cy": 204,
        "length": 215.9,
        "thickness": 66,
        "rotation": 19,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 103.7,
        "y": 8,
        "w": 162,
        "h": 146,
        "arm": 65,
        "variant": "TL",
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 43,
        "y": 264.1,
        "w": 309,
        "h": 74,
        "r": 10,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 109.6,
        "w": 133,
        "h": 122,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 88.6,
        "cy": 164.9,
        "length": 211.6,
        "thickness": 59,
        "rotation": 79.2,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 196.8,
        "y": 32.3,
        "w": 151,
        "h": 106,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 16.2,
        "w": 207,
        "h": 116,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 8,
        "y": 379,
        "w": 281,
        "h": 63,
        "r": 10,
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 194,
        "y": 96.1,
        "w": 158,
        "h": 200,
        "arm": 56,
        "variant": "BR",
        "rotation": 0,
        "z": 8,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 167.3,
        "y": 184.6,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 234.3,
        "y": 223.3,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 279.7,
        "y": 223.3,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 122.1,
        "y": 106.3,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 144.7,
        "y": 67.3,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 212.2,
        "y": 28.6,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 167.1,
        "y": 28.4,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 121.9,
        "y": 28.6,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 189.7,
        "y": 301.2,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 234.3,
        "y": 301.1,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 144.9,
        "y": 301.2,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 99.6,
        "y": 301.3,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 279.7,
        "y": 301.6,
        "color": 5
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 324.5,
        "y": 301.6,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 122.3,
        "y": 184.6,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 99.6,
        "y": 145.5,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 32,
        "y": 184.2,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 77.1,
        "y": 184.6,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 54.7,
        "y": 145.4,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 99.8,
        "y": 223.6,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 77.3,
        "y": 106.1,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 257.3,
        "y": 106.3,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 234.5,
        "y": 67.1,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 279.8,
        "y": 67.5,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 302.2,
        "y": 106.1,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 324.8,
        "y": 67.2,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 167.2,
        "y": 106.6,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 189.4,
        "y": 67.2,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 99.7,
        "y": 67.2,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 32,
        "y": 106.2,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 54.5,
        "y": 67.5,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 166.9,
        "y": 418.6,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 77.1,
        "y": 418.1,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 212.3,
        "y": 418.6,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 257,
        "y": 418.6,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 121.9,
        "y": 418.4,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 31.9,
        "y": 418.3,
        "color": 2
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 324.4,
        "y": 145.4,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 302.3,
        "y": 262.4,
        "color": 0
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 257,
        "y": 262.1,
        "color": 4
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 324.8,
        "y": 223.5,
        "color": 4
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 212.1,
        "y": 262.6,
        "color": 4
      }
    ],
    "boxQueue": [
      0,
      4,
      0,
      2,
      5,
      1,
      5,
      4,
      1,
      0,
      2,
      3,
      2,
      3
    ],
    "solution": [
      "s38",
      "s18",
      "s31",
      "s39",
      "s40",
      "s1",
      "s23",
      "s22",
      "s16",
      "s29",
      "s10",
      "s36",
      "s11",
      "s28",
      "s19",
      "s14",
      "s9",
      "s33",
      "s27",
      "s13",
      "s12",
      "s41",
      "s34",
      "s2",
      "s26",
      "s6",
      "s8",
      "s32",
      "s25",
      "s0",
      "s30",
      "s21",
      "s3",
      "s7",
      "s5",
      "s35",
      "s20",
      "s17",
      "s4",
      "s37",
      "s24",
      "s15"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2381,
      "initialBoxReadyRatio": 0.4688,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.12,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.28,
      "pivotSwingCount": 12,
      "plateLandingCount": 2,
      "swingUncoverCount": 7,
      "chainDropCount": 2
    }
  },
  {
    "id": 33,
    "band": 4,
    "layoutType": "pendulum_gate",
    "seed": 20663740,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 139,
        "y": 239.5,
        "w": 213,
        "h": 167,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 61.8,
        "cy": 163.9,
        "length": 309.4,
        "thickness": 72,
        "rotation": 83.5,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 342,
        "w": 164,
        "h": 100,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 297.8,
        "cy": 261.3,
        "length": 145,
        "thickness": 59,
        "rotation": 59.8,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 10.3,
        "y": 31.1,
        "w": 217,
        "h": 196,
        "arm": 67,
        "variant": "BR",
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 286.9,
        "cy": 163.8,
        "length": 190.4,
        "thickness": 61,
        "rotation": 60.1,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 229,
        "h": 155,
        "arm": 60,
        "variant": "TL",
        "rotation": 0,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 196.8,
        "cy": 124.8,
        "length": 254.2,
        "thickness": 67,
        "rotation": 46.1,
        "z": 7,
        "material": "metal"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 95.5,
        "cy": 144.4,
        "length": 257.8,
        "thickness": 60,
        "rotation": -89.9,
        "z": 8,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 253,
        "y": 261.3,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 185.5,
        "y": 300.4,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 185.5,
        "y": 378.5,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 208.2,
        "y": 261.3,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 253.1,
        "y": 339.1,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 207.8,
        "y": 339.2,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 73,
        "y": 261.4,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 72.7,
        "y": 183.2,
        "color": 5
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 72.8,
        "y": 105.5,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 50.3,
        "y": 144.5,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 50.6,
        "y": 66.3,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 95.5,
        "y": 378.4,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 50.5,
        "y": 378.4,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 140.6,
        "y": 378.4,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 118.2,
        "y": 417,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 27.7,
        "y": 417.3,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 72.8,
        "y": 417.2,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 320.4,
        "y": 300.2,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 298,
        "y": 261.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 275.2,
        "y": 222.4,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 185.5,
        "y": 144.5,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 118.2,
        "y": 182.9,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 162.9,
        "y": 183.2,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 207.9,
        "y": 105.2,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 185.6,
        "y": 66,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 207.9,
        "y": 182.9,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 298.1,
        "y": 183.2,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 320.6,
        "y": 222.5,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 275.7,
        "y": 144,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 253.1,
        "y": 105.1,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 28.2,
        "y": 105.4,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 208.1,
        "y": 27.5,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 73.1,
        "y": 27.3,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 163.1,
        "y": 27.3,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 118,
        "y": 27.2,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 230.7,
        "y": 144.4,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 253,
        "y": 183.2,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 140.6,
        "y": 66.3,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 163,
        "y": 105.4,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 95.3,
        "y": 222.3,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 95.4,
        "y": 144,
        "color": 4
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 95.7,
        "y": 66.5,
        "color": 0
      }
    ],
    "boxQueue": [
      0,
      4,
      0,
      1,
      4,
      1,
      3,
      0,
      4,
      3,
      2,
      5,
      2,
      5
    ],
    "solution": [
      "s26",
      "s1",
      "s22",
      "s31",
      "s27",
      "s40",
      "s41",
      "s5",
      "s35",
      "s30",
      "s17",
      "s4",
      "s15",
      "s0",
      "s3",
      "s37",
      "s33",
      "s2",
      "s36",
      "s13",
      "s19",
      "s12",
      "s28",
      "s29",
      "s25",
      "s16",
      "s14",
      "s18",
      "s38",
      "s39",
      "s34",
      "s6",
      "s21",
      "s10",
      "s11",
      "s24",
      "s8",
      "s9",
      "s32",
      "s23",
      "s7",
      "s20"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3095,
      "initialBoxReadyRatio": 0.5862,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.4,
      "pivotSwingCount": 11,
      "plateLandingCount": 1,
      "swingUncoverCount": 7,
      "chainDropCount": 1
    }
  },
  {
    "id": 34,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 20663802,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 269.6,
        "cy": 87.7,
        "length": 164.4,
        "thickness": 69,
        "rotation": -19.1,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 100.7,
        "cy": 341.4,
        "length": 174.9,
        "thickness": 55,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 145.8,
        "cy": 263,
        "length": 275.9,
        "thickness": 72,
        "rotation": 23.5,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 213.2,
        "cy": 341.2,
        "length": 280,
        "thickness": 71,
        "rotation": 19.2,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 247.2,
        "cy": 204.7,
        "length": 326.5,
        "thickness": 66,
        "rotation": -60,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 172,
        "y": 308,
        "w": 162,
        "h": 134,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 190.8,
        "cy": 224.1,
        "length": 320.8,
        "thickness": 67,
        "rotation": 40.9,
        "z": 6,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 326,
        "y": 68.2,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 280.7,
        "y": 68.5,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 213.2,
        "y": 107.2,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 168.1,
        "y": 341.4,
        "color": 5
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 123.3,
        "y": 341.4,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 78.4,
        "y": 341.4,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 33.2,
        "y": 341.3,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 168.6,
        "y": 262.9,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 100.7,
        "y": 224.1,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 123.6,
        "y": 262.9,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 55.9,
        "y": 224,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 235.6,
        "y": 302,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 280.8,
        "y": 380.4,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 258.5,
        "y": 341.1,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 213.1,
        "y": 341.4,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 100.7,
        "y": 302,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 325.7,
        "y": 380.4,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 145.6,
        "y": 302.2,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 190.8,
        "y": 302.3,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 258.1,
        "y": 185.4,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 303.5,
        "y": 107,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 213.2,
        "y": 263.2,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 280.8,
        "y": 146.5,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 235.6,
        "y": 223.9,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 303.3,
        "y": 341.5,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 235.6,
        "y": 380.5,
        "color": 5
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 190.7,
        "y": 380.4,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 258,
        "y": 419.1,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 303.6,
        "y": 419.1,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 213.4,
        "y": 419.4,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 280.6,
        "y": 302,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 191,
        "y": 224.3,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 168.2,
        "y": 185.2,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 258.3,
        "y": 263.3,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 123.1,
        "y": 185.4,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 101,
        "y": 146.2,
        "color": 4
      }
    ],
    "boxQueue": [
      1,
      3,
      5,
      0,
      1,
      4,
      3,
      2,
      4,
      0,
      5,
      2
    ],
    "solution": [
      "s20",
      "s8",
      "s1",
      "s5",
      "s27",
      "s26",
      "s33",
      "s17",
      "s25",
      "s29",
      "s24",
      "s10",
      "s12",
      "s14",
      "s31",
      "s2",
      "s7",
      "s16",
      "s9",
      "s13",
      "s28",
      "s34",
      "s15",
      "s32",
      "s19",
      "s30",
      "s35",
      "s21",
      "s18",
      "s23",
      "s3",
      "s0",
      "s11",
      "s22",
      "s6",
      "s4"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2778,
      "initialBoxReadyRatio": 0.3462,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.44,
      "pivotSwingCount": 6,
      "plateLandingCount": 2,
      "swingUncoverCount": 7,
      "chainDropCount": 2
    }
  },
  {
    "id": 35,
    "band": 4,
    "layoutType": "shelf_cascade",
    "seed": 20664050,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 115.2,
        "y": 47.1,
        "w": 160,
        "h": 220,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 39.5,
        "y": 153.1,
        "w": 165,
        "h": 100,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 149,
        "y": 115.2,
        "w": 203,
        "h": 184,
        "arm": 74,
        "variant": "TR",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 370,
        "w": 276,
        "h": 72,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 303,
        "w": 275,
        "h": 74,
        "r": 10,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 88.6,
        "cy": 164.8,
        "length": 164,
        "thickness": 69,
        "rotation": -19.1,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 189,
        "h": 78,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 145.2,
        "cy": 106.2,
        "length": 206.9,
        "thickness": 56,
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 234.8,
        "y": 223.1,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 235.2,
        "y": 67,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 145,
        "y": 67.4,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 235.1,
        "y": 145.6,
        "color": 5
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 189.8,
        "y": 67.4,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 167.7,
        "y": 184.6,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 122.4,
        "y": 184.2,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 145,
        "y": 223.1,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 100,
        "y": 223.3,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 77.6,
        "y": 184.3,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 302.6,
        "y": 262.2,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 325,
        "y": 223.4,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 324.7,
        "y": 145.2,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 189.7,
        "y": 145.1,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 280,
        "y": 145.2,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 77.4,
        "y": 418.3,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 257.2,
        "y": 418.2,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 122.7,
        "y": 418.4,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 32.6,
        "y": 418,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 212.4,
        "y": 418.4,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 167.4,
        "y": 418.3,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 212.2,
        "y": 340.5,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 167.2,
        "y": 340.4,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 122.4,
        "y": 340,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 77.5,
        "y": 340.3,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 257.7,
        "y": 340.2,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 32.6,
        "y": 340.1,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 32.3,
        "y": 184.2,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 99.9,
        "y": 145,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 144.8,
        "y": 145.3,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 99.9,
        "y": 67.2,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 32.7,
        "y": 28.1,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 54.9,
        "y": 67.3,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 167.5,
        "y": 28.1,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 122.3,
        "y": 28.4,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 77.3,
        "y": 28.3,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 167.4,
        "y": 106.4,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 77.7,
        "y": 106.1,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 212.6,
        "y": 106.2,
        "color": 0
      }
    ],
    "boxQueue": [
      0,
      1,
      5,
      4,
      2,
      3,
      1,
      2,
      3,
      0,
      3,
      4,
      5
    ],
    "solution": [
      "s36",
      "s15",
      "s0",
      "s29",
      "s20",
      "s19",
      "s23",
      "s17",
      "s10",
      "s8",
      "s28",
      "s18",
      "s21",
      "s37",
      "s31",
      "s14",
      "s7",
      "s1",
      "s11",
      "s12",
      "s22",
      "s26",
      "s34",
      "s32",
      "s33",
      "s25",
      "s5",
      "s6",
      "s38",
      "s13",
      "s9",
      "s27",
      "s35",
      "s24",
      "s16",
      "s30",
      "s3",
      "s2",
      "s4"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1538,
      "initialBoxReadyRatio": 0.3333,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.6,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.08,
      "pivotSwingCount": 8,
      "plateLandingCount": 5,
      "swingUncoverCount": 4,
      "chainDropCount": 5
    }
  },
  {
    "id": 36,
    "band": 5,
    "layoutType": "pendulum_gate",
    "seed": 20762252,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 222.2,
        "cy": 280.4,
        "length": 226.4,
        "thickness": 72,
        "rotation": 60.1,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 132.4,
        "cy": 124.5,
        "length": 221.2,
        "thickness": 70,
        "rotation": 60.1,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 278.3,
        "cy": 221.9,
        "length": 175.5,
        "thickness": 56,
        "rotation": -60,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 188.4,
        "cy": 377.9,
        "length": 184.3,
        "thickness": 59,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 8,
        "y": 120.7,
        "w": 227,
        "h": 154,
        "arm": 71,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 278.3,
        "cy": 182.9,
        "length": 155.8,
        "thickness": 68,
        "rotation": 40.9,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 8,
        "y": 226,
        "w": 232,
        "h": 216,
        "arm": 62,
        "variant": "BR",
        "rotation": 0,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 233.2,
        "cy": 66.2,
        "length": 233.2,
        "thickness": 69,
        "rotation": 0,
        "z": 7,
        "material": "midWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 32.6,
        "y": 8,
        "w": 175,
        "h": 169,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "lightWood"
      },
      {
        "id": "p9",
        "type": "lShape",
        "x": 8,
        "y": 189.2,
        "w": 185,
        "h": 189,
        "arm": 71,
        "variant": "BL",
        "rotation": 0,
        "z": 9,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 188.6,
        "y": 222.1,
        "color": 6
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 210.6,
        "y": 260.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 255.7,
        "y": 338.6,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 233.2,
        "y": 299.9,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 166.1,
        "y": 183.1,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 143.1,
        "y": 143.8,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 120.8,
        "y": 104.9,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 98.6,
        "y": 65.9,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 300.9,
        "y": 182.7,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 255.6,
        "y": 261.1,
        "color": 5
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 278.5,
        "y": 221.8,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 188.3,
        "y": 377.7,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 143.2,
        "y": 377.9,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 233.5,
        "y": 377.9,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p4",
        "x": 53.2,
        "y": 222,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p4",
        "x": 30.6,
        "y": 182.7,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 98.4,
        "y": 143.6,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 53.1,
        "y": 143.7,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 188.5,
        "y": 143.7,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p5",
        "x": 255.7,
        "y": 182.8,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 233.4,
        "y": 144,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 323.2,
        "y": 221.8,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p6",
        "x": 211,
        "y": 338.6,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p6",
        "x": 120.7,
        "y": 417,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p6",
        "x": 166,
        "y": 416.7,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p6",
        "x": 75.8,
        "y": 417.2,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 210.9,
        "y": 416.8,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 30.6,
        "y": 416.9,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p7",
        "x": 143.1,
        "y": 66.2,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p7",
        "x": 233.6,
        "y": 65.7,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p7",
        "x": 188.5,
        "y": 65.7,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 278.5,
        "y": 66,
        "color": 6
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 323.3,
        "y": 66.2,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p8",
        "x": 76.1,
        "y": 104.9,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p8",
        "x": 120.5,
        "y": 26.7,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p8",
        "x": 76,
        "y": 26.7,
        "color": 6
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 165.9,
        "y": 104.7,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 53.5,
        "y": 65.6,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 165.8,
        "y": 27,
        "color": 0
      },
      {
        "id": "s39",
        "plateId": "p9",
        "x": 120.7,
        "y": 338.7,
        "color": 6
      },
      {
        "id": "s40",
        "plateId": "p9",
        "x": 30.7,
        "y": 339,
        "color": 1
      },
      {
        "id": "s41",
        "plateId": "p9",
        "x": 165.9,
        "y": 338.9,
        "color": 6
      },
      {
        "id": "s42",
        "plateId": "p9",
        "x": 75.6,
        "y": 338.9,
        "color": 6
      },
      {
        "id": "s43",
        "plateId": "p9",
        "x": 53.6,
        "y": 299.9,
        "color": 0
      },
      {
        "id": "s44",
        "plateId": "p9",
        "x": 31,
        "y": 261,
        "color": 1
      }
    ],
    "boxQueue": [
      4,
      0,
      5,
      6,
      1,
      2,
      3,
      5,
      0,
      6,
      2,
      3,
      1,
      4,
      3
    ],
    "solution": [
      "s32",
      "s25",
      "s26",
      "s38",
      "s22",
      "s36",
      "s2",
      "s9",
      "s19",
      "s41",
      "s39",
      "s35",
      "s40",
      "s34",
      "s44",
      "s37",
      "s24",
      "s20",
      "s29",
      "s23",
      "s3",
      "s33",
      "s27",
      "s13",
      "s1",
      "s30",
      "s43",
      "s0",
      "s31",
      "s42",
      "s16",
      "s6",
      "s12",
      "s21",
      "s11",
      "s14",
      "s7",
      "s15",
      "s8",
      "s10",
      "s28",
      "s17",
      "s18",
      "s4",
      "s5"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 10,
      "colorCount": 7,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3778,
      "initialBoxReadyRatio": 0.25,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 7,
      "naiveBufferMean": 1.84,
      "pivotSwingCount": 6,
      "plateLandingCount": 7,
      "swingUncoverCount": 5,
      "chainDropCount": 7
    }
  },
  {
    "id": 37,
    "band": 5,
    "layoutType": "bars_weave",
    "seed": 20763678,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 143.7,
        "cy": 381.6,
        "length": 261.4,
        "thickness": 60,
        "rotation": 0.1,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 143.7,
        "cy": 225.7,
        "length": 339.7,
        "thickness": 72,
        "rotation": 79.1,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 229.8,
        "y": 8,
        "w": 122,
        "h": 129,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 211.2,
        "cy": 108.7,
        "length": 280,
        "thickness": 72,
        "rotation": 19.1,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 244.9,
        "cy": 245,
        "length": 319,
        "thickness": 68,
        "rotation": 59.9,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 134,
        "h": 133,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 211.4,
        "cy": 264.7,
        "length": 259.9,
        "thickness": 65,
        "rotation": 59.9,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 75.9,
        "cy": 303.6,
        "length": 147.8,
        "thickness": 70,
        "rotation": 40.8,
        "z": 7,
        "material": "slate"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 233.9,
        "cy": 342.7,
        "length": 205.8,
        "thickness": 69,
        "rotation": 40.8,
        "z": 8,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 188.7,
        "y": 381.9,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 233.9,
        "y": 381.7,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 53.5,
        "y": 381.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 143.5,
        "y": 381.6,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 98.7,
        "y": 381.3,
        "color": 6
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 143.5,
        "y": 303.8,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 166.3,
        "y": 342.9,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 166.4,
        "y": 264.9,
        "color": 5
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 143.5,
        "y": 225.8,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 143.8,
        "y": 147.5,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 120.9,
        "y": 186.7,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 256.3,
        "y": 108.9,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 323.8,
        "y": 69.8,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 278.7,
        "y": 69.9,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 301.3,
        "y": 30.4,
        "color": 6
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 301,
        "y": 108.5,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 255.9,
        "y": 30.9,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 166.3,
        "y": 108.7,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 211.1,
        "y": 108.8,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 278.8,
        "y": 147.4,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 323.8,
        "y": 147.6,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 143.9,
        "y": 69.7,
        "color": 6
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 98.6,
        "y": 69.7,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 211,
        "y": 186.4,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 188.5,
        "y": 147.6,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 233.5,
        "y": 225.5,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 256,
        "y": 264.5,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 278.5,
        "y": 303.8,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 301.3,
        "y": 342.3,
        "color": 6
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 121,
        "y": 108.5,
        "color": 6
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 31.1,
        "y": 108.7,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 53.4,
        "y": 69.6,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 76,
        "y": 108.6,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 121.1,
        "y": 30.9,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 76.2,
        "y": 30.6,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 211.4,
        "y": 264.4,
        "color": 5
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 166.3,
        "y": 186.8,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 256.4,
        "y": 342.5,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 188.8,
        "y": 225.9,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 233.5,
        "y": 303.5,
        "color": 0
      },
      {
        "id": "s40",
        "plateId": "p7",
        "x": 98.9,
        "y": 303.6,
        "color": 4
      },
      {
        "id": "s41",
        "plateId": "p7",
        "x": 53.4,
        "y": 303.8,
        "color": 4
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 188.9,
        "y": 303.8,
        "color": 5
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 210.9,
        "y": 342.4,
        "color": 4
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 278.8,
        "y": 381.5,
        "color": 0
      }
    ],
    "boxQueue": [
      5,
      2,
      6,
      5,
      3,
      1,
      6,
      2,
      4,
      3,
      4,
      1,
      0,
      5,
      0
    ],
    "solution": [
      "s19",
      "s7",
      "s42",
      "s13",
      "s25",
      "s20",
      "s12",
      "s28",
      "s21",
      "s33",
      "s35",
      "s30",
      "s9",
      "s27",
      "s36",
      "s34",
      "s32",
      "s26",
      "s29",
      "s4",
      "s14",
      "s18",
      "s2",
      "s8",
      "s40",
      "s24",
      "s6",
      "s31",
      "s38",
      "s5",
      "s41",
      "s16",
      "s43",
      "s10",
      "s22",
      "s23",
      "s3",
      "s15",
      "s44",
      "s1",
      "s11",
      "s37",
      "s39",
      "s17",
      "s0"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2,
      "initialBoxReadyRatio": 0.3333,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.12,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.28,
      "pivotSwingCount": 9,
      "plateLandingCount": 9,
      "swingUncoverCount": 4,
      "chainDropCount": 9
    }
  },
  {
    "id": 38,
    "band": 5,
    "layoutType": "shelf_cascade",
    "seed": 20763864,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 9.6,
        "y": 8,
        "w": 238,
        "h": 174,
        "arm": 60,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 138.2,
        "w": 186,
        "h": 110,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 100.5,
        "y": 21,
        "w": 183,
        "h": 105,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 303.8,
        "w": 314,
        "h": 71,
        "r": 10,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 40,
        "y": 269.8,
        "w": 312,
        "h": 61,
        "r": 10,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 78.4,
        "cy": 144.3,
        "length": 261.8,
        "thickness": 72,
        "rotation": 73.8,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 149,
        "y": 8,
        "w": 203,
        "h": 109,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 134.7,
        "y": 105.6,
        "w": 200,
        "h": 211,
        "arm": 68,
        "variant": "TR",
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 100.9,
        "cy": 144.4,
        "length": 178.5,
        "thickness": 57,
        "rotation": -0.1,
        "z": 8,
        "material": "slate"
      },
      {
        "id": "p9",
        "type": "bar",
        "cx": 236,
        "cy": 144.6,
        "length": 291.9,
        "thickness": 72,
        "rotation": -60.1,
        "z": 9,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 33.5,
        "y": 105.4,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 168.6,
        "y": 27.1,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 78.6,
        "y": 27.3,
        "color": 6
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 33.6,
        "y": 27.6,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 78.4,
        "y": 183.6,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 168.4,
        "y": 183.6,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 33.6,
        "y": 183.2,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 123.5,
        "y": 183.6,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 145.8,
        "y": 222.5,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 55.8,
        "y": 222.6,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 168.2,
        "y": 105.5,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 123.2,
        "y": 105.5,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 145.6,
        "y": 66.3,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 191,
        "y": 66.5,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 213.6,
        "y": 105.1,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 123.2,
        "y": 339.5,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 168.4,
        "y": 339.3,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 33.6,
        "y": 339.4,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 78.2,
        "y": 339.3,
        "color": 5
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 303.1,
        "y": 339.5,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 213.3,
        "y": 339.4,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 146.1,
        "y": 300.5,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 100.9,
        "y": 300.5,
        "color": 6
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 190.7,
        "y": 300.6,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 235.8,
        "y": 300.5,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 281.1,
        "y": 300.3,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 325.8,
        "y": 300.4,
        "color": 6
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 55.8,
        "y": 66.6,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 101,
        "y": 222,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 258.1,
        "y": 27.6,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 303.6,
        "y": 27.5,
        "color": 6
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 213.2,
        "y": 27.1,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 235.6,
        "y": 66.4,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 326.1,
        "y": 66.4,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 190.6,
        "y": 144.6,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 235.9,
        "y": 144.1,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 303.4,
        "y": 183.4,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 280.7,
        "y": 144.1,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 146.1,
        "y": 144.3,
        "color": 6
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 100.9,
        "y": 144.6,
        "color": 2
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 55.6,
        "y": 144.5,
        "color": 1
      },
      {
        "id": "s41",
        "plateId": "p9",
        "x": 191.1,
        "y": 222.5,
        "color": 6
      },
      {
        "id": "s42",
        "plateId": "p9",
        "x": 213.3,
        "y": 183.6,
        "color": 4
      },
      {
        "id": "s43",
        "plateId": "p9",
        "x": 280.8,
        "y": 66.6,
        "color": 2
      },
      {
        "id": "s44",
        "plateId": "p9",
        "x": 258.6,
        "y": 105.2,
        "color": 5
      }
    ],
    "boxQueue": [
      6,
      4,
      5,
      0,
      2,
      5,
      2,
      1,
      3,
      0,
      3,
      6,
      4,
      1,
      0
    ],
    "solution": [
      "s38",
      "s41",
      "s2",
      "s27",
      "s42",
      "s20",
      "s23",
      "s44",
      "s18",
      "s19",
      "s16",
      "s5",
      "s32",
      "s15",
      "s39",
      "s17",
      "s24",
      "s6",
      "s12",
      "s34",
      "s43",
      "s29",
      "s40",
      "s11",
      "s31",
      "s36",
      "s33",
      "s4",
      "s7",
      "s35",
      "s0",
      "s37",
      "s21",
      "s22",
      "s30",
      "s26",
      "s28",
      "s9",
      "s3",
      "s8",
      "s14",
      "s25",
      "s13",
      "s10",
      "s1"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 10,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2667,
      "initialBoxReadyRatio": 0.2727,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 3,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.76,
      "pivotSwingCount": 14,
      "plateLandingCount": 4,
      "swingUncoverCount": 11,
      "chainDropCount": 4
    }
  },
  {
    "id": 39,
    "band": 5,
    "layoutType": "pendulum_gate",
    "seed": 20764732,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 202.1,
        "y": 315,
        "w": 128,
        "h": 127,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 8,
        "y": 223,
        "w": 225,
        "h": 219,
        "arm": 73,
        "variant": "TL",
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 97.4,
        "cy": 105.9,
        "length": 175.3,
        "thickness": 63,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 108.7,
        "cy": 320.4,
        "length": 254.2,
        "thickness": 72,
        "rotation": 59.9,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 254.7,
        "cy": 106.2,
        "length": 156.1,
        "thickness": 53,
        "rotation": 60,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 76.1,
        "y": 8,
        "w": 180,
        "h": 175,
        "arm": 68,
        "variant": "BR",
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 122,
        "y": 92.2,
        "w": 230,
        "h": 160,
        "arm": 57,
        "variant": "BR",
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 209.9,
        "cy": 340.2,
        "length": 222.9,
        "thickness": 67,
        "rotation": -60.1,
        "z": 7,
        "material": "metal"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 232.4,
        "cy": 300.8,
        "length": 232.2,
        "thickness": 71,
        "rotation": 0.1,
        "z": 8,
        "material": "darkWood"
      },
      {
        "id": "p9",
        "type": "bar",
        "cx": 153.7,
        "cy": 125.5,
        "length": 230.3,
        "thickness": 66,
        "rotation": 79.2,
        "z": 9,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 300.1,
        "y": 340.1,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 232.2,
        "y": 378.8,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 277.5,
        "y": 378.7,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 255.1,
        "y": 417.8,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 299.6,
        "y": 417.8,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 255.1,
        "y": 340.1,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 164.7,
        "y": 261.9,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 209.7,
        "y": 262.1,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 119.6,
        "y": 261.7,
        "color": 6
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 52.6,
        "y": 300.9,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 52.5,
        "y": 378.9,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 165,
        "y": 105.9,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 120,
        "y": 106.1,
        "color": 5
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 75,
        "y": 106.1,
        "color": 6
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 29.7,
        "y": 105.9,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 142.6,
        "y": 378.9,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 120.1,
        "y": 339.7,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 97.5,
        "y": 300.9,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 74.8,
        "y": 261.9,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 277.2,
        "y": 145.2,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 254.9,
        "y": 106.2,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 232.1,
        "y": 67.2,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 232.3,
        "y": 145.2,
        "color": 6
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 210.1,
        "y": 27.8,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 142.4,
        "y": 144.9,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 187.1,
        "y": 144.9,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 97.3,
        "y": 144.9,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 209.8,
        "y": 106.2,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 277.6,
        "y": 222.9,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 322.2,
        "y": 222.7,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 142.2,
        "y": 223.2,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 322.3,
        "y": 145.2,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 187.4,
        "y": 223.1,
        "color": 5
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 232.4,
        "y": 222.9,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 165,
        "y": 418.1,
        "color": 6
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 209.8,
        "y": 339.9,
        "color": 1
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 254.7,
        "y": 262.2,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 232.4,
        "y": 301,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 187.2,
        "y": 379.2,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 187.5,
        "y": 300.9,
        "color": 1
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 142.3,
        "y": 300.6,
        "color": 4
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 277.1,
        "y": 301,
        "color": 0
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 322.5,
        "y": 301,
        "color": 2
      },
      {
        "id": "s43",
        "plateId": "p9",
        "x": 164.9,
        "y": 184.1,
        "color": 6
      },
      {
        "id": "s44",
        "plateId": "p9",
        "x": 142.5,
        "y": 66.9,
        "color": 6
      }
    ],
    "boxQueue": [
      6,
      3,
      2,
      0,
      1,
      4,
      1,
      6,
      4,
      5,
      3,
      2,
      5,
      1,
      0
    ],
    "solution": [
      "s22",
      "s34",
      "s43",
      "s9",
      "s4",
      "s38",
      "s5",
      "s42",
      "s31",
      "s14",
      "s41",
      "s28",
      "s33",
      "s19",
      "s35",
      "s36",
      "s25",
      "s18",
      "s27",
      "s23",
      "s39",
      "s13",
      "s8",
      "s44",
      "s10",
      "s40",
      "s16",
      "s12",
      "s32",
      "s0",
      "s11",
      "s24",
      "s17",
      "s29",
      "s6",
      "s26",
      "s37",
      "s2",
      "s30",
      "s15",
      "s20",
      "s1",
      "s7",
      "s3",
      "s21"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 10,
      "colorCount": 7,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2,
      "initialBoxReadyRatio": 0.2778,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.2,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.4,
      "pivotSwingCount": 11,
      "plateLandingCount": 13,
      "swingUncoverCount": 7,
      "chainDropCount": 13
    }
  },
  {
    "id": 40,
    "band": 5,
    "layoutType": "bars_weave",
    "seed": 20764949,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 59,
        "w": 213,
        "h": 166,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 186.4,
        "cy": 339.2,
        "length": 232.1,
        "thickness": 69,
        "rotation": -41.2,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 186.3,
        "cy": 261.3,
        "length": 235.2,
        "thickness": 55,
        "rotation": -0.1,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 231.5,
        "cy": 222.4,
        "length": 236.3,
        "thickness": 66,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 163.8,
        "cy": 378.1,
        "length": 292.9,
        "thickness": 62,
        "rotation": 0.1,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 186.4,
        "cy": 66.2,
        "length": 278.4,
        "thickness": 67,
        "rotation": 0.1,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 85.3,
        "cy": 241.7,
        "length": 215.7,
        "thickness": 61,
        "rotation": -60,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 276.5,
        "cy": 222.3,
        "length": 340,
        "thickness": 72,
        "rotation": 79.1,
        "z": 7,
        "material": "metal"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 164,
        "h": 150,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 29.2,
        "y": 183.1,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 141.4,
        "y": 144.5,
        "color": 6
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 74,
        "y": 183.1,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 163.7,
        "y": 183.4,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 96.3,
        "y": 144.1,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 163.8,
        "y": 105.3,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 231.2,
        "y": 299.9,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 208.9,
        "y": 339.2,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 164.1,
        "y": 338.9,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 209.2,
        "y": 261.3,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 163.9,
        "y": 261.5,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 118.7,
        "y": 261.4,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 253.9,
        "y": 261.2,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 141.3,
        "y": 222.4,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 186.4,
        "y": 222,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 231.7,
        "y": 222.1,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 276.5,
        "y": 222.1,
        "color": 6
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 321.6,
        "y": 222.4,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 51.3,
        "y": 378,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 231.4,
        "y": 378.5,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 96.5,
        "y": 378.4,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 141.6,
        "y": 378.4,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 276.2,
        "y": 378.2,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 186.2,
        "y": 378.4,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 96.2,
        "y": 66,
        "color": 6
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 141.2,
        "y": 65.9,
        "color": 6
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 186.3,
        "y": 66.1,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 231.6,
        "y": 66.3,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 276.6,
        "y": 66.4,
        "color": 6
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 118.9,
        "y": 183.3,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 96.5,
        "y": 222.1,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 51.6,
        "y": 300,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 73.9,
        "y": 261.5,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 276.6,
        "y": 300.4,
        "color": 0
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 254,
        "y": 183.5,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 298.8,
        "y": 261.1,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 276.4,
        "y": 144.2,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 299.1,
        "y": 339.2,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 253.9,
        "y": 105.3,
        "color": 1
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 51.3,
        "y": 66.2,
        "color": 1
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 74.2,
        "y": 27,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 119.2,
        "y": 26.9,
        "color": 4
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 119.2,
        "y": 105.1,
        "color": 5
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 28.9,
        "y": 105.3,
        "color": 0
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 73.8,
        "y": 104.9,
        "color": 5
      }
    ],
    "boxQueue": [
      3,
      5,
      1,
      3,
      1,
      5,
      2,
      3,
      2,
      0,
      4,
      0,
      6,
      4,
      6
    ],
    "solution": [
      "s35",
      "s31",
      "s40",
      "s19",
      "s23",
      "s42",
      "s39",
      "s30",
      "s11",
      "s17",
      "s7",
      "s2",
      "s38",
      "s6",
      "s37",
      "s44",
      "s26",
      "s10",
      "s34",
      "s0",
      "s13",
      "s14",
      "s29",
      "s20",
      "s8",
      "s9",
      "s15",
      "s3",
      "s33",
      "s43",
      "s36",
      "s41",
      "s18",
      "s5",
      "s21",
      "s4",
      "s28",
      "s1",
      "s24",
      "s32",
      "s22",
      "s27",
      "s16",
      "s12",
      "s25"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2222,
      "initialBoxReadyRatio": 0.4286,
      "naiveTrials": 25,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.64,
      "pivotSwingCount": 16,
      "plateLandingCount": 2,
      "swingUncoverCount": 4,
      "chainDropCount": 2
    }
  }
];
