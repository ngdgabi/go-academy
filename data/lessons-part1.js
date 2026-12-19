window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "go-01",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Helló, Go 1.24!",
      "en": "Hello, Go 1.24!",
      "zh": "你好，Go 1.24！"
    },
    "summary": {
      "hu": "A `package main`, a `func main()` belépési pont és a villámgyors fordítás.",
      "en": "`package main`, the `func main()` entry point, and instant static binaries.",
      "zh": "`package main`、`func main()` 程序入口与极速静态二进制编译。"
    },
    "agenticNote": {
      "hu": "A Go fordító milliszekundumok alatt lefut, így ideális villámgyors önjavító ágens-visszacsatoláshoz.",
      "en": "Go compiles in milliseconds, giving coding agents near-instant compile-check feedback loops.",
      "zh": "Go 毫秒级编译速度为编程智能体提供极快的编译反馈闭环。"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tmsg := \"Hello from Go 1.24!\"\n\tfmt.Println(msg)\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "package",
            "v": "main (executable)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a `package main` csomag fordul futtatható binárissá.",
          "en": "Only `package main` compiles into an executable binary.",
          "zh": "只有 `package main` 会被编译为可执行二进制文件。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "msg",
            "v": "\"Hello from Go 1.24!\" (string)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:=` rövid deklaráció automatikusan kikövetkezteti a `string` típust.",
          "en": "Short declaration `:=` infers the static `string` type cleanly.",
          "zh": "短变量声明 `:=` 自动推导静态 `string` 类型。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "exit",
            "v": "0"
          }
        ],
        "out": [
          "Hello from Go 1.24!"
        ],
        "explain": {
          "hu": "A `fmt.Println` a szabványos kimenetre ír, és a bináris nulla külső függőséggel fut.",
          "en": "`fmt.Println` prints to stdout from a single dependency-free binary.",
          "zh": "`fmt.Println` 向标准输出打印，产物为单文件零依赖二进制。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik csomagnév szükséges egy futtatható Go programhoz?",
        "en": "Which package name is required to build an executable Go binary?",
        "zh": "构建可执行 Go 二进制文件必须使用哪个包名？"
      },
      "opts": [
        {
          "hu": "`package app`",
          "en": "`package app`",
          "zh": "`package app`"
        },
        {
          "hu": "`package main`",
          "en": "`package main`",
          "zh": "`package main`"
        },
        {
          "hu": "`package run`",
          "en": "`package run`",
          "zh": "`package run`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A Go toolchain kizárólag a `package main` + `func main()` párost fordítja bináris programnak.",
        "en": "The Go toolchain builds executables exclusively from `package main` with `func main()`.",
        "zh": "Go 工具链仅将含 `func main()` 的 `package main` 编译为可执行程序。"
      }
    }
  },
  {
    "id": "go-02",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Változók, nulla értékek (zero values) és konstansok",
      "en": "Variables, Zero Values & Constants",
      "zh": "变量、零值与常量"
    },
    "summary": {
      "hu": "Go-ban minden deklarált változónak meghatározott zero value-ja van (`0`, `\"\"`, `false`, `nil`).",
      "en": "Every Go variable starts at a well-defined zero value—never uninitialized garbage.",
      "zh": "Go 中每个变量都有明确的零值，绝不存在未初始化垃圾内存。"
    },
    "agenticNote": {
      "hu": "Vigasztaló a zero value, de vigyázz: egy `int` zero value-ja `0` — offline hőmérséklethez használj `*int`-et (`nil`)!",
      "en": "Zero values prevent uninitialized memory, but remember `int` defaults to `0`—use `*int` (`nil`) for missing temps!",
      "zh": "零值消灭未初始化内存，但注意 `int` 默认为 `0`——缺失温度必须用 `*int`（`nil`）！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tvar count int\n\tvar offline *int\n\tconst limit = 100\n\tfmt.Printf(\"count=%d offline=%v limit=%d\\n\", count, offline, limit)\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "count",
            "v": "0 (int zero value)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `var count int` automatikusan `0`-ra inicializálódik.",
          "en": "`var count int` automatically initializes to `0`.",
          "zh": "`var count int` 自动初始化为 `0`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "offline",
            "v": "nil (*int)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egy mutató (`*int`) zero value-ja `nil`, ami tisztán jelöli a hiányzó értéket.",
          "en": "A pointer (`*int`) defaults to `nil`, cleanly distinguishing absence from `0`.",
          "zh": "指针 `*int` 的零值为 `nil`，清晰区分数据缺失与 `0`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "limit",
            "v": "100 (untyped const)"
          }
        ],
        "out": [
          "count=0 offline=<nil> limit=100"
        ],
        "explain": {
          "hu": "Minden változó determinisztikus állapotból indul.",
          "en": "Every variable starts in a deterministic state.",
          "zh": "所有变量均从确定状态起步。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a zero value-ja egy `var p *int` változónak Go-ban?",
        "en": "What is the zero value of `var p *int` in Go?",
        "zh": "Go 中 `var p *int` 的零值是什么？"
      },
      "opts": [
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        },
        {
          "hu": "`nil`",
          "en": "`nil`",
          "zh": "`nil`"
        },
        {
          "hu": "Fordítási hiba",
          "en": "Compile error",
          "zh": "编译错误"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A mutatók, szeletek, map-ek, csatornák és interfészek zero value-ja `nil`.",
        "en": "Pointers, slices, maps, channels, and interfaces all have zero value `nil`.",
        "zh": "指针、切片、map、通道与接口的零值均为 `nil`。"
      }
    }
  },
  {
    "id": "go-03",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Vezérlés: `if`, `switch` és Go 1.22+ `for range N`",
      "en": "Control Flow: `if`, `switch` & `for range N`",
      "zh": "控制流：`if`、`switch` 与 `for range N`"
    },
    "summary": {
      "hu": "Tiszta `for` ciklusok, break nélküli `switch` és egész-tartományú `range`.",
      "en": "Single `for` loop keyword, break-free `switch`, and integer `for range N`.",
      "zh": "统一的 `for` 循环、无隐式穿透的 `switch` 与整数 `range`。"
    },
    "agenticNote": {
      "hu": "A Go `switch` automatikusan kilép az illeszkedő ág után — nincs elfelejtett `break` miatti fallthrough bug!",
      "en": "Go `switch` cases break automatically—zero accidental fallthrough bugs in agent-written code!",
      "zh": "Go 的 `switch` 分支默认自动跳出，杜绝漏写 `break` 导致的穿透 bug！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tfor i := range 3 {\n\t\tswitch i {\n\t\tcase 0:\n\t\t\tfmt.Println(\"init\")\n\t\tdefault:\n\t\t\tfmt.Printf(\"step-%d\\n\", i)\n\t\t}\n\t}\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "range 3",
            "v": "i = 0, 1, 2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Go 1.22 óta a `for i := range 3` közvetlenül 0, 1, 2-n iterál.",
          "en": "Since Go 1.22, `for i := range 3` iterates cleanly over 0, 1, 2.",
          "zh": "自 Go 1.22 起，`for i := range 3` 可直接遍历 0、1、2。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "i",
            "v": "0"
          }
        ],
        "out": [
          "init"
        ],
        "explain": {
          "hu": "A `case 0:` nem csúszik át a `default` ágra `break` nélkül sem.",
          "en": "`case 0:` does not fall through to `default`.",
          "zh": "`case 0:` 执行完自动跳出，不会穿透到 `default`。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "i",
            "v": "2"
          }
        ],
        "out": [
          "init",
          "step-1",
          "step-2"
        ],
        "explain": {
          "hu": "Tömör, egyértelmű ciklus és elágazás.",
          "en": "Concise, readable iteration and dispatch.",
          "zh": "简洁清晰的循环与分支分发。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Szükséges-e `break` minden `switch` ág végére Go-ban?",
        "en": "Do you need `break` at the end of every `switch` case in Go?",
        "zh": "在 Go 的每个 `switch` 分支末尾需要写 `break` 吗？"
      },
      "opts": [
        {
          "hu": "Igen, különben továbbcsúszik a következő ágra",
          "en": "Yes, otherwise execution falls through",
          "zh": "需要，否则会穿透到下一分支"
        },
        {
          "hu": "Nem, a Go automatikusan megáll az ág végén (hacsak nem írsz explicit `fallthrough`-t)",
          "en": "No, Go breaks automatically unless you explicitly write `fallthrough`",
          "zh": "不需要，Go 默认自动跳出（除非显式写 `fallthrough`）"
        },
        {
          "hu": "Csak string switch esetén nem kell",
          "en": "Only optional for string switches",
          "zh": "仅字符串 switch 可省略"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Az implicit break eltávolítja a C-ből örökölt klasszikus fallthrough hibákat.",
        "en": "Implicit break eliminates one of C's most notorious bug classes.",
        "zh": "默认不穿透彻底消除了 C 风格的经典疏漏漏洞。"
      }
    }
  },
  {
    "id": "go-04",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Több visszatérési érték és a `(val, error)` idióma",
      "en": "Multiple Return Values & `(val, error)`",
      "zh": "多返回值与 `(val, error)` 惯用法"
    },
    "summary": {
      "hu": "Kivételek helyett explicit hibaértékek — minden hibaút látható a kódban.",
      "en": "Explicit error return values instead of hidden exceptions.",
      "zh": "用显式错误返回值取代隐式异常，每条失败路径一目了然。"
    },
    "agenticNote": {
      "hu": "Az explicit `if err != nil` ágakat az AI kódellenőrzők azonnal látják — sose dobd el a hibát `_`-szal!",
      "en": "Explicit `if err != nil` branches make error handling transparent to agents—never discard errors with `_`!",
      "zh": "显式 `if err != nil` 让智能体清晰审查每条错误路径——绝不要用 `_` 吞掉错误！"
    },
    "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nfunc divide(a, b float64) (float64, error) {\n\tif b == 0 {\n\t\treturn 0, errors.New(\"division by zero\")\n\t}\n\treturn a / b, nil\n}\n\nfunc main() {\n\tif v, err := divide(10, 2); err == nil {\n\t\tfmt.Println(\"result:\", v)\n\t}\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "signature",
            "v": "(float64, error)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Go konvenció szerint az `error` mindig az utolsó visszatérési érték.",
          "en": "By Go convention, `error` is always the final return value.",
          "zh": "按照 Go 惯例，`error` 始终放在最后一个返回值位置。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "v",
            "v": "5.0"
          },
          {
            "k": "err",
            "v": "nil"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Siker esetén `nil` hibát adunk vissza.",
          "en": "Success returns a `nil` error alongside the computed value.",
          "zh": "成功时返回计算结果与 `nil` 错误。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "stdout",
            "v": "result: 5"
          }
        ],
        "out": [
          "result: 5"
        ],
        "explain": {
          "hu": "Az `if v, err := ...; err == nil` szűkíti `v` és `err` hatókörét.",
          "en": "Inline `if v, err := ...; err == nil` scopes both variables tightly.",
          "zh": "`if` 短声明语句将 `v` 与 `err` 作用域严格限定在分支内。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan jelez helyreállítható hibát egy idiomatikus Go függvény?",
        "en": "How does an idiomatic Go function signal a recoverable error?",
        "zh": "地道的 Go 函数如何报告可恢复错误？"
      },
      "opts": [
        {
          "hu": "`panic(\"bad input\")` hívással",
          "en": "By calling `panic(\"bad input\")`",
          "zh": "调用 `panic(\"bad input\")`"
        },
        {
          "hu": "Az utolsó visszatérési értékben visszaadott `error` értékkel",
          "en": "By returning an `error` as its last return value",
          "zh": "将 `error` 作为最后一个返回值返回"
        },
        {
          "hu": "`try/catch` blokkal",
          "en": "By throwing into a `try/catch` block",
          "zh": "通过 `try/catch` 抛出异常"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `panic` csak programozói bugokra vagy helyreállíthatatlan indítási hibákra való; az `error` érték normál adatfolyam.",
        "en": "Reserve `panic` for unrecoverable programmer bugs; use returned `error` values for normal failures.",
        "zh": "`panic` 仅用于不可恢复的致命缺陷，常规失败一律返回 `error`。"
      }
    }
  },
  {
    "id": "go-05",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Szeletek (`slice`), kapacitás és `append`",
      "en": "Slices, Capacity & `append`",
      "zh": "切片 (`slice`)、容量与 `append`"
    },
    "summary": {
      "hu": "Dinamikus tömbnézetek, előfoglalás `make([]T, 0, cap)`-pel és biztonságos másolás.",
      "en": "Dynamic array views, preallocation with `make([]T, 0, cap)`, and safe growth.",
      "zh": "动态数组视图、`make([]T, 0, cap)` 预分配与安全扩容。"
    },
    "agenticNote": {
      "hu": "Ha ismert a méret (pl. 100 szenzor), mindig előfoglalj `make([]int, 0, n)`-nel a felesleges GC allokációk elkerülésére.",
      "en": "Preallocate with `make([]T, 0, n)` when size is known to avoid repeated slice reallocations.",
      "zh": "已知元素数量时用 `make([]T, 0, n)` 预分配容量，避免反复扩容与 GC 压力。"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tnums := make([]int, 0, 4)\n\tnums = append(nums, -7, -2, 0)\n\tfmt.Printf(\"len=%d cap=%d vals=%v\\n\", len(nums), cap(nums), nums)\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "len",
            "v": "0"
          },
          {
            "k": "cap",
            "v": "4"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `make([]int, 0, 4)` nulla hosszúságú, de 4 kapacitású hátterű szeletet foglal.",
          "en": "`make([]int, 0, 4)` allocates backing storage for 4 ints with initial length 0.",
          "zh": "`make([]int, 0, 4)` 预分配 4 个整型容量且初始长度为 0。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "nums",
            "v": "[-7, -2, 0]"
          },
          {
            "k": "reallocs",
            "v": "0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `append` újrafoglalás nélkül fűzi hozzá a három értéket.",
          "en": "`append` inserts all three elements with zero extra allocations.",
          "zh": "`append` 追加三个元素且不触发任何内存重分配。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "len/cap",
            "v": "3 / 4"
          }
        ],
        "out": [
          "len=3 cap=4 vals=[-7 -2 0]"
        ],
        "explain": {
          "hu": "Mindig rendeld vissza az `append` eredményét a szelet változóhoz!",
          "en": "Always assign the result of `append` back to the slice variable!",
          "zh": "务必将 `append` 的返回值重新赋给切片变量！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség a `make([]int, 4)` és a `make([]int, 0, 4)` között?",
        "en": "What is the difference between `make([]int, 4)` and `make([]int, 0, 4)`?",
        "zh": "`make([]int, 4)` 与 `make([]int, 0, 4)` 有何区别？"
      },
      "opts": [
        {
          "hu": "Az első 4 darab `0`-val indul (`len=4`), a második üres (`len=0`), de 4 elemre előfoglalt (`cap=4`)",
          "en": "The first starts with four `0`s (`len=4`), the second starts empty (`len=0`) with capacity 4",
          "zh": "前者初始包含 4 个 `0`（`len=4`），后者为空（`len=0`）但预留了容量 4"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有任何区别"
        },
        {
          "hu": "A második nem fogad `append`-et",
          "en": "The second cannot be appended to",
          "zh": "后者无法使用 `append`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha `append`-del töltesz fel egy szeletet, mindig `make([]T, 0, n)`-t használj, különben `n` darab `0` marad az elején!",
        "en": "When populating with `append`, use `make([]T, 0, n)` so you don't prepend `n` unintended zeros!",
        "zh": "配合 `append` 填充数据时要用 `make([]T, 0, n)`，避免前面多出 `n` 个零！"
      }
    }
  },
  {
    "id": "go-06",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Map-ek és a comma-ok (`v, ok := m[k]`) idióma",
      "en": "Maps & the Comma-Ok (`v, ok`) Idiom",
      "zh": "Map 与 Comma-Ok (`v, ok`) 惯用法"
    },
    "summary": {
      "hu": "Hiányzó kulcs megkülönböztetése a `0` értéktől Go map-ekben.",
      "en": "Distinguishing a missing map key from an existing `0` value cleanly.",
      "zh": "在 Go map 中清晰区分键不存在与键值为 `0`。"
    },
    "agenticNote": {
      "hu": "Soha ne írj `nil` map-be (panic-ot okoz!) — mindig `make(map[K]V)`-vel inicializáld, és `v, ok`-kal olvass!",
      "en": "Writing to a `nil` map panics! Always initialize with `make(map[K]V)` and distinguish `0` via `v, ok`!",
      "zh": "向 `nil` map 写入会触发 panic！务必用 `make` 初始化，并用 `v, ok` 区分零值！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttemps := map[string]int{\"Hill\": 0, \"Park\": -2}\n\tv, ok := temps[\"Hill\"]\n\t_, lakeOk := temps[\"Lake\"]\n\tfmt.Printf(\"Hill=%d (ok=%v), Lake ok=%v\\n\", v, ok, lakeOk)\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "temps",
            "v": "Hill:0, Park:-2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `Hill` állomás kulcsa létezik, és valódi értéke `0`.",
          "en": "`Hill` exists in the map with a real reading of `0`.",
          "zh": "`Hill` 存在于 map 中且真实温度为 `0`。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "v",
            "v": "0"
          },
          {
            "k": "ok",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `v, ok` forma egyértelműen jelzi: `Hill` jelen van (`ok=true`), míg `Lake` hiányzik (`lakeOk=false`).",
          "en": "`v, ok` proves `Hill` is present (`ok=true`) while `Lake` is absent (`lakeOk=false`).",
          "zh": "`v, ok` 明确区分存在的 `Hill`（`ok=true`）与缺失的 `Lake`（`lakeOk=false`）。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "lakeOk",
            "v": "false"
          }
        ],
        "out": [
          "Hill=0 (ok=true), Lake ok=false"
        ],
        "explain": {
          "hu": "Soha nem keveredik össze a 0°C a hiányzó szenzorral.",
          "en": "Zero degrees is never confused with a missing key.",
          "zh": "0°C 与缺失键永不混淆。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy nem inicializált (`nil`) Go map-be írsz (`m[\"a\"] = 1`)?",
        "en": "What happens if you assign into a `nil` Go map (`m[\"a\"] = 1`)?",
        "zh": "向未初始化的 `nil` map 写入（`m[\"a\"] = 1`）会发生什么？"
      },
      "opts": [
        {
          "hu": "Automatikusan lefoglalja a map-et",
          "en": "Go auto-allocates the map",
          "zh": "Go 自动分配 map"
        },
        {
          "hu": "Futásidejű `panic: assignment to entry in nil map`",
          "en": "Runtime `panic: assignment to entry in nil map`",
          "zh": "运行时崩溃：`panic: assignment to entry in nil map`"
        },
        {
          "hu": "Csendben figyelmen kívül hagyja",
          "en": "Silently ignored",
          "zh": "静默忽略"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Olvasni szabad `nil` map-ből (zero value + `false`), de íráshoz kötelező `make(map[K]V)` vagy literál.",
        "en": "Reads from a `nil` map return zero value + `false`, but writes always require `make` or a literal.",
        "zh": "从 `nil` map 读取安全，但写入前必须用 `make` 或字面量初始化。"
      }
    }
  },
  {
    "id": "go-07",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Struktúrák (`struct`) és JSON tagek",
      "en": "Structs & JSON Struct Tags",
      "zh": "结构体 (`struct`) 与 JSON 标签"
    },
    "summary": {
      "hu": "Adatmodellek mező-tagekkel és érték- vs mutató-szemantikával.",
      "en": "Clean domain structs with `json:\"-\"` and `omitempty` tags.",
      "zh": "带 `json:\"-\"` 隐藏字段与 `omitempty` 标签的领域结构体。"
    },
    "agenticNote": {
      "hu": "Titkos mezőkre (pl. `APIKey`) mindig tegyél `json:\"-\"` taget, hogy a `json.Marshal` sose exportálja!",
      "en": "Always tag secret fields with `json:\"-\"` so `json.Marshal` can never serialize credentials!",
      "zh": "敏感字段务必标注 `json:\"-\"`，防止 `json.Marshal` 意外序列化密钥！"
    },
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype AgentCfg struct {\n\tModel  string `json:\"model\"`\n\tAPIKey string `json:\"-\"`\n}\n\nfunc main() {\n\tb, _ := json.Marshal(AgentCfg{Model: \"claude-4\", APIKey: \"sk-secret\"})\n\tfmt.Println(string(b))\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "Exported",
            "v": "Capitalized fields"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Go-ban csak a nagybetűvel kezdődő mezők exportáltak a `encoding/json` számára.",
          "en": "Only capitalized struct fields are exported and visible to `encoding/json`.",
          "zh": "Go 中只有首字母大写的字段才对外导出并可被 JSON 编码。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "APIKey",
            "v": "json:\"-\" (redacted)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `json:\"-\"` teljesen kizárja a mezőt a JSON kimenetből.",
          "en": "`json:\"-\"` excludes `APIKey` completely from marshaled JSON.",
          "zh": "`json:\"-\"` 将 `APIKey` 彻底排除在 JSON 输出之外。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "output",
            "v": "{\"model\":\"claude-4\"}"
          }
        ],
        "out": [
          "{\"model\":\"claude-4\"}"
        ],
        "explain": {
          "hu": "A titkos kulcs biztonságosan rejtve maradt.",
          "en": "The secret API key stayed safely out of the payload.",
          "zh": "密钥安全隐藏，未出现在序列化结果中。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `json:\"-\"` struct tag egy Go mezőn?",
        "en": "What does the `json:\"-\"` struct tag do on a Go struct field?",
        "zh": "Go 结构体字段上的 `json:\"-\"` 标签有什么作用？"
      },
      "opts": [
        {
          "hu": "Átnevezi a kulcsot `\"-\"`-ra",
          "en": "Renames the JSON key to `\"-\"`",
          "zh": "将 JSON 键名改为 `\"-\"`"
        },
        {
          "hu": "Teljesen kihagyja a mezőt JSON szerializáláskor és olvasáskor",
          "en": "Completely omits the field from JSON marshaling and unmarshaling",
          "zh": "在 JSON 序列化与反序列化时完全忽略该字段"
        },
        {
          "hu": "Kötelezővé teszi a mezőt",
          "en": "Makes the field required",
          "zh": "将该字段设为必填"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Kiváló védelem jelszavak, tokenek és belső állapotmezők véletlen kiszivárgása ellen.",
        "en": "Essential defense against leaking passwords, tokens, or internal handles.",
        "zh": "防止密码、令牌和内部句柄意外泄露的必备手段。"
      }
    }
  },
  {
    "id": "go-08",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Mutatók (`*T`) és opcionális mezők",
      "en": "Pointers (`*T`) & Optional Values",
      "zh": "指针 (`*T`) 与可选字段表示"
    },
    "summary": {
      "hu": "Címképzés (`&`), dereferálás (`*`) és biztonságos `nil`-ellenőrzés.",
      "en": "Address-of (`&`), dereferencing (`*`), and nil-safe pointer guards.",
      "zh": "取地址 (`&`)、解引用 (`*`) 以及防范空指针的 `nil` 守卫。"
    },
    "agenticNote": {
      "hu": "A `nil` pointer dereferálás a leggyakoribb Go futásidejű panic — mindig ellenőrizd `if p != nil` feltétellel!",
      "en": "Nil-pointer dereference is the #1 Go runtime panic—always guard with `if p != nil` before `*p`!",
      "zh": "空指针解引用是 Go 最常见的运行时 panic——解引用 `*p` 前务必检查 `if p != nil`！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc intPtr(v int) *int { return &v }\n\nfunc show(name string, temp *int) {\n\tif temp == nil {\n\t\tfmt.Printf(\"%s: OFFLINE\\n\", name)\n\t\treturn\n\t}\n\tfmt.Printf(\"%s: %dC\\n\", name, *temp)\n}\n\nfunc main() {\n\tshow(\"Hill\", intPtr(0))\n\tshow(\"Lake\", nil)\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "intPtr(0)",
            "v": "*int -> 0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Go escape analysis automatikusan a heap-re teszi `v`-t — nincs dangling pointer, mint C-ben!",
          "en": "Go escape analysis safely heap-allocates `v`—no dangling pointer UB like C!",
          "zh": "Go 逃逸分析会自动将 `v` 分配到堆上，绝无 C 语言悬垂指针问题！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "guard",
            "v": "temp == nil"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "Az explicit `nil` vizsgálat védi a `*temp` dereferálást.",
          "en": "The explicit `nil` guard protects `*temp` dereferencing.",
          "zh": "显式 `nil` 判断确保 `*temp` 解引用绝对安全。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "Lake",
            "v": "nil -> OFFLINE"
          }
        ],
        "out": [
          "Hill: 0C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "A `0` és a `nil` tökéletesen különválik.",
          "en": "`0` and `nil` remain cleanly distinct.",
          "zh": "`0` 与 `nil` 泾渭分明。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Biztonságos-e lokális változó címét (`return &v`) visszaadni egy Go függvényből?",
        "en": "Is returning the address of a local variable (`return &v`) safe in Go?",
        "zh": "在 Go 函数中返回局部变量地址（`return &v`）安全吗？"
      },
      "opts": [
        {
          "hu": "Nem, undefined behavior mint C-ben",
          "en": "No, it causes undefined behavior like C",
          "zh": "不安全，像 C 一样是未定义行为"
        },
        {
          "hu": "Igen, a Go fordító escape analysis révén biztonságosan a heap-re mozgatja",
          "en": "Yes, Go's escape analysis automatically allocates it safely on the heap",
          "zh": "安全，Go 编译器会通过逃逸分析自动将其分配到堆上"
        },
        {
          "hu": "Csak globális változóval működik",
          "en": "Only works for globals",
          "zh": "仅全局变量可行"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A Go escape analysis garantálja a memóriabiztonságot mutatók visszaadásakor.",
        "en": "Go's compiler proves pointer lifetimes and promotes escaping locals to the heap safely.",
        "zh": "Go 编译器自动分析指针逃逸并安全提升至堆分配。"
      }
    }
  },
  {
    "id": "go-09",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Metódusok és implicit interfészek",
      "en": "Methods & Implicit Interfaces",
      "zh": "方法接收者与隐式接口"
    },
    "summary": {
      "hu": "Kis, 1-2 metódusos interfészek („Accept interfaces, return structs”).",
      "en": "Small 1–2 method interfaces following 'Accept interfaces, return structs'.",
      "zh": "遵循“接收接口、返回结构体”原则的精简隐式接口设计。"
    },
    "agenticNote": {
      "hu": "A kis interfészek (pl. `Tool` egyetlen `Run` metódussal) triviálissá teszik az LLM- és MCP-eszközök unit tesztelését.",
      "en": "Tiny interfaces (e.g., `Tool` with one `Run` method) make agent and MCP unit testing effortless.",
      "zh": "精简单方法接口让智能体与 MCP 工具的单元测试变得极其轻松。"
    },
    "code": "package main\n\nimport \"fmt\"\n\ntype Tool interface {\n\tRun(arg string) string\n}\n\ntype Echo struct{}\n\nfunc (Echo) Run(arg string) string { return \"echo:\" + arg }\n\nfunc invoke(t Tool, in string) { fmt.Println(t.Run(in)) }\n\nfunc main() { invoke(Echo{}, \"ready\") }",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "interface",
            "v": "Tool { Run(string) string }"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Go-ban nincs `implements` kulcsszó: a típus automatikusan megvalósítja az interfészt.",
          "en": "Go has no `implements` keyword—interfaces are satisfied implicitly.",
          "zh": "Go 无需 `implements` 关键字，只要实现方法即自动满足接口。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "receiver",
            "v": "Echo.Run"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Érték-receiver (`Echo`) használható, mert a metódus nem módosít belső mezőt.",
          "en": "A value receiver works cleanly since `Run` doesn't mutate state.",
          "zh": "由于不修改内部状态，采用值接收者即可。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "called",
            "v": "invoke(Echo{}, 'ready')"
          }
        ],
        "out": [
          "echo:ready"
        ],
        "explain": {
          "hu": "Laza csatolás külső könyvtárak megváltoztatása nélkül.",
          "en": "Decoupled polymorphism without touching upstream packages.",
          "zh": "无需修改上游包即可实现解耦多态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a híres Go interfész tervezési elv?",
        "en": "What is the classic Go interface design proverb?",
        "zh": "Go 接口设计的经典谚语是什么？"
      },
      "opts": [
        {
          "hu": "Fogadj el kis interfészeket, adj vissza konkrét struct-okat",
          "en": "Accept interfaces, return concrete structs",
          "zh": "接收接口，返回具体结构体"
        },
        {
          "hu": "Minden struct-hoz írj 20 metódusos interfészt",
          "en": "Write a 20-method interface for every struct",
          "zh": "为每个结构体编写包含 20 个方法的接口"
        },
        {
          "hu": "Használj mindenhol `any`-t",
          "en": "Use `any` everywhere",
          "zh": "到处使用 `any`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A fogyasztó oldalon definiált apró interfészek tartják tisztán és tesztelhetően a Go kódbázisokat.",
        "en": "Consumer-defined tiny interfaces keep Go codebases modular and easily mockable.",
        "zh": "由调用方按需定义小接口，使 Go 代码高度模块化且易于 mock。"
      }
    }
  },
  {
    "id": "go-10",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`defer` és erőforrás-felszabadítás",
      "en": "`defer` & Deterministic Cleanup",
      "zh": "`defer` 与确定性资源清理"
    },
    "summary": {
      "hu": "LIFO végrehajtású `defer` fájlok, HTTP body-k és mutexek biztonságos lezárására.",
      "en": "LIFO `defer` cleanup for files, HTTP response bodies, and mutex locks.",
      "zh": "后进先出的 `defer` 机制，确保文件、响应体与锁安全释放。"
    },
    "agenticNote": {
      "hu": "Mindig írd le a `defer resp.Body.Close()` sort közvetlenül az `if err != nil` után — különben elszivárognak a TCP socketek!",
      "en": "Always place `defer resp.Body.Close()` right after `if err != nil` so HTTP clients never leak sockets!",
      "zh": "紧接 `if err != nil` 后立刻写 `defer resp.Body.Close()`，避免连接池与套接字泄漏！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc work() {\n\tfmt.Println(\"1. open\")\n\tdefer fmt.Println(\"3. close\")\n\tfmt.Println(\"2. process\")\n}\n\nfunc main() { work() }",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "step",
            "v": "open resource"
          }
        ],
        "out": [
          "1. open"
        ],
        "explain": {
          "hu": "Az erőforrás megnyitása után azonnal regisztráljuk a lezárást.",
          "en": "Acquire the resource first, then immediately schedule cleanup.",
          "zh": "获取资源后第一时间注册清理逻辑。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "defer stack",
            "v": "[\"3. close\"]"
          }
        ],
        "out": [
          "1. open",
          "2. process"
        ],
        "explain": {
          "hu": "A `defer` megjegyzi a hívást, de csak a `work()` visszatérésekor futtatja.",
          "en": "`defer` schedules execution for when `work()` returns (even on early return).",
          "zh": "`defer` 推迟至 `work()` 返回时执行（提前 return 亦会触发）。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "unwind",
            "v": "LIFO executed"
          }
        ],
        "out": [
          "1. open",
          "2. process",
          "3. close"
        ],
        "explain": {
          "hu": "Garantált felszabadítás minden kilépési ágon.",
          "en": "Guaranteed cleanup across every return path.",
          "zh": "所有返回路径均保证执行清理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen sorrendben futnak le egy függvényben regisztrált `defer` utasítások?",
        "en": "In what order do multiple `defer` statements execute when a function returns?",
        "zh": "函数内注册的多个 `defer` 按什么顺序执行？"
      },
      "opts": [
        {
          "hu": "FIFO (elsőként regisztrált fut először)",
          "en": "FIFO (first registered runs first)",
          "zh": "先进先出（先注册先执行）"
        },
        {
          "hu": "LIFO (utolsóként regisztrált fut először — verem sorrend)",
          "en": "LIFO (last registered runs first — stack order)",
          "zh": "后进先出（栈顺序，最后注册最先执行）"
        },
        {
          "hu": "Véletlen sorrendben",
          "en": "Random order",
          "zh": "随机顺序"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A LIFO sorrend biztosítja, hogy a külső erőforrás a belső után záródjon le.",
        "en": "LIFO ensures outer resources close after inner dependent resources.",
        "zh": "后进先出确保内层依赖先关闭、外层资源后释放。"
      }
    }
  },
  {
    "id": "go-11",
    "num": 11,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Hibacsomagolás: `%w`, `errors.Is` és `errors.As`",
      "en": "Error Wrapping: `%w`, `errors.Is` & `errors.As`",
      "zh": "错误包装：`%w`、`errors.Is` 与 `errors.As`"
    },
    "summary": {
      "hu": "Kontextus hozzáadása hibákhoz az eredeti hiba elvesztése nélkül.",
      "en": "Add call-site context with `fmt.Errorf(\"%w\")` while preserving sentinel inspection.",
      "zh": "通过 `fmt.Errorf(\"%w\")` 附加上下文同时保留原始哨兵错误识别能力。"
    },
    "agenticNote": {
      "hu": "Sose vizsgálj hibát string-egyezéssel (`err.Error() == ...`) — használj `errors.Is(err, ErrOffline)`-t!",
      "en": "Never match errors by string text—always inspect wrapped chains with `errors.Is` or `errors.As`!",
      "zh": "切勿用字符串比对错误文本，应始终使用 `errors.Is` 或 `errors.As` 穿透错误链！"
    },
    "code": "package main\n\nimport (\n\t\"errors\"\n\t\"fmt\"\n)\n\nvar ErrOffline = errors.New(\"sensor offline\")\n\nfunc readLake() error {\n\treturn fmt.Errorf(\"lake poll: %w\", ErrOffline)\n}\n\nfunc main() {\n\terr := readLake()\n\tfmt.Println(\"is offline:\", errors.Is(err, ErrOffline), \"|\", err)\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "sentinel",
            "v": "ErrOffline"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A csomagszintű sentinel hiba (`Err...`) lehetővé teszi a hívók pontos döntését.",
          "en": "Package-level sentinel errors (`Err...`) let callers branch cleanly.",
          "zh": "包级哨兵错误（`Err...`）便于调用方做精准判断。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "wrapped",
            "v": "\"lake poll: sensor offline\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `%w` ige megőrzi az eredeti `ErrOffline`-t a hibaláncban.",
          "en": "The `%w` verb wraps `ErrOffline` while preserving the unwrap chain.",
          "zh": "`%w` 动词在附加文本的同时保留底层错误链。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "errors.Is",
            "v": "true"
          }
        ],
        "out": [
          "is offline: true | lake poll: sensor offline"
        ],
        "explain": {
          "hu": "Az `errors.Is` több rétegen át is megtalálja az eredeti okot.",
          "en": "`errors.Is` unwraps arbitrarily deep chains to match `ErrOffline`.",
          "zh": "`errors.Is` 可穿透多层包装精准匹配 `ErrOffline`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség a `%v` és a `%w` között `fmt.Errorf`-ben?",
        "en": "What is the difference between `%v` and `%w` in `fmt.Errorf`?",
        "zh": "`fmt.Errorf` 中 `%v` 与 `%w` 有何区别？"
      },
      "opts": [
        {
          "hu": "A `%w` megőrzi az eredeti hibát az `errors.Is`/`errors.As` lánc számára, a `%v` csak szöveggé alakítja",
          "en": "`%w` wraps the error for `errors.Is`/`errors.As`, whereas `%v` formats text only",
          "zh": "`%w` 保留错误链供 `errors.Is`/`errors.As` 检查，而 `%v` 仅格式化为文本"
        },
        {
          "hu": "A `%w` csak figyelmeztetésekre való",
          "en": "`%w` is only for warnings",
          "zh": "`%w` 仅用于警告"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig `%w`-t használj, ha a hívónak azonosítania kell a mögöttes hibát (pl. `context.DeadlineExceeded`).",
        "en": "Use `%w` whenever callers need to detect underlying errors like `context.DeadlineExceeded`.",
        "zh": "只要调用方可能需要检测底层错误（如超时），就必须用 `%w`。"
      }
    }
  },
  {
    "id": "go-12",
    "num": 12,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Generikusok és `slices` / `maps` standard csomagok",
      "en": "Generics & Stdlib `slices` / `maps`",
      "zh": "泛型与标准库 `slices` / `maps` 包"
    },
    "summary": {
      "hu": "Típusbiztos generikus segédfüggvények (`[T comparable]`, `cmp.Ordered`).",
      "en": "Type-safe generics with `comparable` and `cmp.Ordered` constraints.",
      "zh": "基于 `comparable` 与 `cmp.Ordered` 约束的类型安全泛型函数。"
    },
    "agenticNote": {
      "hu": "Használd a standard `slices.Contains` és `slices.SortFunc` függvényeket — kevesebb egyedi kód, kevesebb bug.",
      "en": "Prefer stdlib `slices.Contains` and `slices.SortFunc` over hand-rolled loops.",
      "zh": "优先使用标准库 `slices.Contains` 与 `slices.SortFunc`，减少手写循环漏洞。"
    },
    "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\nfunc MaxOf[T cmp.Ordered](vals []T) (T, bool) {\n\tvar zero T\n\tif len(vals) == 0 {\n\t\treturn zero, false\n\t}\n\treturn slices.Max(vals), true\n}\n\nfunc main() {\n\tm, ok := MaxOf([]int{-7, -2, 0})\n\tfmt.Println(m, ok)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "constraint",
            "v": "T cmp.Ordered"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `cmp.Ordered` minden összehasonlítható (`<`, `>`) számot és stringet megenged.",
          "en": "`cmp.Ordered` constrains `T` to all ordered numeric and string types.",
          "zh": "`cmp.Ordered` 约束 `T` 为所有支持大小比较的数值与字符串类型。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "guard",
            "v": "empty slice safe"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Üres szeletnél `slices.Max` pánikolna — a `(zero, false)` védőág teljesen biztonságossá teszi.",
          "en": "Guarding `len(vals) == 0` avoids `slices.Max` panicking on empty inputs.",
          "zh": "判空守卫避免空切片调用 `slices.Max` 时触发 panic。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "result",
            "v": "0, true"
          }
        ],
        "out": [
          "0 true"
        ],
        "explain": {
          "hu": "Típusbiztos generikus eredmény futásidejű reflexió nélkül.",
          "en": "Zero-reflection generic result at native compiled speed.",
          "zh": "零反射、原生编译速度的泛型计算结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik constraint szükséges a `<` és `>` operátorok használatához egy Go generikus függvényben?",
        "en": "Which constraint allows `<` and `>` operators inside a generic Go function?",
        "zh": "在 Go 泛型函数中使用 `<` 和 `>` 需要哪个类型约束？"
      },
      "opts": [
        {
          "hu": "`any`",
          "en": "`any`",
          "zh": "`any`"
        },
        {
          "hu": "`cmp.Ordered`",
          "en": "`cmp.Ordered`",
          "zh": "`cmp.Ordered`"
        },
        {
          "hu": "`error`",
          "en": "`error`",
          "zh": "`error`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `cmp.Ordered` a standard könyvtár hivatalos constraintje rendezhető típusokhoz.",
        "en": "`cmp.Ordered` is the stdlib constraint for all ordered types.",
        "zh": "`cmp.Ordered` 是标准库提供的可排序类型约束。"
      }
    }
  },
  {
    "id": "go-13",
    "num": 13,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Go 1.23+ Iterátorok (`iter.Seq`)",
      "en": "Go 1.23+ Iterators (`iter.Seq`)",
      "zh": "Go 1.23+ 标准迭代器 (`iter.Seq`)"
    },
    "summary": {
      "hu": "Lusta adatfolyamok szabványos `range` ciklussal (`func(yield func(T) bool)`).",
      "en": "Lazy push iterators integrated natively with `for ... range`.",
      "zh": "与原生 `for ... range` 无缝融合的惰性迭代器。"
    },
    "agenticNote": {
      "hu": "Az `iter.Seq[Chunk]` ideális nagy kódbázisok fájljainak lusta bejárásához RAG indexelés közben.",
      "en": "`iter.Seq[Chunk]` streams repository chunks lazily during local RAG indexing.",
      "zh": "`iter.Seq[Chunk]` 非常适合在本地 RAG 索引时惰性流式读取代码切片。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"iter\"\n)\n\nfunc ActiveTemps(in []*int) iter.Seq[int] {\n\treturn func(yield func(int) bool) {\n\t\tfor _, p := range in {\n\t\t\tif p != nil && !yield(*p) {\n\t\t\t\treturn\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunc main() {\n\ta, b := 0, -4\n\tfor t := range ActiveTemps([]*int{&a, nil, &b}) {\n\t\tfmt.Println(t)\n\t}\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "return",
            "v": "iter.Seq[int]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `iter.Seq[int]` standard push-iterátor, amely közvetlenül `for range`-dzsel fogyasztható.",
          "en": "`iter.Seq[int]` is Go's standard iterator usable directly in `for range`.",
          "zh": "`iter.Seq[int]` 可直接在 `for range` 中迭代消费。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "yield",
            "v": "respects break"
          }
        ],
        "out": [
          "0"
        ],
        "explain": {
          "hu": "Ha a hívó `break`-kel kilép, `yield(*p)` `false`-t ad vissza és azonnal leállunk.",
          "en": "If the caller breaks early, `yield(*p)` returns `false` so iteration halts immediately.",
          "zh": "调用方提前 `break` 时 `yield` 返回 `false`，迭代器立即停止。"
        }
      },
      {
        "line": 20,
        "state": [
          {
            "k": "emitted",
            "v": "0, -4 (nil skipped)"
          }
        ],
        "out": [
          "0",
          "-4"
        ],
        "explain": {
          "hu": "Nulla köztes szelet allokációval szűrtük ki a `nil`-t.",
          "en": "Filtered out `nil` with zero intermediate slice allocations.",
          "zh": "零中间切片分配，优雅过滤 `nil`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelez a `yield(v)` `false` visszatérési értéke egy Go `iter.Seq` iterátorban?",
        "en": "What does `yield(v)` returning `false` signal inside a Go `iter.Seq` iterator?",
        "zh": "在 Go `iter.Seq` 迭代器中，`yield(v)` 返回 `false` 表示什么？"
      },
      "opts": [
        {
          "hu": "A hívó megszakította a ciklust (`break`/`return`), így az iterátornak azonnal le kell állnia",
          "en": "The caller stopped iterating (`break`/`return`), so the iterator must return immediately",
          "zh": "调用方已中止循环（`break`/`return`），迭代器必须立即退出"
        },
        {
          "hu": "Újra kell küldeni ugyanazt az elemet",
          "en": "Retry sending the same value",
          "zh": "需要重发当前元素"
        },
        {
          "hu": "Memóriahiba történt",
          "en": "Out of memory error",
          "zh": "发生内存溢出"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha `yield` hamis után újra hívod `yield`-et, a Go futtatókörnyezet pánikot dob a protokoll megsértése miatt.",
        "en": "Calling `yield` again after it returns `false` triggers a runtime panic.",
        "zh": "`yield` 返回 `false` 后继续调用会触发运行时 panic。"
      }
    }
  },
  {
    "id": "go-14",
    "num": 14,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Beágyazás (Embedding) öröklődés helyett",
      "en": "Struct Embedding Over Inheritance",
      "zh": "组合嵌套取代类继承"
    },
    "summary": {
      "hu": "Tiszta kompozíció metódus-előléptetéssel és osztálysablonok nélkül.",
      "en": "Clean composition with method promotion—no fragile inheritance trees.",
      "zh": "借助字段嵌套与方法提升实现清晰组合，告别脆弱继承树。"
    },
    "agenticNote": {
      "hu": "Beágyazással (`AuditMeta`) minden MCP válasz automatikusan megkapja a `TraceID` mezőt és metódusait.",
      "en": "Embedding `AuditMeta` gives every MCP response automatic `TraceID` fields and helpers.",
      "zh": "通过嵌套 `AuditMeta`，所有 MCP 响应自动拥有 `TraceID` 字段与辅助方法。"
    },
    "code": "package main\n\nimport \"fmt\"\n\ntype AuditMeta struct{ TraceID string }\n\nfunc (m AuditMeta) Tag() string { return \"[\" + m.TraceID + \"]\" }\n\ntype ToolReply struct {\n\tAuditMeta\n\tOutput string\n}\n\nfunc main() {\n\tr := ToolReply{AuditMeta: AuditMeta{TraceID: \"tr-7\"}, Output: \"ok\"}\n\tfmt.Println(r.Tag(), r.Output)\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "embedded",
            "v": "AuditMeta in ToolReply"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A név nélküli mező előlépteti az `AuditMeta` mezőit és metódusait `ToolReply`-ra.",
          "en": "An anonymous embedded field promotes `AuditMeta` fields and methods onto `ToolReply`.",
          "zh": "匿名嵌套字段会将 `AuditMeta` 的字段和方法提升至 `ToolReply`。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "r.Tag()",
            "v": "\"[tr-7]\""
          }
        ],
        "out": [
          "[tr-7] ok"
        ],
        "explain": {
          "hu": "Közvetlenül hívható a `r.Tag()` anélkül, hogy mély öröklődési láncot építenénk.",
          "en": "Call `r.Tag()` directly without brittle class hierarchies.",
          "zh": "直接调用 `r.Tag()`，无需复杂继承体系。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "composition",
            "v": "clean"
          }
        ],
        "out": [
          "[tr-7] ok"
        ],
        "explain": {
          "hu": "Könnyen karbantartható és ágensek számára átlátható adatstruktúra.",
          "en": "Maintainable, flat composition that agents reason about easily.",
          "zh": "结构扁平清晰，极利于智能体理解与重构。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan támogatja a Go a kód újrafelhasználását osztályöröklődés helyett?",
        "en": "How does Go favor code reuse instead of class inheritance?",
        "zh": "Go 如何取代传统类继承来实现代码复用？"
      },
      "opts": [
        {
          "hu": "Struct beágyazással (kompozíció) és implicit interfészekkel",
          "en": "Through struct embedding (composition) and implicit interfaces",
          "zh": "通过结构体嵌套组合与隐式接口"
        },
        {
          "hu": "Többszörös `extends` kulcsszóval",
          "en": "Multiple `extends` clauses",
          "zh": "使用多重 `extends` 关键字"
        },
        {
          "hu": "Preprocessor makrókkal",
          "en": "C preprocessor macros",
          "zh": "使用预处理器宏"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kompozíció elkerüli a gyémánt-öröklődési problémát és lazán csatolt marad.",
        "en": "Composition avoids fragile base classes and diamond inheritance.",
        "zh": "组合避免脆弱基类与菱形继承问题。"
      }
    }
  },
  {
    "id": "go-15",
    "num": 15,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Táblázatos tesztek (`go test` + `t.Run`)",
      "en": "Table-Driven Tests with `go test`",
      "zh": "表驱动测试（`go test` 与 `t.Run`）"
    },
    "summary": {
      "hu": "A Go arany szabványa: nevesített altesztek és nulla külső tesztkeretrendszer.",
      "en": "Go's gold standard: named subtests via `t.Run` with zero external frameworks.",
      "zh": "Go 黄金测试范式：零外部框架依赖的 `t.Run` 命名子测试。"
    },
    "agenticNote": {
      "hu": "A `go test -race ./...` minden Go ágens kötelező regressziós és adatverseny-ellenőrző kapuja!",
      "en": "`go test -race ./...` is the mandatory regression and data-race gate for Go coding agents!",
      "zh": "`go test -race ./...` 是 Go 智能体必跑的回归与数据竞争检查门禁！"
    },
    "code": "package weather\n\nimport \"testing\"\n\nfunc TestWarmest(t *testing.T) {\n\tcases := []struct {\n\t\tname string\n\t\twant bool\n\t}{\n\t\t{\"zero_is_online\", true},\n\t\t{\"all_offline\", false},\n\t}\n\tfor _, tc := range cases {\n\t\tt.Run(tc.name, func(t *testing.T) {\n\t\t\tif tc.name == \"\" {\n\t\t\t\tt.Fatalf(\"empty test name\")\n\t\t\t}\n\t\t})\n\t}\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "cases",
            "v": "2 table rows"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A táblázatos teszt minden peremesetet egyetlen tiszta slice-ban gyűjt össze.",
          "en": "Table-driven tests declare every edge case in one clean slice.",
          "zh": "表驱动测试在一个结构体切片中集中列出全部边界用例。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "subtest",
            "v": "t.Run(tc.name)"
          }
        ],
        "out": [
          "--- PASS: TestWarmest/zero_is_online"
        ],
        "explain": {
          "hu": "A `t.Run` külön futtatható alteszteket hoz létre (`go test -run TestWarmest/zero`).",
          "en": "`t.Run` creates individually runnable subtests (`go test -run TestWarmest/zero`).",
          "zh": "`t.Run` 生成可单独筛选运行的命名子测试。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "go test",
            "v": "PASS"
          }
        ],
        "out": [
          "--- PASS: TestWarmest/zero_is_online",
          "--- PASS: TestWarmest/all_offline",
          "PASS"
        ],
        "explain": {
          "hu": "Villámgyors, beépített tesztfuttató külső csomagok nélkül.",
          "en": "Blazing-fast stdlib test runner with zero dependencies.",
          "zh": "标准库原生高速测试，无需额外依赖。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kapcsol be a `-race` zászló a `go test -race ./...` parancsban?",
        "en": "What does the `-race` flag enable in `go test -race ./...`?",
        "zh": "`go test -race ./...` 中的 `-race` 标志启用了什么检测？"
      },
      "opts": [
        {
          "hu": "A beépített futásidejű adatverseny (data race) detektort",
          "en": "The built-in runtime data-race detector",
          "zh": "内置的运行时数据竞争（data race）检测器"
        },
        {
          "hu": "Gyorsabb tömörítést",
          "en": "Faster zip compression",
          "zh": "更快的压缩"
        },
        {
          "hu": "Kikapcsolja a goroutine-okat",
          "en": "Disables goroutines",
          "zh": "禁用 goroutine"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Go race detector elkapja a szinkronizálatlan párhuzamos írás/olvasás bugokat tesztidőben.",
        "en": "Go's race detector catches unsynchronized concurrent reads/writes immediately during tests.",
        "zh": "Go 竞争检测器在测试阶段即可精准捕获并发读写冲突。"
      }
    }
  },
  {
    "id": "go-16",
    "num": 16,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Szövegek, `strings.Builder` és UTF-8 rúnák",
      "en": "Strings, `strings.Builder` & UTF-8 Runes",
      "zh": "字符串、`strings.Builder` 与 UTF-8 符文"
    },
    "summary": {
      "hu": "O(N) szövegösszefűzés és helyes magyar/kínai karakterkezelés `rune`-okkal.",
      "en": "O(N) string building and accurate UTF-8 rune handling for HU/EN/中文 text.",
      "zh": "O(N) 高效拼接与正确处理中匈多字节字符的 `rune` 迭代。"
    },
    "agenticNote": {
      "hu": "A `len(s)` Go-ban bájtokat számol, nem karaktereket! Prompt-csonkolásnál mindig `[]rune`-t vagy `utf8.RuneCountInString`-et használj.",
      "en": "`len(s)` counts UTF-8 bytes, not characters! Use `utf8.RuneCountInString` when truncating multilingual prompts.",
      "zh": "`len(s)` 统计的是字节而非字符！截断多语言提示词时务必使用 `[]rune` 或 `utf8.RuneCountInString`。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"strings\"\n\t\"unicode/utf8\"\n)\n\nfunc main() {\n\tvar b strings.Builder\n\tb.WriteString(\"Budapest · 中文\")\n\ts := b.String()\n\tfmt.Printf(\"bytes=%d runes=%d\\n\", len(s), utf8.RuneCountInString(s))\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "builder",
            "v": "strings.Builder (O(N))"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `strings.Builder` elkerüli a cikluson belüli O(N²) string-másolást.",
          "en": "`strings.Builder` avoids O(N²) allocations when concatenating in loops.",
          "zh": "`strings.Builder` 避免循环中重复拷贝字符串造成的 O(N²) 开销。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "bytes",
            "v": "18"
          },
          {
            "k": "runes",
            "v": "13"
          }
        ],
        "out": [
          "bytes=18 runes=13"
        ],
        "explain": {
          "hu": "A kínai karakterek és a `·` több bájtot foglalnak UTF-8-ban, mint 1.",
          "en": "Chinese characters and `·` span multiple UTF-8 bytes.",
          "zh": "中文字符与间隔号在 UTF-8 中占多字节，字节数大于字符数。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "utf8",
            "v": "safe"
          }
        ],
        "out": [
          "bytes=18 runes=13"
        ],
        "explain": {
          "hu": "Így sose vágunk ketté több-bájtos UTF-8 karaktert.",
          "en": "Prevents corrupting multibyte UTF-8 glyphs during truncation.",
          "zh": "彻底避免按字节截断破坏多字节 UTF-8 字符。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `len(\"中文\")` Go-ban?",
        "en": "What does `len(\"中文\")` return in Go?",
        "zh": "在 Go 中 `len(\"中文\")` 返回多少？"
      },
      "opts": [
        {
          "hu": "`2` (karakterek száma)",
          "en": "`2` (character count)",
          "zh": "`2`（字符数）"
        },
        {
          "hu": "`6` (UTF-8 bájtok száma)",
          "en": "`6` (UTF-8 byte count)",
          "zh": "`6`（UTF-8 字节数）"
        },
        {
          "hu": "`4`",
          "en": "`4`",
          "zh": "`4`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "Mindkét kínai karakter 3 bájt UTF-8-ban; a karakterek számához használd `utf8.RuneCountInString`-et.",
        "en": "Each Chinese character takes 3 UTF-8 bytes; use `utf8.RuneCountInString` for rune counts.",
        "zh": "每个汉字在 UTF-8 中占 3 字节，字符数应使用 `utf8.RuneCountInString`。"
      }
    }
  },
  {
    "id": "go-17",
    "num": 17,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Go modulok (`go.mod`) és `internal/` csomagok",
      "en": "Go Modules (`go.mod`) & `internal/` Packages",
      "zh": "Go 模块 (`go.mod`) 与 `internal/` 边界"
    },
    "summary": {
      "hu": "Fordító által kikényszerített belső csomag-láthatóság és tiszta `go.sum`.",
      "en": "Compiler-enforced `internal/` encapsulation and verifiable `go.sum` checksums.",
      "zh": "由编译器强制保障的 `internal/` 内部封装与 `go.sum` 校验。"
    },
    "agenticNote": {
      "hu": "A `cmd/mcp/main.go` + `internal/agent` könyvtárszerkezet megakadályozza, hogy külső csomagok rátámaszkodjanak belső API-kra.",
      "en": "Putting private logic under `internal/` lets the Go compiler enforce clean architectural boundaries.",
      "zh": "将私有实现置于 `internal/` 下，由编译器强制守住架构边界。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"runtime/debug\"\n)\n\nfunc main() {\n\tif info, ok := debug.ReadBuildInfo(); ok {\n\t\tfmt.Println(\"Go version:\", info.GoVersion)\n\t}\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "buildinfo",
            "v": "embedded in binary"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Go minden binárisba beágyazza a modul- és függőség-metaadatokat (`debug.ReadBuildInfo`).",
          "en": "Go embeds exact module and dependency metadata into every binary via `debug.ReadBuildInfo`.",
          "zh": "Go 自动将精确的模块与版本元数据嵌入二进制文件。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "GoVersion",
            "v": "go1.24"
          }
        ],
        "out": [
          "Go version: go1.24"
        ],
        "explain": {
          "hu": "A `go version -m ./app` parancs még a forráskód nélkül is listázza a csomagokat.",
          "en": "`go version -m ./app` audits exact dependency versions straight from the binary.",
          "zh": "用 `go version -m ./app` 即可直接对成品二进制执行供应链审计。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "supply_chain",
            "v": "verified via go.sum"
          }
        ],
        "out": [
          "Go version: go1.24"
        ],
        "explain": {
          "hu": "Kriptográfiailag ellenőrzött ellátási lánc alapból.",
          "en": "Cryptographically verified dependency supply chain out of the box.",
          "zh": "开箱即用的加密校验依赖供应链。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen különleges szabály vonatkozik az `internal/` könyvtárra Go projektekben?",
        "en": "What special rule does the Go compiler enforce for an `internal/` directory?",
        "zh": "Go 编译器对 `internal/` 目录施加了什么特殊规则？"
      },
      "opts": [
        {
          "hu": "Csak a szülő könyvtárfáján belüli csomagok importálhatják — külső modulok nem",
          "en": "Only packages rooted at its parent directory may import it—external modules cannot",
          "zh": "仅限其父目录树内的包可导入，外部模块禁止引用"
        },
        {
          "hu": "Kihagyja a tesztekből",
          "en": "Excluded from `go test`",
          "zh": "会被 `go test` 跳过"
        },
        {
          "hu": "Titkosítja a fájlokat",
          "en": "Encrypts source files",
          "zh": "加密源码文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `internal/` fordítási idejű architektúra-védelem nagy csapatoknak és ágenseknek.",
        "en": "`internal/` provides compiler-enforced encapsulation across teams and agents.",
        "zh": "`internal/` 为团队与智能体提供编译期强封装边界。"
      }
    }
  },
  {
    "id": "go-18",
    "num": 18,
    "track": "types",
    "tier": "free",
    "title": {
      "hu": "Go 1.24 `os.Root`: Symlink- és Traversal-biztos fájlkezelés",
      "en": "Go 1.24 `os.Root`: Traversal-Proof File I/O",
      "zh": "Go 1.24 `os.Root`：防路径穿越与符号链接逃逸"
    },
    "summary": {
      "hu": "A Go 1.24 új `os.OpenRoot` API-ja OS-szinten akadályozza meg a könyvtár-kiszökést.",
      "en": "Go 1.24's `os.OpenRoot` blocks `../` and symlink escapes at the OS syscall level.",
      "zh": "Go 1.24 全新 `os.OpenRoot` 在系统调用层面彻底封堵 `../` 与符号链接逃逸。"
    },
    "agenticNote": {
      "hu": "MCP fájlolvasó eszközökhöz Go 1.24-ben MINDIG használj `os.OpenRoot(workspace)`-ot kézi string-szűrés helyett!",
      "en": "In Go 1.24 MCP file tools, ALWAYS use `os.OpenRoot(workspace)` instead of brittle string path checks!",
      "zh": "在 Go 1.24 MCP 文件工具中务必使用 `os.OpenRoot(workspace)`，彻底取代脆弱的字符串路径校验！"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"os\"\n)\n\nfunc main() {\n\troot, err := os.OpenRoot(\".\")\n\tif err != nil {\n\t\tpanic(err)\n\t}\n\tdefer root.Close()\n\t_, err = root.Open(\"../../etc/passwd\")\n\tfmt.Println(\"escape blocked:\", err != nil)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "os.OpenRoot",
            "v": "Go 1.24 sandbox handle"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `os.OpenRoot` egyetlen könyvtárra zárja le az összes fájl-műveletet.",
          "en": "`os.OpenRoot` confines every subsequent open/stat/read strictly inside that directory.",
          "zh": "`os.OpenRoot` 将后续所有打开与读写严格锁定在目标目录内。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "attempt",
            "v": "../../etc/passwd"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Még symlink-támadás (TOCTOU) esetén is elutasítja a kernel-szintű hívást.",
          "en": "Even symlink TOCTOU races are blocked cleanly at the OS level.",
          "zh": "连符号链接竞态（TOCTOU）都能在内核层面可靠拦截。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "blocked",
            "v": "true"
          }
        ],
        "out": [
          "escape blocked: true"
        ],
        "explain": {
          "hu": "Nulla harmadik fél csomag, maximális ágens-biztonság!",
          "en": "Zero external dependencies, rock-solid agent filesystem security!",
          "zh": "零第三方依赖实现军工级智能体文件系统安全！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen biztonsági problémát old meg natívan a Go 1.24 `os.OpenRoot`?",
        "en": "What security class does Go 1.24's `os.OpenRoot` solve natively?",
        "zh": "Go 1.24 新增的 `os.OpenRoot` 原生解决了哪类安全隐患？"
      },
      "opts": [
        {
          "hu": "Path traversal (`../`) és symlink könyvtár-kiszökés elleni OS-szintű védelem",
          "en": "OS-enforced prevention of path traversal (`../`) and symlink escapes",
          "zh": "操作系统级防范路径穿越（`../`）与符号链接逃逸"
        },
        {
          "hu": "SQL injekció",
          "en": "SQL injection",
          "zh": "SQL 注入"
        },
        {
          "hu": "CSS elrendezési hibák",
          "en": "CSS layout bugs",
          "zh": "CSS 布局错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az `os.Root` az egyik legnagyobb Go 1.24 ajándék MCP szerverek és fájl-ágensek számára.",
        "en": "`os.Root` is a landmark Go 1.24 feature for building safe MCP servers and file agents.",
        "zh": "`os.Root` 是 Go 1.24 为构建安全 MCP 服务器与文件智能体带来的里程碑特性。"
      }
    }
  },
  {
    "id": "go-19",
    "num": 19,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Goroutine-ok és `sync.WaitGroup`",
      "en": "Goroutines & `sync.WaitGroup`",
      "zh": "Goroutine 协程与 `sync.WaitGroup`"
    },
    "summary": {
      "hu": "Könnyűsúlyú (~2 KB) goroutine-ok és tiszta befejezés-bevárás.",
      "en": "Lightweight (~2 KB) goroutines coordinated cleanly with `sync.WaitGroup`.",
      "zh": "仅占约 2 KB 栈空间的轻量 goroutine 与 `sync.WaitGroup` 同步等待。"
    },
    "agenticNote": {
      "hu": "Mindig hívd a `wg.Add(1)`-et a `go func()` ELŐTT, különben versenyhelyzet miatt a `wg.Wait()` idő előtt visszatérhet!",
      "en": "Always call `wg.Add(1)` BEFORE `go func()`, or `wg.Wait()` can race and return prematurely!",
      "zh": "务必在 `go func()` 之前调用 `wg.Add(1)`，否则 `wg.Wait()` 可能竞态提前返回！"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tvar wg sync.WaitGroup\n\tfor _, name := range []string{\"Hill\", \"Park\"} {\n\t\twg.Add(1)\n\t\tgo func(s string) {\n\t\t\tdefer wg.Done()\n\t\t\tfmt.Println(\"polled:\", s)\n\t\t}(name)\n\t}\n\twg.Wait()\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "wg.Add(1)",
            "v": "before spawn"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A számlálót a goroutine indítása előtt növeljük.",
          "en": "Increment the WaitGroup counter before launching the goroutine.",
          "zh": "先增加 WaitGroup 计数再启动协程。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "defer wg.Done()",
            "v": "guaranteed decrement"
          }
        ],
        "out": [
          "polled: Hill",
          "polled: Park"
        ],
        "explain": {
          "hu": "A `defer wg.Done()` minden visszatérési ágon csökkenti a számlálót.",
          "en": "`defer wg.Done()` guarantees decrements even on early returns.",
          "zh": "`defer wg.Done()` 确保任何路径退出都会扣减计数。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "wg.Wait()",
            "v": "all workers joined"
          }
        ],
        "out": [
          "polled: Hill",
          "polled: Park"
        ],
        "explain": {
          "hu": "A fő goroutine tisztán megvárja az összes lekérdezést.",
          "en": "Main cleanly awaits all concurrent polls.",
          "zh": "主协程安全等待全部并发查询完成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hol kell meghívni a `wg.Add(1)`-et egy `go func()` indításakor?",
        "en": "Where must `wg.Add(1)` be called when spawning a goroutine?",
        "zh": "启动 goroutine 时应在何处调用 `wg.Add(1)`？"
      },
      "opts": [
        {
          "hu": "A `go func()` elindítása ELŐTT a hívó goroutine-ban",
          "en": "BEFORE `go func()` in the parent goroutine",
          "zh": "在父协程启动 `go func()` 之前"
        },
        {
          "hu": "A `wg.Wait()` után",
          "en": "After `wg.Wait()`",
          "zh": "在 `wg.Wait()` 之后"
        },
        {
          "hu": "A goroutine legutolsó sorában",
          "en": "On the final line inside the goroutine",
          "zh": "在 goroutine 最后一行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha a goroutine belsejében hívnád `wg.Add(1)`-et, a `wg.Wait()` lefuthatna még azelőtt, hogy a goroutine elindul.",
        "en": "Calling `wg.Add(1)` inside the goroutine races with `wg.Wait()`.",
        "zh": "在 goroutine 内部调用 `wg.Add(1)` 会与 `wg.Wait()` 发生竞态。"
      }
    }
  },
  {
    "id": "go-20",
    "num": 20,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Csatornák (`chan`) és `select`",
      "en": "Channels (`chan`) & `select`",
      "zh": "通道 (`chan`) 与 `select` 多路复用"
    },
    "summary": {
      "hu": "Kommunikációval megosztott memória és több csatorna nem-blokkoló figyelése.",
      "en": "Share memory by communicating, and multiplex channels cleanly with `select`.",
      "zh": "通过通信共享内存，用 `select` 优雅复用多条通道。"
    },
    "agenticNote": {
      "hu": "A `select` egy `<-ctx.Done()` ággal megakadályozza a goroutine-szivárgást, ha a fogadó már megszűnt.",
      "en": "Pairing `select` with `<-ctx.Done()` prevents goroutine leaks when receivers cancel early.",
      "zh": "在 `select` 中加入 `<-ctx.Done()` 分支可彻底杜绝 goroutine 泄漏。"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tch := make(chan string, 1)\n\tch <- \"Park:-2C\"\n\tselect {\n\tcase msg := <-ch:\n\t\tfmt.Println(\"received:\", msg)\n\tdefault:\n\t\tfmt.Println(\"empty\")\n\t}\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "ch",
            "v": "buffered chan(1)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az 1-es puffer lehetővé teszi az azonnali küldést blokkolás nélkül.",
          "en": "A buffer size of 1 lets a sender deliver without blocking.",
          "zh": "容量为 1 的缓冲通道允许发送方无阻塞投递。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "select",
            "v": "case msg := <-ch ready"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `select` az azonnal kész csatorna-ágat választja ki.",
          "en": "`select` picks the ready channel case immediately.",
          "zh": "`select` 立即调度已就绪的通道分支。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "msg",
            "v": "\"Park:-2C\""
          }
        ],
        "out": [
          "received: Park:-2C"
        ],
        "explain": {
          "hu": "A csatorna csak a küldő oldalon zárandó (`close(ch)`), sose a fogadónál!",
          "en": "Remember: only senders should `close(ch)`, never receivers!",
          "zh": "切记：仅发送方应调用 `close(ch)`，接收方切勿关闭通道！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik félnek szabad meghívnia a `close(ch)` függvényt egy Go csatornán?",
        "en": "Which side should call `close(ch)` on a Go channel?",
        "zh": "在 Go 中应当由哪一方调用 `close(ch)`？"
      },
      "opts": [
        {
          "hu": "Kizárólag a küldő oldalnak, mert zárt csatornára küldés panic-ot okoz",
          "en": "Only the sender side, because sending on a closed channel panics",
          "zh": "仅发送方，因为向已关闭通道发送数据会触发 panic"
        },
        {
          "hu": "Bármelyik fogadónak",
          "en": "Any receiver goroutine",
          "zh": "任意接收方"
        },
        {
          "hu": "Soha senkinek nem szabad lezárni",
          "en": "Channels can never be closed",
          "zh": "永远不能关闭通道"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `close(ch)` azt jelzi a fogadóknak (`for v := range ch`), hogy több adat már nem érkezik.",
        "en": "Closing signals receivers (`for v := range ch`) that no further values will arrive.",
        "zh": "关闭通道用于通知接收方数据流已结束。"
      }
    }
  },
  {
    "id": "go-21",
    "num": 21,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "`context.Context`: Időkorlátok és leállítási lánc",
      "en": "`context.Context`: Timeouts & Cancellation",
      "zh": "`context.Context`：超时与级联取消"
    },
    "summary": {
      "hu": "Minden hálózati és ágens-hívás első paramétere a `ctx context.Context`.",
      "en": "Propagate deadlines and cancellation cleanly across every API and tool call.",
      "zh": "将 `ctx context.Context` 作为首个参数，贯穿所有网络与智能体工具调用。"
    },
    "agenticNote": {
      "hu": "A `defer cancel()` hívása kötelező `context.WithTimeout` után, különben az időzítő erőforrása szivárog a lejáratig!",
      "en": "Always call `defer cancel()` after `context.WithTimeout` so timer resources release immediately!",
      "zh": "`context.WithTimeout` 后务必立刻 `defer cancel()`，避免定时器资源泄漏！"
    },
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 50*time.Millisecond)\n\tdefer cancel()\n\tselect {\n\tcase <-time.After(10 * time.Millisecond):\n\t\tfmt.Println(\"completed inside budget\")\n\tcase <-ctx.Done():\n\t\tfmt.Println(\"cancelled:\", ctx.Err())\n\t}\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "deadline",
            "v": "50ms timeout"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `WithTimeout` származtatott kontextusa 50ms múlva automatikusan lezárja a `Done()` csatornát.",
          "en": "`WithTimeout` closes `ctx.Done()` automatically once 50ms elapses.",
          "zh": "`WithTimeout` 在 50ms 到期后自动关闭 `ctx.Done()`。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "defer cancel()",
            "v": "zero timer leak"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `defer cancel()` korai befejezésnél azonnal felszabadítja az időzítőt.",
          "en": "`defer cancel()` frees timer resources immediately on early completion.",
          "zh": "`defer cancel()` 在提前完成时立刻释放底层定时器。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "elapsed",
            "v": "10ms < 50ms"
          }
        ],
        "out": [
          "completed inside budget"
        ],
        "explain": {
          "hu": "A művelet időkereten belül lefutott.",
          "en": "Operation succeeded cleanly within its deadline.",
          "zh": "任务在超时预算内顺利完成。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `defer cancel()` meghívása `context.WithTimeout` után?",
        "en": "Why must you always call `defer cancel()` after `context.WithTimeout`?",
        "zh": "调用 `context.WithTimeout` 后为何必须写 `defer cancel()`？"
      },
      "opts": [
        {
          "hu": "Azonnal felszabadítja a háttér-időzítőt és a szülő kontextus hivatkozását, ha a művelet hamarabb végez",
          "en": "Releases the background timer and parent link immediately when work finishes early",
          "zh": "任务提前结束时立即释放定时器资源与父上下文引用"
        },
        {
          "hu": "Különben a program nem fordul le",
          "en": "Otherwise it is a syntax error",
          "zh": "否则无法通过语法解析"
        },
        {
          "hu": "Megduplázza a timeout időt",
          "en": "Doubles the timeout duration",
          "zh": "使超时时间翻倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `go vet` külön figyelmeztet is az elfelejtett `cancel()` hívásokra (`lostcancel`).",
        "en": "`go vet` specifically checks for forgotten `cancel()` calls via its `lostcancel` analyzer.",
        "zh": "`go vet` 的 `lostcancel` 分析器专门检测遗漏的 `cancel()` 调用。"
      }
    }
  },
  {
    "id": "go-22",
    "num": 22,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "`sync.Mutex` és `sync/atomic` adatverseny ellen",
      "en": "`sync.Mutex` & `sync/atomic` Safety",
      "zh": "`sync.Mutex` 与 `sync/atomic` 并发安全"
    },
    "summary": {
      "hu": "Közös állapotok védelme lockkal és lock-free atomi számlálókkal.",
      "en": "Guard shared state with `sync.Mutex` or lock-free `atomic.Int64` counters.",
      "zh": "使用互斥锁与无锁原子计数器守护并发共享状态。"
    },
    "agenticNote": {
      "hu": "A `atomic.Int64` tökéletes lock-free token- és kérésszámláló több száz párhuzamos Go ágenshez.",
      "en": "`atomic.Int64` is ideal for lock-free token and request accounting across hundreds of concurrent agents.",
      "zh": "`atomic.Int64` 非常适合为数百并发智能体实现无锁 token 与请求计数。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tvar tokens atomic.Int64\n\ttokens.Add(350)\n\ttokens.Add(150)\n\tfmt.Println(\"total tokens:\", tokens.Load())\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "tokens",
            "v": "atomic.Int64 (0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A típusos `atomic.Int64` (Go 1.19+) megakadályozza a nem-atomi hozzáférést.",
          "en": "Typed `atomic.Int64` prevents accidental non-atomic reads or writes.",
          "zh": "强类型 `atomic.Int64` 防止误用非原子读写。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "tokens",
            "v": "500"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Több goroutine egyszerre hívhatja `.Add()`-et adatverseny nélkül.",
          "en": "Multiple goroutines can call `.Add()` concurrently with zero data races.",
          "zh": "多个 goroutine 并发调用 `.Add()` 绝无数据竞争。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "race_free",
            "v": "go test -race OK"
          }
        ],
        "out": [
          "total tokens: 500"
        ],
        "explain": {
          "hu": "Tiszta, nagy sebességű szinkronizáció.",
          "en": "Clean, high-throughput lock-free accounting.",
          "zh": "简洁且高吞吐的无锁计数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor jobb a `sync/atomic.Int64` a `sync.Mutex`-nél?",
        "en": "When is `atomic.Int64` preferable to `sync.Mutex`?",
        "zh": "何时 `atomic.Int64` 比 `sync.Mutex` 更合适？"
      },
      "opts": [
        {
          "hu": "Egyszerű egyetlen számláló vagy jelzőbit nagy párhuzamosságú frissítésénél",
          "en": "For simple single-counter or flag updates under high concurrency",
          "zh": "高并发下更新单个计数器或状态标志时"
        },
        {
          "hu": "Több map és struct egyszerre történő tranzakciós módosításakor",
          "en": "When mutating multiple maps and structs together atomically",
          "zh": "需要同时原子修改多个 map 和结构体时"
        },
        {
          "hu": "Fájlok titkosításához",
          "en": "For encrypting files",
          "zh": "用于文件加密"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Összetett többmezős invariánsokhoz továbbra is `sync.Mutex` szükséges, egyetlen számlálóhoz viszont az `atomic.Int64` ideális.",
        "en": "Use `sync.Mutex` for multi-field invariants, and `atomic.Int64` for standalone counters.",
        "zh": "多字段不变量用 `sync.Mutex`，独立计数器用 `atomic.Int64`。"
      }
    }
  },
  {
    "id": "go-23",
    "num": 23,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Worker Pool & Bounded Concurrency",
      "en": "Worker Pools & Bounded Concurrency",
      "zh": "工作池与有界并发控制"
    },
    "summary": {
      "hu": "Pufferelt csatorna szemaforral korlátozott goroutine-párhuzamosság.",
      "en": "Cap concurrent goroutines using a buffered channel semaphore.",
      "zh": "用带缓冲通道作为信号量限制最大并发 goroutine 数。"
    },
    "agenticNote": {
      "hu": "Bár a Go elbír millió goroutine-t, a külső LLM API nem — korlátozd a munkásokat `sem := make(chan struct{}, 4)`-gyel!",
      "en": "Go can spawn millions of goroutines, but LLM APIs will rate-limit you—bound concurrency with `sem := make(chan struct{}, 4)`!",
      "zh": "Go 能启动百万协程，但上游大模型 API 会限流——务必用 `sem := make(chan struct{}, 4)` 限流！"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"sync\"\n)\n\nfunc main() {\n\tsem := make(chan struct{}, 2)\n\tvar wg sync.WaitGroup\n\tfor i := range 4 {\n\t\twg.Add(1)\n\t\tsem <- struct{}{}\n\t\tgo func(id int) {\n\t\t\tdefer func() { <-sem; wg.Done() }()\n\t\t\tfmt.Printf(\"job %d done\\n\", id)\n\t\t}(i)\n\t}\n\twg.Wait()\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "sem",
            "v": "cap=2 (0-byte tokens)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az üres `struct{}{}` 0 bájtot foglal, tökéletes szemafor-token.",
          "en": "Empty `struct{}{}` consumes 0 bytes—the idiomatic Go semaphore token.",
          "zh": "空结构体 `struct{}{}` 占用 0 字节，是地道信号量令牌。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "active",
            "v": "<= 2 goroutines"
          }
        ],
        "out": [
          "job 0 done",
          "job 1 done"
        ],
        "explain": {
          "hu": "A `sem <- struct{}{}` blokkol, ha már 2 feladat fut, és felszabadul a `<-sem`-nél.",
          "en": "`sem <- struct{}{}` blocks when 2 workers are busy until `<-sem` releases a slot.",
          "zh": "并发达到 2 时 `sem <- struct{}{}` 阻塞等待，直到 `<-sem` 释放槽位。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "completed",
            "v": "4 / 4 jobs"
          }
        ],
        "out": [
          "job 0 done",
          "job 1 done",
          "job 2 done",
          "job 3 done"
        ],
        "explain": {
          "hu": "Védve van a CPU, a memória és az API kvóta is.",
          "en": "CPU, memory, and API rate limits all stay bounded.",
          "zh": "CPU、内存与上游配额全面受控。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mennyi memóriát foglal egy `struct{}{}` elem egy Go csatornában?",
        "en": "How many bytes does a `struct{}{}` value occupy in Go?",
        "zh": "Go 中的空结构体 `struct{}{}` 占用多少字节？"
      },
      "opts": [
        {
          "hu": "`0` bájt",
          "en": "`0` bytes",
          "zh": "`0` 字节"
        },
        {
          "hu": "`8` bájt",
          "en": "`8` bytes",
          "zh": "`8` 字节"
        },
        {
          "hu": "`64` bájt",
          "en": "`64` bytes",
          "zh": "`64` 字节"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A 0-bájtos `struct{}` ezért az alapértelmezett jelzőtípus szemaforoknál és halmazoknál (`map[string]struct{}`).",
        "en": "Zero-byte `struct{}` is Go's idiomatic signal type for semaphores and sets.",
        "zh": "零字节 `struct{}` 是 Go 信号量与集合（`map[string]struct{}`）的标准惯用法。"
      }
    }
  },
  {
    "id": "go-24",
    "num": 24,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Strukturált naplózás: `log/slog`",
      "en": "Structured Logging with `log/slog`",
      "zh": "标准库结构化日志 `log/slog`"
    },
    "summary": {
      "hu": "Beépített JSON naplózó külső csomagok nélkül, `os.Stderr`-re irányítva.",
      "en": "Built-in high-speed JSON logging routed cleanly to `os.Stderr`.",
      "zh": "零外部依赖的高性能 JSON 日志，规范定向至 `os.Stderr`。"
    },
    "agenticNote": {
      "hu": "MCP stdio Go szerverben a `slog.NewJSONHandler(os.Stderr, nil)` garantálja a tiszta `os.Stdout` JSON-RPC csatornát!",
      "en": "In Go MCP servers, `slog.NewJSONHandler(os.Stderr, nil)` keeps `os.Stdout` pristine for JSON-RPC!",
      "zh": "Go MCP 服务器中用 `slog.NewJSONHandler(os.Stderr, nil)` 确保 `os.Stdout` 零污染！"
    },
    "code": "package main\n\nimport (\n\t\"log/slog\"\n\t\"os\"\n)\n\nfunc main() {\n\tlogger := slog.New(slog.NewJSONHandler(os.Stderr, nil))\n\tlogger.Info(\"tool_call\", \"tool\", \"weather\", \"ms\", 12)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "handler",
            "v": "JSONHandler(os.Stderr)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `log/slog` Go 1.21 óta a standard könyvtár része.",
          "en": "`log/slog` is built into the Go stdlib with zero external dependencies.",
          "zh": "`log/slog` 自 Go 1.21 起内置于标准库，性能极高。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "fields",
            "v": "tool=weather, ms=12"
          }
        ],
        "out": [
          "{\"level\":\"INFO\",\"msg\":\"tool_call\",\"tool\":\"weather\",\"ms\":12}"
        ],
        "explain": {
          "hu": "Strukturált kulcs-érték párok gépi elemzéshez.",
          "en": "Structured key-value pairs ready for Grafana/OpenTelemetry ingestion.",
          "zh": "结构化键值对可直接接入可观测性平台。"
        }
      },
      {
        "line": 9,
        "state": [
          {
            "k": "stdout",
            "v": "clean for MCP"
          }
        ],
        "out": [
          "{\"level\":\"INFO\",\"msg\":\"tool_call\",\"tool\":\"weather\",\"ms\":12}"
        ],
        "explain": {
          "hu": "Az `os.Stderr` kimenet sosem ütközik MCP protokollkeretekkel.",
          "en": "Writing to `os.Stderr` never interferes with stdio MCP framing.",
          "zh": "写往 `os.Stderr` 绝不干扰 stdio MCP 帧。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hová irányítsa a `slog.NewJSONHandler` a naplókat egy stdio MCP Go szerverben?",
        "en": "Where must `slog.NewJSONHandler` write logs in a stdio MCP Go server?",
        "zh": "在 stdio MCP Go 服务器中，`slog.NewJSONHandler` 应将日志输出到何处？"
      },
      "opts": [
        {
          "hu": "`os.Stdout`",
          "en": "`os.Stdout`",
          "zh": "`os.Stdout`"
        },
        {
          "hu": "`os.Stderr`",
          "en": "`os.Stderr`",
          "zh": "`os.Stderr`"
        },
        {
          "hu": "`os.Stdin`",
          "en": "`os.Stdin`",
          "zh": "`os.Stdin`"
        }
      ],
      "ans": 1,
      "exp": {
        "hu": "A `os.Stdout` kizárólag a kliensnek küldött JSON-RPC üzeneteké.",
        "en": "`os.Stdout` is strictly reserved for JSON-RPC protocol frames.",
        "zh": "`os.Stdout` 专用于向宿主发送 JSON-RPC 消息。"
      }
    }
  },
  {
    "id": "go-25",
    "num": 25,
    "track": "concurrency",
    "tier": "free",
    "title": {
      "hu": "Statikus elemzés: `go vet` és `go test -race`",
      "en": "Static Verification: `go vet` & `-race`",
      "zh": "静态分析：`go vet` 与竞态检测"
    },
    "summary": {
      "hu": "Beépített hibavadászat: rossz `Printf` formátumok, lock-másolás és elveszett `cancel`.",
      "en": "Built-in checks for `Printf` mismatches, copied locks, and lost context cancels.",
      "zh": "内置检查格式化占位符、锁拷贝与遗漏 `cancel` 等高频缺陷。"
    },
    "agenticNote": {
      "hu": "Az `AGENTS.md` kötelező parancsa Go projektekben: `go vet ./... && go test -race ./...`.",
      "en": "Standard `AGENTS.md` gate for Go repos: `go vet ./... && go test -race ./...`.",
      "zh": "Go 项目 `AGENTS.md` 标准校验门禁：`go vet ./... && go test -race ./...`。"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\ttemp := -2\n\t// go vet verifies %d matches int!\n\tfmt.Printf(\"Park temp: %dC\\n\", temp)\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "temp",
            "v": "-2 (int)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha véletlenül `%s`-t írnál `int`-hez, a `go vet` azonnal hibát jelezne!",
          "en": "If you accidentally wrote `%s` for an `int`, `go vet` flags it immediately!",
          "zh": "如果误将 `int` 写成 `%s`，`go vet` 会立即报错拦截！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "go vet",
            "v": "0 issues"
          }
        ],
        "out": [
          "Park temp: -2C"
        ],
        "explain": {
          "hu": "A `go vet ./...` bejárja a teljes modul összes csomagját.",
          "en": "`go vet ./...` scans every package in the module in milliseconds.",
          "zh": "`go vet ./...` 毫秒级扫描整个模块的所有包。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "gate",
            "v": "PASS"
          }
        ],
        "out": [
          "Park temp: -2C"
        ],
        "explain": {
          "hu": "Tökéletes gyors visszacsatolás önjavító ágenseknek.",
          "en": "Fast, authoritative signal for self-healing coding agents.",
          "zh": "为自愈编程智能体提供权威的快速校验信号。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik hibát kapja el a `go vet ./...` futtatás nélkül?",
        "en": "Which bug does `go vet ./...` catch statically before execution?",
        "zh": "`go vet ./...` 能在运行前静态捕获哪类问题？"
      },
      "opts": [
        {
          "hu": "`fmt.Printf` formátum-eltérés, `sync.Mutex` érték szerinti másolása és elfelejtett `cancel()`",
          "en": "`fmt.Printf` verb mismatches, copied `sync.Mutex`, and lost `cancel()` calls",
          "zh": "`fmt.Printf` 占位符不匹配、按值拷贝 `sync.Mutex` 与遗漏 `cancel()`"
        },
        {
          "hu": "Hálózati DNS kiesés",
          "en": "DNS outages",
          "zh": "DNS 断网故障"
        },
        {
          "hu": "CSS kontraszthiba",
          "en": "CSS contrast ratios",
          "zh": "CSS 对比度不足"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `go vet` a Go toolchain ingyenes, hivatalos statikus hibakeresője.",
        "en": "`go vet` ships with every Go installation and catches subtle concurrency and format bugs.",
        "zh": "`go vet` 随 Go 工具链原生自带，能拦截大量隐蔽的并发与格式缺陷。"
      }
    }
  },
  {
    "id": "go-26",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Parancssori CLI: `flag` csomag",
      "en": "CLI Tools with the `flag` Package",
      "zh": "使用标准库 `flag` 构建 CLI 工具"
    },
    "summary": {
      "hu": "Egyszerű, külső függőségmentes parancssori kapcsolók és JSON kimenet.",
      "en": "Zero-dependency typed flags and clean exit codes for ops tooling.",
      "zh": "零依赖强类型命令行参数解析与规范退出码。"
    },
    "agenticNote": {
      "hu": "Go CLI eszközök egyetlen statikus binárisként terjeszthetők bármely ágens-konténerbe futtatókörnyezet nélkül!",
      "en": "Go CLIs ship as a single static binary into any agent container with zero runtime setup!",
      "zh": "Go CLI 编译为单文件静态二进制，无需运行时即可直接部署进任何智能体容器！"
    },
    "code": "package main\n\nimport (\n\t\"flag\"\n\t\"fmt\"\n)\n\nfunc main() {\n\tfs := flag.NewFlagSet(\"audit\", flag.ContinueOnError)\n\tcity := fs.String(\"city\", \"Budapest\", \"station city\")\n\t_ = fs.Parse([]string{\"-city\", \"Debrecen\"})\n\tfmt.Println(\"Auditing:\", *city)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "FlagSet",
            "v": "isolated & testable"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `flag.NewFlagSet` a globális `flag.CommandLine` helyett unit tesztekben is tisztán hívható.",
          "en": "`flag.NewFlagSet` avoids global state so CLI flags are easy to unit-test.",
          "zh": "`flag.NewFlagSet` 避免全局状态，便于单元测试。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "*city",
            "v": "\"Debrecen\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kapcsoló értéke mutató (`*string`), amelyet `*city`-vel olvasunk ki.",
          "en": "`fs.String` returns a `*string` dereferenced via `*city`.",
          "zh": "`fs.String` 返回指针 `*string`，通过 `*city` 解引用读取。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "out",
            "v": "Auditing: Debrecen"
          }
        ],
        "out": [
          "Auditing: Debrecen"
        ],
        "explain": {
          "hu": "Tiszta, gyors, beépített CLI feldolgozás.",
          "en": "Clean, dependency-free CLI parsing.",
          "zh": "简洁零依赖的命令行解析。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `flag.NewFlagSet`-et használni a globális `flag.Parse()` helyett?",
        "en": "Why prefer `flag.NewFlagSet` over global `flag.Parse()`?",
        "zh": "为什么推荐 `flag.NewFlagSet` 而非全局 `flag.Parse()`？"
      },
      "opts": [
        {
          "hu": "Izolálja a kapcsolókat alparancsokhoz és unit tesztekhez",
          "en": "Isolates flags cleanly for subcommands and parallel unit tests",
          "zh": "隔离参数状态，完美支持子命令与并发单元测试"
        },
        {
          "hu": "Csak JSON-t olvas",
          "en": "Only parses JSON",
          "zh": "只支持 JSON"
        },
        {
          "hu": "Kikapcsolja a `--help` üzenetet",
          "en": "Disables help output",
          "zh": "禁用帮助信息"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Kerüli a globális állapot-ütközéseket több teszt futtatásakor.",
        "en": "Eliminates global state collisions across tests and subcommands.",
        "zh": "彻底避免多测试与子命令间的全局标志冲突。"
      }
    }
  },
  {
    "id": "go-27",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Szigorú JSON dekódolás (`DisallowUnknownFields`)",
      "en": "Strict JSON Decoding (`DisallowUnknownFields`)",
      "zh": "严格 JSON 解码（`DisallowUnknownFields`）"
    },
    "summary": {
      "hu": "Hallucinált vagy elgépelt JSON mezők elutasítása már a bemenetnél.",
      "en": "Reject hallucinated or misspelled JSON keys at the API/MCP boundary.",
      "zh": "在 API 与 MCP 边界立即拒绝模型幻觉或拼写错误的 JSON 字段。"
    },
    "agenticNote": {
      "hu": "A `dec.DisallowUnknownFields()` elkapja, ha az LLM `temperature` helyett `temp_c`-t küldött egy MCP eszköznek!",
      "en": "`dec.DisallowUnknownFields()` catches when an LLM sends a misspelled key to your Go MCP tool!",
      "zh": "`dec.DisallowUnknownFields()` 能立即捕获模型发给 Go MCP 工具的拼写错误字段！"
    },
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype Query struct{ City string `json:\"city\"` }\n\nfunc main() {\n\tdec := json.NewDecoder(strings.NewReader(`{\"city\":\"Budapest\",\"extra\":1}`))\n\tdec.DisallowUnknownFields()\n\tvar q Query\n\terr := dec.Decode(&q)\n\tfmt.Println(\"rejected unknown field:\", err != nil)\n}",
    "steps": [
      {
        "line": 12,
        "state": [
          {
            "k": "decoder",
            "v": "DisallowUnknownFields()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Alapból a `json.Unmarshal` csendben eldobja az ismeretlen mezőket — ez a mód szigorúan visszautasítja!",
          "en": "Default `json.Unmarshal` silently ignores extra keys; strict decoding rejects them!",
          "zh": "默认 `json.Unmarshal` 会静默丢弃未知字段，开启后则严格报错！"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "err",
            "v": "unknown field \"extra\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az ismeretlen `extra` kulcs pontos hibaüzenettel megbukik.",
          "en": "The unknown `extra` key fails with a descriptive error.",
          "zh": "未知键 `extra` 立即返回清晰错误。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "safe",
            "v": "true"
          }
        ],
        "out": [
          "rejected unknown field: true"
        ],
        "explain": {
          "hu": "A hibát visszaküldve az LLM azonnal korrigálja a sémát.",
          "en": "Returning this error lets the calling LLM fix its arguments immediately.",
          "zh": "将错误回传给模型后可立即自我修正参数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit okoz `dec.DisallowUnknownFields()` Go JSON dekódoláskor?",
        "en": "What does `dec.DisallowUnknownFields()` enforce during Go JSON decoding?",
        "zh": "Go JSON 解码开启 `dec.DisallowUnknownFields()` 会产生什么效果？"
      },
      "opts": [
        {
          "hu": "Hibát ad vissza, ha a JSON olyan kulcsot tartalmaz, amely nincs a cél `struct`-ban",
          "en": "Returns an error if the JSON contains any key absent from the target struct",
          "zh": "只要 JSON 包含目标结构体中不存在的键就立即报错"
        },
        {
          "hu": "Törli az üres stringeket",
          "en": "Strips empty strings",
          "zh": "删除空字符串"
        },
        {
          "hu": "Engedélyezi a kommenteket JSON-ban",
          "en": "Allows comments in JSON",
          "zh": "允许 JSON 中写注释"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Szigorú bemenet-validáció API-khoz és MCP tool-hívásokhoz.",
        "en": "Essential strictness for API contracts and MCP tool schemas.",
        "zh": "API 契约与 MCP 工具参数严格校验的必备选项。"
      }
    }
  }
];
