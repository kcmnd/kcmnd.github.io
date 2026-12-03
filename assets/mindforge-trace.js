// One position per message in frontier.surgical.messages_only.jsonl.
// Roles: s = system, u = user, a = assistant, c = tool call, r = tool response.
// Lengths count characters inside <think> for assistant messages and response
// characters for tool responses. The other positions have length zero.
const mindforgeTrajectories = [
  {
    program: "bkt",
    row: 1,
    roles:
      "suacracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 103, 0, 384, 0, 0, 10613, 0, 0, 5149, 256, 0, 110, 0, 0, 2347, 0, 0,
      64, 0, 0, 205, 0, 0, 1384, 0, 0, 817, 4479, 0, 131, 0, 0, 1450, 343, 0,
      267, 200, 0, 299, 0, 0, 1425, 491, 0, 733, 7456, 0, 1400, 20220, 0, 4228,
      43008, 0, 519, 61, 0, 90, 0, 0, 108, 0, 0, 183, 196, 0, 226, 0, 0, 296, 0,
      0, 444, 0, 0, 1323, 589, 0, 325, 353, 0, 229, 235, 0, 399, 0, 0, 601, 0,
      0, 172, 520, 0, 477, 1919, 0, 245, 1327, 0, 262, 4527, 0, 741, 0, 0, 125,
      0, 0, 718, 622, 0, 270, 669, 0, 527, 594, 0, 358, 0, 0, 388, 285, 0, 1139,
      0, 0, 2355, 863, 0, 475, 92, 0, 612, 2354, 0, 297, 388, 0, 245, 0, 0, 254,
      0, 0, 150, 913, 0, 428, 1168, 0, 199, 10586, 0, 1234, 0, 0, 3048, 1078, 0,
      1681, 1165, 0, 389, 721, 0, 546, 1468, 0, 282, 668, 0, 756, 3103, 0, 204,
      2047, 0, 119, 992, 0, 206, 1927, 0, 278, 10236, 0, 1597, 2888, 0, 240,
      1988, 0, 268, 2068, 0, 184, 2052, 0, 275, 9112, 0, 204, 4749, 0, 557,
      2408, 0, 331, 983, 0, 809, 714, 0, 540, 3003, 0, 317, 0, 0, 785, 6039, 0,
      206, 5100, 0, 323, 1663, 0, 2400, 0, 0, 242, 0, 0, 61, 0, 0, 66, 6928, 0,
      992, 3120, 0, 823, 618, 0, 154, 1687, 0, 297, 22954, 0, 66, 0, 0, 61, 0,
      0, 63, 0, 0, 62, 0, 0, 62, 0, 0, 62, 0, 0, 63, 314, 0, 46, 0, 0, 336, 0,
      0, 493, 1219, 0, 2133, 2766, 0, 919, 5763, 0, 46, 0, 0, 1466, 0, 0, 1270,
      191, 0, 236, 0, 0, 390, 602, 0, 446, 2027, 0, 651, 3668, 0, 515, 3498, 0,
      46, 0, 0, 269, 0, 0, 949, 4949, 0, 717, 3368, 0, 309, 2886, 0, 46, 0, 0,
      354, 1960, 0, 55, 0, 0, 467, 580, 0, 121, 539, 0, 365, 0, 0, 67, 0, 0,
      810, 0, 0, 559, 4785, 0, 173, 1193, 0, 333, 2783, 0, 420, 1965, 0, 582, 0,
      0, 375, 561, 0, 378, 1437, 0, 255, 0, 0, 208, 0, 0, 236, 0, 0, 823, 1044,
      0, 258, 0, 0, 367, 0, 0, 238, 0, 0, 253, 4426, 0, 1172, 0, 0, 476, 0, 0,
      740, 0, 0, 1095, 924, 0, 2461, 388, 0, 225, 252, 0, 76, 0, 0, 60, 0, 0,
      177, 0, 0, 702, 0, 0, 390, 0, 0, 242, 0, 0, 111, 0, 0,
    ],
  },
  {
    program: "tresor",
    row: 2,
    roles:
      "suaccrraccrraccrraccrraccrraccrraccrraccrracracracracracracracracracracraccrracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 80, 0, 0, 4582, 81, 169, 0, 0, 176, 1009, 163, 0, 0, 124, 124, 256,
      0, 0, 80, 138, 1715, 0, 0, 420, 110, 252, 0, 0, 67, 1153, 558, 0, 0, 194,
      226, 5520, 0, 0, 81, 64, 4910, 0, 664, 251, 0, 796, 194, 0, 91, 732, 0,
      46, 0, 0, 176, 66, 0, 221, 1524, 0, 1146, 14408, 0, 46, 0, 0, 251, 95, 0,
      239, 15881, 0, 0, 206, 67, 0, 0, 235, 1938, 0, 251, 1417, 0, 256, 14245,
      0, 484, 1693, 0, 468, 155, 0, 312, 8356, 0, 281, 20289, 0, 534, 8798, 0,
      371, 6519, 0, 386, 8590, 0, 386, 6457, 0, 821, 17487, 0, 522, 18896, 0,
      386, 42359, 0, 320, 41863, 0, 78, 10418, 0, 716, 13777, 0, 279, 18887, 0,
      1462, 15604, 0, 386, 24426, 0, 396, 2395, 0, 78, 67105, 0, 435, 12173, 0,
      446, 22660, 0, 3579, 1686, 0, 895, 426, 0, 243, 300, 0, 883, 10267, 0, 61,
      0, 0, 62, 0, 0, 66, 0, 0, 62, 0, 0, 64, 0, 0, 68, 0, 0, 61, 0, 0, 138,
      674, 0, 46, 0, 0, 1057, 11628, 0, 1862, 15111, 0, 534, 5718, 0, 68, 0, 0,
      1784, 525, 0, 65, 0, 0, 145, 0, 0, 55, 0, 0, 1312, 8747, 0, 55, 0, 0,
      1312, 2545, 0, 1321, 234, 0, 1482, 2800, 0, 55, 0, 0, 1680, 5811, 0, 1613,
      1726, 0, 875, 481, 0, 817, 1268, 0, 810, 1369, 0, 519, 303, 0, 463, 0, 0,
      424, 1547, 0, 963, 0, 0, 1749, 971, 0, 414, 0, 0, 1310, 0, 0, 683, 0, 0,
      789, 480, 0, 567, 0, 0,
    ],
  },
  {
    program: "lowcharts",
    row: 6,
    roles:
      "suacracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 84, 0, 434, 0, 0, 8313, 0, 0, 2596, 99, 0, 1013, 0, 0, 2189, 0, 0,
      4569, 107, 0, 680, 122, 0, 3212, 508, 0, 727, 1728, 0, 1612, 1325, 0,
      1215, 845, 0, 1004, 4763, 0, 850, 451, 0, 1347, 3847, 0, 1456, 4642, 0,
      858, 86, 0, 923, 9923, 0, 1176, 927, 0, 924, 1690, 0, 700, 5423, 0, 868,
      1607, 0, 264, 4097, 0, 408, 6363, 0, 595, 3320, 0, 504, 12417, 0, 994,
      5367, 0, 1222, 4999, 0, 786, 6298, 0, 487, 5392, 0, 1543, 11010, 0, 333,
      3811, 0, 851, 138, 0, 983, 14288, 0, 837, 2232, 0, 1000, 231, 0, 875,
      4046, 0, 888, 2671, 0, 494, 1472, 0, 278, 21332, 0, 791, 5187, 0, 272,
      323, 0, 398, 2352, 0, 641, 1416, 0, 953, 2260, 0, 402, 912, 0, 921, 5280,
      0, 434, 4366, 0, 892, 23771, 0, 1299, 1301, 0, 915, 2997, 0, 914, 3513, 0,
      289, 792, 0, 301, 9938, 0, 546, 0, 0, 312, 1380, 0, 454, 3505, 0, 3821,
      4833, 0, 481, 4815, 0, 390, 1045, 0, 484, 4845, 0, 216, 894, 0, 330, 5278,
      0, 537, 3724, 0, 404, 1598, 0, 566, 776, 0, 284, 535, 0, 921, 2021, 0,
      606, 2099, 0, 698, 1719, 0, 166, 732, 0, 88, 1024, 0, 376, 0, 0, 805, 0,
      0, 1007, 2777, 0, 3804, 682, 0, 1482, 3613, 0, 147, 3460, 0, 1698, 4271,
      0, 3140, 0, 0, 4569, 509, 0, 1000, 1770, 0, 254, 708, 0, 680, 1792, 0,
      113, 273, 0, 1047, 6614, 0, 571, 2499, 0, 61, 0, 0, 64, 0, 0, 64, 0, 0,
      63, 0, 0, 62, 6760, 0, 62, 0, 0, 65, 0, 0, 62, 261, 0, 62, 0, 0, 70, 0, 0,
      67, 0, 0, 66, 0, 0, 72, 0, 0, 62, 0, 0, 62, 0, 0, 261, 0, 0, 136, 0, 0,
      397, 0, 0, 252, 0, 0, 46, 0, 0, 853, 504, 0, 237, 0, 0, 770, 0, 0, 175, 0,
      0, 83, 0, 0, 216, 0, 0, 1107, 8259, 0, 442, 3438, 0, 534, 9424, 0, 345, 0,
      0, 895, 3526, 0, 541, 5952, 0, 900, 372, 0, 666, 2551, 0, 463, 0, 0, 345,
      0, 0, 1233, 4182, 0, 653, 873, 0, 1019, 13954, 0, 345, 0, 0, 1168, 1750,
      0, 528, 92, 0, 954, 0, 0, 466, 0, 0, 1044, 0, 0, 466, 0, 0, 466, 0, 0,
      609, 0, 0, 720, 0, 0, 384, 0, 0, 690, 1584, 0, 384, 0, 0, 847, 862, 0,
      1568, 0, 0, 597, 2192, 0, 382, 0, 0, 799, 0, 0, 603, 0, 0, 446, 0, 0,
      1091, 0, 0, 478, 0, 0, 693, 0, 0, 444, 0, 0,
    ],
  },
  {
    program: "tealdeer",
    row: 7,
    roles:
      "suacracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 80, 0, 607, 0, 0, 5371, 110, 0, 438, 0, 0, 1351, 0, 0, 8615, 123, 0,
      1755, 0, 0, 10613, 432, 0, 390, 0, 0, 117, 0, 0, 142, 0, 0, 444, 0, 0,
      631, 2012, 0, 404, 0, 0, 344, 2605, 0, 895, 119, 0, 210, 0, 0, 987, 1247,
      0, 548, 111, 0, 542, 0, 0, 1752, 808, 0, 317, 362, 0, 205, 1063, 0, 812,
      0, 0, 261, 149, 0, 916, 872, 0, 495, 502, 0, 288, 751, 0, 338, 321, 0,
      330, 268, 0, 344, 754, 0, 687, 153, 0, 1076, 10985, 0, 184, 4062, 0, 179,
      8716, 0, 365, 11180, 0, 543, 18102, 0, 358, 14009, 0, 349, 6786, 0, 392,
      0, 0, 290, 15015, 0, 246, 2038, 0, 557, 3057, 0, 523, 18808, 0, 714, 4069,
      0, 594, 52865, 0, 294, 37897, 0, 759, 31047, 0, 686, 30451, 0, 552, 9524,
      0, 842, 1530, 0, 1516, 12916, 0, 1316, 6021, 0, 663, 11219, 0, 398, 3606,
      0, 363, 22585, 0, 497, 11895, 0, 204, 5478, 0, 312, 2185, 0, 195, 2113, 0,
      275, 1586, 0, 464, 4658, 0, 1236, 987, 0, 1307, 759, 0, 1055, 2284, 0,
      762, 955, 0, 184, 357, 0, 204, 3059, 0, 249, 3711, 0, 1422, 0, 0, 1778,
      168, 0, 63, 200, 0, 1240, 1340, 0, 1359, 2868, 0, 1288, 3776, 0, 613,
      2278, 0, 576, 3777, 0, 2588, 3048, 0, 388, 6680, 0, 1682, 1096, 0, 691,
      3782, 0, 158, 545, 0, 133, 236, 0, 343, 4203, 0, 343, 2924, 0, 516, 2221,
      0, 262, 1746, 0, 219, 1683, 0, 352, 1660, 0, 306, 3514, 0, 138, 401, 0,
      628, 1499, 0, 401, 1925, 0, 424, 10919, 0, 289, 2772, 0, 219, 6135, 0,
      281, 454, 0, 141, 443, 0, 61, 4008, 0, 90, 1755, 0, 126, 75, 0, 158, 359,
      0, 398, 268, 0, 64, 321, 0, 62, 13139, 0, 63, 128, 0, 52, 0, 0, 64, 176,
      0, 63, 1082, 0, 353, 2168, 0, 576, 4560, 0, 840, 9426, 0, 361, 99, 0, 350,
      0, 0, 505, 926, 0, 411, 0, 0, 3052, 706, 0, 353, 0, 0, 407, 0, 0, 457,
      1512, 0, 1012, 2631, 0, 718, 200, 0, 765, 6724, 0, 362, 0, 0, 855, 493, 0,
      1797, 179, 0, 2071, 2264, 0, 402, 87, 0, 527, 264, 0, 486, 259, 0, 2418,
      1981, 0, 461, 143, 0, 846, 0, 0, 445, 3287, 0, 372, 371, 0, 402, 2660, 0,
      387, 637, 0, 390, 123, 0, 593, 465, 0, 1393, 262, 0, 398, 280, 0, 544, 0,
      0, 405, 239, 0, 517, 0, 0, 667, 331, 0, 709, 0, 0, 421, 0, 0,
    ],
  },
  {
    program: "minisign",
    row: 8,
    roles:
      "suacracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 84, 0, 359, 0, 0, 7154, 151, 0, 532, 0, 0, 4157, 101, 0, 74, 0, 0,
      658, 0, 0, 468, 1204, 0, 508, 10154, 0, 677, 16231, 0, 546, 646, 0, 411,
      1331, 0, 360, 0, 0, 246, 183, 0, 274, 548, 0, 531, 0, 0, 293, 0, 0, 218,
      0, 0, 429, 392, 0, 392, 1015, 0, 565, 147, 0, 933, 163, 0, 551, 1230, 0,
      1157, 3683, 0, 569, 3838, 0, 749, 0, 0, 657, 5486, 0, 469, 0, 0, 191,
      1130, 0, 384, 4093, 0, 851, 265, 0, 672, 4326, 0, 400, 5756, 0, 636, 3535,
      0, 964, 908, 0, 419, 5810, 0, 534, 8604, 0, 391, 7101, 0, 223, 441, 0,
      411, 0, 0, 504, 1655, 0, 435, 976, 0, 204, 0, 0, 362, 386, 0, 387, 493, 0,
      225, 2772, 0, 644, 936, 0, 154, 0, 0, 422, 0, 0, 559, 841, 0, 930, 444, 0,
      207, 397, 0, 339, 1378, 0, 219, 1937, 0, 105, 1927, 0, 807, 4990, 0, 596,
      7319, 0, 989, 5277, 0, 670, 2310, 0, 333, 500, 0, 232, 172, 0, 298, 1040,
      0, 428, 6664, 0, 670, 2404, 0, 610, 7130, 0, 718, 510, 0, 186, 0, 0, 274,
      8563, 0, 556, 1011, 0, 179, 1684, 0, 1398, 2398, 0, 498, 1523, 0, 46,
      1882, 0, 550, 1940, 0, 109, 1557, 0, 1995, 0, 0, 52, 2963, 0, 263, 5238,
      0, 339, 3597, 0, 1622, 3588, 0, 51, 1274, 0, 51, 1108, 0, 263, 2996, 0,
      51, 2929, 0, 227, 0, 0, 51, 5207, 0, 216, 0, 0, 403, 3115, 0, 263, 4640,
      0, 773, 2428, 0, 2448, 3944, 0, 284, 8857, 0, 516, 2987, 0, 403, 3878, 0,
      699, 2321, 0, 135, 7850, 0, 213, 0, 0, 211, 0, 0, 89, 0, 0, 124, 1051, 0,
      150, 12771, 0, 71, 15760, 0, 360, 6745, 0, 66, 1505, 0, 64, 761, 0, 51,
      8951, 0, 129, 0, 0, 561, 557, 0, 3225, 0, 0, 649, 3014, 0, 439, 0, 0, 777,
      274, 0, 721, 6426, 0, 440, 1983, 0, 62, 0, 0, 95, 0, 0, 511, 21554, 0,
      810, 3103, 0, 360, 0, 0, 4307, 365, 0, 708, 0, 0, 490, 143, 0, 679, 0, 0,
      729, 425, 0, 486, 1045, 0, 543, 443, 0, 665, 0, 0, 1054, 486, 0, 670, 0,
      0, 8685, 0, 0, 396, 0, 0, 953, 0, 0, 1091, 0, 0, 483, 0, 0, 2286, 3098, 0,
      496, 0, 0, 3753, 5563, 0, 613, 117, 0, 383, 1318, 0, 810, 0, 0, 398, 0, 0,
    ],
  },
  {
    program: "watchexec",
    row: 11,
    roles:
      "suaccrraccrracccrrracccrrracracracccrrracraccrracraccrraccrraccrracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 80, 0, 0, 486, 677, 127, 0, 0, 4300, 10614, 635, 0, 0, 0, 142, 3998,
      4178, 1325, 0, 0, 0, 79, 204, 154, 99, 0, 222, 1795, 0, 10614, 1763, 0, 0,
      0, 126, 146, 63, 326, 0, 187, 3078, 0, 0, 374, 452, 2904, 0, 308, 7673, 0,
      0, 59, 211, 283, 0, 0, 302, 184, 42, 0, 0, 54, 64, 86, 0, 58, 3757, 0,
      181, 435, 0, 255, 784, 0, 176, 0, 0, 458, 1652, 0, 544, 2366, 0, 654, 948,
      0, 855, 6851, 0, 573, 1583, 0, 10614, 2876, 0, 10614, 1683, 0, 957, 625,
      0, 591, 4321, 0, 468, 2143, 0, 649, 3991, 0, 718, 1881, 0, 217, 5253, 0,
      914, 1570, 0, 740, 2922, 0, 2003, 0, 0, 61, 90, 0, 1800, 0, 0, 4092, 0, 0,
      3124, 2162, 0, 314, 1221, 0, 153, 497, 0, 1556, 1620, 0, 1984, 0, 0, 3822,
      1002, 0, 202, 147, 0, 2217, 4141, 0, 1935, 4036, 0, 728, 2822, 0, 147,
      429, 0, 908, 2283, 0, 496, 2560, 0, 1337, 3147, 0, 3227, 4726, 0, 758,
      6182, 0, 46, 22041, 0, 5131, 26430, 0, 1390, 9503, 0, 479, 0, 0, 1508,
      3707, 0, 1343, 1906, 0, 3480, 6939, 0, 53, 2713, 0, 843, 5005, 0, 186,
      5847, 0, 2195, 2578, 0, 1165, 3280, 0, 714, 1418, 0, 62, 6135, 0, 1376,
      4796, 0, 647, 6864, 0, 786, 2931, 0, 559, 2842, 0, 128, 376, 0, 127, 2413,
      0, 700, 3830, 0, 510, 4267, 0, 440, 3059, 0, 556, 2502, 0, 64, 0, 0, 129,
      227, 0, 66, 2714, 0, 176, 658, 0, 1275, 3105, 0, 1684, 4456, 0, 65, 152,
      0, 120, 273, 0, 134, 4416, 0, 205, 340, 0, 318, 89, 0, 132, 0, 0, 46, 94,
      0, 304, 0, 0, 361, 1775, 0, 603, 0, 0, 2183, 1338, 0, 54, 0, 0, 1253,
      1929, 0, 141, 56, 0, 46, 0, 0, 2135, 5800, 0, 498, 4909, 0, 941, 7633, 0,
      443, 1690, 0, 629, 1892, 0, 751, 3824, 0, 405, 148, 0, 52, 0, 0, 293, 0,
      0, 2421, 3286, 0, 52, 0, 0, 705, 2813, 0, 422, 6125, 0, 52, 0, 0, 253,
      1748, 0, 805, 3852, 0, 318, 1455, 0, 594, 2778, 0, 52, 0, 0, 1420, 1110,
      0, 274, 0, 0, 2133, 12727, 0, 965, 21153, 0, 86, 428, 0, 52, 0, 0, 1721,
      8280, 0, 609, 4699, 0, 52, 0, 0, 1663, 3922, 0, 638, 4277, 0, 923, 968, 0,
      638, 526, 0, 1060, 5047, 0, 425, 1666, 0, 610, 1091, 0, 372, 0, 0, 413,
      2841, 0, 578, 811, 0, 815, 357, 0, 548, 330, 0, 483, 181, 0, 1645, 0, 0,
      643, 0, 0, 925, 0, 0, 552, 0, 0,
    ],
  },
  {
    program: "nap",
    row: 17,
    roles:
      "suaccrraccrracraccrraccrracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 84, 0, 0, 301, 4544, 148, 0, 0, 108, 166, 0, 0, 92, 0, 0, 0, 386,
      212, 88, 0, 0, 78, 328, 328, 0, 203, 1255, 0, 471, 1110, 0, 616, 2886, 0,
      613, 3264, 0, 957, 2470, 0, 182, 573, 0, 1120, 771, 0, 322, 2284, 0, 227,
      1428, 0, 140, 1336, 0, 210, 427, 0, 160, 3850, 0, 200, 1123, 0, 464, 639,
      0, 261, 1868, 0, 245, 821, 0, 238, 580, 0, 411, 1521, 0, 159, 816, 0, 106,
      1277, 0, 796, 555, 0, 189, 503, 0, 87, 1521, 0, 89, 1290, 0, 125, 2702, 0,
      196, 1747, 0, 237, 3844, 0, 213, 795, 0, 101, 3385, 0, 680, 2582, 0, 352,
      5294, 0, 430, 2474, 0, 203, 164, 0, 274, 333, 0, 376, 996, 0, 298, 573, 0,
      449, 1089, 0, 380, 2473, 0, 227, 1586, 0, 401, 3808, 0, 651, 4049, 0, 325,
      7970, 0, 177, 1670, 0, 196, 0, 0, 62, 2214, 0, 142, 1668, 0, 276, 2805, 0,
      280, 6067, 0, 251, 5032, 0, 139, 114, 0, 650, 31478, 0, 71, 1676, 0, 355,
      1441, 0, 505, 1138, 0, 606, 3178, 0, 257, 0, 0, 268, 2142, 0, 336, 788, 0,
      261, 319, 0, 1585, 473, 0, 416, 1423, 0, 326, 326, 0, 151, 2181, 0, 353,
      3330, 0, 213, 3547, 0, 809, 10691, 0, 256, 18656, 0, 563, 5084, 0, 317,
      4086, 0, 175, 191, 0, 284, 2642, 0, 304, 936, 0, 428, 2102, 0, 624, 6713,
      0, 718, 3558, 0, 564, 4744, 0, 347, 2007, 0, 527, 2150, 0, 314, 1132, 0,
      1217, 12193, 0, 465, 4797, 0, 835, 3766, 0, 368, 8680, 0, 122, 3194, 0,
      308, 6750, 0, 203, 4222, 0, 332, 10403, 0, 162, 15291, 0, 314, 1947, 0,
      268, 1830, 0, 615, 6635, 0, 392, 3511, 0, 66, 65, 0, 218, 1092, 0, 112,
      227, 0, 256, 2110, 0, 613, 722, 0, 578, 0, 0, 867, 812, 0, 748, 81, 0,
      1142, 490, 0, 607, 247, 0, 684, 348, 0, 686, 390, 0, 366, 672, 0, 758,
      421, 0, 970, 634, 0, 554, 2560, 0, 180, 3269, 0, 516, 9663, 0, 63, 0, 0,
      234, 1245, 0, 447, 2475, 0, 451, 17155, 0, 131, 2002, 0, 108, 11018, 0,
      497, 2307, 0, 303, 5132, 0, 331, 5892, 0, 104, 727, 0, 2825, 3409, 0, 605,
      5469, 0, 419, 477, 0, 305, 0, 0, 278, 225, 0, 165, 264, 0, 168, 0, 0,
    ],
  },
  {
    program: "neo",
    row: 19,
    roles:
      "suaccrracccrrraccrraccrracracraccrraccrraccrracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 84, 0, 0, 462, 265, 0, 0, 0, 0, 7033, 5035, 2563, 149, 0, 0, 954,
      79, 126, 0, 0, 62, 353, 138, 0, 94, 0, 0, 1754, 485, 0, 0, 664, 664, 1223,
      0, 0, 1703, 1710, 5420, 0, 0, 253, 252, 7677, 0, 83, 0, 0, 4366, 4728, 0,
      975, 88, 0, 1017, 994, 0, 1314, 543, 0, 297, 2162, 0, 356, 667, 0, 970,
      4995, 0, 727, 5017, 0, 259, 1031, 0, 147, 397, 0, 5179, 6515, 0, 107, 0,
      0, 5819, 0, 0, 2144, 2332, 0, 2854, 952, 0, 3664, 1013, 0, 70, 730, 0,
      606, 11623, 0, 1835, 5506, 0, 274, 8648, 0, 10614, 8626, 0, 1155, 13795,
      0, 741, 5501, 0, 264, 139, 0, 82, 0, 0, 64, 5758, 0, 1539, 6347, 0, 513,
      20134, 0, 281, 5110, 0, 730, 6210, 0, 440, 796, 0, 311, 9086, 0, 247,
      7311, 0, 402, 12157, 0, 142, 8100, 0, 142, 80, 0, 537, 6132, 0, 521, 5623,
      0, 845, 3762, 0, 166, 0, 0, 1231, 13512, 0, 781, 1352, 0, 528, 25490, 0,
      1005, 12380, 0, 723, 22132, 0, 373, 3460, 0, 705, 22530, 0, 581, 9157, 0,
      460, 12769, 0, 496, 9718, 0, 1224, 2872, 0, 1033, 6695, 0, 151, 23491, 0,
      226, 8938, 0, 466, 11081, 0, 132, 1095, 0, 718, 17652, 0, 142, 466, 0,
      106, 0, 0, 73, 184, 0, 73, 1122, 0, 70, 0, 0, 369, 199, 0, 370, 263, 0,
      345, 105, 0, 451, 744, 0, 620, 582, 0, 675, 15354, 0, 675, 3168, 0, 586,
      6772, 0, 739, 14209, 0, 792, 1401, 0, 365, 156, 0, 902, 277, 0, 417, 172,
      0, 880, 1232, 0, 582, 0, 0, 735, 155, 0, 490, 748, 0,
    ],
  },
  {
    program: "yazi",
    row: 22,
    roles:
      "suaccrraccrracccrrraccrraccrracraccrraccrraccrraccrraccrraccrraccrraccrraccrraccrracracracracracracraccrracracracraccrracracracracracracracracracracracracracracracraccrraccrracracracracracracracracracracracracraccrracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 80, 0, 0, 2316, 890, 567, 0, 0, 888, 3536, 498, 0, 0, 0, 96, 98, 88,
      0, 0, 0, 438, 1804, 1299, 0, 0, 108, 108, 279, 0, 147, 1198, 0, 0, 1763,
      1094, 419, 0, 0, 103, 155, 342, 0, 0, 179, 277, 281, 0, 0, 261, 245, 446,
      0, 0, 174, 225, 866, 0, 0, 269, 197, 2437, 0, 0, 82, 3750, 1477, 0, 0,
      167, 199, 3480, 0, 0, 341, 362, 1176, 0, 0, 132, 987, 6425, 0, 46, 267, 0,
      88, 0, 0, 139, 72, 0, 113, 405, 0, 114, 0, 0, 3058, 7855, 0, 0, 290, 440,
      257, 0, 338, 690, 0, 234, 2333, 0, 428, 1499, 0, 0, 348, 277, 1796, 0,
      344, 574, 0, 558, 313, 0, 733, 4392, 0, 686, 2936, 0, 706, 4096, 0, 659,
      6587, 0, 844, 7122, 0, 511, 814, 0, 375, 2234, 0, 543, 5498, 0, 583, 3892,
      0, 439, 966, 0, 322, 7397, 0, 2373, 5337, 0, 1196, 7611, 0, 0, 377, 384,
      3351, 0, 0, 110, 1202, 7174, 0, 298, 3849, 0, 188, 2194, 0, 317, 11018, 0,
      551, 671, 0, 604, 1232, 0, 549, 4169, 0, 371, 809, 0, 480, 4852, 0, 404,
      761, 0, 325, 3613, 0, 573, 8877, 0, 4380, 8994, 0, 0, 620, 520, 4126, 0,
      269, 9921, 0, 596, 21753, 0, 423, 1887, 0, 464, 18326, 0, 445, 17536, 0,
      600, 2325, 0, 522, 936, 0, 609, 8255, 0, 2370, 170, 0, 74, 5797, 0, 406,
      11633, 0, 76, 180, 0, 74, 427, 0, 60, 0, 0, 585, 560, 0, 148, 1068, 0,
      186, 2067, 0, 175, 929, 0, 731, 304, 0, 269, 147, 0, 663, 128, 0, 3202,
      564, 0, 1528, 9246, 0, 158, 0, 0, 573, 15169, 0, 3393, 0, 0, 883, 21444,
      0, 1849, 23815, 0, 75, 1887, 0, 327, 7965, 0, 395, 31693, 0, 76, 412, 0,
      75, 89, 0, 501, 272, 0, 3253, 11897, 0, 417, 19601, 0, 174, 796, 0, 222,
      8418, 0, 749, 58353, 0, 74, 232, 0, 55, 119, 0, 391, 1427, 0, 224, 5696,
      0, 124, 4337, 0, 508, 338, 0, 200, 621, 0, 759, 406, 0, 320, 2288, 0, 224,
      407, 0, 670, 746, 0, 372, 4901, 0, 197, 16606, 0, 348, 8805, 0, 164, 6083,
      0, 921, 1576, 0, 533, 3447, 0, 689, 2768, 0, 512, 1305, 0, 536, 0, 0,
    ],
  },
  {
    program: "mcfly",
    row: 32,
    roles:
      "suaccrraccrraccrracccccccrrrrrrracracraccrracracracracracracracracccrrracracracracracracracraccrracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracracrac",
    lengths: [
      0, 0, 84, 0, 0, 432, 119, 0, 0, 0, 10613, 8009, 305, 0, 0, 1094, 58, 191,
      0, 0, 0, 0, 0, 0, 0, 735, 678, 322, 225, 241, 569, 625, 325, 0, 7603, 0,
      0, 3897, 0, 0, 0, 3573, 4302, 824, 0, 391, 0, 0, 319, 0, 0, 429, 0, 0,
      167, 41, 0, 166, 0, 0, 1094, 0, 0, 605, 287, 0, 0, 0, 211, 305, 305, 0, 0,
      310, 1064, 0, 2147, 85, 0, 133, 372, 0, 393, 373, 0, 471, 0, 0, 231, 684,
      0, 10614, 1313, 0, 0, 385, 518, 88, 0, 241, 0, 0, 174, 1051, 0, 95, 1230,
      0, 179, 0, 0, 192, 0, 0, 177, 256, 0, 193, 0, 0, 582, 0, 0, 185, 0, 0,
      482, 576, 0, 239, 1862, 0, 653, 0, 0, 622, 3670, 0, 205, 2156, 0, 228, 0,
      0, 167, 91, 0, 1329, 7736, 0, 3081, 0, 0, 1320, 651, 0, 83, 0, 0, 1166, 0,
      0, 690, 2188, 0, 674, 410, 0, 636, 353, 0, 313, 0, 0, 582, 210, 0, 1017,
      2034, 0, 2766, 3074, 0, 1362, 16178, 0, 426, 1086, 0, 1203, 4920, 0, 470,
      5839, 0, 300, 0, 0, 365, 1463, 0, 449, 1527, 0, 362, 1122, 0, 229, 608, 0,
      215, 811, 0, 231, 2960, 0, 204, 844, 0, 4195, 0, 0, 2202, 700, 0, 340,
      310, 0, 1179, 2287, 0, 84, 0, 0, 59, 6647, 0, 617, 2364, 0, 513, 9759, 0,
      442, 6304, 0, 356, 4976, 0, 324, 10512, 0, 200, 9794, 0, 77, 341, 0, 241,
      540, 0, 1227, 1290, 0, 907, 3045, 0, 532, 1275, 0, 749, 504, 0, 127, 119,
      0, 813, 153, 0, 435, 1638, 0, 209, 481, 0, 649, 2434, 0, 218, 753, 0,
      1619, 1286, 0, 887, 0, 0, 753, 113, 0, 1620, 3606, 0, 295, 313, 0, 345,
      22135, 0, 82, 0, 0, 4495, 2855, 0, 75, 0, 0, 942, 5252, 0, 672, 378, 0,
      630, 1860, 0, 137, 453, 0, 254, 429, 0, 829, 1145, 0, 838, 2143, 0, 2212,
      2717, 0, 403, 265, 0, 318, 1385, 0, 566, 3435, 0, 517, 2347, 0, 449, 3721,
      0, 74, 0, 0, 191, 0, 0, 374, 5488, 0, 1688, 4007, 0, 348, 2602, 0, 524,
      2014, 0, 1110, 4956, 0, 319, 286, 0, 600, 5072, 0, 75, 0, 0, 190, 0, 0,
      246, 2204, 0, 688, 1798, 0, 319, 1408, 0, 934, 4007, 0, 257, 1442, 0, 330,
      2685, 0, 431, 2038, 0, 415, 1298, 0, 654, 0, 0, 719, 3269, 0, 556, 1555,
      0, 376, 4797, 0, 1101, 2508, 0, 300, 5764, 0, 733, 9554, 0, 476, 2193, 0,
      472, 0, 0, 751, 0, 0, 506, 1623, 0, 720, 0, 0, 423, 688, 0,
    ],
  },
];

