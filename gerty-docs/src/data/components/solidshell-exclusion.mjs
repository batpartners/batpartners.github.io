// Data for the Solid Shell (Use Exclusion) page. Source of the page's tables (both languages); edit here, not in the page.
// Rows are required unless `optional: true` (then put the default in the description); `y` = [top%, height%] of the
// control on its tab screenshot (numbered markers). Drafted from the posts by scripts/extract-component.mjs.
export const groups = [
  [
    {
      "label": "Slicing",
      "img": "solidshell-exclusion_tab1.png",
      "rows": [
        {
          "name": "Layer Height",
          "type": "Number",
          "ko": "단일 적층 레이어의 높이(층 두께, mm)이다. 기본값은 10.",
          "en": "Height (layer thickness, mm) of a single deposition layer.",
          "y": [
            17.3,
            10.6
          ]
        },
        {
          "name": "First Layer Height",
          "type": "Number",
          "ko": "빌드 플레이트에 접하는 첫 번째 적층 레이어의 높이 (mm)이다. 기본값은 0.5.",
          "en": "Height (mm) of the first deposition layer on the build plate.",
          "y": [
            30.7,
            10.6
          ]
        },
        {
          "name": "Tolerance",
          "type": "Number",
          "ko": "경로를 근사할 때의 허용 오차이다. Section Proxy 메시도 이 값을 기준으로 만든다. 기본값은 0.25.",
          "en": "Approximation tolerance for the path.",
          "y": [
            44.2,
            10.6
          ]
        },
        {
          "name": "Max Edge",
          "type": "Number",
          "ko": "경로 세그먼트의 최대 길이 (mm)이다. 기본값은 150 (범위 50~150).",
          "en": "Maximum allowed segment length (mm)",
          "y": [
            57.6,
            10.6
          ]
        },
        {
          "name": "Section Proxy",
          "type": "Toggle",
          "ko": "Brep 입력의 레이어 단면을 Tolerance 로 만든 프록시 메시에서 구한다(편차 ≤ Tolerance × 0.5).<br> • ON: 평면 슬라이싱이 10배 이상 빠르다. 틸팅과 AntiOverhang 계산에는 원본 Brep 을 사용한다.<br> • OFF: Brep 과 평면을 직접 교차한다(정확하지만 느림). 결과가 의심되면 OFF 로 바꿔 비교한다.<br>Mesh 입력에는 영향이 없다. 기본값은 ON.",
          "en": "Sections a Brep input with a proxy mesh built from Tolerance (deviation ≤ Tolerance×0.5). ON (default) is 10x+ faster for planar slicing; tilting and anti-overhang still use the original Brep. OFF = exact Brep-plane intersection (slow). No effect on Mesh input.",
          "y": [
            71,
            10.6
          ]
        },
        {
          "name": "Proxy Mesh Edge",
          "type": "Integer",
          "ko": "Section Proxy 메시의 최대 삼각형 변 길이를 Layer Height × 이 값으로 정한다. 1 이 가장 안전한 값이며, 모델의 가장 좁은 피처가 Layer Height × 이 값보다 넓을 때만 올린다. 너무 크면 단면에 섬(독립 루프)이 생긴다. Brep 입력에서 Section Proxy 가 ON 일 때만 적용된다. 기본값은 5.",
          "en": "Max triangle edge of the Section Proxy mesh = Layer Height × this value; 1 (default) is the safe line. Raise it only when the model's narrowest feature is wider than Layer Height × value — too large and islands appear in sections. Brep input with Section Proxy ON only.",
          "y": [
            84.5,
            10.6
          ]
        }
      ]
    },
    {
      "label": "Shell",
      "img": "solidshell-exclusion_tab2.png",
      "rows": [
        {
          "name": "Shell Type",
          "type": "Dropdown",
          "ko": "외곽 경로(Shell)의 생성 방식을 고른다.<br> • Contour: 외곽선을 따라 링 형태의 외곽 경로를 만든다.<br> • Zigzag: Shell Thickness 폭의 밴드 안에서 두 레일 사이를 스트럿으로 오가는 위빙 경로를 만든다. Zigzag · Relief 탭과 관련 설정, 컴포넌트의 Phase Pattern 입력이 나타나고 Setback 과 Outline Shells 는 숨겨진다.<br>기본값은 Contour.",
          "en": "Select the method for generating shell paths.",
          "y": [
            20,
            12.2
          ]
        },
        {
          "name": "Layer Width",
          "type": "Number",
          "ko": "단일 적층 경로의 폭(비드 폭, mm)이다. 기본값은 5.",
          "en": "Width (bead width, mm) of a single deposition toolpath.",
          "y": [
            35.5,
            12.2
          ]
        },
        {
          "name": "Setback",
          "type": "Number",
          "ko": "입력 형상 경계에서 외곽 경로까지의 안쪽 또는 바깥쪽 이격(오프셋) 거리 (mm)이다. 기본값은 0 (범위 −5~5). <strong>Shell Type</strong> 이 Zigzag 이면 숨겨진다.",
          "en": "Inward or outward offset distance (mm) of the outer path from the model boundary.",
          "y": [
            51,
            12.2
          ]
        },
        {
          "name": "Outline Shells",
          "type": "Integer",
          "ko": "입력 형상의 외곽선을 따라 생성할 외곽 경로(Shell)의 개수이다. 기본값은 1 (범위 1~5). <strong>Shell Type</strong> 이 Zigzag 이면 숨겨진다.",
          "en": "Number of shell paths to generate along the outer boundary of the input geometry.",
          "y": [
            66.5,
            12.2
          ]
        },
        {
          "name": "Path Order",
          "type": "Dropdown",
          "ko": "Outline Shells 가 2 이상일 때 한 레이어 안에서 외곽 링을 적층하는 순서이다.<br> • Outer-Inner: 바깥 링부터 안쪽으로.<br> • Inner-Outer: 안쪽 링부터 바깥으로.<br> • Alternating: 레이어마다 두 순서를 번갈아 적용한다(짝수 층 Outer-Inner, 홀수 층 Inner-Outer). 열 집중을 분산할 때 쓴다.<br>기본값은 Outer-Inner. Outline Shells 가 1 이면 영향이 없다. Zigzag 에서는 위빙 밴드(Mid)와 경계 패스(Inner/Outer)의 구성을 정한다(예: Mid Weaving Only).",
          "en": "Deposition order of the shell rings within a layer when Shell Count ≥ 2. Outer-Inner starts at the outermost ring, Inner-Outer at the innermost, and Alternating swaps the order every layer (even layers Outer-Inner, odd layers Inner-Outer) to spread heat. No effect with Shell Count 1.",
          "y": [
            82,
            12.2
          ]
        }
      ]
    }
  ],
  [
    {
      "label": "Exclusion",
      "img": "solidshell-exclusion_tab3.png",
      "rows": [
        {
          "name": "Exclusion Mode",
          "type": "Dropdown",
          "ko": "<strong>Exclusion</strong> 입력(제외체)과 겹치는 부분을 빼는 방식을 고른다.<br> • Subtract: 단면에서 제외 영역을 뺀 뒤 셸을 만든다. 제외면을 따라 벽이 생기며 Contour · Zigzag 모두 쓸 수 있다.<br> • Clip: 셸을 만든 뒤 제외 영역 안의 구간만 잘라낸다. 제외면에 벽이 없고 경로가 끊긴(열린) 형태가 되며, 기판 위에 적층할 때 쓴다. Contour 전용이다(Zigzag 에서는 경고 후 Subtract 로 처리).<br>기본값은 Subtract.",
          "en": "How the overlap with the <strong>Exclusion</strong> bodies is removed.<br> • Subtract: the exclusion region is removed from the section before shelling, so a wall follows the exclusion face. Works with Contour and Zigzag.<br> • Clip: shells first, then cuts away the parts inside the exclusion region: no wall on the face, open paths. For building on a substrate. Contour only (Zigzag falls back to Subtract with a warning).<br>Default: Subtract.",
          "y": [
            39.3,
            22.2
          ]
        },
        {
          "name": "Exclusion Clearance",
          "type": "Number",
          "ko": "제외 영역을 이 거리(mm)만큼 부풀린 뒤 뺀다. 0 이면 제외체 표면에 정확히 닿고, 양수면 경로가 그만큼 더 떨어지며(예: 비드 폭의 절반), 음수면 파고든다. 기본값은 0 (범위 -5 ~ 5).",
          "en": "Inflates the exclusion region by this distance (mm) before removing it. 0 touches the body exactly; a positive value keeps the paths that much further away (e.g. half a bead width); a negative value lets them dig in. Default: 0 (range -5 to 5).",
          "y": [
            67.4,
            22.2
          ]
        }
      ]
    }
  ],
  [
    {
      "label": "Partition",
      "img": "solidshell-exclusion_tab4.png",
      "rows": [
        {
          "name": "Part Count",
          "type": "Integer",
          "ko": "모델을 높이 방향으로 N등분해 부분 슬라이싱할 때의 파트 수이다.<br> • 1: 모델 전체를 슬라이싱한다.<br> • N: 모델을 N등분하고 Part Number 로 고른 파트만 슬라이싱한다.<br>기본값은 5 (범위 1~10).",
          "en": "Number of equal parts the model is divided into for segmented slicing; 1 slices the whole model.",
          "y": [
            39.3,
            22.2
          ]
        },
        {
          "name": "Part Number",
          "type": "Integer",
          "ko": "N등분된 파트 중 이번에 슬라이싱할 파트 번호 (1~N)이다. 기본값은 1.",
          "en": "Which of the N parts to slice this time (1 to N).",
          "y": [
            67.4,
            22.2
          ]
        }
      ]
    },
    {
      "label": "Tilt",
      "img": "solidshell-exclusion_tab5.png",
      "rows": [
        {
          "name": "Tilt Weight",
          "type": "Number",
          "ko": "오버행 형상에서 타겟 Z축을 표면 기울기(오버행) 방향으로 기울이는 가중치이다. 토치·익스트루더를 형상 기울기에 맞춰 정렬할 때 쓴다.<br> • 0.0: Reference Plane Z축과 일치한다.<br> • 1.0: 표면 접선 방향으로 최대로 기울인다.<br>기본값은 0.",
          "en": "Weight for tilting the target Z axis toward the surface slope (overhang) direction. Used to align the torch or extruder with the geometry's slope.\n• 0.0:  aligned with the Reference Plane Z axis\n• 1.0: fully tilted along the surface tangent.",
          "y": [
            25.1,
            14.2
          ]
        },
        {
          "name": "Edge Tilt Weight",
          "type": "Number",
          "ko": "엣지가 있는 형상에서 타겟을 엣지의 접선(Tangent) 방향으로 기울이는 가중치이다. 엣지 커브는 Edges 입력으로 지정한다.<br> • 0.0: Reference Plane Z축과 일치한다.<br> • 1.0: 엣지 접선 방향으로 최대로 기울인다.<br>기본값은 0.",
          "en": "Weight for tilting targets along the edge tangent on geometries with sharp edges. Edge curves come from the component's Edges input. 0.0 = aligned with the Reference Plane Z axis; 1.0 = fully tilted along the edge tangent.",
          "y": [
            43.1,
            14.2
          ]
        },
        {
          "name": "Edge Tilt Ramp",
          "type": "Number",
          "ko": "엣지에서 Edge Tilt 를 적용하는 램프 거리 (mm)이다. 엣지 전후 이 거리 안에서 기울임을 점진적으로 적용·해제해, 엣지 접선 방향이 급하게 바뀔 때의 경로 움직임을 완화한다. 기본값은 50.",
          "en": "Distance (mm) over which the edge tilt blends with the normal tilt — applied and released gradually within this distance from the edge, smoothing motion where the edge tangent changes abruptly.",
          "y": [
            61.1,
            14.2
          ]
        },
        {
          "name": "Incremental Steps",
          "type": "Integer",
          "ko": "설정한 Tilt Weight 까지 점진적으로 도달하는 레이어 수(N)이다. 빌드 플레이트 근처 초기 레이어부터 단계적으로 기울여, 급격한 기울임으로 인한 충돌과 과도한 로봇 움직임을 막는다.<br> • 예: Tilt Weight 1, Steps 10 → 레이어1 = 0, 레이어2 = 0.1, …, 레이어11 = 1.0<br>기본값은 1.",
          "en": "Number of layers (N) to gradually reach the configured Tilting Weight. Applies tilting step-by-step starting from initial layers near the build plate to prevent collisions and excessive robot motion caused by abrupt initial tilting.",
          "y": [
            79.1,
            14.2
          ]
        }
      ]
    },
    {
      "label": "Seam",
      "img": "solidshell-exclusion_tab6.png",
      "rows": [
        {
          "name": "Wipe Distance",
          "type": "Number",
          "ko": "노즐 와이핑 거리 (mm)이다.<br> • 양수(+): 닫힌 경로는 한 바퀴를 완주한 뒤 시작점부터 이 거리만큼 겹쳐 진행하고, 열린 경로는 끝에서 이 거리만큼 되짚는다.<br> • 음수(−): 닫힌 경로는 종점 이 거리 앞에서 일찍 끝내고, 열린 경로에서는 무시된다.<br>경로 길이를 넘는 값은 경로 길이로 제한된다. Full Lap Wipe 가 ON 이면 무시된다. Zigzag 에서는 위빙 밴드(Mid)에만 적용되고, 경계 패스는 Boundary Wipe Dist 를 쓴다. 기본값은 0.",
          "en": "Nozzle wipe distance (mm). Positive: closed = overlap past the start after a full loop, open = retrace back from the end; negative: closed = end early, open = ignored. Values beyond the path length are clamped. Ignored while Full Lap Wipe is on. In Zigzag mode it affects only the weaving band (Mid) — boundary passes use Boundary Wipe Dist.",
          "y": [
            25.1,
            14.2
          ]
        },
        {
          "name": "Full Lap Wipe",
          "type": "Toggle",
          "ko": "켜면 Wipe Distance(와 Boundary Wipe Dist) 값을 무시하고 현재 경로를 한 번 더 그린다. 닫힌 경로는 정확히 한 바퀴 더, 열린 경로는 끝에서 시작점 직전까지 전체를 되짚는다. 되짚는 구간은 압출하지 않는다(E-Wipe). 레이어마다 경로 길이가 달라 거리 값으로 맞출 수 없을 때 쓴다. 기본값은 OFF.",
          "en": "ON ignores Wipe Distance (and Boundary Wipe Dist) and **redraws the current path once more**: closed = exactly one more lap, open = retrace from the end back to just before the start. The wipe stretch deposits nothing (E-Wipe). For whole-path overdraw that a distance value cannot match layer to layer.",
          "y": [
            43.1,
            14.2
          ]
        },
        {
          "name": "Seam Spread",
          "type": "Integer",
          "ko": "Seam 이 한 위치에 몰리지 않도록 레이어별 시작점을 N 주기로 분산한다. 레이어마다 경로의 1/N 씩 이동하고 N 레이어마다 원래 위치로 돌아온다.<br> • 예: N = 4 → 0.0, 0.25, 0.5, 0.75, 0.0 … 반복<br>기본값은 1 (분산 없음).",
          "en": "Distributes seam start points across N cycles to prevent seams from concentrating at a single location. Shifts path parameters by 1/N per layer and returns to the original position every N layers.<br> • Example: N = 4 → Layer 1 = 0.0, Layer 2 = 0.25, Layer 3 = 0.75, Layer 4 = 0.0 (repeating).",
          "y": [
            61.1,
            14.2
          ]
        },
        {
          "name": "Seam Offset",
          "type": "Number",
          "ko": "모든 레이어의 Seam 위치를 일괄 이동하는 오프셋 (0~1)이다. Seam Spread 로 정한 레이어 간 위치 관계를 유지한 채 전체를 균일하게 옮긴다. 기본값은 0.",
          "en": "Global offset that shifts all layers' seam positions uniformly. Maintains the relative seam positions established by Seam Spread while shifting all layers together.",
          "y": [
            79.1,
            14.2
          ]
        }
      ]
    }
  ]
];

