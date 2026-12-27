export const GENERATOR_META = {
  "seed": 20261227,
  "trials": 50,
  "band": "all",
  "limit": null,
  "totalTries": 609
};

export const STAGES = [
  {
    "id": 1,
    "band": 1,
    "layoutType": "bars_weave",
    "seed": 20261234,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 125.8,
        "y": 236.2,
        "w": 177,
        "h": 181,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 220.4,
        "cy": 246.5,
        "length": 243.1,
        "thickness": 73,
        "rotation": 79,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 85.3,
        "cy": 129.2,
        "length": 234.1,
        "thickness": 71,
        "rotation": -78.9,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 122,
        "y": 289.2,
        "w": 230,
        "h": 143,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 208.8,
        "y": 343.6,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 186.3,
        "y": 304.7,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 164.2,
        "y": 343.7,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 209.2,
        "y": 265.6,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 164,
        "y": 266,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 231.6,
        "y": 382.6,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 231.7,
        "y": 304.9,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 231.1,
        "y": 226.9,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 209,
        "y": 188,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 74.1,
        "y": 109.5,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 96.7,
        "y": 70.7,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 73.8,
        "y": 187.6,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 96.5,
        "y": 149,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 254.2,
        "y": 343.8,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 141.2,
        "y": 382.8,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 298.9,
        "y": 343.7,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 276.4,
        "y": 382.6,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 186.3,
        "y": 382.9,
        "color": 2
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      2,
      1,
      0
    ],
    "solution": [
      "s11",
      "s8",
      "s10",
      "s13",
      "s17",
      "s12",
      "s14",
      "s4",
      "s15",
      "s9",
      "s7",
      "s16",
      "s5",
      "s1",
      "s6",
      "s2",
      "s0",
      "s3"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 4,
      "colorCount": 3,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.75,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 2,
    "band": 1,
    "layoutType": "frame_stack",
    "seed": 20261296,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 25.6,
        "y": 36.2,
        "w": 176,
        "h": 149,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 8,
        "y": 110.5,
        "w": 250,
        "h": 221,
        "arm": 57,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 117.8,
        "y": 8,
        "w": 211,
        "h": 169,
        "arm": 66,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 168.1,
        "w": 240,
        "h": 148,
        "arm": 55,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 169.3,
        "y": 109.1,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 101.4,
        "y": 70.1,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 79.2,
        "y": 108.7,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 146.4,
        "y": 147.9,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 146.6,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 56.6,
        "y": 147.7,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 101.7,
        "y": 147.8,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 191.2,
        "y": 148.1,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 236.6,
        "y": 148.1,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 281.5,
        "y": 147.8,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p3",
        "x": 214.3,
        "y": 187,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 214.2,
        "y": 264.9,
        "color": 2
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      2
    ],
    "solution": [
      "s1",
      "s2",
      "s9",
      "s11",
      "s8",
      "s10",
      "s5",
      "s6",
      "s7",
      "s4",
      "s0",
      "s3"
    ],
    "metrics": {
      "screwCount": 12,
      "plateCount": 4,
      "colorCount": 3,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.25,
      "initialBoxReadyRatio": 0.6667,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 3,
    "band": 1,
    "layoutType": "scattered_layers",
    "seed": 20261358,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 24.8,
        "y": 98.9,
        "w": 216,
        "h": 201,
        "arm": 72,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 127,
        "y": 233,
        "w": 225,
        "h": 209,
        "arm": 78,
        "variant": "BL",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 118,
        "y": 291,
        "w": 234,
        "h": 143,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 100.2,
        "y": 148.3,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 145.5,
        "y": 148.6,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 78.1,
        "y": 265.2,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 145.4,
        "y": 304.5,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 167.9,
        "y": 265.3,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 190.3,
        "y": 382.7,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 212.6,
        "y": 421.7,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 145.6,
        "y": 382.4,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 257.6,
        "y": 421.4,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 167.8,
        "y": 343.2,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 235.3,
        "y": 382.2,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 213.1,
        "y": 343.5,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 257.6,
        "y": 343.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 280.6,
        "y": 382.5,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 302.6,
        "y": 343.5,
        "color": 1
      }
    ],
    "boxQueue": [
      1,
      0,
      2,
      1,
      2
    ],
    "solution": [
      "s0",
      "s1",
      "s14",
      "s11",
      "s4",
      "s10",
      "s2",
      "s9",
      "s12",
      "s13",
      "s5",
      "s8",
      "s6",
      "s7",
      "s3"
    ],
    "metrics": {
      "screwCount": 15,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.7,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 4,
    "band": 1,
    "layoutType": "bars_weave",
    "seed": 20261420,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 93.7,
        "y": 69.1,
        "w": 211,
        "h": 135,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 178,
        "h": 205,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 12,
        "y": 8,
        "w": 199,
        "h": 128,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 208.4,
        "y": 184.7,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 163.3,
        "y": 106.5,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 253.5,
        "y": 106.7,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 253.2,
        "y": 184.6,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 163.4,
        "y": 185,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 208.2,
        "y": 106.9,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 118.5,
        "y": 185.1,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 140.7,
        "y": 67.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 118.3,
        "y": 106.9,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 140.6,
        "y": 146.1,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 95.9,
        "y": 67.6,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 96.2,
        "y": 145.9,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 73.4,
        "y": 106.7,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 118.1,
        "y": 29,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 185.9,
        "y": 67.8,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 51.1,
        "y": 67.6,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 163.5,
        "y": 28.8,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 73.5,
        "y": 28.7,
        "color": 1
      }
    ],
    "boxQueue": [
      0,
      2,
      1,
      2,
      1,
      0
    ],
    "solution": [
      "s15",
      "s16",
      "s11",
      "s9",
      "s13",
      "s2",
      "s17",
      "s6",
      "s0",
      "s12",
      "s3",
      "s14",
      "s8",
      "s7",
      "s5",
      "s10",
      "s1",
      "s4"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.75,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 5,
    "band": 1,
    "layoutType": "frame_stack",
    "seed": 20261451,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 181,
        "y": 8,
        "w": 171,
        "h": 214,
        "arm": 62,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 149,
        "y": 8,
        "w": 203,
        "h": 159,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 162.9,
        "y": 233,
        "w": 184,
        "h": 209,
        "arm": 63,
        "variant": "BR",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 215.9,
        "y": 187.6,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 305.8,
        "y": 31.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 215.6,
        "y": 109.9,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 216,
        "y": 31.4,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 171,
        "y": 31.6,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 260.6,
        "y": 31.8,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 328.4,
        "y": 148.8,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 328.2,
        "y": 70.7,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 305.7,
        "y": 265.8,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 328.2,
        "y": 304.5,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 305.6,
        "y": 343.9,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 328.5,
        "y": 382.7,
        "color": 0
      }
    ],
    "boxQueue": [
      1,
      0,
      2,
      0
    ],
    "solution": [
      "s10",
      "s6",
      "s8",
      "s0",
      "s5",
      "s4",
      "s2",
      "s7",
      "s9",
      "s3",
      "s1",
      "s11"
    ],
    "metrics": {
      "screwCount": 12,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1667,
      "initialBoxReadyRatio": 0.7,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 6,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261234,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 92.5,
        "y": 8,
        "w": 160,
        "h": 257,
        "arm": 74,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 119,
        "y": 123.2,
        "w": 233,
        "h": 244,
        "arm": 69,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 287,
        "w": 192,
        "h": 155,
        "arm": 63,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 179,
        "h": 192,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 140,
        "y": 173.1,
        "w": 212,
        "h": 187,
        "arm": 56,
        "variant": "BR",
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 124.6,
        "y": 106.6,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 147.2,
        "y": 224,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 147.5,
        "y": 68,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 125,
        "y": 29.1,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 147.1,
        "y": 145.8,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 192.4,
        "y": 146,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 237.5,
        "y": 146,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 282.4,
        "y": 146,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 327.7,
        "y": 146.2,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 305.2,
        "y": 184.8,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 34.8,
        "y": 340.7,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 170.1,
        "y": 418.8,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 125.1,
        "y": 418.9,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 79.8,
        "y": 419,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 102.4,
        "y": 145.9,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 80,
        "y": 106.9,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 57.3,
        "y": 145.8,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 34.8,
        "y": 106.9,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 57.3,
        "y": 67.6,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 170,
        "y": 341.1,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 214.9,
        "y": 341.2,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 327.1,
        "y": 223.7,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 260,
        "y": 340.8,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 327.3,
        "y": 302.1,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      2,
      3,
      1,
      2,
      1,
      3,
      0
    ],
    "solution": [
      "s16",
      "s20",
      "s18",
      "s5",
      "s23",
      "s7",
      "s1",
      "s10",
      "s15",
      "s11",
      "s22",
      "s8",
      "s17",
      "s13",
      "s14",
      "s0",
      "s21",
      "s6",
      "s4",
      "s12",
      "s3",
      "s2",
      "s19",
      "s9"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2083,
      "initialBoxReadyRatio": 0.5263,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0.5,
      "naiveBufferMax": 2,
      "naiveBufferMean": 0.7
    }
  },
  {
    "id": 7,
    "band": 2,
    "layoutType": "scattered_layers",
    "seed": 21261265,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 95.9,
        "y": 124.7,
        "w": 181,
        "h": 125,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 193,
        "h": 118,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 266,
        "w": 219,
        "h": 176,
        "arm": 67,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 210.2,
        "w": 237,
        "h": 194,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 192.3,
        "y": 145.4,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 237.4,
        "y": 145.2,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 124.4,
        "y": 184,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 214.9,
        "y": 184.2,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 192.4,
        "y": 223,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 147.1,
        "y": 145,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 169.6,
        "y": 106.1,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 124.6,
        "y": 106.2,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 146.9,
        "y": 67.5,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 79.5,
        "y": 106.4,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 34.7,
        "y": 106.1,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 102.4,
        "y": 67.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 57,
        "y": 301,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 56.9,
        "y": 379.2,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 34.5,
        "y": 340.3,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 124.4,
        "y": 418.2,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 79.7,
        "y": 418.4,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 34.9,
        "y": 418.1,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 124.5,
        "y": 262.2,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 79.5,
        "y": 262.6,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 147.4,
        "y": 301.1,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 34.9,
        "y": 262.4,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 169.5,
        "y": 262.3,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 102.5,
        "y": 301.4,
        "color": 3
      }
    ],
    "boxQueue": [
      0,
      3,
      0,
      1,
      3,
      2,
      1,
      2
    ],
    "solution": [
      "s19",
      "s11",
      "s5",
      "s23",
      "s21",
      "s20",
      "s3",
      "s22",
      "s8",
      "s17",
      "s18",
      "s14",
      "s0",
      "s16",
      "s9",
      "s1",
      "s4",
      "s7",
      "s6",
      "s2",
      "s13",
      "s12",
      "s10",
      "s15"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 4,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1667,
      "initialBoxReadyRatio": 0.6,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 8,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 21261296,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 278,
        "w": 150,
        "h": 164,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 184.2,
        "y": 257.8,
        "w": 145,
        "h": 130,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 199,
        "y": 146.7,
        "w": 153,
        "h": 114,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 90.5,
        "y": 219.3,
        "w": 192,
        "h": 129,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 94.2,
        "y": 77.3,
        "w": 150,
        "h": 131,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 126.7,
        "y": 420.1,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 103.8,
        "y": 380.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 103.8,
        "y": 303.1,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 81.7,
        "y": 419.6,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 59.2,
        "y": 303.1,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 36.7,
        "y": 342.1,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 216.5,
        "y": 342.1,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 261.7,
        "y": 341.8,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 239.1,
        "y": 302.9,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 284.1,
        "y": 302.6,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 306.8,
        "y": 341.6,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 239,
        "y": 224.7,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 283.9,
        "y": 224.8,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 329,
        "y": 224.9,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 261.6,
        "y": 185.7,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 306.2,
        "y": 185.7,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 193.8,
        "y": 302.9,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 171.5,
        "y": 263.8,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 216.5,
        "y": 264,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 148.9,
        "y": 303.1,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 261.4,
        "y": 264.1,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 171.4,
        "y": 185.6,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 193.8,
        "y": 146.9,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 126.6,
        "y": 186.2,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 216.4,
        "y": 185.6,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 149.2,
        "y": 147.2,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 171.5,
        "y": 108,
        "color": 1
      }
    ],
    "boxQueue": [
      2,
      0,
      3,
      1,
      2,
      0,
      1,
      3,
      1
    ],
    "solution": [
      "s3",
      "s5",
      "s4",
      "s13",
      "s17",
      "s24",
      "s16",
      "s18",
      "s25",
      "s23",
      "s15",
      "s0",
      "s12",
      "s22",
      "s14",
      "s20",
      "s10",
      "s1",
      "s26",
      "s21",
      "s9",
      "s19",
      "s2",
      "s7",
      "s8",
      "s6",
      "s11"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1852,
      "initialBoxReadyRatio": 0.5455,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 9,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261327,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 177,
        "y": 238.7,
        "w": 175,
        "h": 160,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 59.3,
        "y": 8,
        "w": 166,
        "h": 245,
        "arm": 77,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 319.2,
        "w": 167,
        "h": 110,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 140,
        "y": 207.3,
        "w": 212,
        "h": 125,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 175.2,
        "y": 205,
        "w": 163,
        "h": 237,
        "arm": 73,
        "variant": "TR",
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 229.3,
        "y": 302.9,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 297,
        "y": 263.8,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 206.9,
        "y": 341.8,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 206.9,
        "y": 263.9,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 184.7,
        "y": 225.1,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 207.3,
        "y": 185.7,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 184.7,
        "y": 147.1,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 207,
        "y": 108.2,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 27.1,
        "y": 341.9,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 116.8,
        "y": 342.1,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 94.5,
        "y": 381.3,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 49.4,
        "y": 381.2,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 184.6,
        "y": 303.1,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 162,
        "y": 264,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 251.9,
        "y": 264,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 274.6,
        "y": 302.8,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 319.5,
        "y": 302.7,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 296.9,
        "y": 342.2,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 319.3,
        "y": 225,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 274.3,
        "y": 224.9,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 319.4,
        "y": 380.8,
        "color": 3
      }
    ],
    "boxQueue": [
      3,
      1,
      0,
      2,
      1,
      2,
      0
    ],
    "solution": [
      "s17",
      "s10",
      "s20",
      "s7",
      "s2",
      "s11",
      "s8",
      "s19",
      "s12",
      "s6",
      "s5",
      "s9",
      "s13",
      "s18",
      "s16",
      "s15",
      "s14",
      "s4",
      "s1",
      "s0",
      "s3"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.5714,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 10,
    "band": 2,
    "layoutType": "scattered_layers",
    "seed": 21261389,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 196,
        "h": 118,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 8,
        "y": 205.3,
        "w": 185,
        "h": 183,
        "arm": 74,
        "variant": "BL",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 169.6,
        "y": 17.6,
        "w": 178,
        "h": 117,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 16.5,
        "y": 75.1,
        "w": 223,
        "h": 101,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 60.8,
        "y": 279,
        "w": 186,
        "h": 163,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 36.5,
        "y": 29.7,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 171.6,
        "y": 29.8,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 126.4,
        "y": 107.8,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 104.2,
        "y": 69.1,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 126.2,
        "y": 29.9,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 36.5,
        "y": 263.8,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 58.8,
        "y": 302.8,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 36.4,
        "y": 341.9,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 126.7,
        "y": 341.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 81.4,
        "y": 341.7,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 216.4,
        "y": 108,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 283.9,
        "y": 69,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 306.6,
        "y": 108.1,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 261.4,
        "y": 107.6,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 238.8,
        "y": 69.1,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 149,
        "y": 146.7,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 194.2,
        "y": 146.7,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 104,
        "y": 146.6,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 171.4,
        "y": 108.1,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 104,
        "y": 302.9,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 193.7,
        "y": 302.8,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 149.2,
        "y": 302.9,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 103.8,
        "y": 380.7,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 171.2,
        "y": 341.9,
        "color": 2
      }
    ],
    "boxQueue": [
      1,
      3,
      0,
      1,
      2,
      3,
      0,
      2
    ],
    "solution": [
      "s5",
      "s14",
      "s12",
      "s0",
      "s15",
      "s17",
      "s22",
      "s19",
      "s11",
      "s20",
      "s7",
      "s4",
      "s6",
      "s13",
      "s23",
      "s18",
      "s3",
      "s21",
      "s9",
      "s8",
      "s16",
      "s10",
      "s2",
      "s1"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2083,
      "initialBoxReadyRatio": 0.6316,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 11,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 21261544,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 118.8,
        "y": 253.2,
        "w": 214,
        "h": 152,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 225.7,
        "cy": 128.7,
        "length": 214.8,
        "thickness": 73,
        "rotation": -79.2,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 46.8,
        "y": 266.1,
        "w": 165,
        "h": 166,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 189.1,
        "y": 310,
        "w": 157,
        "h": 132,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 139,
        "y": 99.2,
        "w": 213,
        "h": 166,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 135.7,
        "cy": 89.6,
        "length": 220.9,
        "thickness": 73,
        "rotation": -19.1,
        "z": 5,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 147.1,
        "y": 304.1,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 146.9,
        "y": 382.1,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 281.8,
        "y": 304.2,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 237,
        "y": 304,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 191.7,
        "y": 382,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 214.5,
        "y": 187,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 236.8,
        "y": 148.1,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 214.3,
        "y": 109.1,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 169.3,
        "y": 342.9,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 79.3,
        "y": 343.1,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 101.9,
        "y": 382.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 124.5,
        "y": 343.1,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 192.1,
        "y": 303.9,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 214.3,
        "y": 343,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 259.4,
        "y": 343.4,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 214.6,
        "y": 421.2,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 281.7,
        "y": 382.1,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 236.9,
        "y": 381.9,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 259.6,
        "y": 421.3,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 169.4,
        "y": 187,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 192.1,
        "y": 225.9,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 236.9,
        "y": 226.4,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 281.9,
        "y": 226.1,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 124.3,
        "y": 109.1,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 147.2,
        "y": 70.4,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 79.5,
        "y": 109,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 191.9,
        "y": 70.1,
        "color": 3
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      3,
      0,
      1,
      2,
      3,
      2
    ],
    "solution": [
      "s14",
      "s21",
      "s17",
      "s25",
      "s20",
      "s13",
      "s12",
      "s2",
      "s8",
      "s26",
      "s19",
      "s22",
      "s24",
      "s10",
      "s11",
      "s5",
      "s18",
      "s23",
      "s16",
      "s7",
      "s15",
      "s6",
      "s9",
      "s3",
      "s4",
      "s1",
      "s0"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2222,
      "initialBoxReadyRatio": 0.4762,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.26
    }
  },
  {
    "id": 12,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261575,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 34.7,
        "y": 184.8,
        "w": 230,
        "h": 126,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 164,
        "h": 141,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 195,
        "w": 175,
        "h": 247,
        "arm": 60,
        "variant": "BR",
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 40.9,
        "y": 8,
        "w": 229,
        "h": 210,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 123.3,
        "y": 265.9,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 56,
        "y": 226.9,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 213.5,
        "y": 265.4,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 78.6,
        "y": 265.8,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 100.7,
        "y": 226.8,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 168.2,
        "y": 265.7,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 78.5,
        "y": 109.5,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 123.2,
        "y": 109.6,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 56,
        "y": 70.5,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 100.7,
        "y": 70.4,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 33.5,
        "y": 109.8,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 145.8,
        "y": 70.8,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 146,
        "y": 226.9,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 146.1,
        "y": 304.4,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 145.8,
        "y": 382.8,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 123,
        "y": 421.7,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 33.4,
        "y": 421.4,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 78.3,
        "y": 187.4,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 213,
        "y": 109.4,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 235.7,
        "y": 148.7,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 168.1,
        "y": 109.8,
        "color": 1
      }
    ],
    "boxQueue": [
      1,
      0,
      2,
      1,
      3,
      0,
      3
    ],
    "solution": [
      "s20",
      "s19",
      "s17",
      "s16",
      "s4",
      "s15",
      "s14",
      "s1",
      "s2",
      "s10",
      "s12",
      "s13",
      "s3",
      "s0",
      "s5",
      "s18",
      "s11",
      "s6",
      "s7",
      "s8",
      "s9"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 4,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.7143,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 13,
    "band": 2,
    "layoutType": "scattered_layers",
    "seed": 21261606,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 42.1,
        "y": 275,
        "w": 191,
        "h": 167,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 170,
        "y": 164.9,
        "w": 182,
        "h": 115,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 195.8,
        "cy": 128.7,
        "length": 242.9,
        "thickness": 63,
        "rotation": -59.9,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 232,
        "w": 167,
        "h": 210,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 146,
        "h": 203,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 48,
        "w": 154,
        "h": 151,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 139.4,
        "y": 304.5,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 94.5,
        "y": 304,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 116.9,
        "y": 343.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 184.7,
        "y": 304.5,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 206.9,
        "y": 187.1,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 229.6,
        "y": 226,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 252.1,
        "y": 187.1,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 274.3,
        "y": 226.2,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 319.7,
        "y": 226.4,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 162,
        "y": 187,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 184.4,
        "y": 148.2,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 117,
        "y": 265,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 71.8,
        "y": 265.1,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 26.7,
        "y": 265,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 139.3,
        "y": 382.4,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p4",
        "x": 117.3,
        "y": 187.1,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 72,
        "y": 186.9,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p5",
        "x": 139.4,
        "y": 148,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p5",
        "x": 116.7,
        "y": 109.4,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p5",
        "x": 49.5,
        "y": 148.1,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 94.4,
        "y": 148.3,
        "color": 1
      }
    ],
    "boxQueue": [
      3,
      2,
      0,
      3,
      1,
      2,
      1
    ],
    "solution": [
      "s17",
      "s5",
      "s8",
      "s7",
      "s19",
      "s4",
      "s10",
      "s11",
      "s3",
      "s18",
      "s13",
      "s6",
      "s12",
      "s20",
      "s14",
      "s2",
      "s16",
      "s15",
      "s0",
      "s1",
      "s9"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2857,
      "initialBoxReadyRatio": 0.6,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 14,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 21261637,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 99.3,
        "y": 162.6,
        "w": 166,
        "h": 138,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 181.9,
        "y": 217.9,
        "w": 167,
        "h": 161,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 229,
        "h": 187,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 154,
        "y": 330,
        "w": 198,
        "h": 111,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 148.1,
        "y": 223.5,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 170.3,
        "y": 262.9,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 170.5,
        "y": 184.6,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 193,
        "y": 223.7,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 238,
        "y": 223.4,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 215.4,
        "y": 262.4,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 238.2,
        "y": 301.8,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 215.3,
        "y": 340.6,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 260.6,
        "y": 262.5,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 260.5,
        "y": 341,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 305.2,
        "y": 263,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 193.2,
        "y": 145.7,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 148.2,
        "y": 145.7,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 103.1,
        "y": 145.7,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 170.5,
        "y": 106.7,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 215.3,
        "y": 106.8,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 80.4,
        "y": 106.7,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 193.2,
        "y": 379.8,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 328,
        "y": 379.9,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 282.7,
        "y": 379.9,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 238.2,
        "y": 379.6,
        "color": 3
      }
    ],
    "boxQueue": [
      0,
      2,
      1,
      0,
      3,
      2,
      3
    ],
    "solution": [
      "s6",
      "s12",
      "s5",
      "s11",
      "s17",
      "s18",
      "s19",
      "s10",
      "s15",
      "s8",
      "s13",
      "s0",
      "s20",
      "s7",
      "s16",
      "s9",
      "s3",
      "s1",
      "s14",
      "s2",
      "s4"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 4,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.2381,
      "initialBoxReadyRatio": 0.625,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 15,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261668,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 157.8,
        "w": 231,
        "h": 232,
        "arm": 58,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 8,
        "y": 223,
        "w": 180,
        "h": 178,
        "arm": 65,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 95.1,
        "y": 236,
        "w": 208,
        "h": 206,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 87.1,
        "y": 8,
        "w": 223,
        "h": 175,
        "arm": 76,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 184,
        "y": 242,
        "w": 168,
        "h": 200,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 31.7,
        "y": 193.5,
        "w": 191,
        "h": 153,
        "arm": 64,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 166.2,
        "y": 186.9,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 31.7,
        "y": 187,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 211.5,
        "y": 186.6,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 76.7,
        "y": 186.6,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 166.5,
        "y": 264.6,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 31.2,
        "y": 264.8,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 121.5,
        "y": 265,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 76.5,
        "y": 264.8,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 143.9,
        "y": 303.8,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 233.8,
        "y": 303.8,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 189.3,
        "y": 303.6,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 211.4,
        "y": 342.8,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 211.4,
        "y": 264.9,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 166.4,
        "y": 342.8,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 189.3,
        "y": 147.9,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 143.9,
        "y": 147.9,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 233.9,
        "y": 147.6,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 279.3,
        "y": 148.1,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 301.5,
        "y": 343,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 211.3,
        "y": 421,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 234.1,
        "y": 381.6,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 189,
        "y": 225.9,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 144.1,
        "y": 225.8,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 99.2,
        "y": 226,
        "color": 1
      }
    ],
    "boxQueue": [
      1,
      0,
      1,
      2,
      0,
      3,
      2,
      3
    ],
    "solution": [
      "s17",
      "s1",
      "s20",
      "s15",
      "s5",
      "s0",
      "s19",
      "s23",
      "s21",
      "s22",
      "s3",
      "s13",
      "s14",
      "s18",
      "s7",
      "s10",
      "s16",
      "s9",
      "s2",
      "s11",
      "s12",
      "s4",
      "s6",
      "s8"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.75,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 16,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22261234,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 124,
        "y": 264,
        "w": 228,
        "h": 178,
        "arm": 74,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 82.4,
        "y": 294.7,
        "w": 138,
        "h": 143,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 98.3,
        "w": 166,
        "h": 133,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 40.3,
        "y": 14.6,
        "w": 226,
        "h": 137,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 202.9,
        "w": 164,
        "h": 104,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 140.2,
        "y": 128.1,
        "w": 175,
        "h": 128,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 144.6,
        "y": 302,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 235.1,
        "y": 302.2,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 280.1,
        "y": 302.2,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 324.8,
        "y": 302.2,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 189.7,
        "y": 302.3,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 167.1,
        "y": 340.7,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 122.4,
        "y": 341.2,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 190.2,
        "y": 380.2,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 167.6,
        "y": 418.8,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 122.3,
        "y": 418.8,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 77.5,
        "y": 184.8,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 54.9,
        "y": 146,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 122.2,
        "y": 185.2,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 99.8,
        "y": 145.8,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 144.8,
        "y": 146,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 32.4,
        "y": 184.9,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 190,
        "y": 68.1,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 167.7,
        "y": 107.3,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 234.8,
        "y": 68.2,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 100.2,
        "y": 68.1,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 144.7,
        "y": 67.8,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 122.3,
        "y": 107.1,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 144.8,
        "y": 224,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 122.6,
        "y": 263,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 77.7,
        "y": 262.8,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 99.9,
        "y": 224,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 55.2,
        "y": 224,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 32.4,
        "y": 262.9,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 167.5,
        "y": 184.7,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 190,
        "y": 223.9,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      3,
      0,
      3,
      2,
      4,
      2,
      1,
      4,
      1
    ],
    "solution": [
      "s24",
      "s6",
      "s8",
      "s12",
      "s16",
      "s25",
      "s21",
      "s26",
      "s2",
      "s7",
      "s20",
      "s10",
      "s29",
      "s1",
      "s3",
      "s28",
      "s9",
      "s27",
      "s17",
      "s18",
      "s5",
      "s23",
      "s4",
      "s22",
      "s0",
      "s19",
      "s13",
      "s14",
      "s11",
      "s15"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2,
      "initialBoxReadyRatio": 0.5,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 17,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 22261358,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 157.9,
        "w": 183,
        "h": 137,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 37.7,
        "w": 191,
        "h": 164,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 69.6,
        "y": 89.6,
        "w": 220,
        "h": 156,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 118,
        "y": 218.8,
        "w": 234,
        "h": 102,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 316,
        "w": 203,
        "h": 126,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 120,
        "y": 331,
        "w": 232,
        "h": 111,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 45.6,
        "y": 8,
        "w": 202,
        "h": 138,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 99.9,
        "y": 222.8,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 54.6,
        "y": 222.4,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 122.3,
        "y": 183.7,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 144.6,
        "y": 222.3,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 167.4,
        "y": 261.3,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 77.3,
        "y": 261.4,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 144.4,
        "y": 66.2,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 77.1,
        "y": 105.7,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 32.5,
        "y": 105.3,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 99.5,
        "y": 144.3,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 189.8,
        "y": 222.3,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 144.6,
        "y": 144.3,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 212.3,
        "y": 183.4,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 167.3,
        "y": 183.7,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 189.6,
        "y": 144.8,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 211.9,
        "y": 261.2,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 189.7,
        "y": 300.4,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 234.9,
        "y": 300.5,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 144.4,
        "y": 300.3,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 257,
        "y": 261.8,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 167.1,
        "y": 339.3,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 77.2,
        "y": 339.4,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 122.5,
        "y": 339.5,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 189.5,
        "y": 378.5,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 32,
        "y": 339.3,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 144.8,
        "y": 378.8,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 234.9,
        "y": 378.4,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 167,
        "y": 417.4,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 257.2,
        "y": 417.3,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 279.8,
        "y": 378.6,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 212.3,
        "y": 417.6,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 324.5,
        "y": 378.3,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 122,
        "y": 105.4,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 212,
        "y": 105.8,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 99.6,
        "y": 66.5,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 167.1,
        "y": 105.6,
        "color": 0
      }
    ],
    "boxQueue": [
      4,
      0,
      1,
      4,
      2,
      0,
      4,
      2,
      3,
      1,
      3,
      1
    ],
    "solution": [
      "s27",
      "s31",
      "s15",
      "s26",
      "s19",
      "s17",
      "s33",
      "s34",
      "s32",
      "s21",
      "s8",
      "s16",
      "s1",
      "s28",
      "s18",
      "s13",
      "s24",
      "s35",
      "s10",
      "s11",
      "s29",
      "s6",
      "s4",
      "s12",
      "s30",
      "s22",
      "s14",
      "s9",
      "s7",
      "s2",
      "s3",
      "s23",
      "s25",
      "s5",
      "s0",
      "s20"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3889,
      "initialBoxReadyRatio": 0.5909,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.1,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.94
    }
  },
  {
    "id": 18,
    "band": 3,
    "layoutType": "frame_stack",
    "seed": 22261482,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 153.6,
        "y": 221.2,
        "w": 153,
        "h": 169,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 10.3,
        "y": 8,
        "w": 184,
        "h": 112,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 176.1,
        "w": 220,
        "h": 233,
        "arm": 56,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 147.9,
        "y": 207,
        "w": 148,
        "h": 235,
        "arm": 72,
        "variant": "BL",
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 35.2,
        "y": 47.5,
        "w": 157,
        "h": 209,
        "arm": 58,
        "variant": "BL",
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 89.2,
        "y": 25.4,
        "w": 185,
        "h": 103,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 278.1,
        "y": 302.7,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 188.4,
        "y": 303,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 210.6,
        "y": 341.4,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 233.6,
        "y": 302.8,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 210.7,
        "y": 263.8,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 255.6,
        "y": 341.7,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 165.6,
        "y": 29.5,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 98.3,
        "y": 69,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 120.9,
        "y": 29.9,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 143.6,
        "y": 69,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 31,
        "y": 29.7,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 75.8,
        "y": 29.7,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 143.1,
        "y": 380.6,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 53.2,
        "y": 380.9,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 98.3,
        "y": 380.5,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 31.1,
        "y": 263.8,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 30.7,
        "y": 342,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 166.2,
        "y": 263.5,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 166,
        "y": 341.5,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 188.5,
        "y": 380.5,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 210.9,
        "y": 419.8,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 165.9,
        "y": 419.6,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 256.1,
        "y": 419.4,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 53.6,
        "y": 146.8,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 53.5,
        "y": 224.7,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 143.2,
        "y": 224.6,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 53.2,
        "y": 68.4,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 121.1,
        "y": 107.7,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 165.7,
        "y": 107.9,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 211.1,
        "y": 107.7,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 256,
        "y": 107.9,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 233.5,
        "y": 68.5,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 188.3,
        "y": 68.5,
        "color": 3
      }
    ],
    "boxQueue": [
      1,
      4,
      3,
      1,
      0,
      3,
      2,
      4,
      2,
      0,
      4
    ],
    "solution": [
      "s27",
      "s10",
      "s31",
      "s13",
      "s3",
      "s0",
      "s24",
      "s20",
      "s29",
      "s15",
      "s14",
      "s11",
      "s19",
      "s16",
      "s25",
      "s30",
      "s32",
      "s22",
      "s18",
      "s26",
      "s17",
      "s12",
      "s5",
      "s28",
      "s8",
      "s9",
      "s7",
      "s6",
      "s21",
      "s4",
      "s2",
      "s1",
      "s23"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2121,
      "initialBoxReadyRatio": 0.5,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 3,
      "naiveBufferMean": 0.42
    }
  },
  {
    "id": 19,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22261544,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 37.1,
        "y": 226,
        "w": 159,
        "h": 216,
        "arm": 72,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 145.8,
        "y": 8,
        "w": 187,
        "h": 140,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 93.1,
        "y": 288.2,
        "w": 204,
        "h": 137,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 172,
        "y": 39.2,
        "w": 180,
        "h": 190,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 193,
        "y": 268,
        "w": 159,
        "h": 174,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 142,
        "y": 8,
        "w": 210,
        "h": 244,
        "arm": 56,
        "variant": "BR",
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 170.8,
        "y": 264.8,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 80.8,
        "y": 342.7,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 80.7,
        "y": 264.9,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 80.6,
        "y": 421.1,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 58.6,
        "y": 382.2,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 58.5,
        "y": 304.1,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 193.3,
        "y": 69.8,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 170.9,
        "y": 109,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 260.7,
        "y": 109.2,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 215.6,
        "y": 109.2,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 283.3,
        "y": 70.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 238.5,
        "y": 70.2,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 170.9,
        "y": 342.9,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 215.6,
        "y": 342.8,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 125.9,
        "y": 342.7,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 148.5,
        "y": 382,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 215.8,
        "y": 187.1,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 260.8,
        "y": 186.7,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 193.2,
        "y": 148.2,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 238.1,
        "y": 148.1,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 283.3,
        "y": 147.7,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 305.7,
        "y": 187.2,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 306.1,
        "y": 343.2,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 261.1,
        "y": 421,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 238.4,
        "y": 303.7,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 261.1,
        "y": 343.1,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 283.1,
        "y": 304.2,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 193.6,
        "y": 225.7,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 238.3,
        "y": 225.9,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 283.6,
        "y": 226,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 328.4,
        "y": 225.9,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 328.5,
        "y": 148,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 328.1,
        "y": 70.1,
        "color": 2
      }
    ],
    "boxQueue": [
      1,
      3,
      4,
      2,
      0,
      4,
      2,
      1,
      0,
      1,
      3
    ],
    "solution": [
      "s12",
      "s16",
      "s1",
      "s25",
      "s28",
      "s3",
      "s20",
      "s17",
      "s31",
      "s18",
      "s7",
      "s23",
      "s0",
      "s4",
      "s2",
      "s24",
      "s5",
      "s30",
      "s22",
      "s19",
      "s32",
      "s14",
      "s27",
      "s15",
      "s26",
      "s13",
      "s29",
      "s21",
      "s9",
      "s6",
      "s8",
      "s10",
      "s11"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2121,
      "initialBoxReadyRatio": 0.3462,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 20,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 22261823,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 258,
        "w": 208,
        "h": 184,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 151,
        "h": 192,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 263.4,
        "cy": 166.3,
        "length": 162.9,
        "thickness": 73,
        "rotation": -19.3,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 157,
        "y": 257,
        "w": 195,
        "h": 185,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 38.5,
        "y": 226.2,
        "w": 231,
        "h": 169,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 207.3,
        "cy": 69.1,
        "length": 208.3,
        "thickness": 52,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 128.5,
        "cy": 166.4,
        "length": 222,
        "thickness": 69,
        "rotation": -19.1,
        "z": 6,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 116.9,
        "y": 419.6,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 94.8,
        "y": 303,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 49.6,
        "y": 380.6,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 95,
        "y": 146.8,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 27.5,
        "y": 107.7,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 50,
        "y": 146.7,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p2",
        "x": 207.3,
        "y": 186,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 274.5,
        "y": 146.9,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 252.2,
        "y": 185.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 319.5,
        "y": 146.6,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p3",
        "x": 184.9,
        "y": 303.1,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 229.6,
        "y": 302.8,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 252.2,
        "y": 342,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 320,
        "y": 302.9,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 274.9,
        "y": 302.7,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 207.5,
        "y": 341.9,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 117,
        "y": 263.7,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 162,
        "y": 264,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 139.6,
        "y": 302.7,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 207.5,
        "y": 263.7,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 162.3,
        "y": 341.8,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 72.5,
        "y": 263.8,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 185,
        "y": 69.1,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 229.5,
        "y": 68.6,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 139.6,
        "y": 69,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 274.9,
        "y": 69.1,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 184.7,
        "y": 146.9,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 117.1,
        "y": 185.8,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 139.7,
        "y": 146.7,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 72.3,
        "y": 185.9,
        "color": 0
      }
    ],
    "boxQueue": [
      0,
      3,
      2,
      1,
      4,
      2,
      3,
      1,
      0,
      4
    ],
    "solution": [
      "s18",
      "s8",
      "s29",
      "s20",
      "s0",
      "s26",
      "s9",
      "s7",
      "s16",
      "s21",
      "s22",
      "s27",
      "s13",
      "s25",
      "s28",
      "s17",
      "s4",
      "s6",
      "s3",
      "s23",
      "s5",
      "s24",
      "s19",
      "s2",
      "s14",
      "s12",
      "s1",
      "s15",
      "s10",
      "s11"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2333,
      "initialBoxReadyRatio": 0.3913,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 21,
    "band": 3,
    "layoutType": "frame_stack",
    "seed": 22262009,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 157.1,
        "y": 104.4,
        "w": 181,
        "h": 176,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 141,
        "y": 324,
        "w": 211,
        "h": 118,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 192,
        "y": 258,
        "w": 160,
        "h": 184,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 139,
        "y": 8,
        "w": 213,
        "h": 187,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 8,
        "y": 21.2,
        "w": 175,
        "h": 205,
        "arm": 78,
        "variant": "BL",
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 149,
        "h": 205,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 186.8,
        "y": 146.7,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 254.7,
        "y": 185.6,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 186.6,
        "y": 224.4,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 276.9,
        "y": 224.4,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 232,
        "y": 380.4,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 209.5,
        "y": 419.4,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 254.4,
        "y": 419.2,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 164.5,
        "y": 419.6,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 186.9,
        "y": 380.5,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 276.9,
        "y": 380.5,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 231.8,
        "y": 302.3,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 254.2,
        "y": 341.3,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 276.8,
        "y": 302.7,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 299.5,
        "y": 341.5,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 321.7,
        "y": 380.7,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 321.6,
        "y": 302.7,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 322,
        "y": 146.4,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 276.8,
        "y": 146.6,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 254.5,
        "y": 107.3,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 209.1,
        "y": 107.7,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 299.3,
        "y": 107.7,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 164.4,
        "y": 185.3,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 119.4,
        "y": 185.4,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 74.6,
        "y": 185.4,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 52.1,
        "y": 146.4,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 29.1,
        "y": 107.7,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 29.6,
        "y": 185.3,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 96.6,
        "y": 146.3,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 119.7,
        "y": 107.7,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 96.7,
        "y": 68.7,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 74.3,
        "y": 107.5,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 119.5,
        "y": 29.2,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 52.1,
        "y": 68.4,
        "color": 0
      }
    ],
    "boxQueue": [
      0,
      4,
      2,
      3,
      1,
      4,
      2,
      1,
      0,
      1,
      3
    ],
    "solution": [
      "s31",
      "s13",
      "s32",
      "s21",
      "s20",
      "s15",
      "s28",
      "s7",
      "s12",
      "s11",
      "s17",
      "s14",
      "s3",
      "s30",
      "s27",
      "s2",
      "s19",
      "s8",
      "s10",
      "s5",
      "s16",
      "s4",
      "s18",
      "s6",
      "s0",
      "s9",
      "s29",
      "s26",
      "s22",
      "s1",
      "s25",
      "s24",
      "s23"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.4545,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 2,
      "naiveBufferMean": 0.06
    }
  },
  {
    "id": 22,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22262195,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 144,
        "y": 149.4,
        "w": 208,
        "h": 100,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 104.6,
        "y": 282,
        "w": 211,
        "h": 160,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 208,
        "y": 236,
        "w": 144,
        "h": 206,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 101.6,
        "w": 169,
        "h": 166,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 238,
        "h": 172,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 324,
        "w": 135,
        "h": 118,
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
        "x": 214.1,
        "y": 186.8,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 168.8,
        "y": 186.7,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 191.3,
        "y": 225.8,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 259.2,
        "y": 186.4,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 326.5,
        "y": 225.9,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 304.3,
        "y": 186.6,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 191.4,
        "y": 303.7,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 281.6,
        "y": 303.7,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 236.5,
        "y": 303.8,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 169,
        "y": 342.5,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 146.6,
        "y": 303.6,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 258.8,
        "y": 342.5,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 259,
        "y": 264.6,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 303.7,
        "y": 264.9,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 281.6,
        "y": 381.8,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 326.6,
        "y": 303.8,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 146.5,
        "y": 225.6,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 124,
        "y": 186.8,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 146.5,
        "y": 147.7,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 101.4,
        "y": 147.6,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 56.6,
        "y": 225.6,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 191.4,
        "y": 147.7,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 169.2,
        "y": 108.5,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 213.9,
        "y": 109,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 56.7,
        "y": 147.7,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 78.9,
        "y": 108.8,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 56.7,
        "y": 381.5,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 101.8,
        "y": 381.9,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 78.9,
        "y": 420.7,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 34.3,
        "y": 342.7,
        "color": 4
      }
    ],
    "boxQueue": [
      0,
      1,
      4,
      0,
      2,
      3,
      4,
      3,
      2,
      1
    ],
    "solution": [
      "s0",
      "s17",
      "s14",
      "s12",
      "s4",
      "s9",
      "s29",
      "s21",
      "s10",
      "s20",
      "s3",
      "s16",
      "s27",
      "s15",
      "s13",
      "s22",
      "s25",
      "s8",
      "s28",
      "s5",
      "s7",
      "s11",
      "s6",
      "s2",
      "s24",
      "s26",
      "s23",
      "s18",
      "s19",
      "s1"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2,
      "initialBoxReadyRatio": 0.375,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.4
    }
  },
  {
    "id": 23,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 22262226,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 69.1,
        "y": 82.2,
        "w": 147,
        "h": 180,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 183,
        "y": 272.4,
        "w": 169,
        "h": 119,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 184.4,
        "cy": 339.3,
        "length": 224.8,
        "thickness": 69,
        "rotation": 41,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 83.3,
        "cy": 280.5,
        "length": 226.9,
        "thickness": 68,
        "rotation": -79,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 96.4,
        "y": 8,
        "w": 160,
        "h": 151,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 149,
        "y": 90.4,
        "w": 203,
        "h": 207,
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
        "x": 117.1,
        "y": 182.9,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 139.5,
        "y": 144.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 116.9,
        "y": 105.1,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 94.4,
        "y": 144.1,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 162,
        "y": 182.9,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 184.5,
        "y": 144.3,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 229.6,
        "y": 299.9,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 206.9,
        "y": 338.9,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 274.4,
        "y": 300.2,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 296.8,
        "y": 339.5,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 319.3,
        "y": 299.9,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 139.6,
        "y": 300.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 229.2,
        "y": 378.3,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 162.1,
        "y": 339.4,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 94.5,
        "y": 299.9,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 72,
        "y": 261.4,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 94.6,
        "y": 222.2,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 71.9,
        "y": 338.9,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 161.7,
        "y": 105.2,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 206.9,
        "y": 105.1,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 184.3,
        "y": 66.1,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 162.3,
        "y": 27,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 229.4,
        "y": 66.2,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 139.4,
        "y": 66,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 184.8,
        "y": 221.9,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 252.2,
        "y": 182.9,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 229.4,
        "y": 144.3,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 207,
        "y": 261.3,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 207.3,
        "y": 183,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 229.7,
        "y": 222.4,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      1,
      0,
      4,
      3,
      2,
      4,
      2,
      3,
      1
    ],
    "solution": [
      "s27",
      "s11",
      "s3",
      "s17",
      "s20",
      "s28",
      "s8",
      "s21",
      "s25",
      "s6",
      "s22",
      "s24",
      "s13",
      "s10",
      "s14",
      "s12",
      "s23",
      "s7",
      "s26",
      "s16",
      "s15",
      "s29",
      "s0",
      "s9",
      "s19",
      "s18",
      "s2",
      "s1",
      "s4",
      "s5"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2667,
      "initialBoxReadyRatio": 0.4091,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 24,
    "band": 3,
    "layoutType": "frame_stack",
    "seed": 22262257,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 71.9,
        "w": 162,
        "h": 139,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 9.3,
        "y": 8,
        "w": 216,
        "h": 115,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 211,
        "w": 160,
        "h": 185,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 111,
        "y": 210,
        "w": 241,
        "h": 232,
        "arm": 65,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 64.3,
        "y": 8,
        "w": 196,
        "h": 169,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 132,
        "y": 8,
        "w": 220,
        "h": 183,
        "arm": 69,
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
        "x": 123.4,
        "y": 104.4,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 146.3,
        "y": 143.6,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 101.2,
        "y": 143.4,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 33.4,
        "y": 104.5,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 56.2,
        "y": 143.4,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 78.3,
        "y": 182.6,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 101.3,
        "y": 65.4,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 55.9,
        "y": 65.6,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 78.8,
        "y": 104.6,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 168.6,
        "y": 104.5,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 145.9,
        "y": 65.3,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 123.3,
        "y": 26.5,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 78.4,
        "y": 260.7,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 123.7,
        "y": 260.6,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 33.5,
        "y": 260.5,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 101.2,
        "y": 299.5,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 78.7,
        "y": 338.7,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 33.9,
        "y": 338.6,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 326,
        "y": 299.6,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 168.8,
        "y": 416.4,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 258.6,
        "y": 416.7,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 213.5,
        "y": 416.5,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 191,
        "y": 143.6,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 236,
        "y": 143.5,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 213.3,
        "y": 104.7,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 235.8,
        "y": 65.5,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 191.2,
        "y": 65.3,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 303.3,
        "y": 104.8,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 213.7,
        "y": 26.6,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 168.5,
        "y": 26.5,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 303.4,
        "y": 26.5,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 258.5,
        "y": 26.6,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 325.9,
        "y": 65.6,
        "color": 0
      }
    ],
    "boxQueue": [
      4,
      1,
      4,
      3,
      0,
      2,
      0,
      1,
      2,
      3,
      1
    ],
    "solution": [
      "s15",
      "s24",
      "s18",
      "s17",
      "s28",
      "s13",
      "s19",
      "s16",
      "s30",
      "s21",
      "s14",
      "s22",
      "s4",
      "s12",
      "s23",
      "s20",
      "s7",
      "s31",
      "s5",
      "s32",
      "s29",
      "s27",
      "s25",
      "s26",
      "s9",
      "s11",
      "s2",
      "s1",
      "s10",
      "s6",
      "s8",
      "s0",
      "s3"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.4545,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 25,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22262288,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 205,
        "h": 159,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 153.5,
        "y": 8,
        "w": 152,
        "h": 198,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 142.9,
        "w": 197,
        "h": 185,
        "arm": 78,
        "variant": "BR",
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 151,
        "y": 331,
        "w": 201,
        "h": 111,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 173.7,
        "w": 130,
        "h": 190,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 54.5,
        "y": 8,
        "w": 143,
        "h": 183,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 171,
        "y": 216.9,
        "w": 181,
        "h": 167,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 141.7,
        "y": 144.6,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 163.9,
        "y": 27.7,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 186.6,
        "y": 66.9,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 74,
        "y": 27.7,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 74.4,
        "y": 105.9,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 186.9,
        "y": 144.6,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 209,
        "y": 105.4,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 231.5,
        "y": 66.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 164.2,
        "y": 183.5,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 186.6,
        "y": 222.6,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 164.2,
        "y": 261.9,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 141.4,
        "y": 300.8,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 186.9,
        "y": 300.5,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 51.9,
        "y": 300.4,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 231.6,
        "y": 378.7,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 186.8,
        "y": 378.6,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 208.8,
        "y": 418,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 276.7,
        "y": 378.7,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 321.7,
        "y": 378.7,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 299.2,
        "y": 417.6,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 96.4,
        "y": 222.7,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 118.9,
        "y": 261.6,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 74.3,
        "y": 261.7,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 96.7,
        "y": 300.6,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 74.2,
        "y": 339.9,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 96.9,
        "y": 144.4,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 119,
        "y": 105.8,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 164.4,
        "y": 105.8,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 141.5,
        "y": 66.7,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 96.9,
        "y": 66.9,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 208.9,
        "y": 261.5,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 276.4,
        "y": 300.6,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 254.2,
        "y": 262,
        "color": 2
      }
    ],
    "boxQueue": [
      3,
      1,
      4,
      2,
      0,
      1,
      3,
      4,
      0,
      3,
      2
    ],
    "solution": [
      "s24",
      "s26",
      "s30",
      "s27",
      "s31",
      "s25",
      "s21",
      "s23",
      "s28",
      "s16",
      "s32",
      "s22",
      "s10",
      "s18",
      "s15",
      "s12",
      "s11",
      "s7",
      "s19",
      "s29",
      "s9",
      "s14",
      "s3",
      "s6",
      "s17",
      "s4",
      "s20",
      "s8",
      "s13",
      "s0",
      "s5",
      "s2",
      "s1"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.4242,
      "initialBoxReadyRatio": 0.5263,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 4,
      "naiveBufferMean": 0.42
    }
  },
  {
    "id": 26,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23262009,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 221,
        "y": 52.8,
        "w": 131,
        "h": 156,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 250,
        "w": 228,
        "h": 192,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 40.6,
        "y": 99.4,
        "w": 144,
        "h": 188,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 25.1,
        "y": 8,
        "w": 133,
        "h": 182,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 12.9,
        "y": 233,
        "w": 161,
        "h": 209,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 181,
        "y": 144.3,
        "w": 171,
        "h": 193,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 34.7,
        "y": 12.8,
        "w": 194,
        "h": 162,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 297.2,
        "y": 109.8,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 252.5,
        "y": 187.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 275.1,
        "y": 148.6,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 297.6,
        "y": 187.7,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 320.1,
        "y": 148.5,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 252.5,
        "y": 109.7,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 185.1,
        "y": 304.6,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 139.7,
        "y": 304.8,
        "color": 5
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 207.3,
        "y": 343.5,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 162.7,
        "y": 343.3,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 185.1,
        "y": 382.5,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 117.1,
        "y": 343.7,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 162.1,
        "y": 265.8,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 140.1,
        "y": 226.7,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 162.4,
        "y": 187.4,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 94.9,
        "y": 226.6,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 117.2,
        "y": 265.3,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 72.5,
        "y": 265.7,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 139.6,
        "y": 148.6,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 94.6,
        "y": 148.4,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 140,
        "y": 70.8,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 117.4,
        "y": 109.7,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 49.9,
        "y": 148.5,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 94.7,
        "y": 70.3,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 95.1,
        "y": 382.8,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 94.7,
        "y": 304.6,
        "color": 5
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 49.7,
        "y": 382.3,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 117.5,
        "y": 421.4,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 72.4,
        "y": 343.7,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 140.1,
        "y": 382.4,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 207.3,
        "y": 265.8,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 207.3,
        "y": 187.6,
        "color": 5
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 230,
        "y": 226.6,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 252.2,
        "y": 265.4,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 229.9,
        "y": 304.5,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 275,
        "y": 226.8,
        "color": 2
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 207.4,
        "y": 109.5,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 72.6,
        "y": 109.7,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 162.2,
        "y": 31.7,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 207.3,
        "y": 31.3,
        "color": 1
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 162.3,
        "y": 109.6,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 184.7,
        "y": 70.8,
        "color": 5
      }
    ],
    "boxQueue": [
      4,
      3,
      2,
      5,
      0,
      2,
      1,
      4,
      2,
      1,
      5,
      3,
      1,
      0
    ],
    "solution": [
      "s5",
      "s8",
      "s27",
      "s40",
      "s28",
      "s33",
      "s35",
      "s29",
      "s24",
      "s25",
      "s41",
      "s37",
      "s10",
      "s36",
      "s32",
      "s13",
      "s34",
      "s30",
      "s39",
      "s0",
      "s14",
      "s15",
      "s38",
      "s20",
      "s22",
      "s23",
      "s18",
      "s26",
      "s21",
      "s9",
      "s7",
      "s17",
      "s31",
      "s11",
      "s19",
      "s12",
      "s16",
      "s2",
      "s6",
      "s1",
      "s4",
      "s3"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.4048,
      "initialBoxReadyRatio": 0.32,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.32,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 7,
      "naiveBufferMean": 2.44
    }
  },
  {
    "id": 27,
    "band": 4,
    "layoutType": "frame_stack",
    "seed": 23262257,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 136,
        "y": 285,
        "w": 154,
        "h": 157,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8.2,
        "y": 331,
        "w": 136,
        "h": 111,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 165.8,
        "w": 248,
        "h": 243,
        "arm": 73,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 97.9,
        "y": 125.4,
        "w": 228,
        "h": 210,
        "arm": 61,
        "variant": "TL",
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 135.9,
        "y": 8,
        "w": 202,
        "h": 232,
        "arm": 68,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 132,
        "y": 228,
        "w": 220,
        "h": 214,
        "arm": 69,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 185,
        "y": 83.7,
        "w": 167,
        "h": 183,
        "arm": 77,
        "variant": "TL",
        "rotation": 0,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 149.7,
        "y": 254.9,
        "w": 190,
        "h": 167,
        "arm": 74,
        "variant": "BR",
        "rotation": 0,
        "z": 7,
        "material": "metal"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 241,
        "h": 204,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 8,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 163,
        "y": 419.2,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 207.9,
        "y": 419.1,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 162.9,
        "y": 341.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 118.2,
        "y": 419.5,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 28,
        "y": 419,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 73.4,
        "y": 419.5,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p2",
        "x": 95.9,
        "y": 380.5,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 140.4,
        "y": 380.5,
        "color": 5
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 50.5,
        "y": 380.2,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p3",
        "x": 140.5,
        "y": 302.5,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p3",
        "x": 118.2,
        "y": 263.5,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p4",
        "x": 185.7,
        "y": 68.5,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p4",
        "x": 185.3,
        "y": 146.4,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p4",
        "x": 162.9,
        "y": 107.1,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p4",
        "x": 163.4,
        "y": 185.4,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p4",
        "x": 253,
        "y": 29.2,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p5",
        "x": 163.2,
        "y": 263,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p5",
        "x": 207.9,
        "y": 263.4,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p5",
        "x": 252.9,
        "y": 263.2,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p5",
        "x": 298.2,
        "y": 263.1,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 320.3,
        "y": 380.5,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 320.8,
        "y": 302.4,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p6",
        "x": 208.1,
        "y": 185,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p6",
        "x": 230.5,
        "y": 224.2,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p6",
        "x": 230.6,
        "y": 146.2,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p6",
        "x": 208.3,
        "y": 107.1,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 298.3,
        "y": 107.2,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 252.9,
        "y": 107.1,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p7",
        "x": 185.5,
        "y": 380.5,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p7",
        "x": 297.9,
        "y": 341,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p7",
        "x": 275.7,
        "y": 380.6,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 230.7,
        "y": 380.4,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p8",
        "x": 230.9,
        "y": 68.6,
        "color": 3
      },
      {
        "id": "s33",
        "plateId": "p8",
        "x": 118,
        "y": 29.1,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p8",
        "x": 163.3,
        "y": 29.3,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p8",
        "x": 208.3,
        "y": 29.1,
        "color": 3
      }
    ],
    "boxQueue": [
      4,
      5,
      3,
      4,
      1,
      0,
      3,
      1,
      5,
      2,
      0,
      2
    ],
    "solution": [
      "s5",
      "s23",
      "s34",
      "s29",
      "s16",
      "s27",
      "s13",
      "s8",
      "s32",
      "s4",
      "s15",
      "s6",
      "s9",
      "s10",
      "s30",
      "s31",
      "s26",
      "s28",
      "s21",
      "s33",
      "s35",
      "s22",
      "s25",
      "s11",
      "s19",
      "s20",
      "s7",
      "s24",
      "s17",
      "s0",
      "s12",
      "s18",
      "s14",
      "s2",
      "s3",
      "s1"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3611,
      "initialBoxReadyRatio": 0.4348,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.06,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.82
    }
  },
  {
    "id": 28,
    "band": 4,
    "layoutType": "scattered_layers",
    "seed": 23262381,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 70,
        "y": 8,
        "w": 161,
        "h": 168,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 176.8,
        "y": 267.2,
        "w": 159,
        "h": 161,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 139.7,
        "w": 187,
        "h": 153,
        "arm": 66,
        "variant": "BR",
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 137.8,
        "y": 203,
        "w": 213,
        "h": 239,
        "arm": 54,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 52.8,
        "y": 288,
        "w": 206,
        "h": 154,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 46.3,
        "y": 72.1,
        "w": 146,
        "h": 181,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 121,
        "y": 8,
        "w": 231,
        "h": 127,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 102.5,
        "y": 143.7,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 193,
        "y": 143.7,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 125.5,
        "y": 104.6,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 148,
        "y": 65.6,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 125.2,
        "y": 26.5,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 170.2,
        "y": 26.5,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 237.9,
        "y": 299.5,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 260.5,
        "y": 338.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 215.3,
        "y": 338.7,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 282.5,
        "y": 299.6,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 305.6,
        "y": 338.6,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 282.7,
        "y": 377.7,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 147.7,
        "y": 221.3,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 170.3,
        "y": 182.7,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 125.1,
        "y": 260.4,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 80.2,
        "y": 260.5,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 35.6,
        "y": 260.2,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 170.3,
        "y": 260.5,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 328.1,
        "y": 221.5,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 327.9,
        "y": 299.3,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 215.5,
        "y": 416.4,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 260.3,
        "y": 416.3,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 170.6,
        "y": 416.5,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 327.5,
        "y": 377.6,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 80.1,
        "y": 416.6,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 147.9,
        "y": 377.5,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 102.6,
        "y": 377.6,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 80.1,
        "y": 338.6,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 192.8,
        "y": 377.8,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 125.1,
        "y": 416.3,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 102.6,
        "y": 221.8,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 125.3,
        "y": 182.6,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 147.6,
        "y": 143.7,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 80.1,
        "y": 182.3,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 170.3,
        "y": 104.5,
        "color": 5
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 80,
        "y": 104.4,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 215.4,
        "y": 104.6,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 192.7,
        "y": 65.7,
        "color": 0
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 282.6,
        "y": 65.7,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 260.1,
        "y": 104.5,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 305.1,
        "y": 104.5,
        "color": 4
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 215.3,
        "y": 26.5,
        "color": 0
      }
    ],
    "boxQueue": [
      5,
      0,
      4,
      2,
      0,
      3,
      1,
      4,
      1,
      0,
      2,
      3,
      5,
      1
    ],
    "solution": [
      "s16",
      "s26",
      "s33",
      "s25",
      "s18",
      "s24",
      "s31",
      "s29",
      "s14",
      "s32",
      "s28",
      "s15",
      "s36",
      "s37",
      "s17",
      "s9",
      "s39",
      "s38",
      "s27",
      "s21",
      "s7",
      "s22",
      "s40",
      "s6",
      "s19",
      "s8",
      "s20",
      "s23",
      "s11",
      "s41",
      "s4",
      "s30",
      "s3",
      "s5",
      "s35",
      "s10",
      "s34",
      "s2",
      "s0",
      "s13",
      "s12",
      "s1"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.4286,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.16,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.16
    }
  },
  {
    "id": 29,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23266814,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 61.2,
        "cy": 320.9,
        "length": 231.2,
        "thickness": 71,
        "rotation": -79.1,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 167.5,
        "y": 172,
        "w": 144,
        "h": 166,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 286.4,
        "cy": 125.8,
        "length": 185.8,
        "thickness": 58,
        "rotation": -59.7,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 218.8,
        "cy": 125.7,
        "length": 209.1,
        "thickness": 69,
        "rotation": -79.4,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 207,
        "h": 148,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 230,
        "cy": 106.4,
        "length": 224.9,
        "thickness": 74,
        "rotation": -40.9,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 61.3,
        "cy": 164.7,
        "length": 211.9,
        "thickness": 66,
        "rotation": -79,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 8,
        "y": 163.3,
        "w": 217,
        "h": 114,
        "r": 12,
        "rotation": 0,
        "z": 7,
        "material": "slate"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 135,
        "y": 268,
        "w": 185,
        "h": 174,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 72.5,
        "y": 262.4,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 72.4,
        "y": 340.1,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 49.9,
        "y": 379.4,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 50.4,
        "y": 301.5,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 207.5,
        "y": 262,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 230,
        "y": 301.2,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 230,
        "y": 223.3,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 275.3,
        "y": 223.1,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 252.3,
        "y": 262,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 275.1,
        "y": 301.4,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 252.4,
        "y": 184,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 275.1,
        "y": 145,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 297.3,
        "y": 106.3,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 320.3,
        "y": 67.6,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 207.8,
        "y": 184.2,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 207.5,
        "y": 106.1,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 229.8,
        "y": 67.2,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 229.9,
        "y": 145.4,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 27.8,
        "y": 106.5,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 162.6,
        "y": 106.3,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 117.3,
        "y": 28.5,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 27.6,
        "y": 28.3,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 140,
        "y": 67.5,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 185.1,
        "y": 145.3,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 252.4,
        "y": 106,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 274.9,
        "y": 67.4,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 72.6,
        "y": 184.4,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 72.6,
        "y": 106.3,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 50,
        "y": 223,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p7",
        "x": 162.8,
        "y": 184.1,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p7",
        "x": 140,
        "y": 223.3,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 185.4,
        "y": 223.1,
        "color": 5
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 117.7,
        "y": 184.1,
        "color": 5
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 95.3,
        "y": 223.3,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p8",
        "x": 162.8,
        "y": 340.2,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p8",
        "x": 230.3,
        "y": 379.5,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 252.5,
        "y": 418,
        "color": 2
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 185.3,
        "y": 379.5,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 275,
        "y": 379.1,
        "color": 5
      }
    ],
    "boxQueue": [
      5,
      3,
      2,
      3,
      1,
      0,
      4,
      2,
      4,
      0,
      2,
      5,
      1
    ],
    "solution": [
      "s31",
      "s32",
      "s24",
      "s2",
      "s19",
      "s1",
      "s6",
      "s11",
      "s20",
      "s27",
      "s34",
      "s21",
      "s22",
      "s30",
      "s18",
      "s23",
      "s25",
      "s3",
      "s15",
      "s17",
      "s33",
      "s36",
      "s16",
      "s7",
      "s8",
      "s10",
      "s29",
      "s28",
      "s35",
      "s13",
      "s0",
      "s26",
      "s12",
      "s14",
      "s38",
      "s4",
      "s37",
      "s5",
      "s9"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2821,
      "initialBoxReadyRatio": 0.3571,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.06,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.32
    }
  },
  {
    "id": 30,
    "band": 4,
    "layoutType": "frame_stack",
    "seed": 23266907,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 96,
        "y": 160.6,
        "w": 197,
        "h": 195,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 105,
        "y": 8,
        "w": 247,
        "h": 238,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 164,
        "y": 290.1,
        "w": 188,
        "h": 146,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 214,
        "h": 241,
        "arm": 70,
        "variant": "BL",
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 132,
        "y": 226.9,
        "w": 220,
        "h": 120,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 88.7,
        "y": 8,
        "w": 210,
        "h": 137,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 79.8,
        "y": 232,
        "w": 137,
        "h": 210,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 166.3,
        "y": 260.8,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 166.2,
        "y": 183.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 233.5,
        "y": 222.1,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 143.3,
        "y": 221.9,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 255.7,
        "y": 261.2,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 211.3,
        "y": 182.9,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 323.8,
        "y": 221.7,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 323.5,
        "y": 143.7,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 210.8,
        "y": 27.2,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 165.8,
        "y": 27.3,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 256,
        "y": 26.9,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 323.3,
        "y": 66,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 301.3,
        "y": 338.7,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 256.1,
        "y": 338.7,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 210.9,
        "y": 338.9,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 323.6,
        "y": 377.8,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 188.7,
        "y": 377.7,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 278.7,
        "y": 378.1,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 188.3,
        "y": 222.1,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 98.3,
        "y": 221.7,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 31,
        "y": 183.1,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 53.6,
        "y": 221.7,
        "color": 5
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 53.7,
        "y": 66.2,
        "color": 5
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 30.8,
        "y": 105.2,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 323.7,
        "y": 299.7,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 188.5,
        "y": 299.9,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 300.9,
        "y": 260.7,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 278.4,
        "y": 299.9,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 233.3,
        "y": 300,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 210.9,
        "y": 261.2,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 166.2,
        "y": 104.8,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 256,
        "y": 105.1,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 210.8,
        "y": 104.9,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 143.2,
        "y": 66.2,
        "color": 2
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 278.3,
        "y": 66.1,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 121.3,
        "y": 104.8,
        "color": 5
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 120.9,
        "y": 260.7,
        "color": 5
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 143.3,
        "y": 299.9,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 98.8,
        "y": 300.1,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 121.2,
        "y": 339,
        "color": 5
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 165.9,
        "y": 339.2,
        "color": 2
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 143.3,
        "y": 378,
        "color": 3
      }
    ],
    "boxQueue": [
      2,
      5,
      2,
      1,
      0,
      3,
      5,
      3,
      5,
      4,
      1,
      2,
      4,
      0
    ],
    "solution": [
      "s2",
      "s33",
      "s32",
      "s6",
      "s36",
      "s21",
      "s27",
      "s40",
      "s26",
      "s19",
      "s18",
      "s30",
      "s28",
      "s11",
      "s34",
      "s41",
      "s31",
      "s15",
      "s20",
      "s22",
      "s35",
      "s24",
      "s38",
      "s10",
      "s39",
      "s17",
      "s8",
      "s9",
      "s23",
      "s5",
      "s3",
      "s1",
      "s7",
      "s37",
      "s16",
      "s29",
      "s25",
      "s4",
      "s12",
      "s14",
      "s13",
      "s0"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.5357,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.16,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.36
    }
  },
  {
    "id": 31,
    "band": 4,
    "layoutType": "scattered_layers",
    "seed": 23267620,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 137,
        "y": 202,
        "w": 215,
        "h": 124,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 156.5,
        "y": 109.1,
        "w": 153,
        "h": 190,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 156.4,
        "y": 8,
        "w": 132,
        "h": 196,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 219,
        "w": 242,
        "h": 223,
        "arm": 73,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 171,
        "h": 115,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 8,
        "y": 126.3,
        "w": 164,
        "h": 204,
        "arm": 70,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 65.1,
        "w": 211,
        "h": 112,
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
        "x": 192,
        "y": 304.2,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 281.9,
        "y": 304,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 326.8,
        "y": 304.2,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 304.5,
        "y": 264.9,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 282.1,
        "y": 226.3,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 259.6,
        "y": 265.4,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 237,
        "y": 226.1,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 214.6,
        "y": 265.4,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 259.5,
        "y": 187.2,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 192.2,
        "y": 226.1,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 236.8,
        "y": 148.4,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 191.9,
        "y": 148.2,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 259.5,
        "y": 109.3,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 214.7,
        "y": 109,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 237.2,
        "y": 70.3,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 191.8,
        "y": 70,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 169.4,
        "y": 421,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 79.4,
        "y": 421.4,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 34.6,
        "y": 421,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 124.5,
        "y": 421,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 214.5,
        "y": 421.1,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 214.8,
        "y": 343.3,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 146.9,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 102.2,
        "y": 70.5,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 56.9,
        "y": 70.4,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 124.7,
        "y": 31.1,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 79.5,
        "y": 31.5,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 34.8,
        "y": 31.1,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 124.8,
        "y": 187.2,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 147.2,
        "y": 148.1,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 124.6,
        "y": 265.4,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 147.2,
        "y": 226.2,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 102.1,
        "y": 148.2,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 146.8,
        "y": 304.5,
        "color": 0
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 169.6,
        "y": 109.3,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 56.8,
        "y": 148.4,
        "color": 4
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 34.5,
        "y": 109.1,
        "color": 5
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 79.3,
        "y": 109.3,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 124.4,
        "y": 109.2,
        "color": 3
      }
    ],
    "boxQueue": [
      4,
      5,
      3,
      2,
      0,
      4,
      3,
      1,
      5,
      0,
      2,
      0,
      1
    ],
    "solution": [
      "s14",
      "s27",
      "s20",
      "s16",
      "s2",
      "s30",
      "s38",
      "s25",
      "s12",
      "s17",
      "s26",
      "s28",
      "s21",
      "s31",
      "s33",
      "s35",
      "s1",
      "s19",
      "s18",
      "s34",
      "s6",
      "s9",
      "s7",
      "s0",
      "s37",
      "s36",
      "s13",
      "s29",
      "s32",
      "s24",
      "s11",
      "s22",
      "s23",
      "s15",
      "s8",
      "s10",
      "s3",
      "s5",
      "s4"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.4359,
      "initialBoxReadyRatio": 0.5,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.1,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.2
    }
  },
  {
    "id": 32,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23268922,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 152,
        "y": 255,
        "w": 200,
        "h": 187,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 217.9,
        "w": 227,
        "h": 186,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 155.3,
        "w": 160,
        "h": 181,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 199,
        "y": 8,
        "w": 153,
        "h": 175,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 124.3,
        "y": 8,
        "w": 152,
        "h": 164,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 201,
        "h": 114,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 139.8,
        "y": 249,
        "w": 179,
        "h": 193,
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
        "x": 319.6,
        "y": 303.8,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 251.9,
        "y": 420.8,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 184.6,
        "y": 381.8,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 297.3,
        "y": 420.4,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 229.5,
        "y": 381.4,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 207.3,
        "y": 342.8,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 139.8,
        "y": 381.5,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 49.4,
        "y": 381.4,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 207.1,
        "y": 264.7,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 71.9,
        "y": 342.7,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 117.1,
        "y": 342.9,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 139.8,
        "y": 303.5,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 117.1,
        "y": 264.4,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 94.5,
        "y": 303.6,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 72.3,
        "y": 264.9,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 49.5,
        "y": 303.8,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 296.9,
        "y": 30.4,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 296.9,
        "y": 108.6,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 229.4,
        "y": 69.8,
        "color": 5
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 319.6,
        "y": 147.4,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 229.8,
        "y": 147.4,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 319.7,
        "y": 69.4,
        "color": 5
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 161.8,
        "y": 108.8,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 184.7,
        "y": 147.4,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 207.1,
        "y": 108.6,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 251.9,
        "y": 108.7,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 184.5,
        "y": 69.4,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 252.3,
        "y": 30.5,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 94.8,
        "y": 69.7,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 139.6,
        "y": 69.9,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 116.8,
        "y": 30.7,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 49.7,
        "y": 69.9,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 162.3,
        "y": 30.9,
        "color": 5
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 297,
        "y": 342.8,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 251.9,
        "y": 342.7,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 207.3,
        "y": 420.8,
        "color": 4
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 162.3,
        "y": 420.7,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 229.3,
        "y": 303.5,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 274.6,
        "y": 303.8,
        "color": 1
      }
    ],
    "boxQueue": [
      3,
      4,
      0,
      1,
      2,
      5,
      3,
      1,
      2,
      5,
      0,
      4,
      5
    ],
    "solution": [
      "s23",
      "s25",
      "s15",
      "s36",
      "s13",
      "s35",
      "s29",
      "s0",
      "s19",
      "s10",
      "s37",
      "s33",
      "s27",
      "s16",
      "s12",
      "s14",
      "s21",
      "s30",
      "s7",
      "s31",
      "s34",
      "s28",
      "s38",
      "s5",
      "s8",
      "s3",
      "s11",
      "s1",
      "s32",
      "s26",
      "s17",
      "s22",
      "s6",
      "s9",
      "s4",
      "s24",
      "s20",
      "s18",
      "s2"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.3846,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.32
    }
  },
  {
    "id": 33,
    "band": 4,
    "layoutType": "frame_stack",
    "seed": 23269232,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 137,
        "y": 203.8,
        "w": 215,
        "h": 207,
        "arm": 66,
        "variant": "BL",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 307,
        "w": 204,
        "h": 135,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 193,
        "w": 190,
        "h": 249,
        "arm": 61,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 179,
        "y": 178.8,
        "w": 173,
        "h": 175,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 218,
        "h": 256,
        "arm": 75,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 11.1,
        "y": 146.5,
        "w": 222,
        "h": 197,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 120,
        "y": 55.1,
        "w": 232,
        "h": 122,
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
        "x": 185,
        "y": 303.8,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 229.8,
        "y": 381.9,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 162.6,
        "y": 265,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 185.2,
        "y": 381.9,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 275,
        "y": 382.1,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 319.7,
        "y": 382.1,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 162.6,
        "y": 343,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 140.1,
        "y": 382.3,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 162.6,
        "y": 421.1,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 94.9,
        "y": 382.2,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 117.3,
        "y": 343.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 72.6,
        "y": 342.9,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 117.6,
        "y": 421,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 49.8,
        "y": 304.2,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 72.4,
        "y": 421,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 50.1,
        "y": 382.2,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 27.3,
        "y": 421.3,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 27.7,
        "y": 342.8,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 229.9,
        "y": 304.2,
        "color": 5
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 252.5,
        "y": 265.1,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 207.4,
        "y": 265.3,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 229.7,
        "y": 226.2,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 275.1,
        "y": 304,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 297.1,
        "y": 265,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 49.9,
        "y": 225.9,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 27.5,
        "y": 187.1,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 49.8,
        "y": 148.3,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 162.2,
        "y": 31.3,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 117.1,
        "y": 31,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 27.2,
        "y": 108.9,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 95.1,
        "y": 225.8,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 140,
        "y": 225.9,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 117.7,
        "y": 265.2,
        "color": 3
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 185,
        "y": 226.2,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 94.6,
        "y": 303.8,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 117.2,
        "y": 187,
        "color": 2
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 140,
        "y": 147.9,
        "color": 1
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 162.3,
        "y": 109,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 207.6,
        "y": 109.3,
        "color": 5
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 230,
        "y": 147.8,
        "color": 0
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 252.4,
        "y": 109.1,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 184.6,
        "y": 147.8,
        "color": 0
      }
    ],
    "boxQueue": [
      2,
      0,
      3,
      4,
      2,
      0,
      5,
      3,
      4,
      1,
      3,
      5,
      1,
      0
    ],
    "solution": [
      "s5",
      "s37",
      "s35",
      "s41",
      "s39",
      "s1",
      "s32",
      "s16",
      "s15",
      "s12",
      "s23",
      "s33",
      "s29",
      "s34",
      "s4",
      "s14",
      "s19",
      "s31",
      "s30",
      "s26",
      "s38",
      "s10",
      "s20",
      "s22",
      "s13",
      "s17",
      "s9",
      "s24",
      "s21",
      "s25",
      "s2",
      "s8",
      "s6",
      "s27",
      "s18",
      "s28",
      "s0",
      "s36",
      "s11",
      "s40",
      "s7",
      "s3"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.4048,
      "initialBoxReadyRatio": 0.52,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.38
    }
  },
  {
    "id": 34,
    "band": 4,
    "layoutType": "scattered_layers",
    "seed": 23269542,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 164,
        "y": 274,
        "w": 188,
        "h": 168,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 86,
        "w": 223,
        "h": 155,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 48.3,
        "y": 12.8,
        "w": 204,
        "h": 121,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 166,
        "y": 16.4,
        "w": 186,
        "h": 184,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 140,
        "y": 8,
        "w": 212,
        "h": 157,
        "arm": 58,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 296.7,
        "w": 182,
        "h": 130,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 8,
        "y": 54.3,
        "w": 154,
        "h": 260,
        "arm": 67,
        "variant": "BL",
        "rotation": 0,
        "z": 6,
        "material": "metal"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 8,
        "y": 277.8,
        "w": 230,
        "h": 147,
        "arm": 70,
        "variant": "TL",
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 212,
        "y": 343.8,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 302.2,
        "y": 421.3,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 256.8,
        "y": 421.5,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 324.3,
        "y": 382.4,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 257.1,
        "y": 343.6,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 189.3,
        "y": 304.6,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 211.9,
        "y": 187.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 167.2,
        "y": 187.5,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 189.7,
        "y": 148.6,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 144.6,
        "y": 148.4,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 77.2,
        "y": 187.5,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 166.8,
        "y": 109.4,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 212.2,
        "y": 109.6,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 122.1,
        "y": 109.6,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 189.5,
        "y": 70.3,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 99.3,
        "y": 70.3,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 212.1,
        "y": 31.7,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 144.7,
        "y": 70.6,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 234.7,
        "y": 148.8,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 279.8,
        "y": 148.3,
        "color": 4
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 256.8,
        "y": 109.4,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 234.6,
        "y": 70.4,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 302.2,
        "y": 109.6,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 166.9,
        "y": 31.4,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 302.3,
        "y": 31.6,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 167.1,
        "y": 343.5,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 144.4,
        "y": 382.5,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 121.9,
        "y": 343.4,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 122.2,
        "y": 265.6,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 54.5,
        "y": 148.6,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 32.2,
        "y": 187.3,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 144.7,
        "y": 304.4,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 99.7,
        "y": 304.8,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 54.5,
        "y": 304.6,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 54.4,
        "y": 382.6,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 32.1,
        "y": 343.7,
        "color": 5
      }
    ],
    "boxQueue": [
      4,
      5,
      0,
      2,
      3,
      1,
      5,
      2,
      0,
      4,
      1,
      3
    ],
    "solution": [
      "s23",
      "s4",
      "s28",
      "s24",
      "s17",
      "s33",
      "s9",
      "s13",
      "s32",
      "s26",
      "s3",
      "s15",
      "s2",
      "s22",
      "s31",
      "s34",
      "s10",
      "s18",
      "s1",
      "s35",
      "s0",
      "s5",
      "s30",
      "s27",
      "s20",
      "s21",
      "s29",
      "s19",
      "s16",
      "s8",
      "s14",
      "s7",
      "s12",
      "s6",
      "s25",
      "s11"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3611,
      "initialBoxReadyRatio": 0.3478,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.16,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.26
    }
  },
  {
    "id": 35,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23269604,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 114,
        "y": 48.9,
        "w": 238,
        "h": 118,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 71.2,
        "y": 138.2,
        "w": 233,
        "h": 203,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 123.1,
        "y": 205.8,
        "w": 145,
        "h": 130,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 31.9,
        "y": 70.3,
        "w": 131,
        "h": 139,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 239,
        "w": 239,
        "h": 203,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 54.8,
        "y": 8,
        "w": 138,
        "h": 192,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 256.2,
        "w": 208,
        "h": 153,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 325.9,
        "y": 147.8,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 325.8,
        "y": 69.8,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 190.8,
        "y": 70.2,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 236,
        "y": 70,
        "color": 5
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 258.2,
        "y": 108.8,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 191.2,
        "y": 148.1,
        "color": 5
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 190.7,
        "y": 225.7,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 123.2,
        "y": 187.1,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 145.7,
        "y": 225.7,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 101,
        "y": 304.2,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 123.7,
        "y": 265,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 258.6,
        "y": 187.1,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 235.9,
        "y": 226.2,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 213.6,
        "y": 264.8,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 168.6,
        "y": 265.2,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 236,
        "y": 304.2,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 146.3,
        "y": 304.1,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 190.9,
        "y": 304,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 101.2,
        "y": 148.2,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 78.3,
        "y": 187.2,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 123.4,
        "y": 108.8,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 78.8,
        "y": 108.7,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 56,
        "y": 148.2,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 213.3,
        "y": 342.8,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 33.3,
        "y": 420.7,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 33.2,
        "y": 264.8,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 78.6,
        "y": 420.9,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 55.8,
        "y": 381.7,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 123.2,
        "y": 421.2,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 146.3,
        "y": 147.9,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 168.6,
        "y": 108.8,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 146.2,
        "y": 70.2,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 100.9,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 168.8,
        "y": 31.2,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 168.3,
        "y": 343,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 55.8,
        "y": 303.7,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 123.3,
        "y": 342.9,
        "color": 1
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 145.7,
        "y": 382,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 100.9,
        "y": 382.1,
        "color": 5
      }
    ],
    "boxQueue": [
      4,
      1,
      3,
      5,
      0,
      2,
      4,
      2,
      3,
      0,
      1,
      2,
      5
    ],
    "solution": [
      "s33",
      "s34",
      "s28",
      "s30",
      "s24",
      "s36",
      "s35",
      "s26",
      "s11",
      "s38",
      "s3",
      "s4",
      "s12",
      "s29",
      "s31",
      "s32",
      "s19",
      "s18",
      "s21",
      "s22",
      "s2",
      "s20",
      "s37",
      "s0",
      "s1",
      "s7",
      "s23",
      "s25",
      "s27",
      "s16",
      "s13",
      "s9",
      "s14",
      "s17",
      "s15",
      "s8",
      "s10",
      "s6",
      "s5"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.5128,
      "initialBoxReadyRatio": 0.3158,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.62
    }
  },
  {
    "id": 36,
    "band": 5,
    "layoutType": "frame_stack",
    "seed": 24261947,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 154.5,
        "w": 217,
        "h": 198,
        "arm": 75,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 8,
        "y": 194.5,
        "w": 233,
        "h": 170,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 185,
        "y": 160.7,
        "w": 167,
        "h": 253,
        "arm": 54,
        "variant": "BR",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 172.2,
        "y": 8,
        "w": 179,
        "h": 203,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 141.3,
        "y": 91.1,
        "w": 155,
        "h": 196,
        "arm": 72,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 8,
        "y": 38.4,
        "w": 247,
        "h": 180,
        "arm": 65,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 44.7,
        "y": 206,
        "w": 235,
        "h": 236,
        "arm": 61,
        "variant": "BL",
        "rotation": 0,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 8,
        "y": 233,
        "w": 169,
        "h": 209,
        "arm": 72,
        "variant": "BL",
        "rotation": 0,
        "z": 7,
        "material": "darkWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 15.1,
        "y": 8,
        "w": 148,
        "h": 147,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 78.7,
        "y": 188.1,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 55.9,
        "y": 227.1,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 168.3,
        "y": 188.5,
        "color": 6
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 55.6,
        "y": 305.2,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 123.3,
        "y": 188.3,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 33.2,
        "y": 188.2,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 100.9,
        "y": 227.1,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 145.9,
        "y": 227.1,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 191,
        "y": 227.6,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 213.7,
        "y": 266.5,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 213.1,
        "y": 344.3,
        "color": 6
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 325.7,
        "y": 305.4,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 235.8,
        "y": 383.5,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 325.7,
        "y": 227.4,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 281.1,
        "y": 383.5,
        "color": 6
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 326.2,
        "y": 383.4,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 258.3,
        "y": 188.5,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 258.4,
        "y": 110.1,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 280.7,
        "y": 71.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 326.1,
        "y": 149,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 281.1,
        "y": 149.4,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 235.7,
        "y": 71.5,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 168.2,
        "y": 266.3,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 191,
        "y": 149,
        "color": 6
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 213.4,
        "y": 110.4,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 168.6,
        "y": 110,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 213.2,
        "y": 188.1,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 235.7,
        "y": 149,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 191,
        "y": 71.2,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 78.3,
        "y": 266.6,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 258.7,
        "y": 422,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 168.5,
        "y": 422.1,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 78.4,
        "y": 344.3,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 33.5,
        "y": 266.4,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 33.7,
        "y": 344.3,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 33.3,
        "y": 422.1,
        "color": 1
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 78.2,
        "y": 422.3,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 55.8,
        "y": 383.1,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 123.1,
        "y": 422.2,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 123.5,
        "y": 110.2,
        "color": 6
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 78.3,
        "y": 110.4,
        "color": 5
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 33.3,
        "y": 110.6,
        "color": 6
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 100.8,
        "y": 71.2,
        "color": 1
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 56.2,
        "y": 71.1,
        "color": 0
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 78.1,
        "y": 32.2,
        "color": 1
      }
    ],
    "boxQueue": [
      4,
      3,
      5,
      2,
      1,
      0,
      1,
      6,
      4,
      5,
      3,
      6,
      1,
      0,
      2
    ],
    "solution": [
      "s5",
      "s16",
      "s38",
      "s13",
      "s36",
      "s18",
      "s27",
      "s40",
      "s0",
      "s30",
      "s25",
      "s11",
      "s42",
      "s15",
      "s34",
      "s28",
      "s9",
      "s43",
      "s37",
      "s33",
      "s35",
      "s10",
      "s41",
      "s39",
      "s29",
      "s32",
      "s31",
      "s19",
      "s4",
      "s26",
      "s22",
      "s6",
      "s24",
      "s14",
      "s23",
      "s2",
      "s7",
      "s3",
      "s44",
      "s21",
      "s12",
      "s20",
      "s8",
      "s1",
      "s17"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 5,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.2333,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.14,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.5
    }
  },
  {
    "id": 37,
    "band": 5,
    "layoutType": "scattered_layers",
    "seed": 24266380,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 148,
        "y": 184.3,
        "w": 183,
        "h": 209,
        "arm": 78,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 251,
        "w": 185,
        "h": 191,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 167.5,
        "cy": 299.8,
        "length": 186.7,
        "thickness": 52,
        "rotation": 41,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 202,
        "h": 206,
        "arm": 65,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 166,
        "h": 196,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 207,
        "y": 290,
        "w": 145,
        "h": 152,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 188,
        "y": 93.1,
        "w": 164,
        "h": 153,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 8,
        "y": 315.2,
        "w": 206,
        "h": 123,
        "r": 12,
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 189,
        "y": 8,
        "w": 163,
        "h": 200,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 280.3,
        "y": 221.4,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 235.2,
        "y": 221.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 167.7,
        "y": 260.8,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 190,
        "y": 221.6,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 167.4,
        "y": 338.8,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 189.8,
        "y": 299.8,
        "color": 6
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 145.3,
        "y": 299.4,
        "color": 6
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 122.7,
        "y": 338.5,
        "color": 5
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 100.3,
        "y": 299.8,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 77.5,
        "y": 338.7,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 145.3,
        "y": 377.5,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 122.8,
        "y": 416.9,
        "color": 6
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 212.3,
        "y": 338.7,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 122.7,
        "y": 260.8,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 190.2,
        "y": 65.8,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 32.8,
        "y": 182.9,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 189.8,
        "y": 143.4,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 77.3,
        "y": 182.6,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 167.8,
        "y": 104.5,
        "color": 6
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 167.8,
        "y": 182.6,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 77.5,
        "y": 104.7,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 100.3,
        "y": 65.9,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 32.5,
        "y": 104.4,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 257.5,
        "y": 338.6,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 234.9,
        "y": 377.9,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 257.5,
        "y": 416.9,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 302.4,
        "y": 338.4,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 280.3,
        "y": 377.7,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 325.1,
        "y": 377.7,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 257.7,
        "y": 182.7,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 212.4,
        "y": 182.9,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 235.3,
        "y": 143.5,
        "color": 5
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 302.3,
        "y": 182.5,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 279.8,
        "y": 143.6,
        "color": 6
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 189.9,
        "y": 377.4,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 100,
        "y": 377.9,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 167.5,
        "y": 416.5,
        "color": 5
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 32.4,
        "y": 338.7,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 55.1,
        "y": 377.8,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p7",
        "x": 77.6,
        "y": 416.9,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 212.7,
        "y": 104.4,
        "color": 4
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 235.3,
        "y": 65.6,
        "color": 2
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 302.4,
        "y": 104.5,
        "color": 1
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 257.3,
        "y": 105,
        "color": 2
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 325.3,
        "y": 143.8,
        "color": 2
      }
    ],
    "boxQueue": [
      2,
      4,
      3,
      2,
      3,
      1,
      5,
      1,
      5,
      4,
      6,
      0,
      6,
      0,
      4
    ],
    "solution": [
      "s44",
      "s41",
      "s34",
      "s22",
      "s40",
      "s38",
      "s13",
      "s25",
      "s28",
      "s23",
      "s43",
      "s27",
      "s39",
      "s35",
      "s26",
      "s20",
      "s24",
      "s42",
      "s31",
      "s30",
      "s36",
      "s8",
      "s32",
      "s37",
      "s29",
      "s14",
      "s7",
      "s21",
      "s9",
      "s10",
      "s11",
      "s18",
      "s12",
      "s15",
      "s19",
      "s17",
      "s6",
      "s5",
      "s33",
      "s4",
      "s0",
      "s1",
      "s3",
      "s2",
      "s16"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.5111,
      "initialBoxReadyRatio": 0.4545,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.68
    }
  },
  {
    "id": 38,
    "band": 5,
    "layoutType": "bars_weave",
    "seed": 24269170,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 183,
        "y": 8,
        "w": 169,
        "h": 140,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 242.6,
        "cy": 89.3,
        "length": 205,
        "thickness": 63,
        "rotation": 18.9,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 122,
        "y": 245,
        "w": 230,
        "h": 197,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 312,
        "w": 190,
        "h": 130,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 8,
        "y": 141.8,
        "w": 161,
        "h": 168,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 179.6,
        "y": 32.6,
        "w": 131,
        "h": 204,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 155,
        "h": 172,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 78.2,
        "y": 134.7,
        "w": 193,
        "h": 208,
        "r": 12,
        "rotation": 0,
        "z": 7,
        "material": "darkWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 110.9,
        "y": 211.4,
        "w": 143,
        "h": 181,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 299,
        "y": 31,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 321.4,
        "y": 69.6,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 254.1,
        "y": 30.8,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 253.8,
        "y": 108.6,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 276.8,
        "y": 69.8,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 209.1,
        "y": 30.9,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 186.3,
        "y": 70,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 298.9,
        "y": 108.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 298.9,
        "y": 264.9,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 164.3,
        "y": 264.9,
        "color": 6
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 276.4,
        "y": 303.9,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 254.1,
        "y": 265.1,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 141.3,
        "y": 382.1,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 163.8,
        "y": 342.9,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 74.2,
        "y": 342.9,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 119,
        "y": 342.6,
        "color": 6
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 28.7,
        "y": 187.1,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 74.1,
        "y": 187,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 51.6,
        "y": 225.7,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 28.7,
        "y": 264.6,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 141.6,
        "y": 225.8,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 74.2,
        "y": 264.9,
        "color": 6
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 209.1,
        "y": 186.7,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 254.3,
        "y": 186.6,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 231.6,
        "y": 147.6,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 209.1,
        "y": 108.6,
        "color": 5
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 276.3,
        "y": 147.8,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 231.4,
        "y": 69.6,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 96.8,
        "y": 147.7,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 96.8,
        "y": 70.1,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 74.2,
        "y": 30.8,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 28.8,
        "y": 108.9,
        "color": 6
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 29.3,
        "y": 31.1,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 141.7,
        "y": 69.6,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 118.8,
        "y": 186.6,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 164,
        "y": 187,
        "color": 5
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 186.7,
        "y": 225.6,
        "color": 5
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 231.5,
        "y": 225.7,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 118.8,
        "y": 264.8,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p7",
        "x": 96.7,
        "y": 225.6,
        "color": 6
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 231.4,
        "y": 303.9,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 141.6,
        "y": 304,
        "color": 3
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 208.7,
        "y": 264.6,
        "color": 5
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 208.9,
        "y": 343,
        "color": 0
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 186.7,
        "y": 303.7,
        "color": 6
      }
    ],
    "boxQueue": [
      3,
      5,
      6,
      0,
      5,
      0,
      4,
      5,
      4,
      3,
      1,
      6,
      2,
      1,
      2
    ],
    "solution": [
      "s40",
      "s41",
      "s17",
      "s25",
      "s19",
      "s42",
      "s39",
      "s21",
      "s44",
      "s43",
      "s12",
      "s13",
      "s14",
      "s30",
      "s36",
      "s0",
      "s34",
      "s2",
      "s8",
      "s16",
      "s29",
      "s35",
      "s37",
      "s10",
      "s27",
      "s1",
      "s33",
      "s18",
      "s38",
      "s26",
      "s20",
      "s28",
      "s22",
      "s9",
      "s15",
      "s31",
      "s24",
      "s23",
      "s32",
      "s7",
      "s6",
      "s3",
      "s5",
      "s4",
      "s11"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3778,
      "initialBoxReadyRatio": 0.4286,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.36,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 4,
      "naiveBufferMax": 7,
      "naiveBufferMean": 3.2
    }
  },
  {
    "id": 39,
    "band": 5,
    "layoutType": "frame_stack",
    "seed": 24269387,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 180,
        "y": 170.3,
        "w": 172,
        "h": 144,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 127.4,
        "y": 131.4,
        "w": 174,
        "h": 196,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 56.2,
        "y": 8,
        "w": 158,
        "h": 237,
        "arm": 66,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 198.4,
        "w": 200,
        "h": 184,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 116.8,
        "y": 203,
        "w": 225,
        "h": 239,
        "arm": 60,
        "variant": "BL",
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 9.9,
        "y": 250,
        "w": 175,
        "h": 192,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 219,
        "y": 8,
        "w": 133,
        "h": 178,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 182,
        "h": 251,
        "arm": 74,
        "variant": "TL",
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 45.4,
        "y": 37.7,
        "w": 215,
        "h": 101,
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
        "x": 214,
        "y": 263.6,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 326.6,
        "y": 224.5,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 303.6,
        "y": 263.3,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 281.2,
        "y": 224.1,
        "color": 6
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 258.7,
        "y": 263.3,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 281.6,
        "y": 302.4,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 236.3,
        "y": 224.2,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 259,
        "y": 185.1,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 236.2,
        "y": 302.5,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 191.4,
        "y": 224.4,
        "color": 5
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 146.3,
        "y": 224.1,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 101.1,
        "y": 224.4,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 78.7,
        "y": 185.1,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 101.6,
        "y": 146.6,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 78.7,
        "y": 107.2,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 168.7,
        "y": 263,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 146.5,
        "y": 302.4,
        "color": 6
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 123.8,
        "y": 263.4,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 101.2,
        "y": 302.3,
        "color": 6
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 78.8,
        "y": 341.5,
        "color": 6
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 169,
        "y": 419.6,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 303.6,
        "y": 419.1,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 258.9,
        "y": 419.2,
        "color": 5
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 213.6,
        "y": 419.4,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 146.5,
        "y": 380.1,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 123.9,
        "y": 341.3,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 56.5,
        "y": 302.1,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 101.4,
        "y": 380,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 123.7,
        "y": 419.6,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 281.4,
        "y": 146.3,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 326,
        "y": 146.2,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 281.4,
        "y": 68.4,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 258.7,
        "y": 107.3,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 303.7,
        "y": 107.5,
        "color": 0
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 326.3,
        "y": 68.1,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 56,
        "y": 224.4,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 56.3,
        "y": 146,
        "color": 6
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 34.1,
        "y": 185.4,
        "color": 4
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 56,
        "y": 68.3,
        "color": 2
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 213.8,
        "y": 107.2,
        "color": 2
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 168.8,
        "y": 107.6,
        "color": 1
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 123.9,
        "y": 107.2,
        "color": 5
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 236.2,
        "y": 68.5,
        "color": 5
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 146.2,
        "y": 68.2,
        "color": 0
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 191.6,
        "y": 68,
        "color": 2
      }
    ],
    "boxQueue": [
      3,
      0,
      2,
      1,
      4,
      5,
      0,
      2,
      4,
      1,
      5,
      6,
      3,
      6,
      5
    ],
    "solution": [
      "s30",
      "s5",
      "s8",
      "s35",
      "s33",
      "s43",
      "s44",
      "s23",
      "s39",
      "s40",
      "s1",
      "s28",
      "s6",
      "s27",
      "s29",
      "s41",
      "s42",
      "s22",
      "s2",
      "s34",
      "s13",
      "s38",
      "s25",
      "s31",
      "s32",
      "s21",
      "s37",
      "s7",
      "s4",
      "s0",
      "s26",
      "s24",
      "s20",
      "s18",
      "s36",
      "s3",
      "s14",
      "s15",
      "s17",
      "s19",
      "s12",
      "s16",
      "s10",
      "s9",
      "s11"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3778,
      "initialBoxReadyRatio": 0.3214,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.16,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.2
    }
  },
  {
    "id": 40,
    "band": 5,
    "layoutType": "scattered_layers",
    "seed": 24269883,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 203.4,
        "w": 212,
        "h": 220,
        "arm": 74,
        "variant": "TR",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 303,
        "w": 183,
        "h": 139,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 189,
        "h": 151,
        "arm": 63,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 148,
        "y": 244,
        "w": 204,
        "h": 198,
        "arm": 74,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 199.6,
        "y": 196,
        "w": 146,
        "h": 246,
        "arm": 57,
        "variant": "TR",
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 8,
        "y": 115.4,
        "w": 226,
        "h": 178,
        "arm": 54,
        "variant": "BR",
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 102.2,
        "y": 8,
        "w": 153,
        "h": 180,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 137,
        "y": 8,
        "w": 215,
        "h": 160,
        "arm": 71,
        "variant": "TR",
        "rotation": 0,
        "z": 7,
        "material": "slate"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 74.6,
        "y": 8,
        "w": 150,
        "h": 128,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "metal"
      },
      {
        "id": "p9",
        "type": "roundedRect",
        "x": 176,
        "y": 54.3,
        "w": 176,
        "h": 196,
        "r": 12,
        "rotation": 0,
        "z": 9,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 139.4,
        "y": 223.7,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 184.7,
        "y": 379.8,
        "color": 6
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 184.5,
        "y": 301.9,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 184.6,
        "y": 223.9,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 94.5,
        "y": 223.7,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 49.3,
        "y": 223.6,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 117,
        "y": 340.7,
        "color": 6
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 162.2,
        "y": 340.5,
        "color": 5
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 72.1,
        "y": 340.7,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 94.4,
        "y": 379.8,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 139.3,
        "y": 379.5,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 162.2,
        "y": 418.4,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 27,
        "y": 106.4,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 49.2,
        "y": 67.8,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 296.9,
        "y": 418.7,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 206.8,
        "y": 418.4,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 297.2,
        "y": 340.8,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 229.5,
        "y": 223.7,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 274.3,
        "y": 223.4,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 319.2,
        "y": 379.9,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 319.3,
        "y": 223.8,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 71.7,
        "y": 262.8,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 26.9,
        "y": 262.8,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 116.9,
        "y": 262.7,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 207,
        "y": 262.6,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p6",
        "x": 139.2,
        "y": 145.5,
        "color": 5
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 184.4,
        "y": 145.6,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 161.7,
        "y": 106.3,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 229.6,
        "y": 145.3,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 206.6,
        "y": 106.9,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 229.6,
        "y": 67.6,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 297,
        "y": 28.8,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 319.1,
        "y": 145.7,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 162.1,
        "y": 28.6,
        "color": 6
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 319.6,
        "y": 67.4,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 206.7,
        "y": 28.9,
        "color": 6
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 251.7,
        "y": 28.5,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 117,
        "y": 106.6,
        "color": 0
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 139.4,
        "y": 67.3,
        "color": 2
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 184.2,
        "y": 67.8,
        "color": 1
      },
      {
        "id": "s40",
        "plateId": "p9",
        "x": 296.9,
        "y": 106.3,
        "color": 6
      },
      {
        "id": "s41",
        "plateId": "p9",
        "x": 252.2,
        "y": 106.6,
        "color": 4
      },
      {
        "id": "s42",
        "plateId": "p9",
        "x": 251.9,
        "y": 184.9,
        "color": 0
      },
      {
        "id": "s43",
        "plateId": "p9",
        "x": 274.2,
        "y": 145.6,
        "color": 4
      },
      {
        "id": "s44",
        "plateId": "p9",
        "x": 206.8,
        "y": 184.9,
        "color": 5
      }
    ],
    "boxQueue": [
      6,
      4,
      2,
      0,
      5,
      0,
      2,
      3,
      4,
      3,
      1,
      5,
      1,
      6,
      5
    ],
    "solution": [
      "s40",
      "s6",
      "s12",
      "s24",
      "s43",
      "s41",
      "s0",
      "s22",
      "s2",
      "s37",
      "s21",
      "s15",
      "s44",
      "s7",
      "s25",
      "s42",
      "s32",
      "s18",
      "s38",
      "s20",
      "s8",
      "s9",
      "s34",
      "s28",
      "s5",
      "s13",
      "s31",
      "s26",
      "s23",
      "s36",
      "s3",
      "s19",
      "s17",
      "s10",
      "s16",
      "s14",
      "s4",
      "s11",
      "s39",
      "s33",
      "s35",
      "s1",
      "s30",
      "s29",
      "s27"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 10,
      "colorCount": 7,
      "maxOverlapDepth": 5,
      "initialCoveredRatio": 0.4,
      "initialBoxReadyRatio": 0.3333,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.52,
      "naiveBufferMin": 1,
      "naiveBufferMedian": 5,
      "naiveBufferMax": 7,
      "naiveBufferMean": 4.12
    }
  }
];
