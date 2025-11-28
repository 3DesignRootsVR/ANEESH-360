var APP_DATA = {
  "scenes": [
    {
      "id": "0-living-",
      "name": "LIVING ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -3.1054705992443683,
        "pitch": 0.009343655232457948,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 1.1967352152267736,
          "pitch": 0.08266925699607697,
          "rotation": 6.283185307179586,
          "target": "1-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-courtyard",
      "name": "COURTYARD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0.010740487704580914,
        "pitch": 0.016917811440904984,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -2.0689845612592386,
          "pitch": 0.006765852310984144,
          "rotation": 0,
          "target": "0-living-"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "ANEESH",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