export const inputs = [
  {
    "name": "Model",
    "type": "Geometry",
    "ko": "슬라이싱할 닫힌 솔리드 형상이다. Brep 또는 Mesh 를 연결한다.",
    "en": "Target geometry to slice. Accepts Brep or Mesh."
  },
  {
    "name": "Reference Plane",
    "type": "Plane",
    "optional": true,
    "ko": "슬라이싱 기준 평면으로, 빌드 플레이트 방향과 같게 맞춘다. 평면의 Z축 방향으로 레이어가 쌓인다. 평면 1개를 연결하면 모든 형상이 공유해 합산 높이 기준으로 함께 적층하고, 형상 수만큼 연결하면 형상별로 1:1 대응해 각자 독립적으로 적층한다. 평면이 형상 수보다 적으면 마지막 평면을 반복한다. 연결하지 않으면 WorldXY 를 사용한다.",
    "en": "Reference plane for slicing. Set parallel to the build plate direction. Layers are generated along the Z-axis of the plane. Default: WorldXY."
  },
  {
    "name": "Seams",
    "type": "Curve",
    "optional": true,
    "ko": "각 레이어 외곽 경로의 시작점(Seam) 위치를 정하는 가이드 커브이다. 커브와 외곽 경로의 교차점이 레이어 시작점이 된다.",
    "en": "Guide curves that determine the seam (start point) position for each layer's shell path.The intersection with the shell path sets the layer start point."
  },
  {
    "name": "Edges",
    "type": "Curve",
    "optional": true,
    "ko": "형상 엣지 주변의 타겟 평면을 엣지 접선(Tangent) 방향으로 기울이는 데 쓰는 가이드 커브이다. 기울기 정도는 Tilt 탭의 Edge Tilt Weight 와 Edge Tilt Ramp 로 정한다.",
    "en": "Guide curves used to tilt the target plane at edges along the edge tangent direction."
  },
  {
    "name": "Exclusion",
    "type": "Geometry",
    "optional": true,
    "ko": "제외체로 쓸 닫힌 Brep/Mesh 이다. 슬라이싱 결과에서 이 형상과 겹치는 부분을 없는 것처럼 처리하므로 불리언 디퍼런스로 모델링할 필요가 없다. 처리 방식은 <strong>Exclusion</strong> 탭의 <strong>Exclusion Mode</strong> 로 정한다. 열린 형상은 경고 후 무시한다. Solid Fill 등 후속 컴포넌트는 Shell Profile 을 통해 제외 영역을 그대로 따른다.",
    "en": "Exclusion bodies: closed Brep/Mesh. Slices as if the overlap with these bodies were absent, so no boolean difference modelling is needed. <strong>Exclusion Mode</strong> on the <strong>Exclusion</strong> tab sets how the overlap is removed. Open bodies are ignored with a warning. Downstream components such as Solid Fill follow the exclusion through Shell Profile."
  }
];

