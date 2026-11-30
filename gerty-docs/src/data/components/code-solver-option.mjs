// Data for the Code Solver (Option) page. Source of the page's tables (both languages); edit here, not in the page.
// Rows are required unless `optional: true` (then put the default in the description); `y` = [top%, height%] of the
// control on its tab screenshot (numbered markers). Drafted from the posts by scripts/extract-component.mjs.
export const groups = [
  [
    {
      "label": "Program Settings",
      "img": "code-solver-option_tab1.png",
      "rows": [
        {
          "name": "Program Folder",
          "type": "String",
          "ko": "로봇 프로그램을 저장할 디렉토리 경로. 기본값은 Project.",
          "en": "Directory path where the robot program is saved. Default: Project.",
          "y": [
            29.2,
            17.5
          ]
        },
        {
          "name": "Program Name",
          "type": "String",
          "ko": "생성할 로봇 프로그램의 이름. 기본값은 MyProgram.",
          "en": "Name of the robot program to generate. Default: MyProgram.",
          "y": [
            51.5,
            17.5
          ]
        },
        {
          "name": "Enable Socket",
          "type": "Toggle",
          "ko": "소켓 통신용 모듈을 포함한 RAPID 프로그램으로 내보낸다. 켜면 Socket Settings 탭이 나타난다. 기본값은 FALSE.",
          "en": "Exports the RAPID program with a socket communication module. When on, the Socket Settings tab appears. Default: FALSE.",
          "y": [
            73.7,
            17.5
          ]
        }
      ]
    }
  ],
  [
    {
      "label": "Export",
      "img": "code-solver-option_tab2.png",
      "rows": [
        {
          "name": "Auto Load",
          "type": "Toggle",
          "ko": "코드 생성 후 연결된 로봇 컨트롤러에 프로그램을 자동으로 로드한다. 기본값은 FALSE.",
          "en": "Automatically loads the program to the connected robot controller after code generation. Default: FALSE.",
          "y": [
            17.1,
            9.7
          ]
        },
        {
          "name": "Export",
          "type": "Button",
          "ko": "설정한 옵션에 따라 RAPID 코드를 생성하여 지정한 폴더에 저장한다.",
          "en": "Generates RAPID code with the configured options and saves it to the specified folder.",
          "y": [
            29.4,
            9.7
          ]
        },
        {
          "name": "Cancel",
          "type": "Button",
          "ko": "진행 중인 코드 생성 및 내보내기 작업을 취소한다.",
          "en": "Cancels the code generation and export in progress.",
          "y": [
            41.6,
            9.7
          ]
        },
        {
          "name": "Export Log",
          "type": "Panel",
          "ko": "직전에 내보낸 RAPID 프로그램 파일의 정보와 내보내기 결과를 표시한다.<br>Local path / Controller path / Contents",
          "en": "Shows the file information and result of the last RAPID program export.<br>Local path / Controller path / Contents",
          "y": [
            53.9,
            29
          ]
        },
        {
          "name": "Open in Editor",
          "type": "Button",
          "ko": "생성된 RAPID 코드를 VSCode 로 열어 편집한다. VSCode 가 설치되어 있지 않으면 메모장으로 연다.",
          "en": "Opens the generated RAPID code in VSCode for editing. Falls back to Notepad if VSCode is not installed.",
          "y": [
            85.5,
            9.7
          ]
        }
      ]
    }
  ]
];

export const inputs = [
  {
    "name": "GERTY Code",
    "type": "GERTY Code",
    "ko": "<a href=\"/core/gerty-core/\">GERTY Core</a> 의 GERTY Code 출력을 연결한다. RAPID 프로그램 생성에 쓰이는 코드 데이터이다.",
    "en": "Connect the GERTY Code output of <a href=\"/en/core/gerty-core/\">GERTY Core</a>. Code data used to generate the RAPID program."
  },
  {
    "name": "ABB Controller",
    "type": "ABB Controller",
    "optional": true,
    "ko": "이 PC 에 연결된 ABB 컨트롤러. <a href=\"/controller-utils/scanabbcontroller/\">Scan ABB Controller</a> 의 출력을 연결한다. Auto Load 로 프로그램을 컨트롤러에 올릴 때 필요하다.",
    "en": "ABB controller connected to this PC. Connect the output of <a href=\"/en/controller-utils/scanabbcontroller/\">Scan ABB Controller</a>. Required to load the program to the controller with Auto Load."
  }
];

export const main = "code-solver-option_main.png";

export const outputs = [];

// Settings that bring up more controls, inputs or outputs (layout B: one collapsed line each, nested as a tree).
// Built by _source/qa/gerty-2026-crops/rebuild_reveals.mjs; text for new rows in reveal-text.mjs.
export const reveals = [
  {
    "id": "1",
    "control": "Enable Socket",
    "tab": "Program Settings",
    "value": "On",
    "from": "Off",
    "by": "switch",
    "outputsAdded": [
      {
        "name": "SocketBundle",
        "type": "SocketBundle",
        "ko": "소켓 통신용 데이터 번들이다. 소켓 클라이언트와 인스트럭션 패킷 리스트를 담아 <a href=\"/controller-utils/socketsender/\">Socket Sender</a> 로 넘긴다.",
        "en": "Data bundle for socket communication: the socket client and the list of instruction packets, passed on to <a href=\"/en/controller-utils/socketsender/\">Socket Sender</a>.",
        "y": [
          7.4,
          85.1
        ],
        "side": "right"
      }
    ],
    "outputsImg": "code-solver-option_r1_out.png",
    "tabs": [
      {
        "label": "Socket Settings",
        "img": "code-solver-option_r1_1.png",
        "rows": [
          {
            "name": "IP Address",
            "type": "String",
            "ko": "Program Settings 탭의 <strong>Enable Socket</strong> 을 켜면 나타난다. 소켓 통신할 로봇 컨트롤러의 IP 주소. 실제 로봇은 192.168.125.1, RobotStudio 는 127.0.0.1 을 쓴다. 기본값은 192.168.125.1.",
            "en": "Shown when <strong>Enable Socket</strong> (Program Settings tab) is on. IP address of the robot controller for socket communication. Use 192.168.125.1 for a real robot and 127.0.0.1 for RobotStudio. Default: 192.168.125.1.",
            "y": [
              39,
              22.1
            ]
          },
          {
            "name": "Port",
            "type": "String",
            "ko": "Program Settings 탭의 <strong>Enable Socket</strong> 을 켜면 나타난다. 소켓 통신에 쓸 TCP 포트 번호. 기본값은 5000.",
            "en": "Shown when <strong>Enable Socket</strong> (Program Settings tab) is on. TCP port number for socket communication. Default: 5000.",
            "y": [
              66.9,
              22.1
            ]
          }
        ]
      }
    ],
    "children": []
  }
];
