window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Map comma-ok vs 0°C",
        "en": "Map Comma-Ok vs 0°C",
        "zh": "Map 存在性检测与 0°C"
      },
      "prompt": {
        "hu": "Mit ír ki ez a Go program?",
        "en": "What does this Go snippet print?",
        "zh": "以下 Go 代码会输出什么？"
      },
      "code": "m := map[string]int{\"Hill\": 0}\nv, ok := m[\"Hill\"]\nfmt.Println(v, ok)",
      "options": [
        {
          "hu": "`0 true`",
          "en": "`0 true`",
          "zh": "`0 true`"
        },
        {
          "hu": "`0 false`",
          "en": "`0 false`",
          "zh": "`0 false`"
        },
        {
          "hu": "`nil true`",
          "en": "`nil true`",
          "zh": "`nil true`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `Hill` kulcs létezik, értéke `0`, ezért `ok` értéke `true`.",
        "en": "`Hill` exists with value `0`, so `ok` is `true`.",
        "zh": "`Hill` 键存在且值为 `0`，因此 `ok` 为 `true`。"
      }
    },
    {
      "title": {
        "hu": "`defer` LIFO sorrend",
        "en": "`defer` LIFO Order",
        "zh": "`defer` 后进先出顺序"
      },
      "prompt": {
        "hu": "Milyen sorrendben íródnak ki a számok?",
        "en": "In what order do the numbers print?",
        "zh": "数字会按什么顺序打印？"
      },
      "code": "func main() {\n\tdefer fmt.Print(\"1\")\n\tdefer fmt.Print(\"2\")\n\tfmt.Print(\"0\")\n}",
      "options": [
        {
          "hu": "`012`",
          "en": "`012`",
          "zh": "`012`"
        },
        {
          "hu": "`021`",
          "en": "`021`",
          "zh": "`021`"
        },
        {
          "hu": "`120`",
          "en": "`120`",
          "zh": "`120`"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "Először a normál `0` fut, majd a `defer`-ek verem (LIFO) sorrendben: `2`, végül `1`.",
        "en": "Normal `0` prints first, then deferred calls unwind LIFO: `2`, then `1`.",
        "zh": "先执行正常代码 `0`，随后 `defer` 按后进先出依次打印 `2`、`1`。"
      }
    },
    {
      "title": {
        "hu": "`errors.Is` csomagolt hibán",
        "en": "`errors.Is` Across Wrapping",
        "zh": "`errors.Is` 穿透错误包装"
      },
      "prompt": {
        "hu": "Mi lesz a `fmt.Println` kimenete?",
        "en": "What does `fmt.Println` output?",
        "zh": "`fmt.Println` 的输出是什么？"
      },
      "code": "err := fmt.Errorf(\"poll: %w\", ErrOffline)\nfmt.Println(errors.Is(err, ErrOffline))",
      "options": [
        {
          "hu": "`true`",
          "en": "`true`",
          "zh": "`true`"
        },
        {
          "hu": "`false`",
          "en": "`false`",
          "zh": "`false`"
        },
        {
          "hu": "panic",
          "en": "panic",
          "zh": "panic"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `%w` megőrzi az `ErrOffline`-t a hibaláncban, amelyet `errors.Is` felismer.",
        "en": "`%w` wraps `ErrOffline` so `errors.Is` matches it cleanly.",
        "zh": "`%w` 保留底层错误链，使 `errors.Is` 返回 `true`。"
      }
    },
    {
      "title": {
        "hu": "UTF-8 bájt vs rúna",
        "en": "UTF-8 Bytes vs Runes",
        "zh": "UTF-8 字节数与字符数"
      },
      "prompt": {
        "hu": "Mit ad ki `len(\"ő\")` Go-ban?",
        "en": "What does `len(\"ő\")` print in Go?",
        "zh": "Go 中 `len(\"ő\")` 输出多少？"
      },
      "code": "fmt.Println(len(\"ő\"))",
      "options": [
        {
          "hu": "`1`",
          "en": "`1`",
          "zh": "`1`"
        },
        {
          "hu": "`2`",
          "en": "`2`",
          "zh": "`2`"
        },
        {
          "hu": "`4`",
          "en": "`4`",
          "zh": "`4`"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A magyar `ő` betű 2 bájtot foglal UTF-8-ban, `len()` pedig bájtokat számol.",
        "en": "Hungarian `ő` takes 2 UTF-8 bytes, and `len()` counts bytes.",
        "zh": "字符 `ő` 在 UTF-8 中占 2 字节，而 `len()` 统计字节数。"
      }
    },
    {
      "title": {
        "hu": "`cmp.Or` fallback",
        "en": "`cmp.Or` Fallback",
        "zh": "`cmp.Or` 默认值回退"
      },
      "prompt": {
        "hu": "Mit ír ki az alábbi Go 1.24 sor?",
        "en": "What does this Go 1.24 line print?",
        "zh": "下面这行 Go 1.24 代码打印什么？"
      },
      "code": "fmt.Println(cmp.Or(\"\", \"Budapest\", \"Backup\"))",
      "options": [
        {
          "hu": "`\"\"`",
          "en": "`\"\"`",
          "zh": "`\"\"`"
        },
        {
          "hu": "`Budapest`",
          "en": "`Budapest`",
          "zh": "`Budapest`"
        },
        {
          "hu": "`Backup`",
          "en": "`Backup`",
          "zh": "`Backup`"
        }
      ],
      "answer": 1,
      "explain": {
        "hu": "A `cmp.Or` az első nem-zero (`!= \"\"`) stringet adja vissza: `Budapest`.",
        "en": "`cmp.Or` returns the first non-zero value: `Budapest`.",
        "zh": "`cmp.Or` 返回首个非零字符串 `Budapest`。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Építs `nil`-biztos `Warmest` függvényt",
        "en": "Build a `nil`-safe `Warmest` Loop",
        "zh": "组装防 `nil` 的 `Warmest` 函数"
      },
      "correctLines": [
        "func Warmest(list []Station) (*Station, bool) {",
        "\tvar best *Station",
        "\tfor i := range list {",
        "\t\tif list[i].Temp == nil { continue }",
        "\t\tif best == nil || *list[i].Temp > *best.Temp { best = &list[i] }",
        "\t}",
        "\treturn best, best != nil",
        "}"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        4,
        6,
        5,
        7
      ],
      "hint": {
        "hu": "Először `var best *Station`, cikluson belül `nil` átugrás, összehasonlítás, majd `(best, best != nil)`.",
        "en": "Declare `best`, skip `nil` temps inside the loop, update `best`, then return `(best, best != nil)`.",
        "zh": "先声明 `best`，循环中跳过 `nil` 并比较更新，最后返回 `(best, best != nil)`。"
      }
    },
    {
      "title": {
        "hu": "Go 1.24 `os.Root` biztonságos olvasás",
        "en": "Go 1.24 `os.Root` Safe File Read",
        "zh": "Go 1.24 `os.Root` 安全文件读取"
      },
      "correctLines": [
        "func readInJail(dir, rel string) ([]byte, error) {",
        "\troot, err := os.OpenRoot(dir)",
        "\tif err != nil { return nil, err }",
        "\tdefer root.Close()",
        "\treturn root.ReadFile(rel)",
        "}"
      ],
      "scrambledOrder": [
        2,
        0,
        1,
        4,
        3,
        5
      ],
      "hint": {
        "hu": "`os.OpenRoot`, hibaellenőrzés, `defer root.Close()`, majd `root.ReadFile`.",
        "en": "Open root, check error, `defer root.Close()`, then read.",
        "zh": "先 `os.OpenRoot`，检查错误，再 `defer root.Close()`，最后读取。"
      }
    },
    {
      "title": {
        "hu": "`context.WithTimeout` + `defer cancel()`",
        "en": "`context.WithTimeout` with `defer cancel()`",
        "zh": "带 `defer cancel()` 的超时上下文"
      },
      "correctLines": [
        "ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)",
        "defer cancel()",
        "req, err := http.NewRequestWithContext(ctx, \"GET\", url, nil)",
        "if err != nil { return err }",
        "resp, err := client.Do(req)"
      ],
      "scrambledOrder": [
        2,
        0,
        1,
        4,
        3
      ],
      "hint": {
        "hu": "Előbb kontextus + `defer cancel()`, majd kérés létrehozása, hibaellenőrzés, végül `client.Do`.",
        "en": "Create timeout ctx and `defer cancel()`, build request, check err, then `client.Do`.",
        "zh": "先建超时 ctx 并 `defer cancel()`，再构造请求、判错、执行 `client.Do`。"
      }
    },
    {
      "title": {
        "hu": "Pufferelt szemafor Worker Pool",
        "en": "Buffered Channel Semaphore Guard",
        "zh": "缓冲通道信号量并发控制"
      },
      "correctLines": [
        "sem := make(chan struct{}, 4)",
        "wg.Add(1)",
        "sem <- struct{}{}",
        "go func() {",
        "\tdefer func() { <-sem; wg.Done() }()",
        "}()"
      ],
      "scrambledOrder": [
        1,
        0,
        3,
        2,
        4,
        5
      ],
      "hint": {
        "hu": "Szemafor létrehozása, `wg.Add(1)` a `go` ELŐTT, token foglalás, majd `defer` felszabadítás.",
        "en": "Create semaphore, `wg.Add(1)` before `go`, acquire token, release inside `defer`.",
        "zh": "创建信号量、`go` 前 `wg.Add(1)`、占用令牌、在 `defer` 中释放。"
      }
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "Goroutine & Race Aréna #1: Elfelejtett `wg.Add`",
        "en": "Goroutine & Race Arena #1: Misplaced `wg.Add`",
        "zh": "Goroutine 与竞态竞技场 #1：放错位置的 `wg.Add`"
      },
      "prompt": {
        "hu": "Miért bukik el néha véletlenszerűen ez a teszt üres eredménnyel?",
        "en": "Why does this test occasionally exit early with empty output?",
        "zh": "为什么这段代码偶尔会提前结束且没有任何输出？"
      },
      "code": "go func() {\n\twg.Add(1)\n\tdefer wg.Done()\n\twork()\n}()\nwg.Wait()",
      "options": [
        {
          "hu": "A `wg.Add(1)` a goroutine belsejében van, így `wg.Wait()` elindulhat 0-s számlálóval!",
          "en": "`wg.Add(1)` is inside the goroutine, so `wg.Wait()` can race and see 0!",
          "zh": "`wg.Add(1)` 写在 goroutine 内部，导致 `wg.Wait()` 竞态看到计数 0 而直接返回！"
        },
        {
          "hu": "A `defer wg.Done()` tilos goroutine-ban",
          "en": "`defer wg.Done()` is invalid in goroutines",
          "zh": "goroutine 中不能用 `defer wg.Done()`"
        },
        {
          "hu": "A `work()` nem ad vissza int-et",
          "en": "`work()` must return int",
          "zh": "`work()` 必须返回 int"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `wg.Add(1)` mindig a `go` kulcsszó ELŐTT hívandó!",
        "en": "Always call `wg.Add(1)` synchronously before `go`!",
        "zh": "务必在 `go` 启动前同步调用 `wg.Add(1)`！"
      }
    },
    {
      "title": {
        "hu": "Goroutine & Race Aréna #2: Párhuzamos map írás",
        "en": "Goroutine & Race Arena #2: Concurrent Map Write",
        "zh": "Goroutine 与竞态竞技场 #2：并发写 Map"
      },
      "prompt": {
        "hu": "Két goroutine egyszerre ír ugyanabba a `map[string]int`-be lock nélkül. Mi történik Go-ban?",
        "en": "Two goroutines write to the same `map[string]int` without synchronization. What happens in Go?",
        "zh": "两个 goroutine 无锁并发写同一个 `map[string]int`，Go 会发生什么？"
      },
      "options": [
        {
          "hu": "Végzetes futásidejű crash (`fatal error: concurrent map writes`) — még `recover()` sem kapja el!",
          "en": "Fatal runtime crash (`fatal error: concurrent map writes`)—not even `recover()` can catch it!",
          "zh": "致命运行时崩溃（`fatal error: concurrent map writes`），连 `recover()` 都无法挽救！"
        },
        {
          "hu": "A Go automatikusan lockolja minden map-et",
          "en": "Go auto-locks every map",
          "zh": "Go 自动为所有 map 加锁"
        },
        {
          "hu": "Csak lassabban fut",
          "en": "Just runs slower",
          "zh": "只是稍微变慢"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Használj `sync.Mutex`/`sync.RWMutex`-et vagy `sync.Map`-et, és mindig tesztelj `go test -race`-szel!",
        "en": "Protect maps with `sync.Mutex`/`RWMutex` or `sync.Map`, and verify with `go test -race`!",
        "zh": "使用 `sync.Mutex`/`RWMutex` 或 `sync.Map` 保护并发写，并用 `go test -race` 验证！"
      }
    },
    {
      "title": {
        "hu": "Goroutine & Race Aréna #3: Goroutine szivárgás",
        "en": "Goroutine & Race Arena #3: Goroutine Leak",
        "zh": "Goroutine 与竞态竞技场 #3：协程泄漏"
      },
      "prompt": {
        "hu": "Egy puffer nélküli csatornára küld egy worker, de a fogadó időtúllépés miatt kilépett. Hogyan előzöd meg a szivárgást?",
        "en": "A worker sends to an unbuffered channel after the receiver timed out. How do you prevent a goroutine leak?",
        "zh": "接收方已超时退出，工作协程向无缓冲通道发送数据，如何防止协程永久泄漏？"
      },
      "options": [
        {
          "hu": "`select { case ch <- res: case <-ctx.Done(): }` vagy 1-es pufferű csatorna",
          "en": "`select { case ch <- res: case <-ctx.Done(): }` or a buffer of size 1",
          "zh": "使用 `select { case ch <- res: case <-ctx.Done(): }` 或容量为 1 的缓冲通道"
        },
        {
          "hu": "Több RAM beszerelése",
          "en": "Add more RAM",
          "zh": "加内存"
        },
        {
          "hu": "Üres `for {}` ciklus",
          "en": "An empty `for {}` loop",
          "zh": "写一个空 `for {}` 循环"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `ctx.Done()` ág garantálja, hogy a küldő goroutine azonnal befejeződjön.",
        "en": "Selecting on `<-ctx.Done()` ensures the sender exits immediately instead of blocking forever.",
        "zh": "监听 `<-ctx.Done()` 确保发送方立刻退出而不会永久挂起。"
      }
    },
    {
      "title": {
        "hu": "Goroutine & Race Aréna #4: `resp.Body.Close()`",
        "en": "Goroutine & Race Arena #4: Connection Pool Leak",
        "zh": "Goroutine 与竞态竞技场 #4：连接池耗尽"
      },
      "prompt": {
        "hu": "Az LLM kliens 200 kérés után elfogyasztja a fájlleírókat (`too many open files`). Mi maradt ki?",
        "en": "Your Go LLM client hits `too many open files` after 200 requests. What was forgotten?",
        "zh": "Go LLM 客户端在 200 次请求后报 `too many open files`，遗漏了什么？"
      },
      "options": [
        {
          "hu": "`defer resp.Body.Close()` az `if err != nil` ellenőrzés után",
          "en": "`defer resp.Body.Close()` right after checking `if err != nil`",
          "zh": "在 `if err != nil` 之后紧跟 `defer resp.Body.Close()`"
        },
        {
          "hu": "`fmt.Println(resp)`",
          "en": "`fmt.Println(resp)`",
          "zh": "`fmt.Println(resp)`"
        },
        {
          "hu": "`runtime.GC()`",
          "en": "`runtime.GC()`",
          "zh": "`runtime.GC()`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Lezárás nélkül a TCP kapcsolatok nem térnek vissza a poolba és elfogynak az FD-k.",
        "en": "Unclosed bodies prevent keep-alive reuse and exhaust file descriptors.",
        "zh": "未关闭响应体会导致连接无法复用并耗尽文件描述符。"
      }
    },
    {
      "title": {
        "hu": "Goroutine & Race Aréna #5: Elfelejtett `defer cancel()`",
        "en": "Goroutine & Race Arena #5: Lost Cancel",
        "zh": "Goroutine 与竞态竞技场 #5：遗漏 `cancel()`"
      },
      "prompt": {
        "hu": "A `go vet ./...` `lostcancel` hibát jelez `context.WithTimeout` után. Mi a javítás?",
        "en": "`go vet ./...` flags `lostcancel` after `context.WithTimeout`. What is the fix?",
        "zh": "`go vet ./...` 在 `context.WithTimeout` 后报 `lostcancel`，如何修复？"
      },
      "options": [
        {
          "hu": "Add hozzá azonnal a `defer cancel()` sort",
          "en": "Add `defer cancel()` immediately on the next line",
          "zh": "在下一行立即加上 `defer cancel()`"
        },
        {
          "hu": "Cseréld `_`-ra a `cancel`-t",
          "en": "Ignore `cancel` with `_`",
          "zh": "用 `_` 忽略 `cancel`"
        },
        {
          "hu": "Töröld a `context` csomagot",
          "en": "Remove the `context` package",
          "zh": "移除 `context` 包"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `defer cancel()` felszabadítja az időzítőt, amint a függvény visszatér.",
        "en": "`defer cancel()` guarantees immediate timer cleanup on function exit.",
        "zh": "`defer cancel()` 确保函数返回时立刻释放定时器。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: Fájlolvasó eszköz Go 1.24-ben",
        "en": "Agent Router #1: Safe Workspace File Reader",
        "zh": "智能体路由 #1：安全工作区文件读取"
      },
      "scenario": {
        "hu": "Az MCP szervernek forrásfájlokat kell olvasnia egy projektkönyvtárból symlink- és `../` támadás ellen védve.",
        "en": "Your Go MCP server reads source files from a repo and must defeat `../` and symlink escapes.",
        "zh": "Go MCP 服务器需要读取项目文件，同时彻底防范 `../` 与符号链接逃逸。"
      },
      "options": [
        {
          "hu": "Go 1.24 `os.OpenRoot(workspace)` + `root.ReadFile(rel)`",
          "en": "Go 1.24 `os.OpenRoot(workspace)` + `root.ReadFile(rel)`",
          "zh": "使用 Go 1.24 `os.OpenRoot(workspace)` 与 `root.ReadFile(rel)`"
        },
        {
          "hu": "`os.ReadFile(workspace + \"/\" + rel)`",
          "en": "`os.ReadFile(workspace + \"/\" + rel)`",
          "zh": "`os.ReadFile(workspace + \"/\" + rel)`"
        },
        {
          "hu": "`exec.Command(\"cat\", rel)`",
          "en": "`exec.Command(\"cat\", rel)`",
          "zh": "`exec.Command(\"cat\", rel)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az `os.OpenRoot` OS-szintű, TOCTOU-biztos könyvtár-börtönt ad külső csomag nélkül.",
        "en": "`os.OpenRoot` enforces OS-level, TOCTOU-proof directory confinement with zero external deps.",
        "zh": "`os.OpenRoot` 提供操作系统级、防竞态的目录隔离。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Adatverseny ellenőrzés",
        "en": "Agent Router #2: Concurrency Regression Gate",
        "zh": "智能体路由 #2：并发回归门禁"
      },
      "scenario": {
        "hu": "Az ágens új goroutine-os gyorsítótárat írt a szerverbe. Melyik parancsot futtassa a PR előtt?",
        "en": "The agent added a concurrent goroutine cache. Which verification command must run before PR?",
        "zh": "智能体新增了多协程缓存，提交 PR 前必须运行哪条命令？"
      },
      "options": [
        {
          "hu": "`go vet ./... && go test -race ./...`",
          "en": "`go vet ./... && go test -race ./...`",
          "zh": "`go vet ./... && go test -race ./...`"
        },
        {
          "hu": "Csak `go fmt`",
          "en": "`go fmt` only",
          "zh": "仅运行 `go fmt`"
        },
        {
          "hu": "Semmit, ha lefordult",
          "en": "Nothing if `go build` passed",
          "zh": "只要编译通过就行"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `-race` detektor futásidőben lebuktatja a nem szinkronizált memóriahozzáféréseket.",
        "en": "`-race` exposes unsynchronized shared-memory bugs that plain tests miss.",
        "zh": "`-race` 能揪出普通测试遗漏的共享内存数据竞争。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Többágenses költség-megszakítás",
        "en": "Agent Router #3: Swarm Budget Circuit Breaker",
        "zh": "智能体路由 #3：多智能体预算熔断"
      },
      "scenario": {
        "hu": "8 goroutine egyszerre hív LLM végpontokat; 10 000 tokennél az egész rajt le kell állítani.",
        "en": "8 goroutines call LLM endpoints concurrently; crossing 10,000 tokens must cancel the whole swarm.",
        "zh": "8 个 goroutine 并发请求大模型，总消耗超过 1 万 token 时必须立刻停止全组。"
      },
      "options": [
        {
          "hu": "`atomic.Int64` számláló + közös `context.WithCancel` `cancel()` hívása",
          "en": "`atomic.Int64` counter + shared `context.WithCancel` calling `cancel()`",
          "zh": "`atomic.Int64` 原子计数 + 共享 `context.WithCancel` 触发 `cancel()`"
        },
        {
          "hu": "Sima `int` változó lock nélkül",
          "en": "Unsynchronized plain `int`",
          "zh": "无锁普通 `int` 变量"
        },
        {
          "hu": "`os.Exit(1)` azonnal, minden `defer` kihagyásával",
          "en": "`os.Exit(1)` skipping every `defer`",
          "zh": "直接 `os.Exit(1)` 跳过所有清理"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Lock-free számlálás + tiszta `context` megszakítás = biztonságos és adatverseny-mentes vészfék.",
        "en": "Lock-free accounting plus clean `context` cancellation stops every worker gracefully.",
        "zh": "无锁统计加协作式取消，确保全员安全优雅熔断。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #4: Prompt csomagolás deployhoz",
        "en": "Agent Router #4: Zero-Dependency Prompt Shipping",
        "zh": "智能体路由 #4：单二进制部署提示词"
      },
      "scenario": {
        "hu": "Egyetlen binárisként akarod szállítani a Go ágenst, hogy sose hiányozzanak a `.md` prompt-fájlok.",
        "en": "You want to ship your Go agent as a single binary so `.md` prompt files can never go missing.",
        "zh": "希望将 Go 智能体打包为单二进制，杜绝 `.md` 提示词文件丢失。"
      },
      "options": [
        {
          "hu": "`//go:embed prompts/*.md` + `embed.FS`",
          "en": "`//go:embed prompts/*.md` with `embed.FS`",
          "zh": "使用 `//go:embed prompts/*.md` 与 `embed.FS`"
        },
        {
          "hu": "Külön FTP letöltés minden indításkor",
          "en": "Download over FTP on startup",
          "zh": "每次启动时用 FTP 下载"
        },
        {
          "hu": "Abszolút `/Users/dev/...` útvonal beégetése",
          "en": "Hardcode `/Users/dev/...` paths",
          "zh": "硬编码本机绝对路径"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `//go:embed` fordítási időben belesüti a promptokat a binárisba.",
        "en": "`//go:embed` bakes prompt assets straight into the compiled executable.",
        "zh": "`//go:embed` 在编译期将提示词完整嵌入二进制。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP & Biztonság #1: `fmt.Println` csapda",
        "en": "MCP & Safety #1: The `fmt.Println` Trap",
        "zh": "MCP 与安全 #1：`fmt.Println` 陷阱"
      },
      "prompt": {
        "hu": "Miért tör el a stdio MCP kliens, ha `fmt.Println(\"loaded\")` szerepel a Go szerveredben?",
        "en": "Why does a stdio MCP host break if your Go server calls `fmt.Println(\"loaded\")`?",
        "zh": "为什么 Go stdio MCP 服务器调用 `fmt.Println(\"loaded\")` 会导致客户端断连？"
      },
      "code": "func handle() {\n\tfmt.Println(\"loaded\") // BUG!\n}",
      "options": [
        {
          "hu": "A `fmt.Println` a `os.Stdout`-ra ír és tönkreteszi a JSON-RPC folyamot — használj `slog` + `os.Stderr`-t!",
          "en": "`fmt.Println` writes to `os.Stdout` and corrupts JSON-RPC framing—use `slog` on `os.Stderr`!",
          "zh": "`fmt.Println` 写入 `os.Stdout` 破坏 JSON-RPC 帧——日志必须用 `slog` 写往 `os.Stderr`！"
        },
        {
          "hu": "Mert a Go nem támogat stringeket",
          "en": "Go cannot print strings",
          "zh": "Go 不支持打印字符串"
        },
        {
          "hu": "Mert csak XML engedélyezett",
          "en": "Only XML is allowed",
          "zh": "只允许 XML"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Stdio MCP szerverben minden diagnosztikai napló kizárólag `os.Stderr`-re kerülhet.",
        "en": "All diagnostic logs in a stdio MCP server must go strictly to `os.Stderr`.",
        "zh": "stdio MCP 服务的一切诊断日志都只能发往 `os.Stderr`。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #2: Titkos mezők JSON-ban",
        "en": "MCP & Safety #2: Secret Struct Tags",
        "zh": "MCP 与安全 #2：结构体密钥隐藏"
      },
      "prompt": {
        "hu": "Hogyan garantálod, hogy egy Go konfigurációs struct `json.Marshal` közben sose adja ki az `APIKey`-t?",
        "en": "How do you guarantee `json.Marshal` never exposes `APIKey` from a Go config struct?",
        "zh": "如何确保 `json.Marshal` 永远不会序列化 Go 配置结构体中的 `APIKey`？"
      },
      "options": [
        {
          "hu": "`APIKey string `json:\"-\"`` taggel",
          "en": "Tag it with ``APIKey string `json:\"-\"` ``",
          "zh": "添加结构体标签 ``APIKey string `json:\"-\"` ``"
        },
        {
          "hu": "`json:\"apikey\"` taggel",
          "en": "Tag it `json:\"apikey\"`",
          "zh": "添加 `json:\"apikey\"`"
        },
        {
          "hu": "Nagybetűs névvel",
          "en": "Capitalize the field name",
          "zh": "将字段首字母大写"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `json:\"-\"` teljesen kizárja a mezőt a JSON szerializációból.",
        "en": "`json:\"-\"` instructs `encoding/json` to skip the field completely.",
        "zh": "`json:\"-\"` 指示 `encoding/json` 彻底忽略该字段。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #3: Parancs-injekció elleni védelem",
        "en": "MCP & Safety #3: Injection-Safe Exec",
        "zh": "MCP 与安全 #3：防命令注入执行"
      },
      "prompt": {
        "hu": "Melyik alfolyamat-hívás biztonságos egy Go MCP tesztfuttatóban?",
        "en": "Which subprocess call is safe inside a Go MCP test runner?",
        "zh": "在 Go MCP 测试工具中哪种进程调用方式是安全的？"
      },
      "options": [
        {
          "hu": "`exec.CommandContext(ctx, \"go\", \"test\", pkg)` (engedélylistás `pkg` névvel)",
          "en": "`exec.CommandContext(ctx, \"go\", \"test\", pkg)` with validated package path",
          "zh": "`exec.CommandContext(ctx, \"go\", \"test\", pkg)`（并校验 `pkg` 路径）"
        },
        {
          "hu": "`exec.Command(\"sh\", \"-c\", \"go test \" + userInput)`",
          "en": "`exec.Command(\"sh\", \"-c\", \"go test \" + userInput)`",
          "zh": "`exec.Command(\"sh\", \"-c\", \"go test \" + userInput)`"
        },
        {
          "hu": "`exec.Command(\"bash\", \"-c\", rawPrompt)`",
          "en": "`exec.Command(\"bash\", \"-c\", rawPrompt)`",
          "zh": "`exec.Command(\"bash\", \"-c\", rawPrompt)`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A közvetlen argumentumlista shell nélkül fut és `ctx` időkorláttal védett.",
        "en": "Direct argv skips shell parsing and enforces context timeout cancellation.",
        "zh": "直接参数列表跳过 Shell 解析，并由上下文保证超时终止。"
      }
    },
    {
      "title": {
        "hu": "MCP & Biztonság #4: Ismeretlen JSON mezők",
        "en": "MCP & Safety #4: Reject Hallucinated Keys",
        "zh": "MCP 与安全 #4：拦截模型幻觉字段"
      },
      "prompt": {
        "hu": "Hogyan utasítja el a Go JSON dekóder az LLM által kitalált extra paramétereket?",
        "en": "How does Go's JSON decoder reject extra keys hallucinated by an LLM?",
        "zh": "如何让 Go JSON 解码器拒绝模型幻觉出的多余参数键？"
      },
      "options": [
        {
          "hu": "`dec.DisallowUnknownFields()`",
          "en": "`dec.DisallowUnknownFields()`",
          "zh": "`dec.DisallowUnknownFields()`"
        },
        {
          "hu": "`dec.UseNumber()`",
          "en": "`dec.UseNumber()`",
          "zh": "`dec.UseNumber()`"
        },
        {
          "hu": "`json.Indent()`",
          "en": "`json.Indent()`",
          "zh": "`json.Indent()`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Azonnal hibaüzenetet ad az ismeretlen mező nevével, így az ágens javíthatja a hívást.",
        "en": "Immediately returns the offending field name so the agent can self-correct.",
        "zh": "立刻返回非法字段名，帮助智能体当场自纠。"
      }
    }
  ]
};