// Summaries of the next recorded tool call after each highlighted reasoning message.
const mindforgeEventSummaries = {
  1: {
    54: "Probe how working directory, environment, scope, and file timestamps affect the cache",
    102: "Check where BKT_TMPDIR places temporary files",
    153: "Probe duration parsing edge cases",
    186: "Compare usage errors with a clean environment",
    252: "Implement duration parsing in Go",
    288: "Implement the command-line parser",
    354: "Compare empty cache scopes in the reference and reimplementation",
    396: "Run Go’s static checks before the final cleanup",
  },
  2: {
    23: "Check which database and cryptography libraries are installed",
    64: "Write a Go fixture generator for testing vault files",
    87: "Build and inspect a sample database header",
    123: "Write a Python script to generate database test cases",
    150: "Probe the file chooser in a terminal session",
    195: "Test how the file chooser responds to typed input",
    216: "Implement the file chooser",
    255: "Verify that the rebuilt CLI handles a missing vault file",
  },
  6: {
    54: "Check how histogram bin count affects numeric precision",
    78: "Compare histogram formatting across small numeric ranges",
    147: "Probe logarithmic histogram bins",
    189: "Check how the plot groups samples when width does not divide evenly",
    258: "Probe timestamp formats for time histograms",
    324: "Update statistics formatting in the reimplementation",
    378: "Adjust histogram bar scaling",
    426: "Compare the rebuilt histogram with a saved 100,000-sample output",
  },
  7: {
    45: "Probe the reference CLI with freshly isolated config and cache directories",
    111: "Compare rendering when an example or a command appears first",
    138: "Inspect the exact output for a page with leading blank lines",
    168: "Probe unusual brace patterns in command examples",
    237: "Compare cache-update behavior and its terminal output",
    315: "Implement config, cache, and data path handling",
    369: "Implement rendering for split page examples",
    402: "Revise the page-listing logic",
  },
  8: {
    30: "Generate a test key and inspect the resulting signature format",
    81: "Inspect how a sample signature is encoded",
    111: "Check how a test key seed relates to the public key",
    189: "Inspect the encoding of a generated test key",
    234: "Compare the reference hash output for a test key",
    306: "Write a small test program for BLAKE2b output",
    351: "Implement BLAKE2b in Go",
    411: "Compare the CLI options and run a fresh signing check",
  },
  11: {
    51: "Check whether the Rust build tools are available",
    90: "Capture the JSON emitted when a watched file changes",
    159: "Probe how the CLI handles misspelled flags",
    189: "Build test cases for command-line suggestions",
    249: "Check which validation error takes precedence",
    327: "Probe invalid polling interval values",
    387: "Update recursive watching to store absolute paths",
    417: "Refine the file-watching implementation",
  },
  17: {
    38: "Probe how snippet names with dots are stored",
    62: "Check the default language for an extensionless snippet",
    119: "Test piped input with no command-line arguments",
    179: "Save two snippets for a multi-entry test",
    227: "Inspect the terminal error output when launched without arguments",
    290: "Check whether viewing help creates a config directory",
    356: "Revise the command handling in the Go reimplementation",
    368: "Test storing snippets with names that include subdirectories",
  },
  19: {
    36: "Inspect the terminal output for an invalid option",
    46: "Inspect the exact bytes emitted by the short help command",
    103: "Check for available curses libraries and C++ build tools",
    133: "Inspect terminal capabilities for color, cursor, and screen control",
    178: "Write small curses programs to compare terminal output",
    190: "Test another curses screen-control case",
    220: "Check the compiler’s date and time macro output",
    262: "Build a terminal test harness to compare the visual output",
  },
  22: {
    25: "Check how the file manager starts without an interactive terminal",
    83: "Capture the program in a pseudo-terminal",
    138: "Test how combinations of valid and invalid flags are handled",
    184: "Probe grouped short flags and invalid options",
    222: "Check whether version output takes precedence over other flags",
    291: "Inspect a saved reference terminal capture",
    333: "Implement terminal handling in Go",
    372: "Check the workspace and review changes to the build script",
  },
  32: {
    44: "Inspect which files are created when a command is added to history",
    93: "Check for a Rust toolchain and locally cached build dependencies",
    149: "Write a test script for the history dump command",
    185: "Prepare a history fixture for checking command statistics",
    254: "Implement the history CLI in Python",
    308: "Revise the Python reimplementation",
    365: "Inspect the schema of the history database",
    434: "Check statistics when the history contains only imported commands",
  },
};

