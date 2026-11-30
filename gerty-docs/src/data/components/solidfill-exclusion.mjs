// Data for the Solid Fill (Use Exclusion) page. Source of the page's tables (both languages); edit here, not in the page.
// Rows are required unless `optional: true` (then put the default in the description); `y` = [top%, height%] of the
// control on its tab screenshot (numbered markers). Drafted from the posts by scripts/extract-component.mjs.
export const groups = [
  [
    {
      "label": "Pattern",
      "img": "solidfill-exclusion_tab1.png",
      "rows": [
        {
          "name": "Pattern",
          "type": "Dropdown",
          "ko": "채움 경로의 생성 방식을 고른다.<br> • Linear: 평행선 패턴. Type 의 각도 집합을 레이어마다 순환하며 Rotation, Phase Shift, Alt Connect, Raster 가 적용된다.<br> • Concentric: 외곽 안쪽 경계를 선 간격(스킨 = Layer Width, 스파스 = Layer Width ÷ Infill Density)으로 반복 오프셋한 동심 링. 각도와 무관하며 Path Order 가 적용된다. Path Order 와 Seam 탭의 Seam 관련 설정이 나타나고 Linear 전용 설정은 숨겨진다.<br>스킨/스파스 구분, Fill Gap, Wipe Dist, 틸팅은 두 방식에 공통이다. 기본값은 Linear.",
          "en": "How infill paths are generated. Linear: parallel lines — cycles the Type angle set per layer; Rotation, Phase Shift, Alt Connect and Raster apply. Concentric: rings offset inward from the inner shell boundary at the line spacing (skin = Layer Width, sparse = Layer Width ÷ Density) — angle-free; Path Order applies. Skin/sparse split, Fill Gap, Wipe Dist and tilting are shared.",
          "y": [
            17.3,
            10.6
          ]
        },
        {
          "name": "Type",
          "type": "Dropdown",
          "ko": "Linear 패턴의 각도 집합(스킨·스파스 공통)이다. 레이어마다 순서대로 순환하며 Rotation 이 더해진다.<br> • Lines: 0°<br> • Grid: −45° / +45°<br> • Triangles: −60° / 0° / +60°<br> • Custom: Pattern Angles 입력의 목록<br>기본값은 Grid. <strong>Pattern</strong> 이 Concentric 이면 숨겨진다.",
          "en": "Angle set of the Linear pattern (shared by skin and sparse). Cycled per layer in order, with Rotation added. Lines: 0°. Grid: −45°/+45°. Triangles: −60°/0°/+60°. Custom: the Pattern Angles input list.",
          "y": [
            30.7,
            10.6
          ]
        },
        {
          "name": "Rotation(°)",
          "type": "Number",
          "ko": "채움 패턴에 적용할 회전 각도 (°)이며, Type 의 각도에 더해진다. 기본값은 0 (범위 −90~90). <strong>Pattern</strong> 이 Concentric 이면 숨겨진다.",
          "en": "Rotation angle applied to the fill pattern.",
          "y": [
            44.2,
            10.6
          ]
        },
        {
          "name": "Phase Shift",
          "type": "Number",
          "ko": "같은 각도가 다시 오는 레이어마다 채움 선을 선 간격의 이 비율만큼 옆으로 민다 (0~1). 0.5 는 아래 레이어 선 사이의 한가운데, 0 은 이동 없음이다. Phase Pattern 입력을 연결하면 무시된다. 기본값은 0. <strong>Pattern</strong> 이 Concentric 이면 숨겨진다.",
          "en": "Shifts the fill lines sideways by this fraction of the line spacing each time the same angle recurs (0–1). 0.5 = midway between the lines below. 0 = no shift.",
          "y": [
            57.6,
            10.6
          ]
        },
        {
          "name": "Alt Connect",
          "type": "Toggle",
          "ko": "켜면 같은 각도가 다시 오는 레이어마다 지그재그 연결 호가 반대쪽 경계로 번갈아 옮겨 간다. 끄면 항상 같은 쪽에서 연결한다. 기본값은 OFF. <strong>Pattern</strong> 이 Concentric 이면 숨겨진다.",
          "en": "When on, the zigzag connection arcs alternate to the opposite boundary side each time the same angle recurs. Off = always the same side.",
          "y": [
            71,
            10.6
          ]
        },
        {
          "name": "Raster",
          "type": "Toggle",
          "ko": "켜면 지그재그에서 외곽을 따라가는 연결 구간을 빼고 각 사선을 독립된 경로로 만든다. 사선의 위치·방향·순서는 지그재그와 같다(인접 사선은 반대 방향). 기본값은 OFF. <strong>Pattern</strong> 이 Concentric 이면 숨겨진다.",
          "en": "When on, drops the boundary-following connectors of the zigzag so each diagonal line becomes a separate path. Line positions, directions and order match the zigzag (adjacent lines run opposite).",
          "y": [
            84.5,
            10.6
          ]
        }
      ]
    },
    {
      "label": "Infill",
      "img": "solidfill-exclusion_tab2.png",
      "rows": [
        {
          "name": "Top Layers",
          "type": "Integer",
          "ko": "파트 상단에 생성할 솔리드(스킨) 레이어 수이다. 기본값은 0 (범위 0~5).",
          "en": "Number of solid layers to generate at the top of the part.",
          "y": [
            23.7,
            14.5
          ]
        },
        {
          "name": "Bottom Layers",
          "type": "Integer",
          "ko": "파트 하단에 생성할 솔리드(스킨) 레이어 수이다. 기본값은 0 (범위 0~5).",
          "en": "Number of solid layers to generate at the bottom of the part.",
          "y": [
            42,
            14.5
          ]
        },
        {
          "name": "Fill Gap",
          "type": "Number",
          "ko": "외곽과 채움 사이, 그리고 스킨(위·아래 노출면)과 스파스(내부) 채움 사이의 간격 (mm)이다. 기본값은 2.5.",
          "en": "Spacing (mm) between the shell and the infill, and between the skin (exposed top/bottom) and sparse (interior) fill.",
          "y": [
            60.4,
            14.5
          ]
        },
        {
          "name": "Infill Density",
          "type": "Number",
          "ko": "스파스(내부) 채움 밀도 (0~1, 0%~100%)이다. 선/링 간격은 Layer Width ÷ Infill Density 이며, 스킨은 항상 Layer Width 간격이다. 기본값은 0.5.",
          "en": "Sparse (interior) infill density (0–1, 0%–100%). Line/ring spacing = Layer Width ÷ Density. Skin is always at Layer Width spacing.",
          "y": [
            78.7,
            14.5
          ]
        }
      ]
    }
  ],
  [
    {
      "label": "Tilt",
      "img": "solidfill-exclusion_tab3.png",
      "rows": [
        {
          "name": "Excl Relative",
          "type": "Toggle",
          "ko": "제외면 옆의 채움 타겟을 제외면 반대쪽으로 기울이는 방식을 정한다.<br> • OFF (Absolute): <strong>Excl Tilt(°)</strong> 각도만큼 기울인다(제외면의 기울기와 무관).<br> • ON (Relative): Z축과 제외면 법선 사이 각도 × <strong>Excl Tilt Weight</strong> 만큼 기울인다(수직벽이면 90°).<br><strong>Exclusion</strong> 입력이 연결되면 두 방식 모두 그 법선으로 방향을(Relative 는 각도도) 정하고, 연결하지 않으면 Shell Profile 의 2D 제외 영역을 쓴다. 기본값은 OFF.",
          "en": "How infill targets next to the exclusion face tilt away from it.<br> • Off (Absolute): by <strong>Excl Tilt(°)</strong> degrees, regardless of the face slope.<br> • On (Relative): by the angle between Z and the face normal × <strong>Excl Tilt Weight</strong> (90° for a vertical wall).<br>With the <strong>Exclusion</strong> input connected, both take their direction (Relative also the angle) from its normals; without it, the Shell Profile's 2D exclusion region is used. Default: Off.",
          "y": [
            25.1,
            14.2
          ]
        },
        {
          "name": "Excl Tilt(°)",
          "type": "Number",
          "ko": "Absolute 방식에서 제외면에 닿는 타겟의 기울기 각도(°)이다. <strong>Tilt Ramp</strong> 거리에서 0 까지 선형으로 줄어들며, 0 이면 끈다. 기본값은 0 (범위 0 ~ 45).",
          "en": "Absolute mode: tilt angle (°) of targets touching the exclusion face, ramping linearly to 0 at the <strong>Tilt Ramp</strong> distance. 0 turns it off. Default: 0 (range 0 to 45).",
          "y": [
            43.1,
            14.2
          ]
        },
        {
          "name": "Wall Tilt Weight",
          "type": "Number",
          "ko": "모델 벽의 기울기(오버행)를 따라 벽 근처 채움 타겟을 기울이는 비율 (0~1)이며, 셸 틸팅과 같은 기준이다. 수직 벽에서는 기울지 않으며, 0 이면 끈다. Model 입력이 필요하고, Tilt Ramp 거리에서 0 까지 선형으로 줄어든다. Use Exclusion 의 Subtract 모드에서는 제외체의 옆면도 벽으로 본다. 기본값은 0.",
          "en": "Fraction (0–1) to tilt infill targets near the model wall along its slope (same basis as shell tilting); vertical walls give 0, 0 = off. Needs the Model input. With Exclusion in Subtract mode the exclusion side faces count as walls too (Clip faces are handled by Excl Tilt). Fades to 0 at the Tilt Ramp distance.",
          "y": [
            61.1,
            14.2
          ]
        },
        {
          "name": "Tilt Ramp",
          "type": "Number",
          "ko": "틸팅이 미치는 거리 (mm)이며, 셸의 Edge Tilt Ramp 와 같은 뜻이다. 벽(또는 제외면)에서 이 거리까지 기울기가 0 으로 줄고, 그 경계에 타겟이 추가된다. 0 이면 타겟을 추가하지 않고 벽에 붙은 기존 타겟만 전량 기울인다. 기본값은 10.",
          "en": "Reach (mm) of tilting, same meaning as the shell Edge Tilt Ramp — the tilt fades to 0 at this distance from the exclusion face / wall, with a target added at that boundary. 0 = no ramp: no targets added, only existing targets touching the face / wall get the full tilt.",
          "y": [
            79.1,
            14.2
          ]
        }
      ]
    },
    {
      "label": "Seam",
      "img": "solidfill-exclusion_tab4.png",
      "rows": [
        {
          "name": "Wipe Dist",
          "type": "Number",
          "ko": "각 채움 경로의 압출이 끝난 뒤 압출 없이 이동하는 와이핑 거리 (mm)이다. Linear 는 외곽 안쪽 경계를 따라, Concentric 은 자기 링을 따라 계속 이동한다. 0 이면 와이핑하지 않는다. 음수는 Concentric(닫힌 링)에서만 끝에서 그 길이만큼 못 미치게 끝내며(셸과 같은 규칙), Linear 에는 영향이 없다. 기본값은 0.",
          "en": "Non-extruding wipe distance (mm) after each infill path ends — Linear follows the inner shell boundary, Concentric keeps following its own ring. 0 = no wipe. Negative = Concentric (closed rings) only: stops that much short of closing, as in the shell; no effect on Linear.",
          "y": [
            54.6,
            30.9
          ]
        }
      ]
    }
  ]
];