export const main = "solidshell-exclusion_main.png";

export const outputs = [
  {
    "name": "Shell ToolPaths",
    "type": "Deposition ToolPaths",
    "ko": "생성된 외곽 적층 경로 데이터이다. Deposition Builder 또는 WAAM Builder 에 연결한다.",
    "en": "Generated Deposition toolpath data"
  },
  {
    "name": "Shell Profile",
    "type": "Shell Profile",
    "ko": "생성된 외곽 적층 경로의 기준 프로파일 정보이다. Solid Fill 의 Shell Profile 입력에 연결해 내부 채움을 만든다.",
    "en": "Reference profile information of the generated shell deposition toolpaths."
  },
  {
    "name": "Shell Contours",
    "type": "Curve",
    "ko": "생성된 외곽 적층 경로를 잇는 폴리라인이다.",
    "en": "Polylines representing the deposition toolpaths generated"
  }
];

// Settings that bring up more controls, inputs or outputs (layout B: one collapsed line each, nested as a tree).
// Built by _source/qa/gerty-2026-crops/rebuild_reveals.mjs; text for new rows in reveal-text.mjs.
export const reveals = [
  {
    "id": "1",
    "control": "Shell Type",
    "tab": "Shell",
    "value": "Zigzag",
    "from": "Contour",
    "by": "dropdown",
    "inputsAdded": [
      {
        "name": "Phase Pattern",
        "type": "Number",
        "optional": true,
        "ko": "레이어별 위상 시퀀스이다. 연결하지 않으면 <strong>Layer Phase</strong> 로 홀짝 레이어를 번갈아 쓴다. 0 ~ 1 은 그 위상으로 위빙하고, 음수는 지그재그 없이 일반 경로로 만든다. 예를 들어 0,0,0,0,0,1,1,1 은 5:3 체크 무늬가 된다. 이 입력을 쓰면 <strong>Seam Spread</strong> 는 무시된다.",
        "en": "Per-layer phase sequence. When not connected, odd and even layers alternate by <strong>Layer Phase</strong>. Values 0 to 1 weave at that phase; a negative value makes a plain path without zigzag. For example 0,0,0,0,0,1,1,1 gives a 5:3 checker. While it is used, <strong>Seam Spread</strong> is ignored.",
        "y": [
          81.5,
          15.7
        ],
        "side": "left"
      }
    ],
    "hidden": [
      "Setback",
      "Outline Shells"
    ],
    "inputsImg": "solidshell-exclusion_r1_in.png",
    "tabs": [
      {
        "label": "Shell",
        "img": "solidshell-exclusion_r1_1.png",
        "rows": [
          {
            "name": "Band Offset",
            "type": "Number",
            "ko": "위빙 밴드의 위치(mm)이다. 밴드 폭은 <strong>Shell Thickness</strong> 이다.<br> • 0: 외피에 붙어 안쪽으로 Shell Thickness 만큼 채운다.<br> • 양수: 외피 바깥으로 돌출한다. Shell Thickness 와 같게 주면 밴드 전체가 표면 밖에 놓인다. <strong>Outer Relief</strong> · <strong>Depth Invert</strong> 와 함께 돌출 요철을 만들 때 쓴다.<br> • 음수: 외피에서 안쪽으로 들여 밴드를 시작한다.<br>구멍(Hole)은 재료 쪽으로 같은 규칙을 반대 방향으로 적용한다. 기본값은 0 (범위 -5 ~ 5).",
            "en": "Position of the weaving band (mm); its width is <strong>Shell Thickness</strong>.<br> • 0: flush with the skin, filling Shell Thickness inward.<br> • Positive: pushes the band outside the skin; equal to Shell Thickness puts it fully outside. Combine with <strong>Outer Relief</strong> and <strong>Depth Invert</strong> for protruding relief.<br> • Negative: insets the band from the skin.<br>Holes mirror the rule toward the material. Default: 0 (range -5 to 5).",
            "y": [
              38.9,
              9.3
            ]
          },
          {
            "name": "Shell Thickness",
            "type": "Number",
            "ko": "위빙 밴드의 폭(mm)이다. 기본값은 5 (범위 5 ~ 15).",
            "en": "Width of the weaving band (mm). Default: 5 (range 5 to 15).",
            "y": [
              50.8,
              9.3
            ]
          },
          {
            "name": "Inner Gap",
            "type": "Number",
            "ko": "위빙 밴드와 안쪽 경계 컨투어 사이의 간격(mm)이다. Path Order 에 Inner 가 포함될 때만 적용되며, 0 이면 밴드 레일에 붙는다. 기본값은 0 (범위 0 ~ 5).",
            "en": "Gap (mm) between the weaving band and the inner boundary contour. Used only when Path Order includes Inner; 0 is flush with the band rail. Default: 0 (range 0 to 5).",
            "y": [
              74.5,
              9.3
            ]
          },
          {
            "name": "Outer Gap",
            "type": "Number",
            "ko": "위빙 밴드와 바깥쪽 경계 컨투어 사이의 간격(mm)이다. Path Order 에 Outer 가 포함될 때만 적용되며, 0 이면 밴드 레일에 붙는다. 기본값은 0 (범위 0 ~ 5).",
            "en": "Gap (mm) between the weaving band and the outer boundary contour. Used only when Path Order includes Outer; 0 is flush with the band rail. Default: 0 (range 0 to 5).",
            "y": [
              86.3,
              9.3
            ]
          }
        ]
      },
      {
        "label": "Zigzag",
        "img": "solidshell-exclusion_r1_2.png",
        "rows": [
          {
            "name": "Pattern",
            "type": "Dropdown",
            "ko": "위빙 밴드(Mid)의 파형이다.<br> • Square: 레일을 따라가다 스테이션마다 스트럿으로 건너는 사각파.<br> • Sine: 같은 스테이션·위상·릴리프를 유지한 채 두 레일 사이를 사인 곡선으로 오간다.<br>기본값은 Square.",
            "en": "Waveform of the mid band. Square (default) follows the rails and crosses on struts at each station; Sine keeps the same stations, phase and relief but sweeps smoothly between the rails. Close Ends boxes do not apply to Sine.",
            "y": [
              16.3,
              9.2
            ]
          },
          {
            "name": "Equalize Spacing",
            "type": "Toggle",
            "ko": "레이어 안의 경로 간격을 균등하게 맞출지 정한다. 켜면 경로 배치를 조정해 레이어 패턴과 적층 품질을 일정하게 유지한다. Use Relief 는 이 옵션이 OFF 일 때만 동작한다. 기본값은 OFF.",
            "en": "Whether to equalize spacing between paths. When enabled, adjusts path placement to create more uniform spacing within layers, promoting consistent layer patterns and print quality.",
            "y": [
              28,
              9.2
            ]
          },
          {
            "name": "Layer Phase",
            "type": "Number",
            "ko": "레이어마다 지그재그 격자를 스트럿 간격의 몇 배만큼 이동할지 정한다 (0~1).<br> • 1: 한 스테이션 이동해 아래 레이어와 반 주기 엇갈려 맞물린다.<br> • 0: 모든 레이어가 같은 위상이라 스트럿이 수직으로 쌓인다.<br>기본값은 1.",
            "en": "How far the zig-zag lattice shifts per layer, as a fraction of the strut spacing (0-1). 1 shifts by one station, interlocking each layer a half-cycle against the one below; 0 keeps every layer in phase so struts stack vertically.",
            "y": [
              39.7,
              9.2
            ]
          },
          {
            "name": "Cross Shift",
            "type": "Integer",
            "ko": "스트럿의 바깥쪽 끝과 안쪽 끝을 몇 스테이션 어긋나게 할지 정한다(정수).<br> • 0: 스트럿이 한 스테이션 안에서 곧게 왕복한다.<br> • 1 이상: 스트럿이 기울어 사선 격자가 된다. Parallel 이 OFF 면 레이어마다 기울기 방향이 반전되어 교차 패턴이 된다.<br>기본값은 0.",
            "en": "How many **stations** the outer and inner ends of a strut are offset (integer). 0 keeps struts straight within one station; higher values slant them into a diagonal lattice. With Parallel off the sign alternates per layer, producing a crossing pattern.",
            "y": [
              51.4,
              9.2
            ]
          },
          {
            "name": "Parallel",
            "type": "Toggle",
            "ko": "모든 레이어의 경로를 같은 방향으로 생성할지 정한다. 켜면 모든 레이어가 같은 방향으로 생성되고, 끄면 Cross Shift 의 기울기 방향이 레이어마다 반전된다. 기본값은 OFF.",
            "en": "Whether to generate paths parallel across layers. When enabled, all layers' paths are generated in the same direction, which can be useful for achieving specific printing effects or patterns.",
            "y": [
              63.1,
              9.2
            ]
          },
          {
            "name": "Tilt Patterns",
            "type": "Number",
            "ko": "위빙 밴드가 퍼지는 방향을 표면 오버행 쪽으로 기울이는 정도 (0~1)이다.<br> • 0: Reference Plane 법선 기준으로 평평하게 퍼진다.<br> • 1: 표면 오버행 방향을 따라 기울어 비평면 패턴이 된다.<br>오버행 방향의 계산법은 Normal Method 로 정한다. 타겟 자세를 정하는 Tilt Weight 와는 별개이다. 기본값은 0.",
            "en": "How far the direction in which the weaving band **spreads** tilts toward the surface overhang (0-1). 0 spreads flat from the reference-plane normal; 1 follows the surface overhang for a non-planar pattern. Normal Method picks how that direction is computed. Independent of target attitude (Tilt Weight).",
            "y": [
              74.8,
              9.2
            ]
          },
          {
            "name": "Normal Method",
            "type": "Toggle",
            "ko": "Tilt Patterns 가 쓰는 오버행 방향의 계산법이다.<br> • OFF: 기준 Z축을 표면 접평면에 투영한다. 완만한 곡면에서 안정적이다.<br> • ON: 경로 접선 × 표면 법선을 쓴다. 급경사나 주름진 부분에서 방향이 뚜렷하다.<br>Tilt Patterns 가 0 이면 결과가 같다. 기본값은 OFF.",
            "en": "How the **overhang direction** used by Tilt Pattern is computed. OFF projects the base Z axis onto the surface tangent plane (stable on gentle surfaces); ON takes path tangent × surface normal (crisper on steep or creased areas). Identical results with Tilt Pattern 0.",
            "y": [
              86.5,
              9.2
            ]
          }
        ]
      },
      {
        "label": "Relief",
        "img": "solidshell-exclusion_r1_3.png",
        "rows": [
          {
            "name": "Auto Subdivide",
            "type": "Toggle",
            "ko": "Phase Pattern 입력으로 스테이션 수를 고정한 뒤, 실제 간격이 Layer Width 의 0.5~2배를 벗어나면 스테이션 수를 자동으로 두 배로 늘리거나 절반으로 줄여 간격을 되돌린다. 한 레이어에 둘레가 다른 컨투어가 여럿(외곽 + 홀) 있으면 사실상 필수이다. Phase Pattern 입력이 없으면 동작하지 않는다. 기본값은 OFF.",
            "en": "After Phase Pattern locks the station count, doubles or halves it when the actual spacing leaves 0.5-2x the Layer Width. Effectively required when a layer has several contours of differing perimeter. No effect without a Phase Pattern input.",
            "y": [
              39.3,
              22.2
            ]
          },
          {
            "name": "Use Relief",
            "type": "Toggle",
            "ko": "위치에 따라 밴드 폭을 변조해 외피에 요철을 만든다. 켜면 Field Points / Field Values 입력(Attractor Field 출력을 연결)과 아래 설정이 나타나며, 필드의 u 값에 따라 밴드 폭이 Depth Min Scale ~ Depth Max Scale 배율 사이에서 바뀐다. Path Order 가 Mid Weaving Only 이고 Equalize Spacing 이 OFF 일 때만 동작한다. 기본값은 OFF.",
            "en": "Modulates the **band width** by position to emboss a relief on the skin. Enabling it exposes the Field Points / Field Values inputs (Attractor Field output) and the knobs below; the width then sweeps between the Min and Max scales as driven by the field. Only active with Path Order = Mid Weaving Only and Equalize Spacing off.",
            "y": [
              67.4,
              22.2
            ]
          }
        ]
      },
      {
        "label": "Seam",
        "img": "solidshell-exclusion_r1_4.png",
        "rows": [
          {
            "name": "Boundary Wipe Dist",
            "type": "Number",
            "ko": "경계 패스(Inner · Outer)에만 쓰는 와이핑 거리(mm)이다. 위빙 밴드(Mid)는 <strong>Wipe Distance</strong> 를 따로 쓰며, 부호 규칙은 같다(양수 = 겹침, 음수 = 일찍 끝냄). <strong>Full Lap Wipe</strong> 가 켜져 있으면 무시하고, Path Order 가 Mid Weaving Only 이면 적용되지 않는다. 기본값은 0 (범위 -30 ~ 30).",
            "en": "Wipe distance (mm) for the boundary passes (Inner and Outer) only. The weaving band (Mid) uses <strong>Wipe Distance</strong> separately, with the same sign rule (positive = overlap, negative = stop early). Ignored while <strong>Full Lap Wipe</strong> is on; no effect when Path Order is Mid Weaving Only. Default: 0 (range -30 to 30).",
            "y": [
              36.5,
              12
            ]
          }
        ]
      }
    ],
    "children": [
      {
        "id": "1-1",
        "control": "Pattern",
        "tab": "Zigzag",
        "value": "Sine",
        "from": "Square",
        "by": "dropdown",
        "tabs": [
          {
            "label": "Zigzag",
            "img": "solidshell-exclusion_r1-1_5.png",
            "rows": [
              {
                "name": "Sine Subdiv",
                "type": "Integer",
                "ko": "Sine 파형에서 스테이션당 나누는 점의 수이다. 클수록 곡선이 매끈해지고 점 수도 비례해 늘어난다. 2 이면 삼각파가 된다. 기본값은 4 (범위 2 ~ 16).",
                "en": "Samples per station for the Sine waveform. Higher is smoother, and the point count grows with it; 2 gives a triangle wave. Default: 4 (range 2 to 16).",
                "y": [
                  25.1,
                  8.3
                ]
              }
            ]
          }
        ],
        "children": []
      },
      {
        "id": "1-2",
        "control": "Use Relief",
        "tab": "Relief",
        "value": "On",
        "from": "Off",
        "by": "switch",
        "inputsAdded": [
          {
            "name": "Field Points",
            "type": "Point",
            "optional": true,
            "ko": "밴드 폭을 변조하는 스칼라 필드의 샘플 점이다. <strong>Field Values</strong> 와 하나씩 짝을 이루며, 보통 Attractor Field 컴포넌트의 출력을 연결한다. Path Order 가 Mid Weaving Only 이고 <strong>Equalize Spacing</strong> 이 꺼져 있을 때만 쓰인다.",
            "en": "Sample points of the scalar field that modulates the band width, paired one-to-one with <strong>Field Values</strong>; usually the output of the Attractor Field component. Used only when Path Order is Mid Weaving Only and <strong>Equalize Spacing</strong> is off.",
            "y": [
              74,
              12
            ],
            "side": "left"
          },
          {
            "name": "Field Values",
            "type": "Number",
            "optional": true,
            "ko": "각 샘플 점의 필드 값 u(0 ~ 1)이다. 0 이면 밴드가 닫히고(Shell Thickness × Depth Min Scale), 1 이면 공칭 폭(Shell Thickness × Depth Max Scale)이다. <strong>Field Points</strong> 와 하나씩 짝을 이룬다.",
            "en": "Field value u (0 to 1) for each sample point. 0 closes the band (Shell Thickness × Depth Min Scale); 1 gives the nominal width (Shell Thickness × Depth Max Scale). Paired one-to-one with <strong>Field Points</strong>.",
            "y": [
              85.9,
              12
            ],
            "side": "left"
          }
        ],
        "inputsImg": "solidshell-exclusion_r1-2_in.png",
        "tabs": [
          {
            "label": "Relief",
            "img": "solidshell-exclusion_r1-2_6.png",
            "rows": [
              {
                "name": "Depth Min Scale",
                "type": "Number",
                "ko": "밴드 폭 배율의 하한이다(0 ~ 1). 가장 좁은 폭은 Shell Thickness × 이 값이다. 0 이면 그 구간의 밴드를 완전히 닫고, <strong>Depth Max Scale</strong> 과 같으면 변조 없이 폭이 일정하다. 기본값은 0.",
                "en": "Lower bound of the band-width scale (0 to 1); the narrowest width is Shell Thickness × this value. 0 closes the band there completely; equal to <strong>Depth Max Scale</strong> means no modulation (constant width). Default: 0.",
                "y": [
                  39.7,
                  9.2
                ]
              },
              {
                "name": "Depth Max Scale",
                "type": "Number",
                "ko": "밴드 폭 배율의 상한이다(0 ~ 1). 공칭 폭을 넘을 수 없어 1 이 최대이므로, 요철은 바깥으로 튀어나오지 않고 안쪽으로만 파인다. 기본값은 1.",
                "en": "Upper bound of the band-width scale (0 to 1). It cannot exceed the nominal width, so 1 is the maximum and the relief only cuts inward, never outward. Default: 1.",
                "y": [
                  51.4,
                  9.2
                ]
              },
              {
                "name": "Snap Threshold",
                "type": "Number",
                "ko": "이 길이(mm)보다 짧은 스트럿은 만들지 않고 하나의 경로로 접는다. 압출 폭(노즐)보다 크게 줄 필요는 없다(그보다 짧으면 두 레일의 비드가 어차피 합쳐진다). 0 이면 접지 않는다. 기본값은 0 (범위 0 ~ 5).",
                "en": "Struts shorter than this (mm) are folded into a single path instead of being made. There is no need to go above the extrusion (nozzle) width, since the two rail beads merge anyway below it. 0 turns it off. Default: 0 (range 0 to 5).",
                "y": [
                  63.1,
                  9.2
                ]
              },
              {
                "name": "Depth Invert",
                "type": "Toggle",
                "ko": "변조 방향을 뒤집는다(u → 1−u). Attractor Field 의 Invert 와 함께 켜면 원래대로 돌아가므로 한쪽만 쓴다.<br> • OFF: 필드 값 u = 0 인 곳이 좁아진다(파인다).<br> • ON: u = 0 인 곳이 공칭 폭이고 u = 1 인 쪽이 파여, 무늬가 리브처럼 솟은 인상이 된다. 부품 대부분이 얇아지므로 최소 폭에 주의한다.<br>기본값은 OFF.",
                "en": "Flips the modulation (u → 1−u). Turning it on together with the Attractor Field's own Invert cancels out, so use only one.<br> • Off: the band narrows (is carved) where the field value u = 0.<br> • On: u = 0 keeps the nominal width and u = 1 is carved, so the pattern reads as a raised rib. Most of the part gets thinner, so watch the minimum width.<br>Default: Off.",
                "y": [
                  74.8,
                  9.2
                ]
              },
              {
                "name": "Outer Relief",
                "type": "Toggle",
                "ko": "요철을 어느 레일에 싣는지 정한다.<br> • OFF: 보이는 면(외피, 구멍 표면)을 고정하고 깊이는 재료 안쪽에 만든다.<br> • ON: 안쪽 레일을 고정하고 보이는 면을 변조해 무늬가 겉으로 드러난다.<br>기본값은 OFF.",
                "en": "Which rail carries the relief.<br> • Off: keeps the visible face (skin, hole surface) fixed and forms the depth inside the material.<br> • On: fixes the inner rail and modulates the visible face, so the pattern shows on the surface.<br>Default: Off.",
                "y": [
                  86.5,
                  9.2
                ]
              }
            ]
          }
        ],
        "children": []
      }
    ]
  },
  {
    "id": "2",
    "control": "Exclusion Mode",
    "tab": "Exclusion",
    "value": "Clip",
    "from": "Subtract",
    "by": "dropdown",
    "inputsAdded": [
      {
        "name": "Dir Pattern",
        "type": "Boolean",
        "optional": true,
        "ko": "Clip 으로 만들어진 열린 셸 경로의 진행 방향을 뒤집는 패턴(Boolean 리스트)이다. 레이어 순서(파티션 전체 기준)에 따라 반복하며, true 인 레이어의 열린 경로를 반대 방향으로 적층한다. 닫힌 경로, Subtract, Zigzag 에는 영향이 없다. 예를 들어 false,true 이면 한 층 걸러 시작과 끝이 바뀐다.",
        "en": "Boolean pattern that reverses the direction of the open shell paths made by Clip. It repeats over the layers (counted across the whole partition); a true layer runs its open paths backwards. No effect on closed paths, Subtract or Zigzag. For example false,true swaps start and end every other layer.",
        "y": [
          81.5,
          15.7
        ],
        "side": "left"
      }
    ],
    "inputsImg": "solidshell-exclusion_r2_in.png",
    "tabs": [
      {
        "label": "Exclusion",
        "img": "solidshell-exclusion_r2_7.png",
        "rows": [
          {
            "name": "Excl Relative",
            "type": "Toggle",
            "ko": "Clip 으로 잘린 열린 셸 경로의 양 끝(제외면에 닿는 곳)을 제외면 반대쪽으로 기울이는 방식이다. 기판의 경사면에 붙어 시작·종료할 때 토치의 접근 각도를 확보한다.<br> • OFF (Absolute): 끝 타겟을 <strong>Excl Tilt(°)</strong> 각도만큼 기울인다(제외면 기울기와 무관).<br> • ON (Relative): Z축과 제외면 법선 사이 각도 × <strong>Excl Tilt Weight</strong> 만큼 기울인다(수직벽이면 90°).<br>잘리지 않은 링에는 영향이 없다. 기본값은 OFF.",
            "en": "How the ends of open shell paths cut by Clip (where they touch the exclusion face) tilt away from the face, so the torch can start and stop against a sloped substrate.<br> • Off (Absolute): end targets tilt by <strong>Excl Tilt(°)</strong>, regardless of the face slope.<br> • On (Relative): by the angle between Z and the face normal × <strong>Excl Tilt Weight</strong> (90° for a vertical wall).<br>Rings that are not cut are unaffected. Default: Off.",
            "y": [
              51.8,
              12
            ]
          },
          {
            "name": "Excl Tilt(°)",
            "type": "Number",
            "ko": "Absolute 방식에서 제외면에 닿는 끝 타겟의 기울기 각도(°)이다. 끝에서 <strong>Excl Tilt Ramp</strong> 거리까지 선형으로 0 까지 줄어들며, 0 이면 끈다. 기본값은 0 (범위 0 ~ 45).",
            "en": "Absolute mode: tilt angle (°) of the end targets touching the exclusion face, fading linearly to 0 over the <strong>Excl Tilt Ramp</strong> distance. 0 turns it off. Default: 0 (range 0 to 45).",
            "y": [
              67.1,
              12
            ]
          },
          {
            "name": "Excl Tilt Ramp",
            "type": "Number",
            "ko": "끝 기울기가 미치는 거리(mm, 경로를 따라 잰 길이)이다. 닿는 끝에서 이 거리에 타겟을 하나 더 두고 그 사이를 선형으로 기울인다(조각이 Ramp 의 2 배보다 짧으면 중점 하나). 0 이면 타겟을 더하지 않고 끝 타겟만 기울인다. 기본값은 10 (범위 0 ~ 30).",
            "en": "Reach (mm, measured along the path) of the end tilt. A target is added at this distance from the touching end and the tilt fades linearly in between (a piece shorter than twice the ramp gets one midpoint). 0 adds no target and tilts only the end targets. Default: 10 (range 0 to 30).",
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
        "id": "2-1",
        "control": "Excl Relative",
        "tab": "Exclusion",
        "value": "On",
        "from": "Off",
        "by": "switch",
        "hidden": [
          "Excl Tilt(°)"
        ],
        "tabs": [
          {
            "label": "Exclusion",
            "img": "solidshell-exclusion_r2-1_8.png",
            "rows": [
              {
                "name": "Excl Tilt Weight",
                "type": "Number",
                "ko": "Relative 방식에서 제외면 법선 쪽으로 기울이는 비율이다(0 ~ 1). 0.3 이면 수직벽에서 27° 기운다. 끝에서 <strong>Excl Tilt Ramp</strong> 거리까지 선형으로 0 까지 줄어들며, 0 이면 끈다. 기본값은 0.",
                "en": "Relative mode: fraction of the way toward the exclusion face normal (0 to 1); 0.3 gives 27° at a vertical wall. Fades linearly to 0 over the <strong>Excl Tilt Ramp</strong> distance; 0 turns it off. Default: 0.",
                "y": [
                  67.1,
                  12
                ]
              }
            ]
          }
        ],
        "children": []
      }
    ]
  }
];