function pickTracePeaks(events, messageCount, bandCount) {
  const peaks = new Map();
  for (const event of events) {
    const slot = (event.index * bandCount) / messageCount;
    const band = Math.floor(slot);
    // Favor substantial events near the middle of each band to space the peaks.
    const score = event.strength * (1 - 0.22 * Math.abs(slot - band - 0.5));
    if (!peaks.has(band) || score > peaks.get(band).score) {
      peaks.set(band, { event, score });
    }
  }
  return new Map([...peaks].map(([band, { event }]) => [event.index, band]));
}

function traceSpline(a, b, c, d, t) {
  return (
    b +
    0.5 *
      t *
      (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)))
  );
}

function createMindForgeTrace(particleCount) {
  const figure = document.querySelector("#mindforge-trace");
  const plot = figure?.querySelector(".trace-plot");
  if (!plot) return null;

  const trace =
    mindforgeTrajectories[
      Math.floor(Math.random() * mindforgeTrajectories.length)
    ];
  const tau = 2 * Math.PI;
  const core = [];
  const detail = [];
  let seed = trace.row;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const logScale = (length, cap) =>
    Math.min(1, Math.log1p(length) / Math.log1p(cap));
  const messageCount = trace.roles.length;
  const reasoning = new Map();
  const calls = new Map();
  const pending = [];
  let nextResponse = 0;

  for (let index = 0; index < messageCount; index++) {
    switch (trace.roles[index]) {
      case "a":
        reasoning.set(index, {
          index,
          strength: logScale(trace.lengths[index], 30000),
        });
        break;
      case "c": {
        const call = { index, response: null, strength: 0 };
        pending.push(call);
        calls.set(index, call);
        break;
      }
      case "r": {
        // Responses follow the order of recorded calls, including batched calls.
        const call = pending[nextResponse++];
        call.response = index;
        call.strength = logScale(trace.lengths[index], 11000);
        break;
      }
    }
  }

  const knots = pickTracePeaks(reasoning.values(), messageCount, 8);
  const events = new Map();
  const eventLayer = document.createElement("div");
  eventLayer.className = "trace-events";
  eventLayer.hidden = true;
  const orbits = pickTracePeaks(
    [...calls.values()].filter((call) => call.response !== null),
    messageCount,
    8,
  );
  const controlIndices = [
    ...new Set([0, ...knots.keys(), messageCount - 1]),
  ].sort((a, b) => a - b);
  let angle = -0.52 + trace.row * 0.19;
  const controls = controlIndices.map((index) => {
    const radius =
      0.43 + 0.22 * (reasoning.get(index)?.strength ?? 0) + 0.17 * random();
    const point = {
      index,
      x: radius * Math.cos(angle),
      z: radius * Math.sin(angle) * 0.88,
    };
    angle += 0.95 + 0.87 * random();
    return point;
  });
  let segment = 0;
  const spine = Array.from(trace.roles, (_, index) => {
    while (index > controls[segment + 1].index) segment++;
    const a = controls[Math.max(0, segment - 1)];
    const b = controls[segment];
    const c = controls[segment + 1];
    const d = controls[Math.min(controls.length - 1, segment + 2)];
    const t = (index - b.index) / (c.index - b.index);
    return [
      traceSpline(a.x, b.x, c.x, d.x, t),
      (index / (messageCount - 1) - 0.5) * 2.27,
      traceSpline(a.z, b.z, c.z, d.z, t),
    ];
  });

  for (let index = 0; index < messageCount; index++) {
    const [x, y, z] = spine[index];
    const knot = knots.has(index);
    const progress = index / (messageCount - 1);
    const number = index + 1;
    const event = knot ? mindforgeEventSummaries[trace.row]?.[number] : null;
    if (event) {
      const button = document.createElement("button");
      button.className = "trace-event";
      button.type = "button";
      button.setAttribute(
        "aria-label",
        `Assistant message ${number}. Next tool call: ${event}.`,
      );
      const tip = document.createElement("span");
      tip.className = "trace-tip";
      tip.setAttribute("aria-hidden", "true");
      const title = document.createElement("span");
      title.className = "trace-tip-title";
      title.textContent = `ASSISTANT · MESSAGE ${number}`;
      tip.append(title, `Next tool call: ${event}.`);
      button.append(tip);
      events.set(core.length, button);
      eventLayer.append(button);
    }
    // Every message has a point on the spine at both particle densities.
    core.push([
      x,
      y,
      z,
      knot ? 2.7 : 0.72 + random() * 0.72,
      knot ? 1 : 0.54 + random() * 0.44,
      knot ? 0 : 0.25,
      progress,
    ]);
    const reason = reasoning.get(index);
    if (reason) {
      const radius = knot
        ? 0.13 + 0.14 * reason.strength
        : 0.023 + 0.09 * reason.strength;
      const primary = knot ? 28 : 2;
      const count = primary + (knot ? 26 : 3 + Math.round(5 * reason.strength));
      for (let j = 0; j < count; j++) {
        const azimuth = random() * tau;
        const spread = random() ** (knot ? 0.93 : 1);
        const distance = radius * spread;
        const near = 1 - spread;
        (j < primary ? core : detail).push([
          x + Math.cos(azimuth) * distance,
          y + (random() - 0.5) * distance * 1.55,
          z + Math.sin(azimuth) * distance,
          0.48 + random() * (knot ? 1.22 : 0.59) * (0.45 + near),
          0.27 + random() * 0.32 + near * (knot ? 0.4 : 0.18),
          knot ? 0.72 - 0.66 * near : 0.77,
          knot ? progress : -1,
        ]);
      }
    }

    const call = calls.get(index);
    if (!call) continue;

    const [endX, endY, endZ] = spine[call.response ?? index];
    const band = orbits.get(index);
    const wide = band !== undefined;
    const strength = call.strength ** 3;
    const sweep = wide
      ? (band % 2) * Math.PI + 0.16 + (random() - 0.5) * 2.05
      : Math.atan2(z, x) + (random() < 0.5 ? -1 : 1) * (0.6 + random() * 1.5);
    const outwardX = Math.cos(sweep);
    const outwardZ = Math.sin(sweep);
    const outward = x * outwardX + z * outwardZ;
    const room =
      Math.sqrt(1.29 ** 2 - (x * x + z * z - outward * outward)) - outward;
    const reach = Math.min(
      room,
      wide ? 0.79 + 0.44 * strength : 0.055 + 0.26 * strength,
    );
    const rise = wide ? 0.13 + 0.09 * random() : 0.012 + 0.062 * strength;
    const twist = wide
      ? (band % 3 === 0 ? -1 : 1) * (0.13 + 0.19 * random())
      : 0.025;
    for (const [points, count] of [
      [core, wide ? 42 : 3],
      [detail, wide ? 31 : 6 + Math.round(10 * strength)],
    ]) {
      for (let j = 1; j <= count; j++) {
        const t = (j + (random() - 0.5) * 0.6) / (count + 1);
        // Trace each loop from the call back to the recorded response. A call
        // without a response ends in an open sweep.
        const orbit =
          call.response === null
            ? Math.sin((t * Math.PI) / 2)
            : (1 - Math.cos(tau * t)) / 2;
        const arc = Math.sin(tau * t);
        const jitter = wide ? 0.019 : 0.025;
        const px =
          x +
          (endX - x) * t +
          outwardX * reach * orbit -
          outwardZ * arc * twist +
          (random() - 0.5) * jitter;
        const pz =
          z +
          (endZ - z) * t +
          outwardZ * reach * orbit +
          outwardX * arc * twist +
          (random() - 0.5) * jitter;
        const fit = Math.min(1, 1.34 / Math.hypot(px, pz));
        points.push([
          px * fit,
          y + (endY - y) * t + arc * rise + (random() - 0.5) * jitter,
          pz * fit,
          wide ? 0.7 + random() * 0.83 : 0.38 + random() * 0.48,
          wide ? 0.49 + random() * 0.48 : 0.2 + random() * 0.32,
          wide ? 0.3 + 0.39 * Math.abs(2 * t - 1) : 0.87,
        ]);
      }
    }
  }

  // Shuffle detail across the full trajectory so the mobile subset is balanced.
  for (let i = detail.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [detail[i], detail[j]] = [detail[j], detail[i]];
  }
  const points = core.concat(detail);
  const shape = new Float32Array(particleCount * 3);
  const style = new Float32Array(particleCount * 3);
  const timeline = new Float32Array(particleCount).fill(-1);
  for (let i = 0; i < particleCount; i++) {
    const extra = i >= points.length;
    const point = extra
      ? detail[(i - points.length) % detail.length]
      : points[i];
    const [x, y, z, size, opacity, highlight, progress = -1] = point;
    if (extra) {
      // On shorter runs, use spare slots for faint dust near the existing paths.
      shape.set(
        [
          x + (random() - 0.5) * 0.045,
          y + (random() - 0.5) * 0.045,
          z + (random() - 0.5) * 0.045,
        ],
        i * 3,
      );
      style.set([size * 0.67, opacity * 0.48, 0.83], i * 3);
    } else {
      shape.set([x, y, z], i * 3);
      style.set([size, opacity, highlight], i * 3);
      timeline[i] = progress;
    }
  }

  const caption = figure.querySelector(".trace-source");
  caption.textContent = `MindForge ${trace.program} trajectory (row ${trace.row})`;
  caption.setAttribute(
    "aria-label",
    `MindForge ${trace.program} trajectory, dataset row ${trace.row}, on Hugging Face`,
  );
  plot.setAttribute(
    "aria-label",
    `A rotating particle trace of all ${messageCount} messages in the MindForge ${trace.program} trajectory, in order from top to bottom. Bright clusters mark long reasoning messages. Tool calls branch off and rejoin at their responses.`,
  );
  plot.hidden = false;
  plot.after(eventLayer);
  return { plot, shape, style, timeline, events, eventLayer };
}
