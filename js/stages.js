export const GENERATOR_META = {
  "seed": 20261227,
  "trials": 50,
  "band": "all",
  "limit": null,
  "totalTries": 763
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
        "type": "bar",
        "cx": 167.6,
        "cy": 301.7,
        "length": 295.2,
        "thickness": 71,
        "rotation": -23.5,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 111.5,
        "cy": 126,
        "length": 206.1,
        "thickness": 70,
        "rotation": 79.1,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 156.8,
        "cy": 204.1,
        "length": 234.3,
        "thickness": 58,
        "rotation": -60.1,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 167.8,
        "cy": 340.2,
        "length": 318,
        "thickness": 75,
        "rotation": -19.1,
        "z": 3,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 77.6,
        "y": 340.7,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 257.6,
        "y": 262.6,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 145.1,
        "y": 301.7,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 122.7,
        "y": 340.3,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 190.4,
        "y": 301.7,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 100,
        "y": 145.3,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 122.7,
        "y": 184.5,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 122.6,
        "y": 106.7,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 123,
        "y": 262.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 145.4,
        "y": 223.2,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 167.9,
        "y": 184.2,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 190.5,
        "y": 145.4,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 167.5,
        "y": 340.7,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 235.5,
        "y": 301.2,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 280.3,
        "y": 301.2,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 212.7,
        "y": 340.4,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 100.2,
        "y": 379.3,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 55.3,
        "y": 379.2,
        "color": 1
      }
    ],
    "boxQueue": [
      2,
      1,
      0,
      2,
      0,
      1
    ],
    "solution": [
      "s15",
      "s10",
      "s12",
      "s9",
      "s17",
      "s7",
      "s5",
      "s14",
      "s11",
      "s6",
      "s13",
      "s2",
      "s1",
      "s8",
      "s16",
      "s4",
      "s3",
      "s0"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 4,
      "colorCount": 3,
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
    "id": 2,
    "band": 1,
    "layoutType": "frame_stack",
    "seed": 20261265,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 189,
        "y": 61.9,
        "w": 163,
        "h": 174,
        "arm": 63,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 137,
        "y": 194,
        "w": 215,
        "h": 248,
        "arm": 67,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 244.4,
        "cy": 127.4,
        "length": 233.9,
        "thickness": 63,
        "rotation": 90,
        "z": 2,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 233.4,
        "y": 147.2,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 211.1,
        "y": 108.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 210.9,
        "y": 186.2,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 188.3,
        "y": 224.7,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 233.4,
        "y": 224.6,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 278.6,
        "y": 225.1,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 323.4,
        "y": 225.2,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 323.1,
        "y": 303,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 323.5,
        "y": 380.7,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 255.6,
        "y": 185.8,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 233.2,
        "y": 69,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 255.8,
        "y": 107.9,
        "color": 0
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      1
    ],
    "solution": [
      "s3",
      "s9",
      "s1",
      "s7",
      "s2",
      "s5",
      "s6",
      "s11",
      "s10",
      "s0",
      "s8",
      "s4"
    ],
    "metrics": {
      "screwCount": 12,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 3,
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
    "id": 3,
    "band": 1,
    "layoutType": "scattered_layers",
    "seed": 20261327,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 37.8,
        "y": 11.3,
        "w": 237,
        "h": 142,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 250,
        "cy": 164,
        "length": 219.5,
        "thickness": 76,
        "rotation": -79.2,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 49.3,
        "w": 175,
        "h": 168,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 182,
        "h": 258,
        "arm": 66,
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
        "x": 103.8,
        "y": 66.4,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 59,
        "y": 66.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 216.6,
        "y": 105.4,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 81.6,
        "y": 105.4,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 171.6,
        "y": 105.2,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 238.7,
        "y": 66.7,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 239,
        "y": 144.3,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 261.1,
        "y": 183.3,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 261.2,
        "y": 105.3,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 238.7,
        "y": 222.7,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 149.1,
        "y": 144.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 126.3,
        "y": 105.3,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 126.7,
        "y": 183.3,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 104,
        "y": 144.7,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 171.3,
        "y": 183.5,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 149.1,
        "y": 66.6,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 148.9,
        "y": 222.7,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 104,
        "y": 222.4,
        "color": 0
      }
    ],
    "boxQueue": [
      2,
      1,
      0,
      2,
      0,
      1
    ],
    "solution": [
      "s8",
      "s16",
      "s7",
      "s2",
      "s9",
      "s13",
      "s15",
      "s17",
      "s6",
      "s5",
      "s14",
      "s11",
      "s12",
      "s10",
      "s3",
      "s0",
      "s4",
      "s1"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 4,
      "colorCount": 3,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.4444,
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
        "type": "bar",
        "cx": 210.4,
        "cy": 227.3,
        "length": 340,
        "thickness": 68,
        "rotation": 68.9,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 98.1,
        "cy": 188.3,
        "length": 340,
        "thickness": 66,
        "rotation": -68.9,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 188.2,
        "cy": 266.3,
        "length": 340,
        "thickness": 67,
        "rotation": 69.1,
        "z": 2,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 255.4,
        "y": 344.1,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 210.6,
        "y": 266.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 165.4,
        "y": 110.4,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 210.5,
        "y": 188.2,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 233.3,
        "y": 305.5,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 188.1,
        "y": 149.6,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 120.6,
        "y": 110.1,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 98.4,
        "y": 227.3,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 75.9,
        "y": 266.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 97.9,
        "y": 149.6,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 143.2,
        "y": 71.3,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 52.9,
        "y": 305.2,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 165.6,
        "y": 188.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 188.2,
        "y": 227.5,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 143.4,
        "y": 149.2,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 188.4,
        "y": 305.5,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 210.8,
        "y": 344.6,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 232.9,
        "y": 383.4,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      2,
      1,
      2,
      0,
      1
    ],
    "solution": [
      "s5",
      "s3",
      "s8",
      "s14",
      "s17",
      "s16",
      "s11",
      "s0",
      "s13",
      "s10",
      "s6",
      "s12",
      "s7",
      "s2",
      "s15",
      "s9",
      "s1",
      "s4"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 3,
      "colorCount": 3,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.1111,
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
    "seed": 20261513,
    "colorCount": 3,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 9.9,
        "y": 43.4,
        "w": 206,
        "h": 205,
        "arm": 55,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 24.5,
        "w": 164,
        "h": 197,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 190.3,
        "cy": 264.1,
        "length": 229.5,
        "thickness": 65,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 123.3,
        "w": 234,
        "h": 234,
        "arm": 75,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 100.1,
        "y": 69.1,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 32.9,
        "y": 186.4,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 32.9,
        "y": 108.4,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 145,
        "y": 69.4,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 55.5,
        "y": 69,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 55.5,
        "y": 147.3,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 78,
        "y": 108.2,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 122.9,
        "y": 107.9,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 100.2,
        "y": 147.1,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 77.6,
        "y": 186.3,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 145,
        "y": 146.9,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 122.8,
        "y": 263.9,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 258,
        "y": 264,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 190.1,
        "y": 146.9,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 212.7,
        "y": 186.1,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 190.4,
        "y": 225.3,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 100.1,
        "y": 302.8,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 212.8,
        "y": 264.2,
        "color": 1
      }
    ],
    "boxQueue": [
      0,
      2,
      1,
      2,
      0,
      1
    ],
    "solution": [
      "s5",
      "s8",
      "s13",
      "s12",
      "s6",
      "s15",
      "s10",
      "s17",
      "s7",
      "s9",
      "s1",
      "s4",
      "s16",
      "s11",
      "s0",
      "s2",
      "s14",
      "s3"
    ],
    "metrics": {
      "screwCount": 18,
      "plateCount": 4,
      "colorCount": 3,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.2778,
      "initialBoxReadyRatio": 0.6923,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 3,
      "naiveBufferMean": 0.84
    }
  },
  {
    "id": 6,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261265,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 207,
        "w": 223,
        "h": 235,
        "arm": 67,
        "variant": "BR",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 139,
        "y": 11.8,
        "w": 213,
        "h": 246,
        "arm": 78,
        "variant": "BL",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 94.5,
        "y": 8,
        "w": 196,
        "h": 210,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 179.9,
        "cy": 127.5,
        "length": 328.3,
        "thickness": 76,
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 78.6,
        "y": 419.7,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 168.4,
        "y": 420.1,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 191.2,
        "y": 302.6,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 190.9,
        "y": 380.9,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 33.8,
        "y": 419.7,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 123.8,
        "y": 419.7,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 236.2,
        "y": 224.7,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 191.2,
        "y": 224.7,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 168.6,
        "y": 186.1,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 281.2,
        "y": 225.2,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 326.3,
        "y": 224.7,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 168.4,
        "y": 107.7,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 213.9,
        "y": 185.7,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 123.9,
        "y": 186.2,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 191.1,
        "y": 147.2,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 259,
        "y": 186.1,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 146.3,
        "y": 147.1,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 236.5,
        "y": 146.7,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 100.9,
        "y": 147,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 280.9,
        "y": 147.1,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 258.7,
        "y": 107.8,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 56.5,
        "y": 146.9,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 303.8,
        "y": 107.8,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 123.5,
        "y": 107.8,
        "color": 2
      }
    ],
    "boxQueue": [
      3,
      2,
      3,
      2,
      1,
      0,
      1,
      0
    ],
    "solution": [
      "s5",
      "s21",
      "s10",
      "s3",
      "s6",
      "s23",
      "s18",
      "s13",
      "s9",
      "s20",
      "s1",
      "s12",
      "s2",
      "s15",
      "s22",
      "s19",
      "s14",
      "s4",
      "s0",
      "s16",
      "s17",
      "s11",
      "s7",
      "s8"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 4,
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
    "id": 7,
    "band": 2,
    "layoutType": "scattered_layers",
    "seed": 21261327,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 102.1,
        "cy": 344.5,
        "length": 187.5,
        "thickness": 70,
        "rotation": -0.1,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 76.5,
        "y": 236,
        "w": 243,
        "h": 206,
        "arm": 72,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 90.9,
        "cy": 169.1,
        "length": 230.1,
        "thickness": 67,
        "rotation": -60.1,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 179,
        "y": 277,
        "w": 173,
        "h": 165,
        "arm": 73,
        "variant": "TL",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 79.6,
        "y": 136.3,
        "w": 189,
        "h": 204,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 34.3,
        "y": 344.6,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 79.5,
        "y": 344.6,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 124.5,
        "y": 344.3,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 169.8,
        "y": 344.4,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 124.5,
        "y": 266.3,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 169.4,
        "y": 266.5,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 214.5,
        "y": 266.3,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 259.4,
        "y": 266.7,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 79.3,
        "y": 188.5,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 57.2,
        "y": 227.7,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 102.3,
        "y": 149.6,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 124.6,
        "y": 110.6,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 214.4,
        "y": 344.6,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 237,
        "y": 305.1,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 282.1,
        "y": 305.3,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 214.5,
        "y": 422.3,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 147.3,
        "y": 227.4,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 146.8,
        "y": 305.4,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 191.9,
        "y": 227.4,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 192.1,
        "y": 305.3,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 102.3,
        "y": 227.5,
        "color": 3
      }
    ],
    "boxQueue": [
      2,
      3,
      2,
      0,
      1,
      0,
      1
    ],
    "solution": [
      "s19",
      "s14",
      "s8",
      "s1",
      "s20",
      "s16",
      "s3",
      "s18",
      "s11",
      "s2",
      "s15",
      "s17",
      "s10",
      "s9",
      "s4",
      "s13",
      "s7",
      "s12",
      "s0",
      "s6",
      "s5"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 5,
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
    "id": 8,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 21261451,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 209.3,
        "cy": 144.9,
        "length": 213.5,
        "thickness": 75,
        "rotation": -40.9,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 186.8,
        "cy": 261.8,
        "length": 222.9,
        "thickness": 69,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 130.3,
        "cy": 203.2,
        "length": 207,
        "thickness": 70,
        "rotation": 18.9,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 164.3,
        "cy": 105.8,
        "length": 318,
        "thickness": 74,
        "rotation": 19,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 62.8,
        "cy": 359.2,
        "length": 156.5,
        "thickness": 66,
        "rotation": 79.1,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 186.9,
        "cy": 339.9,
        "length": 218.2,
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
        "x": 231.7,
        "y": 144.5,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 164.1,
        "y": 184,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 186.9,
        "y": 144.9,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 254.4,
        "y": 105.7,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 254.2,
        "y": 261.7,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 164.4,
        "y": 261.7,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 119.3,
        "y": 261.8,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 209,
        "y": 261.6,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 186.6,
        "y": 222.4,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 141.8,
        "y": 222.8,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 74,
        "y": 183.9,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 209.3,
        "y": 105.8,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 276.9,
        "y": 144.6,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 119.5,
        "y": 106,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 164.5,
        "y": 105.4,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 96.4,
        "y": 66.9,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 51.6,
        "y": 67,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 74.1,
        "y": 417.8,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 51.5,
        "y": 300.5,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 52,
        "y": 378.5,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 231.9,
        "y": 300.8,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 164.2,
        "y": 339.4,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 141.9,
        "y": 378.9,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 209.4,
        "y": 339.6,
        "color": 1
      }
    ],
    "boxQueue": [
      2,
      1,
      0,
      1,
      2,
      3,
      0,
      3
    ],
    "solution": [
      "s22",
      "s12",
      "s11",
      "s17",
      "s23",
      "s5",
      "s21",
      "s20",
      "s14",
      "s13",
      "s18",
      "s6",
      "s15",
      "s19",
      "s16",
      "s10",
      "s4",
      "s3",
      "s2",
      "s7",
      "s9",
      "s8",
      "s1",
      "s0"
    ],
    "metrics": {
      "screwCount": 24,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 2,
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
    "id": 9,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261513,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 162,
        "y": 183,
        "w": 190,
        "h": 259,
        "arm": 73,
        "variant": "BR",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 41.1,
        "y": 187,
        "w": 195,
        "h": 255,
        "arm": 71,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 8,
        "y": 293,
        "w": 220,
        "h": 149,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 164,
        "y": 76.3,
        "w": 177,
        "h": 170,
        "arm": 70,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 272,
        "cy": 319.4,
        "length": 225,
        "thickness": 65,
        "rotation": 90,
        "z": 4,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 328.4,
        "y": 300.4,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 305.8,
        "y": 261,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 305.9,
        "y": 417.1,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 215.7,
        "y": 416.9,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 328.4,
        "y": 221.9,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 216.1,
        "y": 339,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 193.7,
        "y": 378.4,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 215.8,
        "y": 261.3,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 193.6,
        "y": 300.3,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 171.1,
        "y": 339.3,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 125.9,
        "y": 338.9,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 170.6,
        "y": 417.1,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 148.2,
        "y": 378,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 125.8,
        "y": 417,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 238.6,
        "y": 222,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 193.2,
        "y": 222.3,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 283.5,
        "y": 222.1,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 306,
        "y": 183.4,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 260.8,
        "y": 338.9,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 283.1,
        "y": 300.3,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 260.7,
        "y": 261,
        "color": 0
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      2,
      3,
      1,
      0
    ],
    "solution": [
      "s0",
      "s11",
      "s18",
      "s2",
      "s7",
      "s13",
      "s20",
      "s17",
      "s12",
      "s19",
      "s9",
      "s15",
      "s14",
      "s1",
      "s10",
      "s16",
      "s8",
      "s5",
      "s4",
      "s6",
      "s3"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 5,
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
    "id": 10,
    "band": 2,
    "layoutType": "scattered_layers",
    "seed": 21261606,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 158.1,
        "w": 156,
        "h": 199,
        "arm": 57,
        "variant": "TR",
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 229.9,
        "cy": 262.3,
        "length": 209,
        "thickness": 72,
        "rotation": -41.1,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 72.5,
        "cy": 340.7,
        "length": 166.9,
        "thickness": 61,
        "rotation": 60.3,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 160,
        "y": 237.4,
        "w": 192,
        "h": 134,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 156,
        "h": 162,
        "arm": 77,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 151.5,
        "w": 223,
        "h": 122,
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
        "x": 117.3,
        "y": 184.6,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 139.7,
        "y": 223.2,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 72.2,
        "y": 184.4,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 139.9,
        "y": 301.2,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 207.3,
        "y": 262.6,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 185,
        "y": 301.4,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p2",
        "x": 50.2,
        "y": 301.6,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 94.8,
        "y": 379.7,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p3",
        "x": 252.6,
        "y": 262.4,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p3",
        "x": 252.5,
        "y": 340.4,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p3",
        "x": 207.6,
        "y": 340.6,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 230,
        "y": 301.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p4",
        "x": 49.7,
        "y": 145.3,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p4",
        "x": 27.6,
        "y": 106.3,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p4",
        "x": 117.6,
        "y": 28.1,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p4",
        "x": 50.1,
        "y": 67.3,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p5",
        "x": 185,
        "y": 223.6,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p5",
        "x": 94.7,
        "y": 223.5,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p5",
        "x": 162.3,
        "y": 184.5,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p5",
        "x": 207.6,
        "y": 184.4,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 49.7,
        "y": 223.3,
        "color": 0
      }
    ],
    "boxQueue": [
      1,
      2,
      0,
      2,
      3,
      0,
      1
    ],
    "solution": [
      "s8",
      "s7",
      "s10",
      "s14",
      "s18",
      "s15",
      "s19",
      "s12",
      "s11",
      "s17",
      "s9",
      "s13",
      "s6",
      "s3",
      "s5",
      "s20",
      "s16",
      "s4",
      "s0",
      "s1",
      "s2"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2381,
      "initialBoxReadyRatio": 0.5625,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 3,
      "naiveBufferMean": 0.08
    }
  },
  {
    "id": 11,
    "band": 2,
    "layoutType": "bars_weave",
    "seed": 21261637,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 178.4,
        "cy": 285,
        "length": 314.2,
        "thickness": 68,
        "rotation": 59.9,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 178.7,
        "cy": 128.9,
        "length": 291,
        "thickness": 73,
        "rotation": 36.6,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 100,
        "cy": 148.3,
        "length": 280.2,
        "thickness": 69,
        "rotation": 79.1,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 291,
        "cy": 206.9,
        "length": 242.5,
        "thickness": 75,
        "rotation": 79,
        "z": 3,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 166.9,
        "y": 265.5,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 234.8,
        "y": 382.4,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 144.7,
        "y": 226.4,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 189.8,
        "y": 304.4,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 212.5,
        "y": 343.3,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 122,
        "y": 187.5,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 257.3,
        "y": 187.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 234.5,
        "y": 148.2,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 167.3,
        "y": 109.3,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 189.6,
        "y": 148.2,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 122.2,
        "y": 109.1,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 122.4,
        "y": 265.2,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 99.5,
        "y": 226.3,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 99.7,
        "y": 148.5,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 77.4,
        "y": 109.3,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 100,
        "y": 70.4,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 77.5,
        "y": 31.3,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 279.7,
        "y": 148.2,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 302,
        "y": 187.6,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 302.4,
        "y": 265.5,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 279.6,
        "y": 226,
        "color": 3
      }
    ],
    "boxQueue": [
      0,
      2,
      1,
      3,
      0,
      1,
      3
    ],
    "solution": [
      "s17",
      "s4",
      "s9",
      "s3",
      "s13",
      "s12",
      "s0",
      "s15",
      "s8",
      "s18",
      "s1",
      "s14",
      "s11",
      "s7",
      "s16",
      "s10",
      "s2",
      "s19",
      "s5",
      "s20",
      "s6"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 4,
      "colorCount": 4,
      "maxOverlapDepth": 2,
      "initialCoveredRatio": 0.1905,
      "initialBoxReadyRatio": 0.5294,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 12,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261699,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 91.2,
        "cy": 124.4,
        "length": 202.2,
        "thickness": 62,
        "rotation": 90,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 12.8,
        "y": 91.4,
        "w": 215,
        "h": 212,
        "arm": 78,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 190.2,
        "y": 153.9,
        "w": 152,
        "h": 194,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 232,
        "w": 231,
        "h": 210,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 144,
        "y": 62.4,
        "w": 208,
        "h": 232,
        "arm": 72,
        "variant": "BL",
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 143.3,
        "y": 207,
        "w": 186,
        "h": 235,
        "arm": 59,
        "variant": "BR",
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 102.8,
        "y": 143.7,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 102.3,
        "y": 65.8,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p1",
        "x": 147.4,
        "y": 143.5,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 57.6,
        "y": 143.7,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 192.3,
        "y": 143.7,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p2",
        "x": 282.3,
        "y": 299.4,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p2",
        "x": 237.7,
        "y": 299.9,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 282.7,
        "y": 221.8,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 305.1,
        "y": 182.9,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 215.1,
        "y": 260.6,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 237.4,
        "y": 221.4,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 170.3,
        "y": 260.4,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 192.3,
        "y": 299.4,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 125.2,
        "y": 260.8,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 215,
        "y": 338.7,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 147.3,
        "y": 299.9,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 79.9,
        "y": 260.7,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 305.2,
        "y": 260.9,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 170.3,
        "y": 104.6,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 192.6,
        "y": 221.6,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 260.2,
        "y": 260.9,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 170.2,
        "y": 182.7,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 304.8,
        "y": 338.8,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 169.8,
        "y": 416.8,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 214.8,
        "y": 416.5,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 260.2,
        "y": 416.5,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 304.8,
        "y": 416.6,
        "color": 0
      }
    ],
    "boxQueue": [
      2,
      0,
      3,
      0,
      1,
      3,
      1,
      2,
      3
    ],
    "solution": [
      "s21",
      "s25",
      "s22",
      "s26",
      "s13",
      "s23",
      "s14",
      "s12",
      "s19",
      "s15",
      "s8",
      "s1",
      "s10",
      "s18",
      "s3",
      "s20",
      "s16",
      "s24",
      "s5",
      "s17",
      "s7",
      "s4",
      "s11",
      "s6",
      "s9",
      "s2",
      "s0"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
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
    "id": 13,
    "band": 2,
    "layoutType": "scattered_layers",
    "seed": 21261761,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 14.6,
        "y": 254.7,
        "w": 171,
        "h": 170,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 219.1,
        "cy": 283,
        "length": 220,
        "thickness": 67,
        "rotation": 18.9,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 256,
        "w": 182,
        "h": 186,
        "arm": 68,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 204,
        "y": 110.8,
        "w": 148,
        "h": 198,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 264.2,
        "cy": 166.2,
        "length": 164.5,
        "thickness": 68,
        "rotation": -19.1,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 8,
        "y": 237,
        "w": 243,
        "h": 205,
        "arm": 65,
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
        "x": 95.6,
        "y": 380.6,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 50.7,
        "y": 302.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 140.7,
        "y": 380.5,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 95.5,
        "y": 302.7,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 207.9,
        "y": 263.8,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 162.8,
        "y": 263.7,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 230.5,
        "y": 302.3,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 50.5,
        "y": 380.4,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 27.7,
        "y": 341.8,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 162.8,
        "y": 419.8,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p3",
        "x": 230.4,
        "y": 224.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 252.7,
        "y": 263.7,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 297.9,
        "y": 263.4,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 275.3,
        "y": 224.8,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 297.9,
        "y": 185.5,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p4",
        "x": 253,
        "y": 185.8,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p4",
        "x": 208.2,
        "y": 185.6,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 275.4,
        "y": 146.5,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p5",
        "x": 28,
        "y": 263.3,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p5",
        "x": 73,
        "y": 263.4,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p5",
        "x": 118.2,
        "y": 263.6,
        "color": 0
      }
    ],
    "boxQueue": [
      3,
      0,
      1,
      2,
      1,
      0,
      2
    ],
    "solution": [
      "s3",
      "s16",
      "s15",
      "s20",
      "s9",
      "s10",
      "s11",
      "s17",
      "s7",
      "s19",
      "s18",
      "s14",
      "s12",
      "s8",
      "s13",
      "s6",
      "s4",
      "s1",
      "s2",
      "s0",
      "s5"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 6,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.4286,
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
    "seed": 21261885,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 192.4,
        "cy": 263,
        "length": 318,
        "thickness": 73,
        "rotation": 0.1,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 260,
        "cy": 184.8,
        "length": 340,
        "thickness": 70,
        "rotation": -79.1,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 147.5,
        "cy": 224.2,
        "length": 340,
        "thickness": 67,
        "rotation": 79.1,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 147.7,
        "cy": 380.2,
        "length": 199.9,
        "thickness": 64,
        "rotation": 0.1,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 215.2,
        "cy": 185.1,
        "length": 328.2,
        "thickness": 70,
        "rotation": -79.1,
        "z": 4,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 80,
        "y": 262.8,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 260,
        "y": 262.7,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 169.9,
        "y": 263.1,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 304.7,
        "y": 263.2,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 125.2,
        "y": 263.3,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 215.2,
        "y": 262.8,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 282.5,
        "y": 145.7,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 237.7,
        "y": 223.8,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 259.9,
        "y": 184.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 282.4,
        "y": 67.8,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 237.5,
        "y": 301.7,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 259.8,
        "y": 106.8,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 147.7,
        "y": 224.2,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 147.4,
        "y": 146,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 147.6,
        "y": 302.2,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 125.1,
        "y": 184.9,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 125,
        "y": 107.3,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 169.9,
        "y": 341,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 102.7,
        "y": 380.1,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 192.6,
        "y": 380.3,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 147.6,
        "y": 380.2,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 192.2,
        "y": 223.8,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 192.6,
        "y": 302,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 215.2,
        "y": 185.2,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 237.3,
        "y": 146.1,
        "color": 0
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 214.7,
        "y": 106.9,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 237.7,
        "y": 68.1,
        "color": 2
      }
    ],
    "boxQueue": [
      3,
      0,
      2,
      1,
      2,
      1,
      0,
      2,
      3
    ],
    "solution": [
      "s20",
      "s25",
      "s13",
      "s19",
      "s8",
      "s24",
      "s21",
      "s0",
      "s26",
      "s23",
      "s22",
      "s18",
      "s17",
      "s14",
      "s16",
      "s15",
      "s10",
      "s12",
      "s9",
      "s4",
      "s11",
      "s7",
      "s6",
      "s1",
      "s5",
      "s3",
      "s2"
    ],
    "metrics": {
      "screwCount": 27,
      "plateCount": 5,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2222,
      "initialBoxReadyRatio": 0.381,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.16
    }
  },
  {
    "id": 15,
    "band": 2,
    "layoutType": "frame_stack",
    "seed": 21261978,
    "colorCount": 4,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 75.5,
        "y": 93.6,
        "w": 224,
        "h": 203,
        "arm": 70,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 97.9,
        "y": 137.5,
        "w": 239,
        "h": 128,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 87,
        "y": 276,
        "w": 206,
        "h": 166,
        "arm": 73,
        "variant": "TR",
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 294.7,
        "cy": 124.3,
        "length": 227,
        "thickness": 61,
        "rotation": 90,
        "z": 3,
        "material": "slate"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 238.6,
        "y": 144.1,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 103.1,
        "y": 143.9,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 148.5,
        "y": 144.1,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 103.2,
        "y": 221.9,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 125.7,
        "y": 260.7,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 193.2,
        "y": 144.1,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 126,
        "y": 183.1,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 170.9,
        "y": 182.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 215.7,
        "y": 182.7,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 283.4,
        "y": 221.5,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 148.5,
        "y": 222.1,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 238.6,
        "y": 221.7,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 148.2,
        "y": 299.7,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 238.5,
        "y": 300,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 193.3,
        "y": 299.7,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 260.7,
        "y": 338.9,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 238.1,
        "y": 377.8,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 260.7,
        "y": 416.7,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 283.2,
        "y": 144,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 305.9,
        "y": 182.7,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 305.8,
        "y": 104.5,
        "color": 3
      }
    ],
    "boxQueue": [
      2,
      0,
      1,
      3,
      0,
      2,
      3
    ],
    "solution": [
      "s6",
      "s14",
      "s15",
      "s11",
      "s18",
      "s10",
      "s13",
      "s19",
      "s7",
      "s17",
      "s20",
      "s16",
      "s8",
      "s9",
      "s1",
      "s4",
      "s0",
      "s2",
      "s3",
      "s5",
      "s12"
    ],
    "metrics": {
      "screwCount": 21,
      "plateCount": 4,
      "colorCount": 4,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.5,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.22
    }
  },
  {
    "id": 16,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22261389,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 23.1,
        "y": 8,
        "w": 219,
        "h": 188,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 89.1,
        "y": 96,
        "w": 205,
        "h": 130,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 167,
        "h": 222,
        "arm": 67,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 23.9,
        "y": 276,
        "w": 200,
        "h": 166,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 115,
        "y": 119.3,
        "w": 237,
        "h": 215,
        "arm": 70,
        "variant": "BR",
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 216.2,
        "cy": 226.8,
        "length": 233,
        "thickness": 60,
        "rotation": 0,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 216.3,
        "cy": 265.7,
        "length": 199.3,
        "thickness": 66,
        "rotation": 0.2,
        "z": 6,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 103.6,
        "y": 70.5,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 103.7,
        "y": 148.8,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 193.8,
        "y": 70.7,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 81.1,
        "y": 31.9,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 58.7,
        "y": 148.8,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 216.4,
        "y": 31.8,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 193.9,
        "y": 148.5,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 148.6,
        "y": 149,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 126.4,
        "y": 188,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 238.5,
        "y": 148.8,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 216.4,
        "y": 187.7,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 171.1,
        "y": 187.9,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 36,
        "y": 109.6,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 36.3,
        "y": 187.6,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 81.5,
        "y": 187.6,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 36.2,
        "y": 31.8,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 103.7,
        "y": 304.9,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 171,
        "y": 343.9,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 148.8,
        "y": 305,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 81,
        "y": 344,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 193.8,
        "y": 304.9,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 239,
        "y": 304.5,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 328.5,
        "y": 148.7,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 306.4,
        "y": 187.9,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 283.6,
        "y": 304.9,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 306.3,
        "y": 265.8,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 193.5,
        "y": 227,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 148.7,
        "y": 226.8,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 238.9,
        "y": 226.5,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 283.7,
        "y": 226.8,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 171.1,
        "y": 265.5,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 216.5,
        "y": 265.9,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 261.4,
        "y": 265.8,
        "color": 3
      }
    ],
    "boxQueue": [
      1,
      3,
      2,
      4,
      0,
      2,
      3,
      1,
      0,
      4,
      0
    ],
    "solution": [
      "s24",
      "s7",
      "s23",
      "s29",
      "s17",
      "s14",
      "s12",
      "s15",
      "s26",
      "s2",
      "s30",
      "s22",
      "s0",
      "s5",
      "s9",
      "s31",
      "s27",
      "s21",
      "s28",
      "s32",
      "s13",
      "s11",
      "s6",
      "s25",
      "s4",
      "s8",
      "s16",
      "s10",
      "s3",
      "s20",
      "s18",
      "s19",
      "s1"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2121,
      "initialBoxReadyRatio": 0.3846,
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
    "seed": 22261451,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 89.3,
        "cy": 358,
        "length": 180.8,
        "thickness": 60,
        "rotation": 59.9,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 269.2,
        "cy": 319.1,
        "length": 243.8,
        "thickness": 75,
        "rotation": -60.1,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 269.5,
        "cy": 202.1,
        "length": 215.5,
        "thickness": 72,
        "rotation": -79.2,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 123.1,
        "cy": 260.7,
        "length": 274,
        "thickness": 71,
        "rotation": -40.9,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 167.8,
        "cy": 182.7,
        "length": 319.1,
        "thickness": 66,
        "rotation": -79.1,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 145.4,
        "cy": 143.5,
        "length": 286.1,
        "thickness": 76,
        "rotation": -19.2,
        "z": 5,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 55.5,
        "y": 299.7,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 123.1,
        "y": 416.3,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 78.1,
        "y": 338.4,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 100.8,
        "y": 377.9,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 302.8,
        "y": 260.6,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 235.6,
        "y": 377.5,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 280.6,
        "y": 299.4,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 257.8,
        "y": 338.6,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 280.8,
        "y": 221.9,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 258.3,
        "y": 260.8,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 258.3,
        "y": 182.8,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 280.7,
        "y": 143.4,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 145.5,
        "y": 221.7,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 122.8,
        "y": 260.9,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 190.7,
        "y": 221.4,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 100.3,
        "y": 299.7,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 213,
        "y": 182.9,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 33.2,
        "y": 338.5,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 168,
        "y": 260.8,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 145.3,
        "y": 299.6,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 168,
        "y": 182.3,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 190.6,
        "y": 143.3,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 190.3,
        "y": 65.8,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 167.9,
        "y": 104.8,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 213.3,
        "y": 104.5,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 100.7,
        "y": 143.5,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 257.8,
        "y": 104.4,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 78.1,
        "y": 182.9,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 145.7,
        "y": 143.5,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 32.9,
        "y": 182.5,
        "color": 4
      }
    ],
    "boxQueue": [
      1,
      0,
      4,
      3,
      2,
      0,
      3,
      2,
      1,
      4
    ],
    "solution": [
      "s5",
      "s26",
      "s3",
      "s17",
      "s22",
      "s11",
      "s4",
      "s29",
      "s18",
      "s20",
      "s28",
      "s1",
      "s27",
      "s9",
      "s24",
      "s6",
      "s7",
      "s16",
      "s19",
      "s8",
      "s25",
      "s23",
      "s10",
      "s15",
      "s21",
      "s13",
      "s14",
      "s12",
      "s0",
      "s2"
    ],
    "metrics": {
      "screwCount": 30,
      "plateCount": 6,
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
    "id": 18,
    "band": 3,
    "layoutType": "frame_stack",
    "seed": 22261482,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 154,
        "y": 123,
        "w": 198,
        "h": 226,
        "arm": 73,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 130.2,
        "y": 8,
        "w": 188,
        "h": 113,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 197.2,
        "y": 307,
        "w": 148,
        "h": 135,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 124,
        "y": 48.1,
        "w": 228,
        "h": 201,
        "arm": 68,
        "variant": "TL",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 199.2,
        "cy": 283.4,
        "length": 253.8,
        "thickness": 71,
        "rotation": 90,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 8,
        "y": 150.7,
        "w": 238,
        "h": 229,
        "arm": 64,
        "variant": "TL",
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 323.1,
        "y": 146.8,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 277.7,
        "y": 146.7,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 187.7,
        "y": 224.7,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 233,
        "y": 147.1,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 187.8,
        "y": 302.7,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 187.6,
        "y": 146.6,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 277.7,
        "y": 69.1,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 187.7,
        "y": 68.8,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 232.8,
        "y": 68.8,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 165.6,
        "y": 30.2,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 255.1,
        "y": 29.8,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 210.2,
        "y": 29.7,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 255.5,
        "y": 341.9,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 323.1,
        "y": 381.1,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 232.7,
        "y": 380.9,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 300.1,
        "y": 341.6,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 300.5,
        "y": 419.7,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 255.2,
        "y": 419.7,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 165.2,
        "y": 185.7,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 142.9,
        "y": 224.6,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 142.8,
        "y": 146.7,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 322.6,
        "y": 69.1,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 165.5,
        "y": 108,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 210.2,
        "y": 186.1,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 210.2,
        "y": 264,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 210.1,
        "y": 341.7,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 187.8,
        "y": 380.7,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 120.3,
        "y": 186.1,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 75.3,
        "y": 185.8,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 52.8,
        "y": 225.1,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 53,
        "y": 302.9,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 30.4,
        "y": 185.8,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 30.4,
        "y": 264.2,
        "color": 0
      }
    ],
    "boxQueue": [
      2,
      4,
      0,
      4,
      0,
      1,
      2,
      3,
      1,
      3,
      2
    ],
    "solution": [
      "s10",
      "s13",
      "s30",
      "s17",
      "s29",
      "s3",
      "s20",
      "s9",
      "s19",
      "s11",
      "s26",
      "s24",
      "s32",
      "s1",
      "s0",
      "s16",
      "s25",
      "s31",
      "s15",
      "s12",
      "s22",
      "s28",
      "s27",
      "s21",
      "s23",
      "s14",
      "s18",
      "s2",
      "s7",
      "s4",
      "s8",
      "s5",
      "s6"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2727,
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
    "id": 19,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22261513,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 200.7,
        "cy": 129.7,
        "length": 221.5,
        "thickness": 59,
        "rotation": -60,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 16.1,
        "y": 125.8,
        "w": 221,
        "h": 207,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 256.8,
        "cy": 383.2,
        "length": 178.1,
        "thickness": 75,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 105.6,
        "y": 164.6,
        "w": 234,
        "h": 113,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 8,
        "y": 161.6,
        "w": 249,
        "h": 247,
        "arm": 61,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 194.1,
        "y": 209,
        "w": 155,
        "h": 233,
        "arm": 72,
        "variant": "BR",
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 8,
        "y": 238.6,
        "w": 158,
        "h": 171,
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
        "x": 189.6,
        "y": 149,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 234.5,
        "y": 71,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 211.7,
        "y": 110.4,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 166.8,
        "y": 188.4,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 211.6,
        "y": 187.9,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 144.4,
        "y": 149.3,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 189.6,
        "y": 227.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 122.1,
        "y": 187.8,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 99.4,
        "y": 148.8,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 189.2,
        "y": 383.1,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 234.1,
        "y": 383.4,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 279.3,
        "y": 382.9,
        "color": 3
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 324.3,
        "y": 383.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 234.2,
        "y": 227,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 279.3,
        "y": 227.3,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 144.1,
        "y": 227,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 256.6,
        "y": 188.1,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 301.9,
        "y": 187.9,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 76.6,
        "y": 188,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 31.8,
        "y": 188.1,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 31.7,
        "y": 344,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 31.9,
        "y": 266.1,
        "color": 2
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 324.5,
        "y": 227.1,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 301.7,
        "y": 266.3,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 302,
        "y": 344.3,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 324.5,
        "y": 304.9,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 256.6,
        "y": 421.9,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 121.7,
        "y": 265.9,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 144.6,
        "y": 305.1,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 121.6,
        "y": 344,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 77.1,
        "y": 265.8,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 77.1,
        "y": 343.9,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 144.6,
        "y": 382.8,
        "color": 1
      }
    ],
    "boxQueue": [
      1,
      4,
      3,
      0,
      1,
      2,
      3,
      0,
      2,
      4,
      3
    ],
    "solution": [
      "s27",
      "s28",
      "s32",
      "s24",
      "s8",
      "s18",
      "s17",
      "s29",
      "s26",
      "s22",
      "s1",
      "s2",
      "s15",
      "s25",
      "s9",
      "s23",
      "s14",
      "s5",
      "s31",
      "s19",
      "s11",
      "s30",
      "s13",
      "s10",
      "s20",
      "s21",
      "s12",
      "s16",
      "s7",
      "s4",
      "s6",
      "s3",
      "s0"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3636,
      "initialBoxReadyRatio": 0.4286,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 1,
      "naiveBufferMean": 0.12
    }
  },
  {
    "id": 20,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 22261606,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 192.4,
        "cy": 343.2,
        "length": 306,
        "thickness": 66,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 192.7,
        "cy": 226.4,
        "length": 278.9,
        "thickness": 70,
        "rotation": 60.1,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 80.2,
        "cy": 109.3,
        "length": 222.8,
        "thickness": 65,
        "rotation": 60,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 136.3,
        "cy": 323.8,
        "length": 234,
        "thickness": 73,
        "rotation": -83.3,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 259.9,
        "cy": 265.6,
        "length": 204.1,
        "thickness": 71,
        "rotation": 60.1,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 215,
        "cy": 109.2,
        "length": 279.5,
        "thickness": 66,
        "rotation": 19.1,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 106.9,
        "y": 8,
        "w": 190,
        "h": 107,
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
        "x": 169.8,
        "y": 343.3,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 304.9,
        "y": 343.2,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 259.8,
        "y": 343.3,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 125.1,
        "y": 343.6,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 79.9,
        "y": 343.2,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 215,
        "y": 343.4,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 237.6,
        "y": 304.3,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 215.1,
        "y": 265.3,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 192.8,
        "y": 226.4,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 170.1,
        "y": 187.4,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 147.8,
        "y": 148.4,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 102.6,
        "y": 148.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 125.1,
        "y": 187.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 80.3,
        "y": 109.6,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 57.7,
        "y": 70.1,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 35.3,
        "y": 31.4,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 147.7,
        "y": 226.4,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 147.5,
        "y": 304.5,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 125.1,
        "y": 265.2,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 147.7,
        "y": 382.2,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 124.8,
        "y": 421.1,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 237.4,
        "y": 226.5,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 282.4,
        "y": 304.6,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 260.2,
        "y": 265.6,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 170.3,
        "y": 109.2,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 260.2,
        "y": 109.1,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 282.7,
        "y": 148.5,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 147.3,
        "y": 70.1,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 214.8,
        "y": 109.3,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 327.6,
        "y": 148.2,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 192.3,
        "y": 70.4,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 214.9,
        "y": 31.2,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 237.4,
        "y": 70.2,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 169.9,
        "y": 31.3,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 260.1,
        "y": 31.2,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 125.2,
        "y": 31.3,
        "color": 2
      }
    ],
    "boxQueue": [
      0,
      3,
      2,
      4,
      3,
      4,
      0,
      4,
      1,
      2,
      1,
      2
    ],
    "solution": [
      "s32",
      "s16",
      "s5",
      "s13",
      "s31",
      "s6",
      "s7",
      "s19",
      "s17",
      "s14",
      "s4",
      "s22",
      "s15",
      "s18",
      "s21",
      "s8",
      "s30",
      "s33",
      "s11",
      "s10",
      "s23",
      "s26",
      "s9",
      "s29",
      "s20",
      "s3",
      "s2",
      "s35",
      "s12",
      "s0",
      "s34",
      "s28",
      "s27",
      "s24",
      "s25",
      "s1"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2222,
      "initialBoxReadyRatio": 0.4286,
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
    "seed": 22261637,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 112.5,
        "y": 8,
        "w": 217,
        "h": 127,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 172,
        "y": 200,
        "w": 180,
        "h": 242,
        "arm": 73,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 106,
        "y": 119.2,
        "w": 246,
        "h": 224,
        "arm": 62,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 262,
        "w": 200,
        "h": 180,
        "arm": 58,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 65.9,
        "cy": 208,
        "length": 292.6,
        "thickness": 71,
        "rotation": 90,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 59.3,
        "w": 189,
        "h": 200,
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
        "x": 167,
        "y": 32.3,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 234.9,
        "y": 71.1,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 144.6,
        "y": 71.4,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 167,
        "y": 110.6,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 301.9,
        "y": 110.4,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 301.9,
        "y": 32.1,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 302.1,
        "y": 344.5,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 302,
        "y": 422.2,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 324.7,
        "y": 305.1,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 324.8,
        "y": 383.5,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 324.5,
        "y": 227.6,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 279.8,
        "y": 305.5,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 144.8,
        "y": 149.3,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 234.5,
        "y": 305.6,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 189.4,
        "y": 305.4,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 144.6,
        "y": 227.1,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 144.7,
        "y": 305.4,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 189.8,
        "y": 383.2,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 167,
        "y": 422.1,
        "color": 0
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 122.3,
        "y": 422.1,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 77,
        "y": 422.6,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 32.4,
        "y": 422.6,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 77.2,
        "y": 188.4,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 54.5,
        "y": 149,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 77.3,
        "y": 266.4,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 54.8,
        "y": 227.4,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 54.7,
        "y": 305.6,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 167,
        "y": 188.1,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 99.3,
        "y": 227.1,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 122,
        "y": 188.3,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 32,
        "y": 188.4,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 122,
        "y": 110.3,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 77.1,
        "y": 110.3,
        "color": 0
      }
    ],
    "boxQueue": [
      1,
      3,
      0,
      3,
      4,
      0,
      4,
      2,
      1,
      2,
      1
    ],
    "solution": [
      "s28",
      "s11",
      "s19",
      "s6",
      "s24",
      "s7",
      "s5",
      "s17",
      "s18",
      "s27",
      "s20",
      "s0",
      "s30",
      "s31",
      "s21",
      "s32",
      "s16",
      "s13",
      "s9",
      "s4",
      "s1",
      "s29",
      "s25",
      "s26",
      "s10",
      "s22",
      "s2",
      "s3",
      "s23",
      "s14",
      "s12",
      "s15",
      "s8"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2727,
      "initialBoxReadyRatio": 0.4167,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 0,
      "naiveBufferMean": 0
    }
  },
  {
    "id": 22,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22261730,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 191,
        "y": 41.8,
        "w": 161,
        "h": 121,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 13.3,
        "y": 163.2,
        "w": 154,
        "h": 135,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 162.8,
        "y": 179.9,
        "w": 187,
        "h": 148,
        "arm": 76,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 226.2,
        "cy": 359.5,
        "length": 235.4,
        "thickness": 66,
        "rotation": 19,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 113.8,
        "cy": 320.5,
        "length": 255.8,
        "thickness": 76,
        "rotation": -46.1,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 120,
        "y": 219,
        "w": 232,
        "h": 223,
        "arm": 55,
        "variant": "BL",
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 142.6,
        "y": 69.7,
        "w": 192,
        "h": 147,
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
        "x": 215,
        "y": 106.1,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 237.1,
        "y": 66.8,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 260,
        "y": 105.9,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 305.2,
        "y": 105.8,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 327.3,
        "y": 67.3,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 282.2,
        "y": 66.9,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 79.6,
        "y": 183.7,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 125,
        "y": 183.8,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 147.2,
        "y": 223.3,
        "color": 0
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 125.2,
        "y": 262.1,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 57.3,
        "y": 222.7,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 80.2,
        "y": 261.8,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 192.3,
        "y": 223.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 214.7,
        "y": 262.3,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 237.7,
        "y": 300.7,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 192.4,
        "y": 301.1,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 282.2,
        "y": 300.8,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 169.7,
        "y": 340.1,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 215.1,
        "y": 340.3,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 237.5,
        "y": 379.1,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 282.6,
        "y": 378.9,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 147.3,
        "y": 301,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 169.9,
        "y": 262.2,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 79.8,
        "y": 340.1,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 57.7,
        "y": 378.8,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 147.4,
        "y": 379.1,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 169.9,
        "y": 418.3,
        "color": 3
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 215,
        "y": 418.3,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 259.7,
        "y": 417.9,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 305,
        "y": 417.8,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 215.1,
        "y": 184,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 169.8,
        "y": 183.8,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 259.8,
        "y": 184.1,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 192.4,
        "y": 145,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 169.9,
        "y": 105.9,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 304.8,
        "y": 183.8,
        "color": 4
      }
    ],
    "boxQueue": [
      4,
      3,
      2,
      0,
      1,
      3,
      1,
      3,
      0,
      4,
      2,
      0
    ],
    "solution": [
      "s29",
      "s1",
      "s14",
      "s23",
      "s27",
      "s26",
      "s15",
      "s25",
      "s28",
      "s17",
      "s6",
      "s13",
      "s11",
      "s18",
      "s24",
      "s33",
      "s4",
      "s21",
      "s19",
      "s32",
      "s31",
      "s10",
      "s34",
      "s5",
      "s22",
      "s8",
      "s30",
      "s7",
      "s35",
      "s9",
      "s20",
      "s3",
      "s12",
      "s0",
      "s16",
      "s2"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.25,
      "initialBoxReadyRatio": 0.4815,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2.5,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.22
    }
  },
  {
    "id": 23,
    "band": 3,
    "layoutType": "bars_weave",
    "seed": 22261792,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 193.6,
        "cy": 68,
        "length": 274,
        "thickness": 71,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 171.4,
        "cy": 263.3,
        "length": 266.3,
        "thickness": 65,
        "rotation": 60.2,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 103.9,
        "cy": 341.2,
        "length": 174.5,
        "thickness": 66,
        "rotation": -0.1,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 284.1,
        "cy": 302.1,
        "length": 186.1,
        "thickness": 66,
        "rotation": 60,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 171.6,
        "cy": 224.4,
        "length": 293.2,
        "thickness": 75,
        "rotation": -23.4,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 146,
        "y": 62.4,
        "w": 206,
        "h": 204,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 148.8,
        "cy": 380.3,
        "length": 281.2,
        "thickness": 71,
        "rotation": 0.1,
        "z": 6,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 148.6,
        "y": 68.3,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 283.6,
        "y": 68,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 239,
        "y": 68.3,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 103.6,
        "y": 68,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 193.8,
        "y": 68,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 126.6,
        "y": 185,
        "color": 3
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 148.7,
        "y": 224.4,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 171.2,
        "y": 263.4,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 193.6,
        "y": 302.4,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 216.2,
        "y": 341.5,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 171.1,
        "y": 341.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 126.6,
        "y": 341.4,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 81.3,
        "y": 341.5,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 36.6,
        "y": 341.3,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 284,
        "y": 302.2,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 261.5,
        "y": 263.1,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 306.6,
        "y": 341.1,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 193.8,
        "y": 224.4,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 126.4,
        "y": 263.4,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 216.3,
        "y": 185.3,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 81.5,
        "y": 263.3,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 261.6,
        "y": 185.5,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 171,
        "y": 185.5,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 238.6,
        "y": 224.4,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 193.9,
        "y": 146.4,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 238.6,
        "y": 146,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 171.1,
        "y": 107.2,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 284.1,
        "y": 224.4,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 193.6,
        "y": 380.5,
        "color": 1
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 148.9,
        "y": 380.3,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 58.7,
        "y": 380.1,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 238.9,
        "y": 380.4,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 103.8,
        "y": 380.4,
        "color": 3
      }
    ],
    "boxQueue": [
      0,
      1,
      3,
      0,
      4,
      2,
      3,
      2,
      1,
      4,
      3
    ],
    "solution": [
      "s31",
      "s11",
      "s22",
      "s28",
      "s13",
      "s8",
      "s32",
      "s5",
      "s23",
      "s14",
      "s27",
      "s26",
      "s20",
      "s30",
      "s29",
      "s3",
      "s24",
      "s18",
      "s12",
      "s10",
      "s9",
      "s16",
      "s25",
      "s1",
      "s21",
      "s15",
      "s19",
      "s0",
      "s4",
      "s17",
      "s2",
      "s6",
      "s7"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.303,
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
    "id": 24,
    "band": 3,
    "layoutType": "frame_stack",
    "seed": 22261947,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 183,
        "y": 200.4,
        "w": 169,
        "h": 158,
        "arm": 67,
        "variant": "TR",
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 146.9,
        "cy": 338.7,
        "length": 218.7,
        "thickness": 72,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 22.1,
        "y": 186.5,
        "w": 221,
        "h": 122,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 35.7,
        "y": 8,
        "w": 233,
        "h": 226,
        "arm": 57,
        "variant": "TL",
        "rotation": 0,
        "z": 3,
        "material": "darkWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 118,
        "y": 262,
        "w": 234,
        "h": 180,
        "arm": 71,
        "variant": "BL",
        "rotation": 0,
        "z": 4,
        "material": "metal"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 65,
        "y": 107.7,
        "w": 154,
        "h": 138,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 232,
        "h": 184,
        "arm": 74,
        "variant": "TR",
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 326.9,
        "y": 299.4,
        "color": 2
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 236.9,
        "y": 221.3,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 282,
        "y": 221.5,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 327.2,
        "y": 221.8,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 79.4,
        "y": 338.8,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 214.4,
        "y": 338.7,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 169.6,
        "y": 338.9,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p2",
        "x": 79.2,
        "y": 260.6,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 57.2,
        "y": 221.5,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 146.9,
        "y": 221.6,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 169.3,
        "y": 260.8,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 124.6,
        "y": 260.5,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 191.6,
        "y": 221.8,
        "color": 3
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 56.9,
        "y": 143.5,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 56.8,
        "y": 65.9,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 214.7,
        "y": 26.5,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 124.3,
        "y": 26.5,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 169.7,
        "y": 26.5,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 146.9,
        "y": 299.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 146.7,
        "y": 377.4,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 259.7,
        "y": 416.7,
        "color": 4
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 214.2,
        "y": 416.3,
        "color": 1
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 169.3,
        "y": 416.8,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 304.7,
        "y": 416.8,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 102,
        "y": 221.8,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 169.4,
        "y": 182.4,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 191.8,
        "y": 143.5,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 124.5,
        "y": 182.3,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 102,
        "y": 143.7,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 147.1,
        "y": 143.8,
        "color": 2
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 192.2,
        "y": 65.8,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 214.1,
        "y": 104.8,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 34.4,
        "y": 26.5,
        "color": 2
      }
    ],
    "boxQueue": [
      4,
      0,
      2,
      1,
      3,
      2,
      3,
      0,
      1,
      4,
      3
    ],
    "solution": [
      "s2",
      "s24",
      "s20",
      "s28",
      "s11",
      "s30",
      "s32",
      "s29",
      "s0",
      "s5",
      "s22",
      "s21",
      "s10",
      "s18",
      "s23",
      "s4",
      "s3",
      "s27",
      "s31",
      "s17",
      "s14",
      "s7",
      "s19",
      "s25",
      "s13",
      "s15",
      "s6",
      "s16",
      "s26",
      "s9",
      "s8",
      "s12",
      "s1"
    ],
    "metrics": {
      "screwCount": 33,
      "plateCount": 7,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.3636,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 4,
      "naiveBufferMean": 0.08
    }
  },
  {
    "id": 25,
    "band": 3,
    "layoutType": "scattered_layers",
    "seed": 22261978,
    "colorCount": 5,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 140,
        "y": 8,
        "w": 212,
        "h": 250,
        "arm": 78,
        "variant": "TR",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 148.3,
        "cy": 222.2,
        "length": 340,
        "thickness": 69,
        "rotation": -40.9,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 164.9,
        "y": 25.2,
        "w": 180,
        "h": 148,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 69.4,
        "y": 183,
        "w": 197,
        "h": 259,
        "arm": 78,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 103.3,
        "cy": 222.2,
        "length": 337.3,
        "thickness": 68,
        "rotation": -79.2,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 141.2,
        "y": 196.5,
        "w": 195,
        "h": 183,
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
        "x": 170.7,
        "y": 27,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 327.9,
        "y": 66,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 305.9,
        "y": 182.9,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 328.4,
        "y": 222,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 215.5,
        "y": 27.1,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 260.6,
        "y": 27.2,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 238.3,
        "y": 144.1,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 215.5,
        "y": 183.2,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 58.2,
        "y": 300.2,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 80.7,
        "y": 261,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 148.4,
        "y": 221.8,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 170.5,
        "y": 183.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 193,
        "y": 144.1,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 282.9,
        "y": 143.7,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 260.9,
        "y": 104.7,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 215.5,
        "y": 105.1,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 238,
        "y": 65.9,
        "color": 4
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 283.4,
        "y": 66,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 237.9,
        "y": 222.2,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 215.9,
        "y": 260.8,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 238.5,
        "y": 300.2,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 215.7,
        "y": 339,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 238.3,
        "y": 377.9,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 170.4,
        "y": 417.1,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 103,
        "y": 222.2,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 125.5,
        "y": 105.1,
        "color": 3
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 103.5,
        "y": 144,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 125.5,
        "y": 182.8,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 81,
        "y": 339.2,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 103.3,
        "y": 299.9,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 170.8,
        "y": 339.2,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 192.9,
        "y": 300.1,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 283.4,
        "y": 300.2,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 260.7,
        "y": 338.8,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 193.3,
        "y": 221.7,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 283.5,
        "y": 221.7,
        "color": 3
      }
    ],
    "boxQueue": [
      0,
      3,
      4,
      1,
      3,
      4,
      2,
      0,
      3,
      1,
      2,
      1
    ],
    "solution": [
      "s34",
      "s12",
      "s11",
      "s35",
      "s17",
      "s33",
      "s16",
      "s32",
      "s24",
      "s2",
      "s26",
      "s27",
      "s14",
      "s23",
      "s31",
      "s29",
      "s15",
      "s28",
      "s30",
      "s18",
      "s20",
      "s21",
      "s10",
      "s3",
      "s13",
      "s4",
      "s25",
      "s1",
      "s8",
      "s6",
      "s5",
      "s22",
      "s9",
      "s0",
      "s19",
      "s7"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 6,
      "colorCount": 5,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.4167,
      "initialBoxReadyRatio": 0.5238,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.9
    }
  },
  {
    "id": 26,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23265512,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 248,
        "cy": 324,
        "length": 214.6,
        "thickness": 76,
        "rotation": 19.1,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 146.6,
        "cy": 265.3,
        "length": 270.5,
        "thickness": 70,
        "rotation": 0.2,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 202.8,
        "cy": 128.6,
        "length": 229.1,
        "thickness": 59,
        "rotation": -59.9,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 259.1,
        "cy": 226.2,
        "length": 172.9,
        "thickness": 70,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 106.4,
        "y": 261,
        "w": 166,
        "h": 181,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 146.7,
        "cy": 148.5,
        "length": 279.2,
        "thickness": 68,
        "rotation": -60.1,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 270.5,
        "cy": 128.8,
        "length": 224.2,
        "thickness": 75,
        "rotation": -79.2,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 90.2,
        "cy": 89.7,
        "length": 165.1,
        "thickness": 71,
        "rotation": -19.2,
        "z": 7,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 236.4,
        "y": 304.6,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 191.9,
        "y": 304.6,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 259.2,
        "y": 343.2,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 259.4,
        "y": 265.6,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 214.3,
        "y": 265,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 124.3,
        "y": 265.1,
        "color": 5
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 168.9,
        "y": 265.1,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 79.2,
        "y": 265.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 33.9,
        "y": 265,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 214,
        "y": 109,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 236.6,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 191.5,
        "y": 148.3,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 168.9,
        "y": 187,
        "color": 5
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 191.6,
        "y": 226.2,
        "color": 4
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 236.9,
        "y": 226.3,
        "color": 0
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 281.7,
        "y": 226.5,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 326.5,
        "y": 226.1,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 146.6,
        "y": 304.2,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 169.4,
        "y": 343,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 214.5,
        "y": 343,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 191.4,
        "y": 382.3,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 213.9,
        "y": 421.4,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 236.4,
        "y": 382.2,
        "color": 5
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 124.2,
        "y": 187.6,
        "color": 3
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 101.8,
        "y": 226.6,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 146.5,
        "y": 148.3,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 169.3,
        "y": 109.5,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 191.6,
        "y": 70.4,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 259.3,
        "y": 187.3,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 259.5,
        "y": 109.5,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 281.6,
        "y": 148.1,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 281.7,
        "y": 70.2,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 146.4,
        "y": 70.1,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 79.3,
        "y": 109.4,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 33.9,
        "y": 109.3,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 101.4,
        "y": 70.1,
        "color": 5
      }
    ],
    "boxQueue": [
      5,
      3,
      0,
      3,
      4,
      1,
      4,
      5,
      2,
      1,
      2,
      0
    ],
    "solution": [
      "s35",
      "s22",
      "s30",
      "s18",
      "s21",
      "s23",
      "s27",
      "s29",
      "s11",
      "s19",
      "s34",
      "s20",
      "s25",
      "s13",
      "s26",
      "s9",
      "s24",
      "s17",
      "s1",
      "s0",
      "s33",
      "s12",
      "s28",
      "s5",
      "s32",
      "s2",
      "s10",
      "s4",
      "s8",
      "s7",
      "s3",
      "s16",
      "s31",
      "s15",
      "s6",
      "s14"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2778,
      "initialBoxReadyRatio": 0.4231,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.06,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.84
    }
  },
  {
    "id": 27,
    "band": 4,
    "layoutType": "frame_stack",
    "seed": 23265729,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 195.8,
        "y": 195,
        "w": 149,
        "h": 208,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 84.3,
        "y": 51.9,
        "w": 215,
        "h": 147,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "slate"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 108.7,
        "y": 8,
        "w": 216,
        "h": 223,
        "arm": 65,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 212,
        "w": 175,
        "h": 230,
        "arm": 77,
        "variant": "BL",
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 37.3,
        "y": 151.8,
        "w": 222,
        "h": 171,
        "arm": 59,
        "variant": "BR",
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 139,
        "y": 8,
        "w": 213,
        "h": 162,
        "arm": 54,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 32,
        "y": 8,
        "w": 175,
        "h": 162,
        "r": 12,
        "rotation": 0,
        "z": 6,
        "material": "metal"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 199.1,
        "cy": 359.6,
        "length": 221.1,
        "thickness": 75,
        "rotation": 0,
        "z": 7,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 299.8,
        "y": 340,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 255.3,
        "y": 262,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 300.1,
        "y": 262,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 277.8,
        "y": 223.4,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 322.8,
        "y": 379.2,
        "color": 2
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 322.3,
        "y": 223.4,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 277.8,
        "y": 145.2,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 232.3,
        "y": 144.9,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 187.4,
        "y": 145,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 254.8,
        "y": 106.4,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 165.3,
        "y": 106.3,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 210.3,
        "y": 105.9,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 254.8,
        "y": 184.1,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 209.9,
        "y": 184.4,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 142.8,
        "y": 145.3,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 300,
        "y": 184.3,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 142.5,
        "y": 67.3,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 30,
        "y": 262.2,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 120,
        "y": 418,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 52.8,
        "y": 301.2,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 29.9,
        "y": 340,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 52.7,
        "y": 378.9,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 75.2,
        "y": 417.9,
        "color": 5
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 232.7,
        "y": 222.9,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 187.3,
        "y": 301.2,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 142.8,
        "y": 301.4,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 232.8,
        "y": 301.3,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 97.6,
        "y": 301.1,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 255.2,
        "y": 28,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 209.8,
        "y": 28.2,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 299.9,
        "y": 28,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 165.1,
        "y": 28.1,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 52.5,
        "y": 67.1,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 52.5,
        "y": 145,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 75.3,
        "y": 105.9,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 120.1,
        "y": 28.2,
        "color": 1
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 97.5,
        "y": 145.3,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 97.5,
        "y": 67.2,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 210.2,
        "y": 340.4,
        "color": 2
      },
      {
        "id": "s39",
        "plateId": "p7",
        "x": 255.3,
        "y": 340.1,
        "color": 4
      },
      {
        "id": "s40",
        "plateId": "p7",
        "x": 232.7,
        "y": 379,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p7",
        "x": 142.8,
        "y": 379.1,
        "color": 3
      }
    ],
    "boxQueue": [
      5,
      3,
      4,
      3,
      1,
      2,
      0,
      1,
      4,
      2,
      0,
      5,
      0,
      3
    ],
    "solution": [
      "s37",
      "s26",
      "s22",
      "s2",
      "s9",
      "s29",
      "s17",
      "s25",
      "s15",
      "s27",
      "s36",
      "s40",
      "s11",
      "s35",
      "s20",
      "s32",
      "s24",
      "s38",
      "s6",
      "s34",
      "s21",
      "s23",
      "s1",
      "s18",
      "s33",
      "s39",
      "s7",
      "s13",
      "s4",
      "s30",
      "s12",
      "s31",
      "s16",
      "s28",
      "s14",
      "s8",
      "s10",
      "s5",
      "s19",
      "s3",
      "s41",
      "s0"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2857,
      "initialBoxReadyRatio": 0.3667,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.18,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.56
    }
  },
  {
    "id": 28,
    "band": 4,
    "layoutType": "scattered_layers",
    "seed": 23266659,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 110,
        "y": 9,
        "w": 242,
        "h": 225,
        "arm": 72,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 152.2,
        "y": 42.7,
        "w": 145,
        "h": 214,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 85,
        "cy": 205.2,
        "length": 231.5,
        "thickness": 69,
        "rotation": 60.1,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 122.5,
        "y": 280.2,
        "w": 170,
        "h": 119,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 97.5,
        "y": 8,
        "w": 157,
        "h": 163,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 90.7,
        "y": 223,
        "w": 237,
        "h": 219,
        "arm": 62,
        "variant": "BR",
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 265,
        "cy": 244.1,
        "length": 159,
        "thickness": 69,
        "rotation": -19.1,
        "z": 6,
        "material": "slate"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 96.5,
        "cy": 380.9,
        "length": 171.1,
        "thickness": 67,
        "rotation": -0.2,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 9,
        "y": 180,
        "w": 157,
        "h": 203,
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
        "x": 163.7,
        "y": 29.9,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 163.6,
        "y": 185.4,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 141.4,
        "y": 146.7,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 254.1,
        "y": 29.8,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 163.8,
        "y": 107.9,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 231.5,
        "y": 68.4,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 186.3,
        "y": 69,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 253.8,
        "y": 107.8,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 276.1,
        "y": 69,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 253.7,
        "y": 185.7,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 51.2,
        "y": 146.5,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 96.5,
        "y": 224.9,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 74.1,
        "y": 185.6,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 118.8,
        "y": 263.9,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 186.5,
        "y": 302.7,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 141.3,
        "y": 302.7,
        "color": 3
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 231.3,
        "y": 302.6,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 163.9,
        "y": 341.8,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 208.8,
        "y": 341.7,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 186.4,
        "y": 146.9,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 208.9,
        "y": 107.4,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 118.6,
        "y": 107.8,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 231.5,
        "y": 146.5,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 141.5,
        "y": 68.8,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 118.6,
        "y": 30,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 298.7,
        "y": 263.8,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 298.9,
        "y": 341.9,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 118.7,
        "y": 419.8,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 163.8,
        "y": 419.6,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 209.2,
        "y": 419.6,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 208.7,
        "y": 263.5,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 276.6,
        "y": 224.9,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 254,
        "y": 263.9,
        "color": 3
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 321.2,
        "y": 224.6,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 141.5,
        "y": 380.7,
        "color": 1
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 51.4,
        "y": 381,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 141.2,
        "y": 224.8,
        "color": 1
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 96.6,
        "y": 302.6,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 119,
        "y": 341.9,
        "color": 2
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 51.5,
        "y": 224.5,
        "color": 0
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 73.7,
        "y": 263.6,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 51.5,
        "y": 302.7,
        "color": 2
      }
    ],
    "boxQueue": [
      2,
      0,
      3,
      2,
      5,
      1,
      3,
      4,
      5,
      3,
      0,
      4,
      1,
      0
    ],
    "solution": [
      "s28",
      "s20",
      "s38",
      "s9",
      "s27",
      "s39",
      "s29",
      "s21",
      "s37",
      "s22",
      "s41",
      "s31",
      "s24",
      "s33",
      "s23",
      "s36",
      "s14",
      "s19",
      "s18",
      "s32",
      "s7",
      "s5",
      "s10",
      "s6",
      "s4",
      "s8",
      "s30",
      "s40",
      "s13",
      "s15",
      "s16",
      "s11",
      "s12",
      "s17",
      "s25",
      "s26",
      "s34",
      "s3",
      "s0",
      "s2",
      "s1",
      "s35"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.381,
      "initialBoxReadyRatio": 0.3846,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 0.3
    }
  },
  {
    "id": 29,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23267992,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 163.9,
        "cy": 108.6,
        "length": 318,
        "thickness": 75,
        "rotation": 19,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 265.2,
        "cy": 323,
        "length": 235.5,
        "thickness": 76,
        "rotation": -83.4,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 164,
        "cy": 342.8,
        "length": 318,
        "thickness": 68,
        "rotation": 19.1,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 130.4,
        "cy": 284.2,
        "length": 220.7,
        "thickness": 71,
        "rotation": 60.1,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 107.7,
        "cy": 167.3,
        "length": 321.2,
        "thickness": 74,
        "rotation": 60,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 51.3,
        "w": 218,
        "h": 148,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 74.2,
        "cy": 264.5,
        "length": 235.7,
        "thickness": 64,
        "rotation": 90,
        "z": 6,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 209.3,
        "y": 108.3,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 96.5,
        "y": 69.4,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 231.5,
        "y": 147.5,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 119.2,
        "y": 108.4,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 163.9,
        "y": 108.5,
        "color": 4
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 276.4,
        "y": 147.3,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 276.4,
        "y": 303.4,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 276.5,
        "y": 225.4,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 254,
        "y": 342.8,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 254,
        "y": 264.7,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 253.8,
        "y": 420.6,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 51.4,
        "y": 303.8,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 276.7,
        "y": 381.7,
        "color": 5
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 231.8,
        "y": 381.5,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 209.2,
        "y": 342.5,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 96.9,
        "y": 303.5,
        "color": 5
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 119.1,
        "y": 342.7,
        "color": 0
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 141.5,
        "y": 303.4,
        "color": 3
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 164,
        "y": 342.5,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 118.8,
        "y": 264.3,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 96.8,
        "y": 225.8,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 141.5,
        "y": 225.7,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 164,
        "y": 264.8,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 96.8,
        "y": 147.7,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 74.1,
        "y": 108.3,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 51.4,
        "y": 69.8,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 119.3,
        "y": 186.7,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 186.6,
        "y": 147.3,
        "color": 1
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 141.6,
        "y": 147.6,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 51.7,
        "y": 147.6,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 141.7,
        "y": 69.8,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 186.5,
        "y": 69.8,
        "color": 1
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 29.1,
        "y": 108.3,
        "color": 0
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 74.2,
        "y": 186.6,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 73.9,
        "y": 264.6,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 74.2,
        "y": 342.3,
        "color": 2
      }
    ],
    "boxQueue": [
      2,
      5,
      1,
      0,
      1,
      3,
      5,
      3,
      0,
      4,
      2,
      4
    ],
    "solution": [
      "s35",
      "s14",
      "s7",
      "s12",
      "s6",
      "s30",
      "s27",
      "s13",
      "s19",
      "s5",
      "s34",
      "s10",
      "s9",
      "s31",
      "s29",
      "s33",
      "s17",
      "s21",
      "s11",
      "s15",
      "s2",
      "s18",
      "s22",
      "s20",
      "s16",
      "s32",
      "s28",
      "s3",
      "s0",
      "s26",
      "s8",
      "s25",
      "s23",
      "s4",
      "s24",
      "s1"
    ],
    "metrics": {
      "screwCount": 36,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.2917,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.2,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.74
    }
  },
  {
    "id": 30,
    "band": 4,
    "layoutType": "frame_stack",
    "seed": 23268736,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 12.5,
        "y": 238,
        "w": 203,
        "h": 204,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 105,
        "y": 67.2,
        "w": 247,
        "h": 183,
        "arm": 66,
        "variant": "BL",
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 119,
        "y": 229.2,
        "w": 233,
        "h": 101,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 15.8,
        "y": 246,
        "w": 176,
        "h": 196,
        "arm": 71,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 124,
        "y": 87.7,
        "w": 228,
        "h": 165,
        "arm": 72,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 66.8,
        "cy": 126.5,
        "length": 227.8,
        "thickness": 75,
        "rotation": 90,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 194,
        "y": 261,
        "w": 158,
        "h": 181,
        "arm": 70,
        "variant": "BL",
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 45.1,
        "y": 8,
        "w": 233,
        "h": 198,
        "r": 12,
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 208,
        "h": 153,
        "arm": 60,
        "variant": "TR",
        "rotation": 0,
        "z": 8,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 100.2,
        "y": 380,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 78,
        "y": 418.7,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 168.1,
        "y": 418.7,
        "color": 3
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 33.1,
        "y": 419.1,
        "color": 1
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 55.3,
        "y": 301.9,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 190.7,
        "y": 301.8,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 145.2,
        "y": 224,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 190.2,
        "y": 224.1,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 235.7,
        "y": 223.9,
        "color": 4
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 325.5,
        "y": 223.9,
        "color": 5
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 280.5,
        "y": 223.8,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 145.7,
        "y": 146.1,
        "color": 2
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 145.4,
        "y": 302,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 167.7,
        "y": 263.2,
        "color": 3
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 212.8,
        "y": 263.2,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 235.1,
        "y": 302,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 258.1,
        "y": 263.2,
        "color": 1
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 325.6,
        "y": 301.7,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 167.7,
        "y": 340.9,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 145.1,
        "y": 380.3,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 122.8,
        "y": 418.7,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 167.7,
        "y": 185.1,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 167.7,
        "y": 107.3,
        "color": 1
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 257.9,
        "y": 106.9,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 212.9,
        "y": 107.2,
        "color": 5
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 302.7,
        "y": 107.1,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 77.9,
        "y": 184.9,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 77.9,
        "y": 106.9,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 212.6,
        "y": 341.2,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 235.3,
        "y": 380.1,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 212.8,
        "y": 418.9,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 257.8,
        "y": 419.1,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 122.7,
        "y": 185.2,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 257.7,
        "y": 185.2,
        "color": 2
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 213,
        "y": 184.7,
        "color": 5
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 190.3,
        "y": 145.9,
        "color": 4
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 100.6,
        "y": 146.2,
        "color": 0
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 235.7,
        "y": 145.8,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 190.5,
        "y": 67.7,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 168.1,
        "y": 28.7,
        "color": 1
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 77.9,
        "y": 29,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 123.2,
        "y": 29.1,
        "color": 3
      }
    ],
    "boxQueue": [
      5,
      2,
      4,
      0,
      3,
      0,
      1,
      3,
      4,
      0,
      5,
      1,
      2,
      1
    ],
    "solution": [
      "s9",
      "s34",
      "s10",
      "s30",
      "s25",
      "s33",
      "s8",
      "s18",
      "s38",
      "s4",
      "s17",
      "s29",
      "s41",
      "s28",
      "s20",
      "s40",
      "s36",
      "s19",
      "s3",
      "s32",
      "s39",
      "s37",
      "s13",
      "s2",
      "s12",
      "s0",
      "s35",
      "s31",
      "s21",
      "s15",
      "s24",
      "s27",
      "s26",
      "s16",
      "s23",
      "s22",
      "s1",
      "s6",
      "s11",
      "s7",
      "s14",
      "s5"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 5,
      "initialCoveredRatio": 0.4762,
      "initialBoxReadyRatio": 0.2727,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.34
    }
  },
  {
    "id": 31,
    "band": 4,
    "layoutType": "scattered_layers",
    "seed": 23269108,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 225.6,
        "cy": 90.5,
        "length": 163.1,
        "thickness": 73,
        "rotation": 79.1,
        "z": 0,
        "material": "slate"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 53.9,
        "w": 183,
        "h": 176,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 120,
        "y": 193,
        "w": 232,
        "h": 249,
        "arm": 59,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "midWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 170,
        "h": 159,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 128,
        "y": 101.9,
        "w": 224,
        "h": 126,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 86.2,
        "y": 227,
        "w": 208,
        "h": 144,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "darkWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 248.2,
        "cy": 168.1,
        "length": 209.9,
        "thickness": 52,
        "rotation": -79.1,
        "z": 6,
        "material": "metal"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 130,
        "y": 183.2,
        "w": 222,
        "h": 255,
        "arm": 68,
        "variant": "TR",
        "rotation": 0,
        "z": 7,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 214,
        "y": 110,
        "color": 5
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 214.3,
        "y": 32,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 236.9,
        "y": 70.8,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 124.4,
        "y": 109.9,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 34.5,
        "y": 187.6,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 102,
        "y": 148.5,
        "color": 5
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 146.7,
        "y": 148.7,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 56.5,
        "y": 148.9,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 169.2,
        "y": 187.7,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 146.9,
        "y": 226.8,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 146.9,
        "y": 304.5,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 146.8,
        "y": 383,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 169,
        "y": 421.6,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 79.4,
        "y": 109.8,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 146.7,
        "y": 70.5,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 57,
        "y": 70.9,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 124,
        "y": 32,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 34.4,
        "y": 109.9,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 101.6,
        "y": 70.8,
        "color": 5
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 192,
        "y": 148.7,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 236.9,
        "y": 148.9,
        "color": 3
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 259.3,
        "y": 188,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 214.3,
        "y": 188,
        "color": 3
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 281.9,
        "y": 148.6,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 304.5,
        "y": 187.9,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 191.8,
        "y": 304.8,
        "color": 2
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 124.2,
        "y": 266,
        "color": 5
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 259.5,
        "y": 343.8,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 259,
        "y": 266,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 169,
        "y": 266.1,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 214.2,
        "y": 343.7,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 259.4,
        "y": 109.7,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 237,
        "y": 226.5,
        "color": 3
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 191.5,
        "y": 226.7,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 281.7,
        "y": 226.6,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 326.6,
        "y": 305,
        "color": 1
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 304.5,
        "y": 265.9,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 326.6,
        "y": 226.8,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 304.4,
        "y": 343.5,
        "color": 1
      }
    ],
    "boxQueue": [
      1,
      3,
      0,
      4,
      2,
      5,
      1,
      5,
      0,
      2,
      3,
      4,
      5
    ],
    "solution": [
      "s15",
      "s33",
      "s13",
      "s31",
      "s16",
      "s36",
      "s4",
      "s30",
      "s27",
      "s12",
      "s29",
      "s11",
      "s25",
      "s37",
      "s17",
      "s26",
      "s28",
      "s18",
      "s35",
      "s14",
      "s38",
      "s23",
      "s10",
      "s5",
      "s19",
      "s7",
      "s3",
      "s34",
      "s2",
      "s1",
      "s22",
      "s32",
      "s20",
      "s21",
      "s24",
      "s9",
      "s8",
      "s6",
      "s0"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 8,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.3462,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.14,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 2.02
    }
  },
  {
    "id": 32,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23269232,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 229.5,
        "cy": 223.9,
        "length": 296,
        "thickness": 71,
        "rotation": -41,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 207,
        "cy": 379.9,
        "length": 276.2,
        "thickness": 69,
        "rotation": 0,
        "z": 1,
        "material": "lightWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 184.4,
        "cy": 145.8,
        "length": 340,
        "thickness": 68,
        "rotation": -19.1,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 105.7,
        "cy": 282.4,
        "length": 315.7,
        "thickness": 75,
        "rotation": -60.1,
        "z": 3,
        "material": "lightWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 206.9,
        "cy": 107,
        "length": 284.8,
        "thickness": 75,
        "rotation": 19.1,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 218.1,
        "cy": 321.6,
        "length": 269.3,
        "thickness": 74,
        "rotation": -11,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "roundedRect",
        "x": 178,
        "y": 198.2,
        "w": 174,
        "h": 167,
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
        "x": 297,
        "y": 184.9,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 161.7,
        "y": 263,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 252.1,
        "y": 184.7,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 206.8,
        "y": 263.1,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 229.7,
        "y": 223.8,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 139.7,
        "y": 301.9,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 139.6,
        "y": 380,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 229.4,
        "y": 380.2,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 184.2,
        "y": 380,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 94.4,
        "y": 379.8,
        "color": 2
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 274.5,
        "y": 379.9,
        "color": 0
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 319.6,
        "y": 379.9,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 251.7,
        "y": 107.2,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 116.8,
        "y": 185.1,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 184.4,
        "y": 145.7,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 229.5,
        "y": 146,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 139.2,
        "y": 145.7,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p2",
        "x": 297,
        "y": 106.8,
        "color": 2
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 49.7,
        "y": 379.8,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 139.4,
        "y": 224.1,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 117,
        "y": 263,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 72.2,
        "y": 340.7,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p3",
        "x": 94.5,
        "y": 302.1,
        "color": 5
      },
      {
        "id": "s23",
        "plateId": "p3",
        "x": 161.7,
        "y": 185,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 206.8,
        "y": 107.3,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 139.3,
        "y": 67.9,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 161.8,
        "y": 107.3,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 274.6,
        "y": 145.9,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p4",
        "x": 319.2,
        "y": 145.9,
        "color": 4
      },
      {
        "id": "s29",
        "plateId": "p4",
        "x": 94.5,
        "y": 68,
        "color": 0
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 161.8,
        "y": 341,
        "color": 0
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 207.1,
        "y": 341.1,
        "color": 0
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 274.7,
        "y": 301.9,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 319.3,
        "y": 302,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p5",
        "x": 229.7,
        "y": 301.7,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p5",
        "x": 116.8,
        "y": 341.2,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p6",
        "x": 251.6,
        "y": 262.7,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p6",
        "x": 274.5,
        "y": 224.2,
        "color": 4
      },
      {
        "id": "s38",
        "plateId": "p6",
        "x": 297.1,
        "y": 262.9,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p6",
        "x": 251.9,
        "y": 341.2,
        "color": 5
      },
      {
        "id": "s40",
        "plateId": "p6",
        "x": 297.1,
        "y": 341.3,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p6",
        "x": 319.7,
        "y": 224.2,
        "color": 3
      }
    ],
    "boxQueue": [
      5,
      0,
      3,
      0,
      4,
      1,
      5,
      4,
      1,
      0,
      3,
      2,
      1,
      2
    ],
    "solution": [
      "s22",
      "s39",
      "s2",
      "s40",
      "s21",
      "s23",
      "s41",
      "s19",
      "s8",
      "s10",
      "s25",
      "s30",
      "s6",
      "s28",
      "s38",
      "s18",
      "s7",
      "s26",
      "s27",
      "s20",
      "s16",
      "s37",
      "s36",
      "s3",
      "s33",
      "s11",
      "s0",
      "s29",
      "s13",
      "s31",
      "s35",
      "s1",
      "s24",
      "s15",
      "s34",
      "s9",
      "s14",
      "s32",
      "s4",
      "s17",
      "s12",
      "s5"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 7,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2619,
      "initialBoxReadyRatio": 0.4516,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.2,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 7,
      "naiveBufferMean": 1.76
    }
  },
  {
    "id": 33,
    "band": 4,
    "layoutType": "frame_stack",
    "seed": 23269263,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 253.2,
        "cy": 379.3,
        "length": 185.1,
        "thickness": 68,
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 60.4,
        "w": 167,
        "h": 208,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 190.5,
        "y": 120.2,
        "w": 158,
        "h": 212,
        "arm": 61,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 217,
        "h": 254,
        "arm": 75,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 163,
        "y": 40.6,
        "w": 189,
        "h": 148,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 8,
        "y": 235,
        "w": 194,
        "h": 207,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 8,
        "y": 264,
        "w": 181,
        "h": 178,
        "arm": 77,
        "variant": "BL",
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 108,
        "y": 239,
        "w": 244,
        "h": 203,
        "arm": 71,
        "variant": "BR",
        "rotation": 0,
        "z": 7,
        "material": "midWood"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 78.3,
        "y": 8,
        "w": 190,
        "h": 146,
        "arm": 69,
        "variant": "TL",
        "rotation": 0,
        "z": 8,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 185.7,
        "y": 379.6,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 321,
        "y": 379.6,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p1",
        "x": 140.9,
        "y": 223.3,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p1",
        "x": 50.9,
        "y": 223.7,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p1",
        "x": 73.4,
        "y": 184.4,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 141.2,
        "y": 145.6,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 96.1,
        "y": 223.4,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 118.5,
        "y": 184.5,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 208.6,
        "y": 262.6,
        "color": 3
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 230.9,
        "y": 301.7,
        "color": 5
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 208.6,
        "y": 184.1,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 230.9,
        "y": 223.3,
        "color": 5
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 230.6,
        "y": 145.3,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 275.9,
        "y": 301.6,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 186.2,
        "y": 223.5,
        "color": 4
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 185.7,
        "y": 145.4,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 186.1,
        "y": 67.6,
        "color": 3
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 208.3,
        "y": 106.7,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 253.1,
        "y": 106.4,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 275.9,
        "y": 145.2,
        "color": 2
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 320.9,
        "y": 145.3,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 276,
        "y": 67.1,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 298.6,
        "y": 106.6,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 163.7,
        "y": 262.3,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 118.3,
        "y": 262.2,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 141.2,
        "y": 301.1,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 73.6,
        "y": 262.6,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 118.3,
        "y": 340.5,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 163.2,
        "y": 340.4,
        "color": 0
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 51.1,
        "y": 301.5,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 28.3,
        "y": 340.5,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 163.7,
        "y": 418.5,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 51.2,
        "y": 379.5,
        "color": 3
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 118.7,
        "y": 418.2,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 73.3,
        "y": 418.5,
        "color": 2
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 208.1,
        "y": 418.5,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 321.1,
        "y": 301.6,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 298.3,
        "y": 418.2,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 118.1,
        "y": 106.5,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 163.3,
        "y": 28.6,
        "color": 1
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 208.6,
        "y": 28.2,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 118.4,
        "y": 28.4,
        "color": 2
      }
    ],
    "boxQueue": [
      5,
      4,
      3,
      4,
      5,
      2,
      0,
      1,
      5,
      3,
      0,
      2,
      3,
      1
    ],
    "solution": [
      "s4",
      "s17",
      "s20",
      "s14",
      "s27",
      "s21",
      "s8",
      "s37",
      "s7",
      "s36",
      "s26",
      "s38",
      "s23",
      "s30",
      "s13",
      "s19",
      "s41",
      "s34",
      "s22",
      "s35",
      "s28",
      "s33",
      "s39",
      "s18",
      "s1",
      "s11",
      "s9",
      "s29",
      "s31",
      "s32",
      "s40",
      "s12",
      "s25",
      "s15",
      "s5",
      "s24",
      "s0",
      "s16",
      "s3",
      "s6",
      "s10",
      "s2"
    ],
    "metrics": {
      "screwCount": 42,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.2857,
      "initialBoxReadyRatio": 0.4667,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.12,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 1,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.88
    }
  },
  {
    "id": 34,
    "band": 4,
    "layoutType": "scattered_layers",
    "seed": 23270348,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 8,
        "w": 160,
        "h": 145,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 156,
        "y": 251,
        "w": 196,
        "h": 191,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 286,
        "cy": 320.2,
        "length": 236.1,
        "thickness": 67,
        "rotation": -79,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "lShape",
        "x": 8,
        "y": 125.4,
        "w": 215,
        "h": 196,
        "arm": 68,
        "variant": "BR",
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 76.6,
        "y": 335,
        "w": 221,
        "h": 107,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 106.1,
        "cy": 320.1,
        "length": 184.9,
        "thickness": 54,
        "rotation": 19.2,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 8,
        "y": 86.2,
        "w": 243,
        "h": 255,
        "arm": 66,
        "variant": "TL",
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 125,
        "y": 8,
        "w": 227,
        "h": 150,
        "arm": 57,
        "variant": "TR",
        "rotation": 0,
        "z": 7,
        "material": "darkWood"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 162.3,
        "cy": 222.5,
        "length": 228.2,
        "thickness": 76,
        "rotation": -40.7,
        "z": 8,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 72.4,
        "y": 27.4,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 94.8,
        "y": 66.7,
        "color": 3
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 49.8,
        "y": 66.5,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 27.2,
        "y": 105.7,
        "color": 3
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 27.5,
        "y": 27.5,
        "color": 0
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 139.8,
        "y": 66.7,
        "color": 2
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 184.6,
        "y": 300.7,
        "color": 4
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 275.1,
        "y": 300.9,
        "color": 2
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 207.2,
        "y": 339.4,
        "color": 1
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 230,
        "y": 300.8,
        "color": 4
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 319.9,
        "y": 300.8,
        "color": 4
      },
      {
        "id": "s11",
        "plateId": "p1",
        "x": 252.6,
        "y": 339.9,
        "color": 4
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 297.3,
        "y": 261.7,
        "color": 2
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 274.6,
        "y": 378.6,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 184.7,
        "y": 144.5,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 184.7,
        "y": 222.4,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 139.9,
        "y": 300.6,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 185.1,
        "y": 378.8,
        "color": 0
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 230,
        "y": 378.4,
        "color": 2
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 117.2,
        "y": 417.6,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 139.9,
        "y": 378.9,
        "color": 0
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 162.4,
        "y": 417.8,
        "color": 4
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 94.7,
        "y": 378.5,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 162.2,
        "y": 339.7,
        "color": 1
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 49.9,
        "y": 300.5,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p6",
        "x": 49.9,
        "y": 222.5,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 27.3,
        "y": 261.4,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 162.4,
        "y": 105.6,
        "color": 5
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 207.3,
        "y": 105.6,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 49.7,
        "y": 144.7,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 27.5,
        "y": 183.7,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 207.3,
        "y": 27.6,
        "color": 3
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 297.4,
        "y": 27.9,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 252.1,
        "y": 27.8,
        "color": 0
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 162.3,
        "y": 27.6,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 320.1,
        "y": 66.3,
        "color": 5
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 139.7,
        "y": 222.8,
        "color": 2
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 117.1,
        "y": 261.4,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 207.4,
        "y": 183.6,
        "color": 3
      }
    ],
    "boxQueue": [
      3,
      5,
      4,
      0,
      1,
      2,
      0,
      5,
      2,
      3,
      1,
      2,
      4
    ],
    "solution": [
      "s19",
      "s1",
      "s38",
      "s35",
      "s30",
      "s27",
      "s9",
      "s21",
      "s32",
      "s20",
      "s33",
      "s22",
      "s2",
      "s25",
      "s37",
      "s26",
      "s28",
      "s5",
      "s4",
      "s0",
      "s17",
      "s16",
      "s29",
      "s14",
      "s18",
      "s36",
      "s24",
      "s3",
      "s34",
      "s31",
      "s8",
      "s15",
      "s23",
      "s13",
      "s12",
      "s7",
      "s10",
      "s11",
      "s6"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2564,
      "initialBoxReadyRatio": 0.3448,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.18,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.58
    }
  },
  {
    "id": 35,
    "band": 4,
    "layoutType": "bars_weave",
    "seed": 23275897,
    "colorCount": 6,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 169.7,
        "y": 189.1,
        "w": 137,
        "h": 131,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 241.5,
        "cy": 125.9,
        "length": 252.8,
        "thickness": 74,
        "rotation": -36.5,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 117.8,
        "cy": 301.5,
        "length": 202,
        "thickness": 62,
        "rotation": 0.2,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 106.5,
        "cy": 164.9,
        "length": 296.3,
        "thickness": 73,
        "rotation": 83.5,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 230.2,
        "cy": 340.1,
        "length": 249.4,
        "thickness": 74,
        "rotation": -23.4,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 140.4,
        "cy": 67.4,
        "length": 200.9,
        "thickness": 65,
        "rotation": -0.1,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 107,
        "cy": 360,
        "length": 186.2,
        "thickness": 72,
        "rotation": -19.3,
        "z": 6,
        "material": "lightWood"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 264,
        "cy": 86.9,
        "length": 170.8,
        "thickness": 61,
        "rotation": -18.9,
        "z": 7,
        "material": "darkWood"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 72.9,
        "cy": 262.5,
        "length": 340,
        "thickness": 69,
        "rotation": 79.2,
        "z": 8,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 275.2,
        "y": 301.2,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 230.2,
        "y": 223.6,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 230.5,
        "y": 301.1,
        "color": 4
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 275.4,
        "y": 223.5,
        "color": 0
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 208,
        "y": 262.4,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 252.6,
        "y": 262.4,
        "color": 4
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 162.7,
        "y": 184.1,
        "color": 0
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 230.5,
        "y": 145.1,
        "color": 3
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 185.6,
        "y": 145.1,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 252.9,
        "y": 106.2,
        "color": 3
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 297.8,
        "y": 106.6,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 185.3,
        "y": 301.7,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 140.3,
        "y": 301.3,
        "color": 5
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 95.5,
        "y": 301.4,
        "color": 2
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 50.3,
        "y": 301.3,
        "color": 2
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 117.6,
        "y": 262.4,
        "color": 2
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 117.7,
        "y": 184.6,
        "color": 5
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 95.4,
        "y": 223.4,
        "color": 5
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 95.4,
        "y": 145.2,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 117.9,
        "y": 106.5,
        "color": 3
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 208.1,
        "y": 340.3,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 320.3,
        "y": 301.1,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 252.6,
        "y": 340.1,
        "color": 5
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 185.5,
        "y": 379.2,
        "color": 4
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 140.1,
        "y": 379.1,
        "color": 4
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 95.4,
        "y": 67.4,
        "color": 1
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 185.3,
        "y": 67.3,
        "color": 0
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 140.2,
        "y": 67.1,
        "color": 0
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 117.9,
        "y": 340.6,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 163.2,
        "y": 340.3,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 50.7,
        "y": 379.6,
        "color": 3
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 207.8,
        "y": 106.1,
        "color": 5
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 320.2,
        "y": 67.7,
        "color": 4
      },
      {
        "id": "s33",
        "plateId": "p8",
        "x": 72.8,
        "y": 184.4,
        "color": 1
      },
      {
        "id": "s34",
        "plateId": "p8",
        "x": 72.6,
        "y": 262.3,
        "color": 0
      },
      {
        "id": "s35",
        "plateId": "p8",
        "x": 50.4,
        "y": 223.1,
        "color": 3
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 72.7,
        "y": 340.2,
        "color": 3
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 50.6,
        "y": 145.3,
        "color": 0
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 95.1,
        "y": 379.6,
        "color": 5
      }
    ],
    "boxQueue": [
      0,
      3,
      1,
      4,
      5,
      3,
      1,
      2,
      0,
      3,
      5,
      2,
      4
    ],
    "solution": [
      "s26",
      "s3",
      "s27",
      "s30",
      "s21",
      "s36",
      "s25",
      "s11",
      "s1",
      "s32",
      "s23",
      "s5",
      "s31",
      "s22",
      "s16",
      "s4",
      "s35",
      "s9",
      "s10",
      "s29",
      "s33",
      "s15",
      "s8",
      "s20",
      "s37",
      "s34",
      "s6",
      "s18",
      "s19",
      "s7",
      "s38",
      "s17",
      "s12",
      "s14",
      "s13",
      "s28",
      "s24",
      "s0",
      "s2"
    ],
    "metrics": {
      "screwCount": 39,
      "plateCount": 9,
      "colorCount": 6,
      "maxOverlapDepth": 3,
      "initialCoveredRatio": 0.2564,
      "initialBoxReadyRatio": 0.4828,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.08,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.08
    }
  },
  {
    "id": 36,
    "band": 5,
    "layoutType": "frame_stack",
    "seed": 24261265,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 8,
        "y": 8,
        "w": 235,
        "h": 221,
        "arm": 66,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "darkWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 165.4,
        "cy": 382.6,
        "length": 221.1,
        "thickness": 68,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 210.7,
        "cy": 70.5,
        "length": 213.1,
        "thickness": 57,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 51.9,
        "y": 196.9,
        "w": 154,
        "h": 175,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "slate"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 8,
        "y": 85.9,
        "w": 239,
        "h": 223,
        "arm": 59,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "slate"
      },
      {
        "id": "p5",
        "type": "lShape",
        "x": 68.9,
        "y": 195,
        "w": 186,
        "h": 247,
        "arm": 71,
        "variant": "TR",
        "rotation": 0,
        "z": 5,
        "material": "lightWood"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 108,
        "y": 136.3,
        "w": 244,
        "h": 204,
        "arm": 64,
        "variant": "BL",
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 34.5,
        "y": 81.4,
        "w": 188,
        "h": 184,
        "r": 12,
        "rotation": 0,
        "z": 7,
        "material": "metal"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 120,
        "y": 90.7,
        "w": 232,
        "h": 190,
        "arm": 75,
        "variant": "BR",
        "rotation": 0,
        "z": 8,
        "material": "slate"
      },
      {
        "id": "p9",
        "type": "lShape",
        "x": 171,
        "y": 8,
        "w": 181,
        "h": 231,
        "arm": 63,
        "variant": "TR",
        "rotation": 0,
        "z": 9,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 75.4,
        "y": 31.6,
        "color": 3
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 30.8,
        "y": 109.3,
        "color": 1
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 53.3,
        "y": 70.1,
        "color": 6
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 165.8,
        "y": 31.3,
        "color": 5
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 30.7,
        "y": 187.3,
        "color": 5
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 98.2,
        "y": 382.2,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 142.8,
        "y": 382.5,
        "color": 3
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 187.9,
        "y": 382.6,
        "color": 1
      },
      {
        "id": "s8",
        "plateId": "p2",
        "x": 143,
        "y": 70.4,
        "color": 6
      },
      {
        "id": "s9",
        "plateId": "p2",
        "x": 233.2,
        "y": 70.2,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 187.9,
        "y": 70.3,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p3",
        "x": 97.9,
        "y": 226.4,
        "color": 0
      },
      {
        "id": "s12",
        "plateId": "p3",
        "x": 143.3,
        "y": 226.4,
        "color": 0
      },
      {
        "id": "s13",
        "plateId": "p3",
        "x": 75.7,
        "y": 265.5,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p3",
        "x": 120.4,
        "y": 265.3,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p3",
        "x": 165.4,
        "y": 265.6,
        "color": 1
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 97.9,
        "y": 304.4,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p4",
        "x": 30.7,
        "y": 265.2,
        "color": 1
      },
      {
        "id": "s18",
        "plateId": "p4",
        "x": 210.4,
        "y": 109.7,
        "color": 6
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 120.5,
        "y": 109.4,
        "color": 5
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 165.6,
        "y": 109.4,
        "color": 6
      },
      {
        "id": "s21",
        "plateId": "p5",
        "x": 188.2,
        "y": 226.4,
        "color": 3
      },
      {
        "id": "s22",
        "plateId": "p5",
        "x": 210.6,
        "y": 265.3,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 233.2,
        "y": 226.2,
        "color": 5
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 233.3,
        "y": 304.4,
        "color": 6
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 210.4,
        "y": 343.6,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p6",
        "x": 278.4,
        "y": 304.5,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p6",
        "x": 142.9,
        "y": 304.2,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p6",
        "x": 323,
        "y": 304.4,
        "color": 6
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 187.9,
        "y": 304.6,
        "color": 5
      },
      {
        "id": "s30",
        "plateId": "p7",
        "x": 165.7,
        "y": 187.2,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p7",
        "x": 143.4,
        "y": 148.1,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p7",
        "x": 120.4,
        "y": 187.4,
        "color": 5
      },
      {
        "id": "s33",
        "plateId": "p7",
        "x": 53.2,
        "y": 226.6,
        "color": 4
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 75.5,
        "y": 187.4,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 52.9,
        "y": 148.3,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p8",
        "x": 323.3,
        "y": 226.2,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p8",
        "x": 300.3,
        "y": 109.6,
        "color": 2
      },
      {
        "id": "s38",
        "plateId": "p8",
        "x": 277.9,
        "y": 226.7,
        "color": 2
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 300.9,
        "y": 187.1,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 323.1,
        "y": 148.6,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p9",
        "x": 255.7,
        "y": 31.5,
        "color": 1
      },
      {
        "id": "s42",
        "plateId": "p9",
        "x": 210.8,
        "y": 31.5,
        "color": 5
      },
      {
        "id": "s43",
        "plateId": "p9",
        "x": 300.3,
        "y": 31.1,
        "color": 2
      },
      {
        "id": "s44",
        "plateId": "p9",
        "x": 322.8,
        "y": 70.5,
        "color": 4
      }
    ],
    "boxQueue": [
      6,
      5,
      2,
      1,
      4,
      2,
      4,
      3,
      0,
      5,
      3,
      6,
      5,
      0,
      1
    ],
    "solution": [
      "s2",
      "s8",
      "s28",
      "s3",
      "s32",
      "s42",
      "s43",
      "s38",
      "s30",
      "s5",
      "s41",
      "s17",
      "s26",
      "s33",
      "s44",
      "s37",
      "s16",
      "s31",
      "s25",
      "s36",
      "s34",
      "s27",
      "s40",
      "s39",
      "s9",
      "s35",
      "s22",
      "s10",
      "s29",
      "s19",
      "s6",
      "s0",
      "s21",
      "s20",
      "s24",
      "s18",
      "s4",
      "s23",
      "s14",
      "s13",
      "s12",
      "s11",
      "s1",
      "s7",
      "s15"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 10,
      "colorCount": 7,
      "maxOverlapDepth": 5,
      "initialCoveredRatio": 0.4667,
      "initialBoxReadyRatio": 0.2917,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.1,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 5,
      "naiveBufferMean": 1.04
    }
  },
  {
    "id": 37,
    "band": 5,
    "layoutType": "scattered_layers",
    "seed": 24265698,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "lShape",
        "x": 138,
        "y": 220,
        "w": 214,
        "h": 222,
        "arm": 75,
        "variant": "TL",
        "rotation": 0,
        "z": 0,
        "material": "lightWood"
      },
      {
        "id": "p1",
        "type": "roundedRect",
        "x": 8,
        "y": 70.2,
        "w": 149,
        "h": 164,
        "r": 12,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 57.1,
        "y": 177.4,
        "w": 193,
        "h": 230,
        "arm": 75,
        "variant": "BL",
        "rotation": 0,
        "z": 2,
        "material": "slate"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 267.1,
        "cy": 166.7,
        "length": 250.9,
        "thickness": 74,
        "rotation": -60.1,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "roundedRect",
        "x": 197,
        "y": 232,
        "w": 155,
        "h": 210,
        "r": 12,
        "rotation": 0,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 199.5,
        "cy": 128.1,
        "length": 204.8,
        "thickness": 69,
        "rotation": -19.2,
        "z": 5,
        "material": "midWood"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 166.1,
        "cy": 69.6,
        "length": 224,
        "thickness": 60,
        "rotation": 0,
        "z": 6,
        "material": "darkWood"
      },
      {
        "id": "p7",
        "type": "roundedRect",
        "x": 8,
        "y": 210,
        "w": 207,
        "h": 161,
        "r": 12,
        "rotation": 0,
        "z": 7,
        "material": "midWood"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 135,
        "y": 8,
        "w": 217,
        "h": 199,
        "arm": 77,
        "variant": "TL",
        "rotation": 0,
        "z": 8,
        "material": "metal"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 301,
        "y": 264.3,
        "color": 6
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 188.1,
        "y": 381.4,
        "color": 2
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 166,
        "y": 342.3,
        "color": 2
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 210.7,
        "y": 264.3,
        "color": 5
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 188.4,
        "y": 303.3,
        "color": 3
      },
      {
        "id": "s5",
        "plateId": "p1",
        "x": 120.9,
        "y": 186.7,
        "color": 5
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 75.7,
        "y": 186.7,
        "color": 2
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 98,
        "y": 147.7,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 53.5,
        "y": 147.6,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 120.6,
        "y": 108.2,
        "color": 0
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 31,
        "y": 186.5,
        "color": 5
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 75.6,
        "y": 264.6,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 98.1,
        "y": 225.6,
        "color": 1
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 98.5,
        "y": 303.2,
        "color": 5
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 75.7,
        "y": 342.6,
        "color": 3
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 98.6,
        "y": 381.6,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 143.3,
        "y": 381.5,
        "color": 6
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 233.5,
        "y": 225.2,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 255.6,
        "y": 186.5,
        "color": 6
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 278.5,
        "y": 147.4,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 300.7,
        "y": 108.2,
        "color": 1
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 233.3,
        "y": 303.4,
        "color": 5
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 278.4,
        "y": 303.2,
        "color": 6
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 255.7,
        "y": 264.5,
        "color": 0
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 233.3,
        "y": 381.4,
        "color": 1
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 300.8,
        "y": 342.5,
        "color": 4
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 323.6,
        "y": 303.6,
        "color": 1
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 143.4,
        "y": 147.7,
        "color": 2
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 188.5,
        "y": 147.4,
        "color": 3
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 210.6,
        "y": 108.4,
        "color": 4
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 188.6,
        "y": 69.3,
        "color": 4
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 143.4,
        "y": 69.2,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 233.6,
        "y": 69.5,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 98.6,
        "y": 69.6,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 166.1,
        "y": 264.5,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 120.6,
        "y": 264.4,
        "color": 6
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 143.1,
        "y": 303.2,
        "color": 4
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 120.8,
        "y": 342.2,
        "color": 6
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 53.5,
        "y": 303.6,
        "color": 0
      },
      {
        "id": "s39",
        "plateId": "p7",
        "x": 30.9,
        "y": 264.8,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 165.6,
        "y": 186.2,
        "color": 3
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 165.9,
        "y": 108.5,
        "color": 5
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 165.7,
        "y": 30.2,
        "color": 5
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 300.7,
        "y": 30.5,
        "color": 0
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 210.6,
        "y": 30.7,
        "color": 4
      }
    ],
    "boxQueue": [
      6,
      4,
      0,
      3,
      5,
      0,
      1,
      5,
      4,
      2,
      6,
      3,
      1,
      5,
      2
    ],
    "solution": [
      "s16",
      "s37",
      "s22",
      "s17",
      "s44",
      "s36",
      "s9",
      "s23",
      "s15",
      "s39",
      "s34",
      "s40",
      "s42",
      "s33",
      "s10",
      "s7",
      "s43",
      "s38",
      "s19",
      "s24",
      "s26",
      "s21",
      "s8",
      "s41",
      "s25",
      "s29",
      "s30",
      "s32",
      "s27",
      "s31",
      "s18",
      "s35",
      "s0",
      "s14",
      "s28",
      "s4",
      "s12",
      "s20",
      "s11",
      "s3",
      "s13",
      "s5",
      "s2",
      "s1",
      "s6"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.3778,
      "initialBoxReadyRatio": 0.3214,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.06,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 6,
      "naiveBufferMean": 0.62
    }
  },
  {
    "id": 38,
    "band": 5,
    "layoutType": "bars_weave",
    "seed": 24267031,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "bar",
        "cx": 249.9,
        "cy": 283.9,
        "length": 340,
        "thickness": 67,
        "rotation": -60,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 148.6,
        "cy": 108.3,
        "length": 291.5,
        "thickness": 76,
        "rotation": -23.4,
        "z": 1,
        "material": "darkWood"
      },
      {
        "id": "p2",
        "type": "bar",
        "cx": 114.9,
        "cy": 244.7,
        "length": 296,
        "thickness": 72,
        "rotation": -51,
        "z": 2,
        "material": "metal"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 205,
        "cy": 205.8,
        "length": 304,
        "thickness": 73,
        "rotation": -83.3,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "bar",
        "cx": 261.1,
        "cy": 264.1,
        "length": 340,
        "thickness": 76,
        "rotation": 79,
        "z": 4,
        "material": "lightWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 53.2,
        "y": 8,
        "w": 166,
        "h": 170,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "slate"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 80.9,
        "cy": 264.3,
        "length": 194.5,
        "thickness": 60,
        "rotation": 59.9,
        "z": 6,
        "material": "metal"
      },
      {
        "id": "p7",
        "type": "bar",
        "cx": 126.2,
        "cy": 225.3,
        "length": 223.3,
        "thickness": 66,
        "rotation": 41.2,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "bar",
        "cx": 148.7,
        "cy": 303.3,
        "length": 274,
        "thickness": 73,
        "rotation": 79,
        "z": 8,
        "material": "midWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 306.2,
        "y": 186.3,
        "color": 0
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 193.5,
        "y": 381.4,
        "color": 0
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 283.5,
        "y": 225.3,
        "color": 5
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 216,
        "y": 342.1,
        "color": 2
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 261.1,
        "y": 264.2,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 238.7,
        "y": 303.2,
        "color": 1
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 171.4,
        "y": 108.4,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 103.9,
        "y": 147.5,
        "color": 4
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 125.8,
        "y": 108.1,
        "color": 2
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 58.9,
        "y": 147.1,
        "color": 6
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 193.9,
        "y": 69.1,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 148.8,
        "y": 225.3,
        "color": 6
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 36,
        "y": 342.2,
        "color": 4
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 171.3,
        "y": 186.1,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 193.7,
        "y": 147.2,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 80.8,
        "y": 264.4,
        "color": 5
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 58.8,
        "y": 303.3,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 193.5,
        "y": 225.5,
        "color": 6
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 216,
        "y": 186.4,
        "color": 1
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 216.1,
        "y": 264.4,
        "color": 0
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 193.6,
        "y": 303.1,
        "color": 2
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 216.4,
        "y": 108.4,
        "color": 6
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 261.4,
        "y": 186.5,
        "color": 4
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 283.5,
        "y": 303.2,
        "color": 6
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 283.8,
        "y": 381.1,
        "color": 3
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 238.5,
        "y": 225.3,
        "color": 5
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 261.1,
        "y": 342,
        "color": 2
      },
      {
        "id": "s27",
        "plateId": "p4",
        "x": 238.3,
        "y": 147,
        "color": 3
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 103.4,
        "y": 69.1,
        "color": 5
      },
      {
        "id": "s29",
        "plateId": "p5",
        "x": 81,
        "y": 108,
        "color": 1
      },
      {
        "id": "s30",
        "plateId": "p5",
        "x": 171.3,
        "y": 30.5,
        "color": 5
      },
      {
        "id": "s31",
        "plateId": "p5",
        "x": 126.2,
        "y": 30,
        "color": 4
      },
      {
        "id": "s32",
        "plateId": "p5",
        "x": 148.5,
        "y": 147,
        "color": 2
      },
      {
        "id": "s33",
        "plateId": "p5",
        "x": 148.6,
        "y": 69.2,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p6",
        "x": 103.6,
        "y": 303.4,
        "color": 3
      },
      {
        "id": "s35",
        "plateId": "p6",
        "x": 58.3,
        "y": 225.1,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 103.8,
        "y": 225.2,
        "color": 5
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 171.1,
        "y": 264.5,
        "color": 3
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 81.3,
        "y": 186,
        "color": 6
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 125.9,
        "y": 264,
        "color": 4
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 126,
        "y": 186.5,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 148.5,
        "y": 303.5,
        "color": 0
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 171.4,
        "y": 342.4,
        "color": 4
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 148.3,
        "y": 381.4,
        "color": 3
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 171.3,
        "y": 420.1,
        "color": 1
      }
    ],
    "boxQueue": [
      3,
      6,
      4,
      5,
      2,
      0,
      1,
      4,
      0,
      3,
      5,
      6,
      1,
      2,
      1
    ],
    "solution": [
      "s27",
      "s43",
      "s33",
      "s17",
      "s23",
      "s38",
      "s42",
      "s39",
      "s31",
      "s28",
      "s30",
      "s25",
      "s32",
      "s16",
      "s26",
      "s35",
      "s41",
      "s40",
      "s29",
      "s6",
      "s44",
      "s22",
      "s7",
      "s12",
      "s1",
      "s0",
      "s19",
      "s24",
      "s34",
      "s37",
      "s2",
      "s15",
      "s36",
      "s11",
      "s9",
      "s21",
      "s18",
      "s4",
      "s5",
      "s20",
      "s8",
      "s3",
      "s13",
      "s10",
      "s14"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.4222,
      "initialBoxReadyRatio": 0.3077,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.04,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0.5,
      "naiveBufferMax": 7,
      "naiveBufferMean": 1.18
    }
  },
  {
    "id": 39,
    "band": 5,
    "layoutType": "frame_stack",
    "seed": 24267465,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 8,
        "y": 44.1,
        "w": 195,
        "h": 141,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "metal"
      },
      {
        "id": "p1",
        "type": "lShape",
        "x": 128.3,
        "y": 8,
        "w": 223,
        "h": 172,
        "arm": 78,
        "variant": "TR",
        "rotation": 0,
        "z": 1,
        "material": "metal"
      },
      {
        "id": "p2",
        "type": "lShape",
        "x": 121.5,
        "y": 268,
        "w": 219,
        "h": 174,
        "arm": 69,
        "variant": "TR",
        "rotation": 0,
        "z": 2,
        "material": "lightWood"
      },
      {
        "id": "p3",
        "type": "bar",
        "cx": 210.1,
        "cy": 343.6,
        "length": 182.4,
        "thickness": 73,
        "rotation": 0,
        "z": 3,
        "material": "metal"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 26.4,
        "y": 286.1,
        "w": 150,
        "h": 151,
        "arm": 71,
        "variant": "TL",
        "rotation": 0,
        "z": 4,
        "material": "midWood"
      },
      {
        "id": "p5",
        "type": "roundedRect",
        "x": 139,
        "y": 69.3,
        "w": 213,
        "h": 175,
        "r": 12,
        "rotation": 0,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "lShape",
        "x": 13.5,
        "y": 219,
        "w": 235,
        "h": 223,
        "arm": 64,
        "variant": "BR",
        "rotation": 0,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 8,
        "y": 137,
        "w": 197,
        "h": 187,
        "arm": 69,
        "variant": "TL",
        "rotation": 0,
        "z": 7,
        "material": "lightWood"
      },
      {
        "id": "p8",
        "type": "roundedRect",
        "x": 45.7,
        "y": 104,
        "w": 232,
        "h": 141,
        "r": 12,
        "rotation": 0,
        "z": 8,
        "material": "darkWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 165.3,
        "y": 109.8,
        "color": 4
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 97.7,
        "y": 70.7,
        "color": 5
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 74.8,
        "y": 109.8,
        "color": 0
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 142.5,
        "y": 70.7,
        "color": 4
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 52.3,
        "y": 148.6,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 119.8,
        "y": 109.5,
        "color": 6
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 322.6,
        "y": 70.3,
        "color": 1
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 299.9,
        "y": 31.8,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 164.9,
        "y": 31.7,
        "color": 6
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 300.3,
        "y": 109.5,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p1",
        "x": 322.5,
        "y": 148.4,
        "color": 1
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 142.6,
        "y": 304.6,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 277.4,
        "y": 304.5,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 187.8,
        "y": 304.6,
        "color": 0
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 232.3,
        "y": 304.6,
        "color": 1
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 300.3,
        "y": 343.4,
        "color": 4
      },
      {
        "id": "s16",
        "plateId": "p2",
        "x": 322.5,
        "y": 304.8,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 210.1,
        "y": 343.5,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 255.3,
        "y": 343.8,
        "color": 3
      },
      {
        "id": "s19",
        "plateId": "p4",
        "x": 75.3,
        "y": 343.3,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p4",
        "x": 52.5,
        "y": 382.7,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p4",
        "x": 52.6,
        "y": 304.4,
        "color": 0
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 97.8,
        "y": 304.8,
        "color": 0
      },
      {
        "id": "s23",
        "plateId": "p5",
        "x": 209.9,
        "y": 187.5,
        "color": 6
      },
      {
        "id": "s24",
        "plateId": "p5",
        "x": 254.8,
        "y": 187.6,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p5",
        "x": 232.3,
        "y": 148.6,
        "color": 6
      },
      {
        "id": "s26",
        "plateId": "p5",
        "x": 165,
        "y": 187.5,
        "color": 4
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 187.3,
        "y": 148.8,
        "color": 4
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 255.1,
        "y": 109.7,
        "color": 2
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 210.3,
        "y": 265.3,
        "color": 3
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 210,
        "y": 421.8,
        "color": 1
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 165,
        "y": 421.8,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 120,
        "y": 421.3,
        "color": 1
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 75.3,
        "y": 421.6,
        "color": 5
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 74.8,
        "y": 187.5,
        "color": 5
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 120.3,
        "y": 187.8,
        "color": 2
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 52.6,
        "y": 226.4,
        "color": 6
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 30.2,
        "y": 265.7,
        "color": 5
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 29.9,
        "y": 187.5,
        "color": 3
      },
      {
        "id": "s39",
        "plateId": "p8",
        "x": 142.7,
        "y": 226.8,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 187.4,
        "y": 226.4,
        "color": 5
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 232.7,
        "y": 226.9,
        "color": 3
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 97.5,
        "y": 226.6,
        "color": 0
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 97.6,
        "y": 148.6,
        "color": 3
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 142.7,
        "y": 148.5,
        "color": 2
      }
    ],
    "boxQueue": [
      3,
      0,
      5,
      1,
      3,
      2,
      6,
      2,
      5,
      0,
      1,
      6,
      4,
      1,
      4
    ],
    "solution": [
      "s39",
      "s38",
      "s18",
      "s7",
      "s22",
      "s42",
      "s33",
      "s40",
      "s37",
      "s19",
      "s30",
      "s32",
      "s43",
      "s29",
      "s41",
      "s16",
      "s44",
      "s24",
      "s23",
      "s36",
      "s12",
      "s31",
      "s35",
      "s28",
      "s34",
      "s1",
      "s20",
      "s2",
      "s13",
      "s21",
      "s11",
      "s4",
      "s14",
      "s5",
      "s25",
      "s8",
      "s27",
      "s17",
      "s26",
      "s9",
      "s10",
      "s6",
      "s15",
      "s3",
      "s0"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 4,
      "initialCoveredRatio": 0.5333,
      "initialBoxReadyRatio": 0.4286,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.06,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 2,
      "naiveBufferMax": 9,
      "naiveBufferMean": 2.98
    }
  },
  {
    "id": 40,
    "band": 5,
    "layoutType": "scattered_layers",
    "seed": 24268302,
    "colorCount": 7,
    "bufferSize": 5,
    "plates": [
      {
        "id": "p0",
        "type": "roundedRect",
        "x": 34.7,
        "y": 100.6,
        "w": 236,
        "h": 185,
        "r": 12,
        "rotation": 0,
        "z": 0,
        "material": "midWood"
      },
      {
        "id": "p1",
        "type": "bar",
        "cx": 251.4,
        "cy": 380.4,
        "length": 184.1,
        "thickness": 70,
        "rotation": 0,
        "z": 1,
        "material": "midWood"
      },
      {
        "id": "p2",
        "type": "roundedRect",
        "x": 172,
        "y": 161.7,
        "w": 180,
        "h": 185,
        "r": 12,
        "rotation": 0,
        "z": 2,
        "material": "darkWood"
      },
      {
        "id": "p3",
        "type": "roundedRect",
        "x": 8,
        "y": 309,
        "w": 221,
        "h": 133,
        "r": 12,
        "rotation": 0,
        "z": 3,
        "material": "midWood"
      },
      {
        "id": "p4",
        "type": "lShape",
        "x": 162,
        "y": 8,
        "w": 156,
        "h": 197,
        "arm": 66,
        "variant": "TR",
        "rotation": 0,
        "z": 4,
        "material": "darkWood"
      },
      {
        "id": "p5",
        "type": "bar",
        "cx": 161.6,
        "cy": 146.1,
        "length": 215.7,
        "thickness": 73,
        "rotation": 40.9,
        "z": 5,
        "material": "metal"
      },
      {
        "id": "p6",
        "type": "bar",
        "cx": 139,
        "cy": 107.2,
        "length": 265.8,
        "thickness": 75,
        "rotation": 23.5,
        "z": 6,
        "material": "midWood"
      },
      {
        "id": "p7",
        "type": "lShape",
        "x": 52.2,
        "y": 8,
        "w": 218,
        "h": 234,
        "arm": 65,
        "variant": "TR",
        "rotation": 0,
        "z": 7,
        "material": "metal"
      },
      {
        "id": "p8",
        "type": "lShape",
        "x": 8,
        "y": 224,
        "w": 171,
        "h": 218,
        "arm": 70,
        "variant": "BL",
        "rotation": 0,
        "z": 8,
        "material": "lightWood"
      }
    ],
    "screws": [
      {
        "id": "s0",
        "plateId": "p0",
        "x": 161.9,
        "y": 185.3,
        "color": 1
      },
      {
        "id": "s1",
        "plateId": "p0",
        "x": 94.3,
        "y": 146.2,
        "color": 4
      },
      {
        "id": "s2",
        "plateId": "p0",
        "x": 184,
        "y": 224.2,
        "color": 1
      },
      {
        "id": "s3",
        "plateId": "p0",
        "x": 251.5,
        "y": 263.3,
        "color": 6
      },
      {
        "id": "s4",
        "plateId": "p0",
        "x": 251.6,
        "y": 185.3,
        "color": 1
      },
      {
        "id": "s5",
        "plateId": "p0",
        "x": 71.3,
        "y": 262.9,
        "color": 0
      },
      {
        "id": "s6",
        "plateId": "p1",
        "x": 183.8,
        "y": 380.4,
        "color": 5
      },
      {
        "id": "s7",
        "plateId": "p1",
        "x": 318.9,
        "y": 380.3,
        "color": 0
      },
      {
        "id": "s8",
        "plateId": "p1",
        "x": 229,
        "y": 380.5,
        "color": 5
      },
      {
        "id": "s9",
        "plateId": "p1",
        "x": 273.8,
        "y": 380,
        "color": 1
      },
      {
        "id": "s10",
        "plateId": "p2",
        "x": 206.4,
        "y": 263.1,
        "color": 3
      },
      {
        "id": "s11",
        "plateId": "p2",
        "x": 229.2,
        "y": 302.4,
        "color": 1
      },
      {
        "id": "s12",
        "plateId": "p2",
        "x": 229.2,
        "y": 224.2,
        "color": 6
      },
      {
        "id": "s13",
        "plateId": "p2",
        "x": 274.4,
        "y": 302.5,
        "color": 1
      },
      {
        "id": "s14",
        "plateId": "p2",
        "x": 319.3,
        "y": 302.3,
        "color": 5
      },
      {
        "id": "s15",
        "plateId": "p2",
        "x": 296.3,
        "y": 263,
        "color": 0
      },
      {
        "id": "s16",
        "plateId": "p3",
        "x": 161.4,
        "y": 341.2,
        "color": 2
      },
      {
        "id": "s17",
        "plateId": "p3",
        "x": 206.7,
        "y": 341.4,
        "color": 4
      },
      {
        "id": "s18",
        "plateId": "p3",
        "x": 116.3,
        "y": 341.5,
        "color": 4
      },
      {
        "id": "s19",
        "plateId": "p3",
        "x": 139,
        "y": 379.9,
        "color": 1
      },
      {
        "id": "s20",
        "plateId": "p3",
        "x": 71.4,
        "y": 341.2,
        "color": 5
      },
      {
        "id": "s21",
        "plateId": "p3",
        "x": 206.3,
        "y": 419.4,
        "color": 5
      },
      {
        "id": "s22",
        "plateId": "p4",
        "x": 296.5,
        "y": 185.1,
        "color": 2
      },
      {
        "id": "s23",
        "plateId": "p4",
        "x": 296.8,
        "y": 107.2,
        "color": 2
      },
      {
        "id": "s24",
        "plateId": "p4",
        "x": 274.1,
        "y": 146.4,
        "color": 2
      },
      {
        "id": "s25",
        "plateId": "p4",
        "x": 274,
        "y": 68.1,
        "color": 0
      },
      {
        "id": "s26",
        "plateId": "p4",
        "x": 251.3,
        "y": 29.1,
        "color": 6
      },
      {
        "id": "s27",
        "plateId": "p5",
        "x": 206.5,
        "y": 184.9,
        "color": 6
      },
      {
        "id": "s28",
        "plateId": "p5",
        "x": 184.2,
        "y": 146.4,
        "color": 6
      },
      {
        "id": "s29",
        "plateId": "p6",
        "x": 228.8,
        "y": 146.2,
        "color": 6
      },
      {
        "id": "s30",
        "plateId": "p6",
        "x": 116.7,
        "y": 107.2,
        "color": 2
      },
      {
        "id": "s31",
        "plateId": "p6",
        "x": 161.5,
        "y": 107.1,
        "color": 2
      },
      {
        "id": "s32",
        "plateId": "p6",
        "x": 94,
        "y": 68.1,
        "color": 5
      },
      {
        "id": "s33",
        "plateId": "p6",
        "x": 49.2,
        "y": 68.2,
        "color": 3
      },
      {
        "id": "s34",
        "plateId": "p7",
        "x": 251.5,
        "y": 106.9,
        "color": 4
      },
      {
        "id": "s35",
        "plateId": "p7",
        "x": 229,
        "y": 68.4,
        "color": 0
      },
      {
        "id": "s36",
        "plateId": "p7",
        "x": 161.4,
        "y": 29.1,
        "color": 1
      },
      {
        "id": "s37",
        "plateId": "p7",
        "x": 206.5,
        "y": 28.9,
        "color": 1
      },
      {
        "id": "s38",
        "plateId": "p7",
        "x": 116.7,
        "y": 29,
        "color": 4
      },
      {
        "id": "s39",
        "plateId": "p7",
        "x": 71.6,
        "y": 29.3,
        "color": 3
      },
      {
        "id": "s40",
        "plateId": "p8",
        "x": 49.1,
        "y": 301.9,
        "color": 0
      },
      {
        "id": "s41",
        "plateId": "p8",
        "x": 48.8,
        "y": 380.1,
        "color": 3
      },
      {
        "id": "s42",
        "plateId": "p8",
        "x": 26.6,
        "y": 263.2,
        "color": 3
      },
      {
        "id": "s43",
        "plateId": "p8",
        "x": 116.7,
        "y": 419,
        "color": 4
      },
      {
        "id": "s44",
        "plateId": "p8",
        "x": 26.5,
        "y": 341.3,
        "color": 3
      }
    ],
    "boxQueue": [
      3,
      2,
      0,
      1,
      4,
      3,
      0,
      5,
      2,
      1,
      4,
      6,
      5,
      6,
      1
    ],
    "solution": [
      "s33",
      "s42",
      "s39",
      "s24",
      "s30",
      "s23",
      "s40",
      "s15",
      "s7",
      "s36",
      "s11",
      "s37",
      "s17",
      "s34",
      "s43",
      "s10",
      "s44",
      "s41",
      "s5",
      "s25",
      "s35",
      "s20",
      "s21",
      "s14",
      "s31",
      "s16",
      "s22",
      "s9",
      "s13",
      "s19",
      "s38",
      "s1",
      "s18",
      "s26",
      "s27",
      "s29",
      "s6",
      "s8",
      "s32",
      "s28",
      "s12",
      "s3",
      "s0",
      "s2",
      "s4"
    ],
    "metrics": {
      "screwCount": 45,
      "plateCount": 9,
      "colorCount": 7,
      "maxOverlapDepth": 5,
      "initialCoveredRatio": 0.3333,
      "initialBoxReadyRatio": 0.4,
      "naiveTrials": 50,
      "naiveDeadlockRate": 0.1,
      "naiveBufferMin": 0,
      "naiveBufferMedian": 0,
      "naiveBufferMax": 8,
      "naiveBufferMean": 2.1
    }
  }
];