export const inputs = [
  {
    "name": "Shell Profile",
    "type": "Shell Profile",
    "ko": "외곽 적층 경로의 기준 프로파일 정보이다. Solid Shell 의 Shell Profile 출력을 연결한다.",
    "en": "Reference profile information of the shell deposition toolpaths."
  },
  {
    "name": "Pattern Angles",
    "type": "Number",
    "optional": true,
    "ko": "Pattern 이 Linear 이고 Type 이 Custom 일 때 레이어마다 순환 적용할 각도 목록 (°)이다. Rotation 값이 더해진다. 연결하지 않으면 0° 를 사용한다.",
    "en": "Angle list (°) cycled per layer when Pattern is Linear and Type is Custom. Rotation is added. Empty = 0°."
  },
  {
    "name": "Phase Pattern",
    "type": "Number",
    "optional": true,
    "ko": "레이어별 채움 패턴 위상 리스트 (0~1)이다. 항목 하나가 레이어 하나에 대응하며, 리스트가 끝나면 처음부터 순환한다. 0.5 는 선 간격의 반 칸 이동, 1 은 연결 쪽 반전이다. 연결하면 Phase Shift 설정은 무시된다.",
    "en": "Per-layer phase list (0–1, one item per layer, cycled). 0.5 = half-spacing shift, 1 = connection side flipped. When connected, the Phase Shift slider is ignored."
  },
  {
    "name": "Model",
    "type": "Geometry",
    "optional": true,
    "ko": "Wall Tilt Weight 가 벽 기울기를 읽을 슬라이싱 대상 형상(Brep 또는 Mesh)이다. 연결하지 않으면 Wall Tilt Weight 가 무시된다.",
    "en": "Sliced model (Brep/Mesh) whose wall slope drives Wall Tilt Weight. Empty = Wall Tilt Weight ignored."
  },
  {
    "name": "Exclusion",
    "type": "Geometry",
    "optional": true,
    "ko": "제외면의 법선을 읽을 제외 객체(Brep/Mesh)이다. Solid Shell 의 <strong>Exclusion</strong> 에 연결한 것과 같은 객체를 연결한다. 연결하면 Absolute 는 방향을, Relative 는 방향과 각도를 이 법선으로 정해 매끈하게 기울인다. 연결하지 않으면 Shell Profile 의 2D 제외 영역을 쓴다(Absolute 는 단면 변의 법선, Relative 는 수직벽으로 가정).",
    "en": "Exclusion objects (Brep/Mesh) whose surface normals are read: the same objects connected to Solid Shell's <strong>Exclusion</strong>. When connected, Absolute takes its direction and Relative its direction and angle from these normals (smooth). When not connected, the Shell Profile's 2D exclusion region is used (Absolute: section edge normal; Relative: a vertical wall is assumed)."
  }
];

export const main = "solidfill-exclusion_main.png";

export const outputs = [
  {
    "name": "Infill ToolPaths",
    "type": "Deposition ToolPaths",
    "ko": "생성된 채움 적층 경로 데이터이다. Deposition Builder 또는 WAAM Builder 에 연결한다.",
    "en": "Generated Deposition toolpath data"
  },
  {
    "name": "Infill Pattern",
    "type": "Curve",
    "ko": "생성된 채움 적층 경로를 잇는 폴리라인 패턴이다.",
    "en": "Polylines representing the deposition toolpaths generated"
  }
];

// Settings that bring up more controls, inputs or outputs (layout B: one collapsed line each, nested as a tree).
// Built by _source/qa/gerty-2026-crops/rebuild_reveals.mjs; text for new rows in reveal-text.mjs.
export const reveals = [
  {
    "id": "1",
    "control": "Pattern",
    "tab": "Pattern",
    "value": "Concentric",
    "from": "Linear",
    "by": "dropdown",
    "inputsRemoved": [
      "Pattern Angles",
      "Phase Pattern"
    ],
    "hidden": [
      "Type",
      "Phase Shift",
      "Rotation(°)",
      "Alt Connect",
      "Raster"
    ],
    "tabs": [
      {
        "label": "Pattern",
        "img": "solidfill-exclusion_r1_1.png",
        "rows": [
          {
            "name": "Path Order",
            "type": "Dropdown",
            "ko": "Concentric 패턴에서 한 레이어 안의 동심 링을 적층하는 순서이다.<br> • Outer-Inner: 바깥 링부터 안쪽으로.<br> • Inner-Outer: 안쪽 링부터 바깥으로.<br> • Alternating: 레이어마다 두 순서를 번갈아 쓴다(짝수 층 Outer-Inner, 홀수 층 Inner-Outer). 열 집중을 분산할 때 쓴다.<br>기본값은 Outer-Inner.",
            "en": "Order of the concentric rings within a layer.<br> • Outer-Inner: from the outermost ring inward.<br> • Inner-Outer: from the innermost ring outward.<br> • Alternating: swaps the two every layer (even layers Outer-Inner, odd layers Inner-Outer) to spread heat.<br>Default: Outer-Inner.",
            "y": [
              66.4,
              22.9
            ]
          }
        ]
      },
      {
        "label": "Seam",
        "img": "solidfill-exclusion_r1_2.png",
        "rows": [
          {
            "name": "Seam",
            "type": "Dropdown",
            "ko": "Concentric 링의 시작점(Seam) 배치 방식이다.<br> • Aligned: 링의 Seam 을 한 줄로 맞춘 뒤(가장 바깥 링은 층 평면 원점에 가장 가까운 꼭짓점, 안쪽 링은 바로 바깥 링의 Seam 에 가장 가까운 점) <strong>Seam Spread</strong> · <strong>Ring Spread</strong> · <strong>Seam Offset</strong> 만큼 둘레를 따라 민다. 규칙적인 분산(WAAM)에 쓴다.<br> • Nearest: 첫 링만 Aligned 규칙을 따르고, 이후 링은 직전 경로가 끝난 점(와이프 포함)에 가장 가까운 점에서 시작한다. 링 사이 이동이 가장 짧다(폴리머).<br>기본값은 Aligned.",
            "en": "Seam (start point) placement of the concentric rings.<br> • Aligned: lines the ring seams up (outermost ring at the vertex nearest the layer plane origin, inner rings at the point nearest the seam of the ring just outside), then shifts them along the perimeter by <strong>Seam Spread</strong>, <strong>Ring Spread</strong> and <strong>Seam Offset</strong>. For a regular spread (WAAM).<br> • Nearest: only the first ring follows the Aligned rule; each later ring starts at the point nearest where the previous path ended (wipe included). Shortest travel between rings (polymer).<br>Default: Aligned.",
            "y": [
              36.5,
              12
            ]
          },
          {
            "name": "Seam Spread",
            "type": "Integer",
            "ko": "레이어마다 Seam 을 둘레의 1/N 씩 밀어 N 레이어 주기로 분산한다(Solid Shell 의 Seam Spread 와 같은 규칙). 예를 들어 N = 4 이면 0, 1/4, 1/2, 3/4, 0 … 이고, N = 2 이면 레이어마다 정반대편이다. 1 이면 끈다. 기본값은 1 (범위 1 ~ 10).",
            "en": "Shifts the seam by 1/N of the perimeter every layer, repeating every N layers (the same rule as Solid Shell's Seam Spread). N = 4 gives 0, 1/4, 1/2, 3/4, 0 …; N = 2 puts it on the opposite side every layer. 1 turns it off. Default: 1 (range 1 to 10).",
            "y": [
              51.8,
              12
            ]
          },
          {
            "name": "Ring Spread",
            "type": "Integer",
            "ko": "Aligned 일 때, 한 레이어 안에서 바깥부터 k 번째 링의 Seam 을 둘레의 (k mod M)/M 만큼 민다. 예를 들어 M = 6 이면 링마다 1/6 씩 여섯 방향으로 돌고 일곱 번째 링에서 처음 방향으로 돌아온다. <strong>Path Order</strong> 와는 무관하다. 1 이면 끈다. 기본값은 1 (범위 1 ~ 12).",
            "en": "With Aligned: within a layer, shifts the seam of the k-th ring from the outside by (k mod M)/M of its perimeter. M = 6 gives six directions 1/6 apart, back to the first at the seventh ring. Independent of <strong>Path Order</strong>. 1 turns it off. Default: 1 (range 1 to 12).",
            "y": [
              67.1,
              12
            ]
          },
          {
            "name": "Seam Offset",
            "type": "Number",
            "ko": "모든 레이어와 링의 Seam 을 둘레의 이 비율만큼 한꺼번에 옮긴다(0 ~ 1). Spread 로 정한 상대 배치는 그대로 유지된다. 기본값은 0.",
            "en": "Moves every layer's and ring's seam by this fraction of the perimeter (0 to 1), keeping the relative placement set by the Spreads. Default: 0.",
            "y": [
              82.3,
              12
            ]
          }
        ]
      }
    ],
    "children": [
      {
        "id": "1-1",
        "control": "Seam",
        "tab": "Seam",
        "value": "Nearest",
        "from": "Aligned",
        "by": "dropdown",
        "hidden": [
          "Ring Spread"
        ],
        "tabs": [],
        "children": []
      }
    ]
  },
  {
    "id": "2",
    "control": "Excl Relative",
    "tab": "Tilt",
    "value": "On",
    "from": "Off",
    "by": "switch",
    "hidden": [
      "Excl Tilt(°)"
    ],
    "tabs": [
      {
        "label": "Tilt",
        "img": "solidfill-exclusion_r2_3.png",
        "rows": [
          {
            "name": "Excl Tilt Weight",
            "type": "Number",
            "ko": "Relative 방식에서 제외면 법선 쪽으로 기울이는 비율이다(0 ~ 1). 0.3 이면 수직벽에서 27° 기운다. <strong>Tilt Ramp</strong> 거리에서 0 까지 선형으로 줄어들며, 0 이면 끈다. 기본값은 0.",
            "en": "Relative mode: fraction of the way toward the exclusion face normal (0 to 1); 0.3 gives 27° at a vertical wall. Fades linearly to 0 at the <strong>Tilt Ramp</strong> distance; 0 turns it off. Default: 0.",
            "y": [
              43.1,
              14.2
            ]
          }
        ]
      }
    ],
    "children": []
  }
];
