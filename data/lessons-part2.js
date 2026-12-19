window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "go-28",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "HTTP kliens időkorlátokkal (`http.Client`)",
      "en": "Production HTTP Clients (`http.Client`)",
      "zh": "带超时控制的 `http.Client`"
    },
    "summary": {
      "hu": "Miért ne használd a `http.DefaultClient`-et — saját timeout és `io.LimitReader`.",
      "en": "Never rely on `http.DefaultClient` (infinite timeout)—set explicit deadlines and body limits.",
      "zh": "切勿使用无超时的 `http.DefaultClient`，应显式设置超时与响应体大小上限。"
    },
    "agenticNote": {
      "hu": "Az `io.LimitReader(resp.Body, 1<<20)` megvédi a Go ágenst attól, hogy egy óriási válasz elfogyassza a memóriát!",
      "en": "`io.LimitReader(resp.Body, 1<<20)` protects Go agents from OOM on unexpectedly huge HTTP responses!",
      "zh": "`io.LimitReader(resp.Body, 1<<20)` 保护 Go 智能体免受超大响应体导致的内存溢出！"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"time\"\n)\n\nfunc newClient() *http.Client {\n\treturn &http.Client{Timeout: 10 * time.Second}\n}\n\nfunc main() {\n\tc := newClient()\n\tfmt.Println(\"HTTP timeout:\", c.Timeout)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "Timeout",
            "v": "10s (non-zero)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `http.DefaultClient` alapértelmezett timeoutja 0 (végtelen!), ami produkcióban lefagyáshoz vezet.",
          "en": "`http.DefaultClient` has a zero (infinite!) timeout—always construct a configured client.",
          "zh": "`http.DefaultClient` 默认超时为 0（无限等待），生产环境务必自定义客户端。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "pooling",
            "v": "shared Transport"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen `*http.Client` példány biztonságosan megosztható sok goroutine között.",
          "en": "A single `*http.Client` is goroutine-safe and reuses keep-alive connections.",
          "zh": "单个 `*http.Client` 并发安全且自动复用底层 keep-alive 连接。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "ready",
            "v": "10s"
          }
        ],
        "out": [
          "HTTP timeout: 10s"
        ],
        "explain": {
          "hu": "Kérésenként ezen felül `http.NewRequestWithContext(ctx, ...)` is kötelező.",
          "en": "Pair with `http.NewRequestWithContext(ctx, ...)` for per-request cancellation.",
          "zh": "搭配 `http.NewRequestWithContext(ctx, ...)` 实现单次请求级取消。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a veszélye a `http.Get(url)` (azaz `http.DefaultClient`) használatának produkcióban?",
        "en": "What is the risk of using `http.Get(url)` (`http.DefaultClient`) in production?",
        "zh": "在生产环境中使用 `http.Get(url)`（即 `http.DefaultClient`）有什么风险？"
      },
      "opts": [
        {
          "hu": "Nincs alapértelmezett timeoutja, így egy lassú szerver örökre blokkolhatja a goroutine-t",
          "en": "It has no timeout by default, so a hung server can leak goroutines forever",
          "zh": "默认无超时设置，上游挂起会永久阻塞并泄漏 goroutine"
        },
        {
          "hu": "Nem támogatja a HTTPS-t",
          "en": "Does not support HTTPS",
          "zh": "不支持 HTTPS"
        },
        {
          "hu": "Csak POST kérést küld",
          "en": "Only sends POST requests",
          "zh": "仅发送 POST 请求"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig hozz létre saját `&http.Client{Timeout: ...}` klienst és használj `context.Context`-et.",
        "en": "Always instantiate your own `&http.Client{Timeout: ...}` with request contexts.",
        "zh": "务必创建带明确超时的自定义 `&http.Client` 并传入上下文。"
      }
    }
  },
  {
    "id": "go-29",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Go 1.22+ `http.ServeMux` REST API",
      "en": "Go 1.22+ `http.ServeMux` Web APIs",
      "zh": "Go 1.22+ 标准库 `http.ServeMux` Web API"
    },
    "summary": {
      "hu": "HTTP metódus + útvonalparaméterek (`GET /stations/{id}`) külső router nélkül!",
      "en": "Method matching and path parameters (`GET /stations/{id}`) straight in stdlib!",
      "zh": "零第三方路由框架：标准库原生支持 HTTP 方法匹配与路径参数！"
    },
    "agenticNote": {
      "hu": "Külső web-keretrendszer nélkül is teljes REST és SSE API írható a Go standard `net/http`-vel.",
      "en": "Standard `net/http` gives you production REST + SSE APIs with zero framework lock-in.",
      "zh": "仅靠标准库 `net/http` 即可构建零框架绑定的生产级 REST 与 SSE 服务。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n)\n\nfunc newRouter() *http.ServeMux {\n\tmux := http.NewServeMux()\n\tmux.HandleFunc(\"GET /stations/{id}\", func(w http.ResponseWriter, r *http.Request) {\n\t\tid := r.PathValue(\"id\")\n\t\tfmt.Fprintf(w, `{\"station\":%q}`, id)\n\t})\n\treturn mux\n}\n\nfunc main() { fmt.Println(\"Router registered:\", newRouter() != nil) }",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "pattern",
            "v": "\"GET /stations/{id}\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Go 1.22 óta a `ServeMux` natívan támogatja a HTTP metódust és a `{id}` helyőrzőt.",
          "en": "Since Go 1.22, `ServeMux` natively parses method prefixes and `{id}` wildcards.",
          "zh": "自 Go 1.22 起，`ServeMux` 原生支持方法限定与 `{id}` 路径参数。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "PathValue",
            "v": "r.PathValue(\"id\")"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `r.PathValue(\"id\")` regex nélkül adja vissza a paramétert.",
          "en": "`r.PathValue(\"id\")` extracts the parameter cleanly with zero regex.",
          "zh": "`r.PathValue(\"id\")` 无需正则即可安全提取路径参数。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "deps",
            "v": "0 external packages"
          }
        ],
        "out": [
          "Router registered: true"
        ],
        "explain": {
          "hu": "Tesztelhető `httptest.NewRecorder()`-rel hálózati port nyitása nélkül.",
          "en": "Directly testable via `httptest.NewRecorder()` without opening a socket.",
          "zh": "无需监听端口即可用 `httptest.NewRecorder()` 直接单测。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan olvasod ki az `{id}` útvonalparamétert Go 1.22+ `http.ServeMux` handlerben?",
        "en": "How do you extract the `{id}` path parameter in a Go 1.22+ `http.ServeMux` handler?",
        "zh": "在 Go 1.22+ `http.ServeMux` 处理器中如何提取 `{id}` 路径参数？"
      },
      "opts": [
        {
          "hu": "`r.PathValue(\"id\")`",
          "en": "`r.PathValue(\"id\")`",
          "zh": "`r.PathValue(\"id\")`"
        },
        {
          "hu": "`r.Header.Get(\"id\")`",
          "en": "`r.Header.Get(\"id\")`",
          "zh": "`r.Header.Get(\"id\")`"
        },
        {
          "hu": "`os.Getenv(\"id\")`",
          "en": "`os.Getenv(\"id\")`",
          "zh": "`os.Getenv(\"id\")`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `r.PathValue` a beépített API a Go 1.22+ `ServeMux` útvonalparaméterekhez.",
        "en": "`r.PathValue` is the official stdlib method for matched path segments.",
        "zh": "`r.PathValue` 是标准库提取路由参数的官方方法。"
      }
    }
  },
  {
    "id": "go-30",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "HTTP Middleware lánc és `httptest`",
      "en": "HTTP Middleware & `net/http/httptest`",
      "zh": "HTTP 中间件与 `httptest` 单元测试"
    },
    "summary": {
      "hu": "Auth, naplózás és időmérés tiszta `func(http.Handler) http.Handler` láncban.",
      "en": "Composable auth, logging, and latency middleware tested in-memory with `httptest`.",
      "zh": "可组合的鉴权与耗时中间件，配合 `httptest` 内存级单元测试。"
    },
    "agenticNote": {
      "hu": "A `httptest.NewRecorder()` milliszekundumok alatt teszteli a teljes Go HTTP middleware láncot.",
      "en": "`httptest.NewRecorder()` lets agents verify entire HTTP middleware chains in milliseconds.",
      "zh": "`httptest.NewRecorder()` 让智能体在毫秒级验证整条 HTTP 中间件链路。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n\t\"net/http/httptest\"\n)\n\nfunc withAuth(next http.Handler) http.Handler {\n\treturn http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {\n\t\tif r.Header.Get(\"X-Key\") != \"ngd\" {\n\t\t\thttp.Error(w, \"unauthorized\", http.StatusUnauthorized)\n\t\t\treturn\n\t\t}\n\t\tnext.ServeHTTP(w, r)\n\t})\n}\n\nfunc main() {\n\trec := httptest.NewRecorder()\n\treq := httptest.NewRequest(\"GET\", \"/ok\", nil)\n\twithAuth(http.HandlerFunc(func(w http.ResponseWriter, _ *http.Request) { w.WriteHeader(200) })).ServeHTTP(rec, req)\n\tfmt.Println(\"status:\", rec.Code)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "middleware",
            "v": "func(http.Handler) http.Handler"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A standard Go middleware szignatúra tetszőlegesen egymásba ágyazható.",
          "en": "Standard `func(http.Handler) http.Handler` composes cleanly.",
          "zh": "标准中间件签名支持任意层级自由组合。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "X-Key",
            "v": "missing -> 401"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hiányzó kulcsnál `401 Unauthorized` megy vissza és a `return` megállítja a láncolást.",
          "en": "Missing credentials write 401 and `return` immediately without calling `next`.",
          "zh": "缺少密钥时立即返回 401 并 `return`，绝不放行至 `next`。"
        }
      },
      {
        "line": 22,
        "state": [
          {
            "k": "rec.Code",
            "v": "401"
          }
        ],
        "out": [
          "status: 401"
        ],
        "explain": {
          "hu": "Nulla TCP portnyitás — azonnali, determinisztikus HTTP teszt.",
          "en": "Zero socket binding—instant deterministic HTTP test.",
          "zh": "无需监听端口，瞬间完成确定性 HTTP 测试。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy Go HTTP middleware-ben elfelejted a `return`-t a `http.Error(...)` után?",
        "en": "What happens if you forget `return` after `http.Error(...)` in Go middleware?",
        "zh": "在 Go HTTP 中间件中，若 `http.Error(...)` 后忘写 `return` 会发生什么？"
      },
      "opts": [
        {
          "hu": "A `next.ServeHTTP` is lefut, így az illetéktelen kérés mégis végrehajtódik!",
          "en": "`next.ServeHTTP` still executes, running the protected handler anyway!",
          "zh": "`next.ServeHTTP` 仍会继续执行，导致未授权请求穿透防线！"
        },
        {
          "hu": "A fordító automatikusan hozzáadja",
          "en": "The compiler inserts `return` automatically",
          "zh": "编译器会自动补全 `return`"
        },
        {
          "hu": "A szerver újraindul",
          "en": "The server restarts",
          "zh": "服务器重启"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `http.Error` nem szakítja meg a függvényt — mindig írj explicit `return`-t utána!",
        "en": "`http.Error` only writes the response; an explicit `return` is mandatory to stop execution.",
        "zh": "`http.Error` 仅写入响应，必须紧跟 `return` 终止后续逻辑！"
      }
    }
  },
  {
    "id": "go-31",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`io.Reader` és `io.Writer` adatfolyam-kompozíció",
      "en": "`io.Reader` & `io.Writer` Composition",
      "zh": "`io.Reader` 与 `io.Writer` 流式组合"
    },
    "summary": {
      "hu": "Go legszebb absztrakciója: fájlok, HTTP, gzip és pufferek egységes streamingje.",
      "en": "Go's hallmark abstraction for streaming files, HTTP, gzip, and buffers.",
      "zh": "Go 最具代表性的流式抽象：统一衔接文件、网络、压缩与内存缓冲。"
    },
    "agenticNote": {
      "hu": "Az `io.Reader` alapú MCP handler tesztelésnél simán megkaphat egy `strings.NewReader`-t valódi `os.Stdin` helyett!",
      "en": "Accepting `io.Reader`/`io.Writer` lets you unit-test a stdio MCP server using in-memory buffers!",
      "zh": "让 MCP 服务端接收 `io.Reader`/`io.Writer`，即可用内存缓冲轻松单测 stdio 协议！"
    },
    "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"io\"\n\t\"strings\"\n)\n\nfunc copyLimited(w io.Writer, r io.Reader, max int64) (int64, error) {\n\treturn io.Copy(w, io.LimitReader(r, max))\n}\n\nfunc main() {\n\tvar buf bytes.Buffer\n\tn, _ := copyLimited(&buf, strings.NewReader(\"hello-agent\"), 5)\n\tfmt.Printf(\"n=%d out=%q\\n\", n, buf.String())\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "signature",
            "v": "(io.Writer, io.Reader)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A függvény nem függ fájltól vagy hálózattól — bármilyen streamre működik.",
          "en": "The function works identically on files, sockets, or memory buffers.",
          "zh": "函数不绑定具体介质，文件、套接字、内存缓冲通吃。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "LimitReader",
            "v": "max 5 bytes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `io.LimitReader` pontosan 5 bájtnál megállítja az olvasást.",
          "en": "`io.LimitReader` caps reads safely at 5 bytes.",
          "zh": "`io.LimitReader` 在读取 5 字节后安全截断。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "buf",
            "v": "\"hello\""
          }
        ],
        "out": [
          "n=5 out=\"hello\""
        ],
        "explain": {
          "hu": "Tiszta, védett és 100% tesztelhető streamfeldolgozás.",
          "en": "Clean, bounded, and 100% testable streaming.",
          "zh": "简洁、有界且 100% 可单测的流式处理。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `io.Reader` és `io.Writer` paramétereket adni egy MCP szerver `Serve` ciklusának?",
        "en": "Why pass `io.Reader` and `io.Writer` to an MCP server's `Serve` loop?",
        "zh": "为什么应为 MCP 服务器的 `Serve` 循环传入 `io.Reader` 和 `io.Writer`？"
      },
      "opts": [
        {
          "hu": "Élesben `os.Stdin`/`os.Stdout`, tesztben pedig `bytes.Buffer` adható át változtatás nélkül",
          "en": "Production wires `os.Stdin`/`os.Stdout`, while tests pass `bytes.Buffer` with zero code changes",
          "zh": "生产接 `os.Stdin`/`os.Stdout`，测试直接传 `bytes.Buffer`，零代码改动"
        },
        {
          "hu": "Gyorsítja a DNS-t",
          "en": "Speeds up DNS resolution",
          "zh": "加快 DNS 解析"
        },
        {
          "hu": "Csak UTF-16-hoz szükséges",
          "en": "Only needed for UTF-16",
          "zh": "仅 UTF-16 需要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A standard `io` interfészek a legtisztább függőséginjektálást adják Go-ban.",
        "en": "Standard `io` interfaces provide Go's cleanest dependency injection pattern.",
        "zh": "标准 `io` 接口是 Go 中最优雅的依赖注入手段。"
      }
    }
  },
  {
    "id": "go-32",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`database/sql` és paraméterezett lekérdezések",
      "en": "`database/sql` & Parameterized Queries",
      "zh": "`database/sql` 与参数化查询"
    },
    "summary": {
      "hu": "Kapcsolatpool, `QueryContext`, `defer rows.Close()` és SQLi-biztos kötés.",
      "en": "Connection pooling, `QueryContext`, `defer rows.Close()`, and safe placeholders.",
      "zh": "连接池管理、`QueryContext`、`defer rows.Close()` 与防注入参数绑定。"
    },
    "agenticNote": {
      "hu": "Mindig ellenőrizd a `rows.Err()`-t a `for rows.Next()` ciklus után — hálózati szakadásnál ott rejtőzik a hiba!",
      "en": "Always check `rows.Err()` after `for rows.Next()`—iteration errors surface there!",
      "zh": "在 `for rows.Next()` 循环结束后务必检查 `rows.Err()`，流式遍历错误会暴露在此！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc buildQuery() (string, []any) {\n\t// Always parameterize with $1 / ?, never fmt.Sprintf!\n\treturn \"SELECT station, temp FROM readings WHERE station = $1\", []any{\"Park\"}\n}\n\nfunc main() {\n\tq, args := buildQuery()\n\tfmt.Println(q, \"args=\", args)\n}",
    "steps": [
      {
        "line": 6,
        "state": [
          {
            "k": "placeholder",
            "v": "$1 -> 'Park'"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A paraméterezett lekérdezés szétválasztja az SQL szerkezetet a bemeneti adattól.",
          "en": "Parameterized placeholders strictly separate SQL syntax from untrusted data.",
          "zh": "参数占位符将 SQL 语法与不可信输入完全隔离。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "args",
            "v": "[Park]"
          }
        ],
        "out": [
          "SELECT station, temp FROM readings WHERE station = $1 args= [Park]"
        ],
        "explain": {
          "hu": "Élesben `db.QueryContext(ctx, q, args...)` biztosítja a timeoutot és az SQLi-védelmet.",
          "en": "In production, `db.QueryContext(ctx, q, args...)` combines timeout propagation with SQLi safety.",
          "zh": "生产中用 `db.QueryContext(ctx, q, args...)` 同时保障超时取消与防注入。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "checklist",
            "v": "defer rows.Close() + rows.Err()"
          }
        ],
        "out": [
          "SELECT station, temp FROM readings WHERE station = $1 args= [Park]"
        ],
        "explain": {
          "hu": "Ne felejtsd el a `defer rows.Close()` sort a pool szivárgás elkerülésére.",
          "en": "Always `defer rows.Close()` so DB connections return to the pool.",
          "zh": "牢记 `defer rows.Close()` 归还数据库连接池。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező `rows.Err()` ellenőrzése egy `database/sql` `for rows.Next()` ciklus után?",
        "en": "Why must you check `rows.Err()` after a `for rows.Next()` loop in `database/sql`?",
        "zh": "在 `database/sql` 的 `for rows.Next()` 循环后为何必须检查 `rows.Err()`？"
      },
      "opts": [
        {
          "hu": "A `rows.Next()` `false`-t ad hiba esetén is — csak a `rows.Err()` árulja el, hogy hálózati hiba szakította-e meg az olvasást",
          "en": "`rows.Next()` returns `false` on both EOF and errors; `rows.Err()` reveals mid-stream failures",
          "zh": "`rows.Next()` 在正常结束和中途出错时都返回 `false`，唯有 `rows.Err()` 能区分网络中断"
        },
        {
          "hu": "Lezárja az adatbázis-szervert",
          "en": "Shuts down the database server",
          "zh": "关闭数据库服务"
        },
        {
          "hu": "Törli a táblát",
          "en": "Drops the table",
          "zh": "删除数据表"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `rows.Err()` kihagyása csendben csonkolt eredményeket okozhat adatbázis-hiba esetén.",
        "en": "Skipping `rows.Err()` can silently return truncated result sets during transient failures.",
        "zh": "忽略 `rows.Err()` 会导致瞬断时静默返回截断结果。"
      }
    }
  },
  {
    "id": "go-33",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`embed`: Statikus fájlok és promptok beágyazása",
      "en": "`//go:embed`: Bundling Prompts & Assets",
      "zh": "`//go:embed`：将提示词与模板编译进单二进制"
    },
    "summary": {
      "hu": "Rendszerpromptok, migrációk és sablonok befordítása közvetlenül a binárisba.",
      "en": "Compile system prompts, SQL migrations, and templates right into your Go binary.",
      "zh": "将系统提示词、SQL 迁移与模板直接嵌入 Go 单文件二进制。"
    },
    "agenticNote": {
      "hu": "Az `//go:embed prompts/system.md` garantálja, hogy az ágens binárisa bárhol fusson hiányzó fájl-hiba nélkül!",
      "en": "`//go:embed prompts/system.md` guarantees your agent binary never fails with 'file not found' in prod!",
      "zh": "`//go:embed prompts/system.md` 确保智能体二进制在任意目录运行都不会报找不到提示词文件！"
    },
    "code": "package main\n\nimport \"fmt\"\n\n// In a real repo: //go:embed prompts/system.md\nvar systemPrompt = \"You are a strict Go 1.24 reviewer.\"\n\nfunc main() {\n\tfmt.Println(\"Embedded prompt len:\", len(systemPrompt))\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "directive",
            "v": "//go:embed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `//go:embed` fordítási időben másolja be a fájl tartalmát `string`, `[]byte` vagy `embed.FS` változóba.",
          "en": "`//go:embed` compiles file contents straight into `string`, `[]byte`, or `embed.FS`.",
          "zh": "`//go:embed` 在编译期将文件内容嵌入 `string`、`[]byte` 或 `embed.FS`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "systemPrompt",
            "v": "34 bytes embedded"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nincs futásidejű lemezolvasás vagy hibás relatív útvonal.",
          "en": "Zero runtime disk I/O or broken relative working-directory paths.",
          "zh": "运行时零磁盘依赖，告别相对路径失效。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "deploy",
            "v": "1 single binary"
          }
        ],
        "out": [
          "Embedded prompt len: 34"
        ],
        "explain": {
          "hu": "Egyetlen `scratch` Docker image-be bemásolható 8 MB-os bináris.",
          "en": "Deployable in a tiny 8 MB `FROM scratch` container.",
          "zh": "可打包进仅数 MB 的 `FROM scratch` 极简容器。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor olvassa be a Go a `//go:embed` fájlokat?",
        "en": "When does Go read files referenced by `//go:embed`?",
        "zh": "Go 在什么时候读取 `//go:embed` 指向的文件？"
      },
      "opts": [
        {
          "hu": "Fordítási időben — a tartalom közvetlenül a binárisba kerül",
          "en": "At compile time—contents are baked directly into the binary",
          "zh": "编译期——文件内容直接打包进可执行二进制"
        },
        {
          "hu": "Minden HTTP kérésnél újra a lemezről",
          "en": "On every HTTP request from disk",
          "zh": "每次 HTTP 请求时从磁盘重新读取"
        },
        {
          "hu": "Csak teszteléskor",
          "en": "Only during `go test`",
          "zh": "仅在测试时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha a fájl hiányzik, már `go build` közben hibát kapsz — soha nem élesben!",
        "en": "Missing assets fail fast at `go build` time rather than crashing in production!",
        "zh": "资源缺失会在 `go build` 阶段立刻暴露，绝不拖到生产环境！"
      }
    }
  },
  {
    "id": "go-34",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Biztonságos külső parancs (`exec.CommandContext`)",
      "en": "Safe Subprocesses (`exec.CommandContext`)",
      "zh": "安全子进程调用 (`exec.CommandContext`)"
    },
    "summary": {
      "hu": "Shell nélküli argumentumlista és automatikus leállítás időkorlátnál.",
      "en": "Shell-free argv execution with automatic process kill on context timeout.",
      "zh": "无 Shell 参数数组执行，超时后由 Context 自动终止子进程。"
    },
    "agenticNote": {
      "hu": "Önjavító Go ágensekben `exec.CommandContext(ctx, \"go\", \"test\", \"./...\")` sose használ `sh -c`-t!",
      "en": "Self-healing Go agents run `exec.CommandContext(ctx, \"go\", \"test\", \"./...\")`—never `sh -c`!",
      "zh": "自愈 Go 智能体直接运行 `exec.CommandContext(ctx, \"go\", \"test\", \"./...\")`，绝不经过 `sh -c`！"
    },
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"os/exec\"\n\t\"time\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)\n\tdefer cancel()\n\tcmd := exec.CommandContext(ctx, \"go\", \"version\")\n\tfmt.Println(\"Safe argv:\", cmd.Args)\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "timeout",
            "v": "5s context"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a teszt végtelen ciklusba kerül, 5 mp után a Go automatikusan leállítja az alfolyamatot.",
          "en": "If a test hangs, Go automatically kills the subprocess once the 5s context expires.",
          "zh": "若测试死循环，5 秒到期后 Go 自动终止子进程。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "argv",
            "v": "[\"go\", \"version\"] (no shell)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Közvetlen `execve` hívás — nincs shell, nincs parancs-injekció!",
          "en": "Direct argv execution bypasses the shell completely—immune to injection!",
          "zh": "直接传参跳过 Shell 解析，彻底免疫命令注入！"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "ready",
            "v": "safe runner"
          }
        ],
        "out": [
          "Safe argv: [go version]"
        ],
        "explain": {
          "hu": "A `cmd.CombinedOutput()` elkapja mind a `stdout`, mind a `stderr` kimenetet az ágensnek.",
          "en": "`cmd.CombinedOutput()` captures both stdout and stderr for agent diagnostics.",
          "zh": "`cmd.CombinedOutput()` 统一捕获标准输出与错误供智能体诊断。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb `exec.CommandContext(ctx, \"go\", \"test\", pkg)` mint `exec.Command(\"sh\", \"-c\", \"go test \" + pkg)`?",
        "en": "Why is `exec.CommandContext(ctx, \"go\", \"test\", pkg)` safer than `exec.Command(\"sh\", \"-c\", \"go test \" + pkg)`?",
        "zh": "为什么 `exec.CommandContext(ctx, \"go\", \"test\", pkg)` 比 `sh -c` 安全？"
      },
      "opts": [
        {
          "hu": "Elkerüli a shell-injekciót (`; rm -rf`) és időkorlátnál automatikusan leállítja a folyamatot",
          "en": "Eliminates shell injection (`; rm -rf`) and enforces context timeout cancellation",
          "zh": "杜绝 Shell 命令注入并支持上下文超时自动终止"
        },
        {
          "hu": "Gyorsabb a hálózatnál",
          "en": "Faster over Wi-Fi",
          "zh": "Wi-Fi 更快"
        },
        {
          "hu": "Csak Windows-on fut",
          "en": "Runs only on Windows",
          "zh": "仅在 Windows 运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A direkt argv + `CommandContext` kettős védelmet ad injekció és megakadt folyamatok ellen.",
        "en": "Direct argv plus `CommandContext` protects against both command injection and hung processes.",
        "zh": "直接参数数组加 `CommandContext` 同时防注入与防卡死。"
      }
    }
  },
  {
    "id": "go-35",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időkezelés: `time.Duration`, UTC és monoton óra",
      "en": "Time Handling: `time.Duration`, UTC & Monotonic",
      "zh": "时间处理：`time.Duration`、UTC 与单调时钟"
    },
    "summary": {
      "hu": "A Go `time.Now()` automatikusan hordozza a monoton órát `time.Since()`-hez.",
      "en": "Go's `time.Now()` automatically carries a monotonic reading for accurate `time.Since()`.",
      "zh": "Go 的 `time.Now()` 内置单调时钟读数，保障 `time.Since()` 耗时测量精准无回拨。"
    },
    "agenticNote": {
      "hu": "Mindig `.UTC()` formában tárold az időbélyegeket, és `time.Since(start)`-tal mérd az eszköz-késleltetést.",
      "en": "Store timestamps in `.UTC()` and measure tool latencies with `time.Since(start)`.",
      "zh": "日志时间戳一律转为 `.UTC()`，工具耗时统一用 `time.Since(start)`。"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc main() {\n\tstart := time.Now()\n\ttime.Sleep(2 * time.Millisecond)\n\tfmt.Printf(\"utc=%s elapsed=%v\\n\", start.UTC().Format(time.RFC3339), time.Since(start).Round(time.Millisecond))\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "clock",
            "v": "wall + monotonic reading"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Go `time.Time` egyszerre tárolja a fali és a monoton órát.",
          "en": "Go's `time.Time` transparently pairs wall clock with monotonic clock.",
          "zh": "Go 的 `time.Time` 透明整合了挂钟与单调时钟。"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "format",
            "v": "time.RFC3339 (UTC)"
          }
        ],
        "out": [
          "utc=2026-12-19T17:35:00Z elapsed=2ms"
        ],
        "explain": {
          "hu": "A `time.Since(start)` a monoton órát használja, így NTP szinkronnál sem lesz negatív!",
          "en": "`time.Since(start)` uses the monotonic clock so NTP jumps never yield negative durations!",
          "zh": "`time.Since(start)` 读取单调时钟，彻底免疫 NTP 校时跳变！"
        }
      },
      {
        "line": 10,
        "state": [
          {
            "k": "typed",
            "v": "time.Duration"
          }
        ],
        "out": [
          "utc=2026-12-19T17:35:00Z elapsed=2ms"
        ],
        "explain": {
          "hu": "A típusos `time.Millisecond` kizárja a másodperc/milliszekundum keverési hibákat.",
          "en": "Typed `time.Duration` eliminates unit confusion between seconds and milliseconds.",
          "zh": "强类型 `time.Duration` 彻底消灭秒与毫秒单位混淆 bug。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért nem tud negatív időtartamot adni a `time.Since(start)` Go-ban NTP óraállítás közben?",
        "en": "Why won't `time.Since(start)` produce a negative duration during an NTP wall-clock jump?",
        "zh": "为什么在 NTP 校时回拨时 Go 的 `time.Since(start)` 也不会返回负数？"
      },
      "opts": [
        {
          "hu": "Mert a `time.Now()` beépített monoton óra-olvasást hordoz",
          "en": "Because `time.Now()` attaches a monotonic clock reading automatically",
          "zh": "因为 `time.Now()` 自动附带单调时钟读数"
        },
        {
          "hu": "Mert `abs()` értéket vesz",
          "en": "Because it takes `math.Abs`",
          "zh": "因为它取了绝对值"
        },
        {
          "hu": "Mert letiltja az NTP-t",
          "en": "Because Go disables NTP",
          "zh": "因为 Go 禁用了 NTP"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A beépített monoton óra megbízható késleltetésmérést és timeout-kezelést ad.",
        "en": "Embedded monotonic readings make Go timers and latency metrics resilient to clock skew.",
        "zh": "内置单调读数确保超时与延迟指标不受系统时钟漂移影响。"
      }
    }
  },
  {
    "id": "go-36",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Exponenciális backoff & context-tudatos retry",
      "en": "Context-Aware Exponential Backoff",
      "zh": "支持上下文取消的指数退避重试"
    },
    "summary": {
      "hu": "Várakozás `select` + `time.NewTimer` + `<-ctx.Done()` kombinációval.",
      "en": "Sleep interruptibly with `select` over `time.NewTimer` and `<-ctx.Done()`.",
      "zh": "用 `select` 结合 `time.NewTimer` 与 `<-ctx.Done()` 实现可随时中断的重试退避。"
    },
    "agenticNote": {
      "hu": "Soha ne használj `time.Sleep()`-et retry-ban! Használj `select` + `<-ctx.Done()`-t, hogy leállításkor azonnal kilépjen!",
      "en": "Never call `time.Sleep()` in retry loops—use `select` with `<-ctx.Done()` so shutdown is instant!",
      "zh": "重试循环切忌 `time.Sleep()`，务必用 `select` 监听 `<-ctx.Done()` 实现秒级优雅退出！"
    },
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc sleepCtx(ctx context.Context, d time.Duration) error {\n\tt := time.NewTimer(d)\n\tdefer t.Stop()\n\tselect {\n\tcase <-t.C:\n\t\treturn nil\n\tcase <-ctx.Done():\n\t\treturn ctx.Err()\n\t}\n}\n\nfunc main() {\n\tfmt.Println(\"sleep ok:\", sleepCtx(context.Background(), 5*time.Millisecond) == nil)\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "timer",
            "v": "time.NewTimer + defer Stop"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `defer t.Stop()` megakadályozza az időzítő-szivárgást, ha a kontextus hamarabb lejár.",
          "en": "`defer t.Stop()` cleans up the timer immediately if `ctx` cancels first.",
          "zh": "`defer t.Stop()` 在上下文提前取消时立刻回收定时器。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "interruptible",
            "v": "<-ctx.Done()"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Leállításkor az ágens nem várja ki feleslegesen a 8 másodperces backoffot.",
          "en": "On shutdown, the agent exits immediately instead of waiting out an 8-second backoff.",
          "zh": "收到关闭信号时立即退出，无需死等数秒退避。"
        }
      },
      {
        "line": 20,
        "state": [
          {
            "k": "result",
            "v": "true"
          }
        ],
        "out": [
          "sleep ok: true"
        ],
        "explain": {
          "hu": "Produkciós Go retry alapmodul.",
          "en": "Production-grade interruptible backoff helper.",
          "zh": "生产级可中断退避基础组件。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `select { case <-t.C: case <-ctx.Done(): }` a sima `time.Sleep`-nél?",
        "en": "Why is `select` with `time.NewTimer` and `<-ctx.Done()` better than `time.Sleep`?",
        "zh": "为什么 `select` 配合 `time.NewTimer` 与 `<-ctx.Done()` 优于 `time.Sleep`？"
      },
      "opts": [
        {
          "hu": "Azonnal megszakítható kontextus-törléskor vagy szerver-leállításkor",
          "en": "It can be aborted immediately on context cancellation or graceful shutdown",
          "zh": "可在上下文取消或服务关闭时立刻中断退出"
        },
        {
          "hu": "Kevesebb sort igényel",
          "en": "Uses fewer lines of code",
          "zh": "代码行数更少"
        },
        {
          "hu": "Pontosabb 1 pikoszekundumra",
          "en": "Picosecond precision",
          "zh": "达到皮秒精度"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `time.Sleep` figyelmen kívül hagyja a `ctx.Done()` jelzést, ami lassú leállítást okoz.",
        "en": "`time.Sleep` ignores `ctx.Done()`, causing sluggish shutdowns and leaked retries.",
        "zh": "`time.Sleep` 无视取消信号，会拖慢优雅停机。"
      }
    }
  },
  {
    "id": "go-37",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Anthropic / OpenAI API hívás Go-ban (`net/http`)",
      "en": "Calling Claude & OpenAI APIs in Go",
      "zh": "在 Go 中调用 Claude 与 OpenAI API"
    },
    "summary": {
      "hu": "Típusos kérés- és válasz-structok, Bearer/API-key fejlécek és `context` keret.",
      "en": "Strongly typed request/response structs, auth headers, and `context` deadlines.",
      "zh": "强类型请求响应结构体、鉴权头与 `context` 超时护栏。"
    },
    "agenticNote": {
      "hu": "A Go `net/http` + `encoding/json` nulla nehéz SDK nélkül is 30 sorban képes típusbiztos LLM API hívásra!",
      "en": "Standard `net/http` + `encoding/json` talks cleanly to any LLM REST API with zero dependency bloat!",
      "zh": "仅靠标准库 `net/http` 与 `encoding/json` 即可零臃肿依赖稳定对接任意大模型 API！"
    },
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype Message struct {\n\tRole    string `json:\"role\"`\n\tContent string `json:\"content\"`\n}\n\ntype ChatReq struct {\n\tModel     string    `json:\"model\"`\n\tMaxTokens int       `json:\"max_tokens\"`\n\tMessages  []Message `json:\"messages\"`\n}\n\nfunc main() {\n\tb, _ := json.Marshal(ChatReq{Model: \"claude-sonnet-4\", MaxTokens: 512, Messages: []Message{{Role: \"user\", Content: \"Audit main.go\"}}})\n\tfmt.Println(string(b))\n}",
    "steps": [
      {
        "line": 11,
        "state": [
          {
            "k": "ChatReq",
            "v": "typed LLM payload"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A típusos struct kizárja a hibás JSON mezőneveket már fordítási időben.",
          "en": "Typed structs eliminate malformed JSON request payloads at compile time.",
          "zh": "强类型结构体在编译期杜绝拼错字段名。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "MaxTokens",
            "v": "512"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Explicit `MaxTokens` védi a költségkeretet minden LLM kérésnél.",
          "en": "Explicit `MaxTokens` bounds response cost on every call.",
          "zh": "显式 `MaxTokens` 精准管控每次调用的生成成本。"
        }
      },
      {
        "line": 19,
        "state": [
          {
            "k": "json",
            "v": "ready for POST"
          }
        ],
        "out": [
          "{\"model\":\"claude-sonnet-4\",\"max_tokens\":512,\"messages\":[{\"role\":\"user\",\"content\":\"Audit main.go\"}]}"
        ],
        "explain": {
          "hu": "A bájtszelet közvetlenül átadható `bytes.NewReader(b)`-vel a HTTP POST kérésnek.",
          "en": "Pass `bytes.NewReader(b)` directly into `http.NewRequestWithContext`.",
          "zh": "直接用 `bytes.NewReader(b)` 传入 `http.NewRequestWithContext` 发送请求。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes típusos Go `struct`-okat használni `map[string]any` helyett LLM API kérésekhez?",
        "en": "Why use typed Go structs instead of `map[string]any` for LLM API requests?",
        "zh": "调用大模型 API 时为何应使用强类型 Go 结构体而非 `map[string]any`？"
      },
      "opts": [
        {
          "hu": "Fordítási idejű mező-ellenőrzés, gyorsabb szerializáció és önmagát dokumentáló séma",
          "en": "Compile-time field safety, faster marshaling, and self-documenting contracts",
          "zh": "编译期字段校验、更快序列化速度与自文档化契约"
        },
        {
          "hu": "A `map[string]any` nem fordul le JSON-ba",
          "en": "`map[string]any` cannot marshal to JSON",
          "zh": "`map[string]any` 无法序列化为 JSON"
        },
        {
          "hu": "Kevesebb HTTP fejlécet küld",
          "en": "Sends fewer HTTP headers",
          "zh": "发送更少的 HTTP 头"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A struct-ok elkapják az elgépeléseket fordításkor, mielőtt egyetlen API cent is elmenne.",
        "en": "Structs catch typos at compile time before spending a single API token.",
        "zh": "结构体在编译期拦截拼写错误，避免浪费 token。"
      }
    }
  },
  {
    "id": "go-38",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált LLM válaszok validálása Go-ban",
      "en": "Validating Structured LLM JSON in Go",
      "zh": "在 Go 中校验结构化 LLM JSON 输出"
    },
    "summary": {
      "hu": "`DisallowUnknownFields()` + explicit domén-validátor metódus (`Validate() error`).",
      "en": "Combine `DisallowUnknownFields()` with an explicit domain `Validate() error` method.",
      "zh": "结合 `DisallowUnknownFields()` 与领域 `Validate() error` 方法双重校验。"
    },
    "agenticNote": {
      "hu": "Minden LLM-ből érkező strukturált JSON-t futtass át egy `Validate() error` metóduson a végrehajtás előtt.",
      "en": "Run every parsed LLM JSON response through a `Validate() error` gate before acting on it.",
      "zh": "所有解析自大模型的结构化数据在执行前都应通过 `Validate() error` 门禁。"
    },
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"errors\"\n\t\"fmt\"\n\t\"strings\"\n)\n\ntype PatchPlan struct {\n\tFile     string `json:\"file\"`\n\tSeverity string `json:\"severity\"`\n}\n\nfunc (p PatchPlan) Validate() error {\n\tif p.File == \"\" || (p.Severity != \"low\" && p.Severity != \"high\") {\n\t\treturn errors.New(\"invalid patch plan\")\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tdec := json.NewDecoder(strings.NewReader(`{\"file\":\"weather.go\",\"severity\":\"high\"}`))\n\tdec.DisallowUnknownFields()\n\tvar plan PatchPlan\n\tif err := dec.Decode(&plan); err == nil && plan.Validate() == nil {\n\t\tfmt.Println(\"Valid plan:\", plan.File, plan.Severity)\n\t}\n}",
    "steps": [
      {
        "line": 14,
        "state": [
          {
            "k": "Validate()",
            "v": "domain invariant check"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A JSON típushelyessége még nem garantálja a tartalmi érvényességet — erre való a `Validate()`.",
          "en": "Valid JSON types don't guarantee domain invariants—`Validate()` enforces allowed values.",
          "zh": "JSON 类型合法不等于业务合法，`Validate()` 守住领域不变量。"
        }
      },
      {
        "line": 22,
        "state": [
          {
            "k": "strict",
            "v": "DisallowUnknownFields"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az ismeretlen mezőket már a dekóder visszautasítja.",
          "en": "The decoder rejects unexpected extra fields upfront.",
          "zh": "解码器提前拦截多余的幻觉字段。"
        }
      },
      {
        "line": 26,
        "state": [
          {
            "k": "plan",
            "v": "weather.go (high)"
          }
        ],
        "out": [
          "Valid plan: weather.go high"
        ],
        "explain": {
          "hu": "Csak mindkét kapun átjutott terv hajtható végre.",
          "en": "Only plans passing both decode and domain validation proceed.",
          "zh": "只有通过双重校验的计划才允许进入执行阶段。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért nem elég önmagában a `json.Unmarshal` egy LLM strukturált kimenetének ellenőrzésére?",
        "en": "Why is `json.Unmarshal` alone insufficient to validate structured LLM output?",
        "zh": "为什么仅靠 `json.Unmarshal` 不足以验证大模型的结构化输出？"
      },
      "opts": [
        {
          "hu": "A hiányzó mezők csendben zero value-t kapnak, és a megengedett értéktartományt (pl. enum) nem ellenőrzi",
          "en": "Missing fields silently default to zero values and domain constraints (enums/ranges) go unchecked",
          "zh": "缺失字段会静默变成零值，且不会校验枚举与业务取值范围"
        },
        {
          "hu": "Mert a `json.Unmarshal` nem kezeli a stringeket",
          "en": "Because `json.Unmarshal` ignores strings",
          "zh": "因为 `json.Unmarshal` 不支持字符串"
        },
        {
          "hu": "Mert csak XML-t fogad el",
          "en": "Because it only parses XML",
          "zh": "因为它只解析 XML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Szigorú dekóder + explicit `Validate() error` együtt ad 100%-os szerződésbiztonságot.",
        "en": "Pair strict decoding with explicit `Validate() error` checks for bulletproof agent inputs.",
        "zh": "严格解码叠加显式 `Validate() error` 才构成可靠的契约防线。"
      }
    }
  },
  {
    "id": "go-39",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Valós idejű SSE token-streaming (`bufio.Scanner` + `http.Flusher`)",
      "en": "Real-Time SSE Streaming (`bufio.Scanner` & `Flusher`)",
      "zh": "实时 SSE 流式传输（`bufio.Scanner` 与 `Flusher`）"
    },
    "summary": {
      "hu": "Soronkénti SSE eseményolvasás és azonnali kimeneti ürítés (`http.Flusher`).",
      "en": "Line-by-line SSE parsing with `bufio.Scanner` and immediate flush via `http.Flusher`.",
      "zh": "使用 `bufio.Scanner` 逐行解析 SSE 并通过 `http.Flusher` 即时推送。"
    },
    "agenticNote": {
      "hu": "Hosszabb JSON soroknál növeld meg a `scanner.Buffer` maximumát (pl. 1 MB), mert az alap 64 KB limit elakadhat nagy válaszoknál!",
      "en": "Raise `scanner.Buffer` above the 64 KB default when reading large SSE tool payloads!",
      "zh": "读取较大 SSE 工具载荷时记得调大 `scanner.Buffer` 上限（默认仅 64 KB）！"
    },
    "code": "package main\n\nimport (\n\t\"bufio\"\n\t\"fmt\"\n\t\"strings\"\n)\n\nfunc main() {\n\tsse := \"data: Go \\ndata: streams \\ndata: [DONE]\\n\"\n\tsc := bufio.NewScanner(strings.NewReader(sse))\n\tfor sc.Scan() {\n\t\tline := strings.TrimPrefix(sc.Text(), \"data: \")\n\t\tif line == \"[DONE]\" {\n\t\t\tbreak\n\t\t}\n\t\tfmt.Print(line)\n\t}\n\tfmt.Println()\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "scanner",
            "v": "bufio.NewScanner"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `bufio.Scanner` soronként olvassa az érkező SSE kereteket memóriatakarékosan.",
          "en": "`bufio.Scanner` reads incoming SSE lines with minimal allocations.",
          "zh": "`bufio.Scanner` 以极低内存开销逐行消费 SSE 事件。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "sentinel",
            "v": "\"[DONE]\""
          }
        ],
        "out": [
          "Go streams "
        ],
        "explain": {
          "hu": "A `[DONE]` jelzőnél azonnal megszakítjuk a ciklust.",
          "en": "The `[DONE]` sentinel cleanly ends the token stream.",
          "zh": "遇到 `[DONE]` 结束符立即优雅退出。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "check",
            "v": "sc.Err() in prod"
          }
        ],
        "out": [
          "Go streams "
        ],
        "explain": {
          "hu": "Produkcióban a ciklus után ellenőrizd `sc.Err()`-t is!",
          "en": "In production, always check `sc.Err()` right after the loop!",
          "zh": "生产代码中循环结束后务必检查 `sc.Err()`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mekkora a `bufio.Scanner` alapértelmezett maximális sorhossza Go-ban?",
        "en": "What is the default maximum token/line size of `bufio.Scanner` in Go?",
        "zh": "Go 中 `bufio.Scanner` 默认单行最大长度是多少？"
      },
      "opts": [
        {
          "hu": "64 KB (`bufio.MaxScanTokenSize`) — nagy JSON/SSE sorokhoz `scanner.Buffer` kell",
          "en": "64 KB (`bufio.MaxScanTokenSize`)—call `scanner.Buffer` for larger JSON/SSE lines",
          "zh": "64 KB（`bufio.MaxScanTokenSize`），大 JSON/SSE 行需调用 `scanner.Buffer` 扩容"
        },
        {
          "hu": "Korlátlan",
          "en": "Unlimited",
          "zh": "无限制"
        },
        {
          "hu": "1 KB",
          "en": "1 KB",
          "zh": "1 KB"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Nagy MCP JSON-RPC vagy SSE üzeneteknél mindig növeld a buffert vagy használj `bufio.Reader` / `json.Decoder`-t.",
        "en": "For large MCP JSON-RPC or SSE payloads, expand `scanner.Buffer` or use `json.Decoder`.",
        "zh": "处理大体积 MCP JSON-RPC 或 SSE 载荷时应扩容缓冲或改用 `json.Decoder`。"
      }
    }
  },
  {
    "id": "go-40",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 1: Állomás-szeletek és `len`/`cap`",
      "en": "Weather 1: Station Slices & Sub-Slicing",
      "zh": "气象实战 1：站点切片与子切片"
    },
    "summary": {
      "hu": "A Weather Report záróprojekt indítása idiomatikus Go szeletekkel.",
      "en": "Starting the Weather Report capstone with clean Go station slices.",
      "zh": "用简洁的 Go 切片启动气象报告综合项目。"
    },
    "agenticNote": {
      "hu": "A 3-indexű szeletelés (`s[:2:2]`) megakadályozza, hogy egy későbbi `append` felülírja a szülő tömb elemeit.",
      "en": "Full slice expressions (`s[:2:2]`) prevent later `append` calls from overwriting parent slice data.",
      "zh": "三索引切片（`s[:2:2]`）可防止后续 `append` 覆盖原底层数组元素。"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc main() {\n\tstations := []string{\"Hill\", \"Park\", \"Lake\"}\n\tfirstTwo := stations[:2:2]\n\tfmt.Printf(\"all=%d subset=%v\\n\", len(stations), firstTwo)\n}",
    "steps": [
      {
        "line": 5,
        "state": [
          {
            "k": "stations",
            "v": "[Hill Park Lake]"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szelet hossza és kapacitása egyaránt 3.",
          "en": "The station slice holds 3 elements with length and capacity 3.",
          "zh": "站点切片包含 3 个元素，长度与容量均为 3。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "firstTwo",
            "v": "len=2 cap=2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:2:2` lekorlátozza a kapacitást, így az `append` biztonságosan új tömböt foglal.",
          "en": "`:2:2` caps capacity so future `append` allocates independently.",
          "zh": "`:2:2` 限定容量，避免后续追加污染原数组。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "out",
            "v": "all=3 subset=[Hill Park]"
          }
        ],
        "out": [
          "all=3 subset=[Hill Park]"
        ],
        "explain": {
          "hu": "Biztonságos, mellékhatásmentes állomáskezelés.",
          "en": "Safe, side-effect-free station subsetting.",
          "zh": "安全无副作用的站点子集切分。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el a `stations[:2:2]` három-indexű szeletelés Go-ban?",
        "en": "What does the 3-index slice `stations[:2:2]` achieve in Go?",
        "zh": "Go 中三索引切片 `stations[:2:2]` 的作用是什么？"
      },
      "opts": [
        {
          "hu": "Beállítja a részszelet kapacitását 2-re, így egy későbbi `append` nem írja felül a 3. elemet",
          "en": "Caps capacity at 2 so a later `append` cannot overwrite the 3rd element in `stations`",
          "zh": "将子切片容量锁死为 2，防止后续 `append` 覆盖原切片第 3 个元素"
        },
        {
          "hu": "Megduplázza az elemeket",
          "en": "Duplicates the elements",
          "zh": "复制元素两份"
        },
        {
          "hu": "Fordított sorrendbe teszi",
          "en": "Reverses the slice",
          "zh": "反转切片顺序"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Defenzív szeletelési technika megosztott pufferek védelmére.",
        "en": "A classic defensive Go technique against shared backing-array aliasing.",
        "zh": "防范共享底层数组别名覆盖的经典 Go 防御技巧。"
      }
    }
  },
  {
    "id": "go-41",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 2: `Station` struct és `for _, s := range`",
      "en": "Weather 2: `Station` Struct & Clean Loops",
      "zh": "气象实战 2：`Station` 结构体与遍历"
    },
    "summary": {
      "hu": "Típusos rekordok és a Go 1.22+ biztonságos ciklusváltozó-szemantika.",
      "en": "Typed station records and Go 1.22+ per-iteration loop variable scoping.",
      "zh": "强类型站点结构体以及 Go 1.22+ 安全的循环变量作用域。"
    },
    "agenticNote": {
      "hu": "Go 1.22 óta a `for` ciklus változói iterációnként külön példányt kapnak — megszűnt a klasszikus goroutine loop-variable bug!",
      "en": "Since Go 1.22, loop variables are per-iteration—eliminating the classic goroutine capture bug!",
      "zh": "自 Go 1.22 起循环变量按每次迭代独立分配，彻底告别经典闭包捕获 bug！"
    },
    "code": "package main\n\nimport \"fmt\"\n\ntype Reading struct {\n\tName string\n\tTemp int\n}\n\nfunc main() {\n\tbatch := []Reading{{Name: \"Hill\", Temp: -7}, {Name: \"Park\", Temp: -2}}\n\tfor _, r := range batch {\n\t\tfmt.Printf(\"%s -> %dC\\n\", r.Name, r.Temp)\n\t}\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "Reading",
            "v": "{Name, Temp}"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Nevesített mezők egyértelműsítik az adatot minden fejlesztő és ágens számára.",
          "en": "Named struct fields make sensor records self-documenting.",
          "zh": "具名结构体字段让传感器数据语义一目了然。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "r",
            "v": "Hill (-7C)"
          }
        ],
        "out": [
          "Hill -> -7C"
        ],
        "explain": {
          "hu": "Az `_` eldobja a nem használt indexet.",
          "en": "`_` discards the unused loop index cleanly.",
          "zh": "使用 `_` 优雅忽略不需要的下标。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "r",
            "v": "Park (-2C)"
          }
        ],
        "out": [
          "Hill -> -7C",
          "Park -> -2C"
        ],
        "explain": {
          "hu": "Mindkét aktív állomás kiírásra került.",
          "en": "Both active stations render cleanly.",
          "zh": "两个在线站点清晰打印。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi változott Go 1.22-től a `for` ciklus változóinak élettartamában?",
        "en": "What changed for `for` loop variables starting in Go 1.22?",
        "zh": "从 Go 1.22 开始，`for` 循环变量的语义发生了什么改进？"
      },
      "opts": [
        {
          "hu": "Minden iteráció saját változópéldányt kap, így a goroutine-ok nem ugyanazt a címet fogják el",
          "en": "Each iteration gets its own variable instance, fixing closure/goroutine capture bugs",
          "zh": "每次迭代拥有独立变量实例，彻底修复 goroutine/闭包共享循环变量缺陷"
        },
        {
          "hu": "A `range` már nem támogat szeleteket",
          "en": "`range` no longer supports slices",
          "zh": "`range` 不再支持切片"
        },
        {
          "hu": "Csak `int64` index engedélyezett",
          "en": "Only `int64` indexes are allowed",
          "zh": "仅允许 `int64` 索引"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A Go 1.22 egyik legnagyobb hibamegelőző fejlesztése volt a per-iteration loop variable.",
        "en": "Per-iteration loop variables eliminated one of Go's most famous gotchas.",
        "zh": "按迭代分配循环变量消除了 Go 最著名的历史坑点之一。"
      }
    }
  },
  {
    "id": "go-42",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 3: `*int` (`nil`) vs `0°C` megkülönböztetése",
      "en": "Weather 3: `*int` (`nil`) vs Real `0°C`",
      "zh": "气象实战 3：用 `*int` (`nil`) 区分真实 `0°C`"
    },
    "summary": {
      "hu": "Go-ban a `0` a zero value — ezért az opcionális hőmérséklet `*int` (vagy `Online bool`), ahol `nil` jelöli az offline szenzort.",
      "en": "Because `0` is Go's int zero value, `*int` (`nil`) cleanly represents an offline sensor.",
      "zh": "由于 `0` 是 Go 的整型零值，使用 `*int`（`nil`）精准表示离线传感器。"
    },
    "agenticNote": {
      "hu": "JSON-ból érkező `{\"temp\": null}` Go-ban `*int`-be olvasva `nil` lesz, míg `{\"temp\": 0}` nem-`nil` mutató `0`-ra!",
      "en": "Unmarshaling `{\"temp\": null}` into `*int` yields `nil`, while `{\"temp\": 0}` yields a non-nil pointer to `0`!",
      "zh": "将 `{\"temp\": null}` 反序列化到 `*int` 得到 `nil`，而 `{\"temp\": 0}` 得到指向 `0` 的非空指针！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc ptr(v int) *int { return &v }\n\nfunc label(name string, temp *int) string {\n\tif temp == nil {\n\t\treturn name + \": OFFLINE\"\n\t}\n\treturn fmt.Sprintf(\"%s: %dC\", name, *temp)\n}\n\nfunc main() {\n\tfmt.Println(label(\"Hill\", ptr(0)))\n\tfmt.Println(label(\"Lake\", nil))\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "guard",
            "v": "temp == nil"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `if temp == nil` ág különválasztja a kikapcsolt szenzort a 0°C-os méréstől.",
          "en": "`if temp == nil` separates offline sensors from genuine `0°C` readings.",
          "zh": "`if temp == nil` 清晰隔离离线状态与真实 `0°C`。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "Hill",
            "v": "*int -> 0 (online!)"
          }
        ],
        "out": [
          "Hill: 0C"
        ],
        "explain": {
          "hu": "A `ptr(0)` nem `nil`, így pontosan `Hill: 0C` lesz a kimenet!",
          "en": "`ptr(0)` is non-nil, outputting `Hill: 0C` accurately!",
          "zh": "`ptr(0)` 非空，精准输出 `Hill: 0C`！"
        }
      },
      {
        "line": 15,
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
          "hu": "A hiányzó adat sosem válik hamis nullává.",
          "en": "Missing telemetry never collapses into a bogus zero.",
          "zh": "缺失数据永不退化为虚假零度。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért használunk `*int`-et `int` helyett egy JSON-ból olvasott opcionális hőmérséklet mezőnél Go-ban?",
        "en": "Why use `*int` instead of `int` for an optional JSON temperature field in Go?",
        "zh": "为什么 Go 结构体中解析可选 JSON 温度字段要使用 `*int` 而不是 `int`？"
      },
      "opts": [
        {
          "hu": "Mert `int`-nél a hiányzó/`null` mező és a valódi `0°C` egyaránt `0` lenne — `*int`-nél viszont `nil` vs `&0`!",
          "en": "With `int`, missing/`null` and real `0°C` both decode to `0`, whereas `*int` distinguishes `nil` from `&0`!",
          "zh": "用 `int` 时缺失/`null` 与真实 `0°C` 都会解码成 `0`，而 `*int` 可精确区分 `nil` 与 `&0`！"
        },
        {
          "hu": "Mert a `*int` kevesebb memóriát foglal",
          "en": "Because `*int` uses less memory",
          "zh": "因为 `*int` 占内存更少"
        },
        {
          "hu": "Mert a `json.Unmarshal` nem támogatja az `int`-et",
          "en": "Because `json.Unmarshal` rejects `int`",
          "zh": "因为 `json.Unmarshal` 不支持 `int`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez a legfontosabb Go JSON / null-kezelési minta API-kban és szenzor-rendszerekben.",
        "en": "Distinguishing absent (`nil`) from zero (`&0`) is the cornerstone of safe Go API models.",
        "zh": "区分缺失（`nil`）与零值（`&0`）是安全 Go API 建模的基石。"
      }
    }
  },
  {
    "id": "go-43",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 4: `Station` metódusok és `Online()`",
      "en": "Weather 4: `Station` Methods & `Online()`",
      "zh": "气象实战 4：`Station` 方法与 `Online()`"
    },
    "summary": {
      "hu": "Tiszta érték-receiver metódusok a doménlogika egységbezárására.",
      "en": "Clean value-receiver methods encapsulating station domain rules.",
      "zh": "使用值接收者方法封装站点状态判断逻辑。"
    },
    "agenticNote": {
      "hu": "Az `(s Station) Online() bool` metódus egyetlen helyen tartja a `nil`-ellenőrzést az egész csomagban.",
      "en": "`(s Station) Online() bool` centralizes the `nil` check across the entire package.",
      "zh": "`(s Station) Online() bool` 将全包的 `nil` 判定集中在一处。"
    },
    "code": "package main\n\nimport \"fmt\"\n\ntype Station struct {\n\tName string\n\tTemp *int\n}\n\nfunc (s Station) Online() bool { return s.Temp != nil }\n\nfunc main() {\n\tz := 0\n\ts := Station{Name: \"Park\", Temp: &z}\n\tfmt.Println(s.Name, \"online=\", s.Online())\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "method",
            "v": "(s Station) Online() bool"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen igazságforrás: egy állomás pontosan akkor online, ha `Temp != nil`.",
          "en": "Single source of truth: a station is online iff `Temp != nil`.",
          "zh": "单一事实来源：仅当 `Temp != nil` 时站点在线。"
        }
      },
      {
        "line": 13,
        "state": [
          {
            "k": "s.Temp",
            "v": "&0 (non-nil)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A 0°C-os Park állomás teljes jogú aktív mérés.",
          "en": "Park at `0°C` is a valid active reading.",
          "zh": "0°C 的公园站属于合法在线读数。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "s.Online()",
            "v": "true"
          }
        ],
        "out": [
          "Park online= true"
        ],
        "explain": {
          "hu": "Készen áll a determinisztikus rendezésre.",
          "en": "Ready for deterministic sorting and ranking.",
          "zh": "准备好进入下一步排序。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mikor elegendő érték-receiver (`func (s Station) ...`) mutató-receiver (`*Station`) helyett?",
        "en": "When is a value receiver (`func (s Station)`) appropriate over a pointer receiver?",
        "zh": "什么时候适合使用值接收者（`func (s Station)`）？"
      },
      "opts": [
        {
          "hu": "Kis, nem módosított (read-only) érték-structoknál",
          "en": "For small, read-only value structs that don't mutate fields",
          "zh": "小型、只读、无需修改字段的值结构体"
        },
        {
          "hu": "Ha a metódus módosítani akarja a mezőket",
          "en": "When the method mutates struct fields",
          "zh": "当方法需要修改结构体字段时"
        },
        {
          "hu": "Ha `sync.Mutex` van a struct-ban",
          "en": "When the struct embeds a `sync.Mutex`",
          "zh": "当结构体包含 `sync.Mutex` 时"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `sync.Mutex`-et tartalmazó structot sose másold — ott mindig `*T` receiver kell!",
        "en": "Never copy a struct holding a `sync.Mutex`—always use pointer receivers for stateful/locked structs.",
        "zh": "含 `sync.Mutex` 的结构体严禁拷贝，必须使用指针接收者！"
      }
    }
  },
  {
    "id": "go-44",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 5: Rendezés `slices.SortFunc` és `cmp.Compare`",
      "en": "Weather 5: Sorting with `slices.SortFunc`",
      "zh": "气象实战 5：用 `slices.SortFunc` 排序与破平局"
    },
    "summary": {
      "hu": "Típusbiztos generikus rendezés determinisztikus döntetlen-feloldással.",
      "en": "Zero-reflection generic sorting with deterministic tie-breaking via `cmp.Compare`.",
      "zh": "零反射泛型排序，配合 `cmp.Compare` 实现确定性平局处理。"
    },
    "agenticNote": {
      "hu": "A `cmp.Or(cmp.Compare(b.Temp, a.Temp), cmp.Compare(a.Name, b.Name))` Go 1.22+ legszebb 1-soros többszintű rendezése!",
      "en": "`cmp.Or(cmp.Compare(b.Temp, a.Temp), cmp.Compare(a.Name, b.Name))` is Go's cleanest multi-key comparator!",
      "zh": "`cmp.Or` 搭配 `cmp.Compare` 是 Go 最优雅的多字段排序写法！"
    },
    "code": "package main\n\nimport (\n\t\"cmp\"\n\t\"fmt\"\n\t\"slices\"\n)\n\ntype Active struct {\n\tName string\n\tTemp int\n}\n\nfunc main() {\n\tlist := []Active{{\"Park\", 18}, {\"Hill\", 18}, {\"Lake\", 12}}\n\tslices.SortFunc(list, func(a, b Active) int {\n\t\treturn cmp.Or(cmp.Compare(b.Temp, a.Temp), cmp.Compare(a.Name, b.Name))\n\t})\n\tfmt.Println(\"Ranked:\", list)\n}",
    "steps": [
      {
        "line": 15,
        "state": [
          {
            "k": "sort",
            "v": "slices.SortFunc"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `slices.SortFunc` gyorsabb és típusbiztosabb a régi `sort.Slice`-nál.",
          "en": "`slices.SortFunc` is faster and fully type-safe compared to legacy `sort.Slice`.",
          "zh": "`slices.SortFunc` 相比旧版 `sort.Slice` 更快且完全类型安全。"
        }
      },
      {
        "line": 16,
        "state": [
          {
            "k": "tie-break",
            "v": "Temp desc, then Name asc"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a két hőmérséklet egyenlő (`0`), a `cmp.Or` továbbmegy a név szerinti összehasonlításra!",
          "en": "When temperatures tie (`0`), `cmp.Or` falls through to alphabetical `Name` comparison!",
          "zh": "温度相同返回 `0` 时，`cmp.Or` 自动落入站点名升序比较！"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "winner",
            "v": "Hill (18C)"
          }
        ],
        "out": [
          "Ranked: [{Hill 18} {Park 18} {Lake 12}]"
        ],
        "explain": {
          "hu": "Determinisztikus sorrend minden futáson.",
          "en": "100% deterministic ordering across every run.",
          "zh": "每次运行均得到 100% 确定性排序结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza `cmp.Or(0, -1, 1)` Go 1.22+ verzióban?",
        "en": "What does `cmp.Or(0, -1, 1)` return in Go 1.22+?",
        "zh": "在 Go 1.22+ 中，`cmp.Or(0, -1, 1)` 返回什么？"
      },
      "opts": [
        {
          "hu": "`-1` (az első nem-zero érték)",
          "en": "`-1` (the first non-zero value)",
          "zh": "`-1`（第一个非零值）"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        },
        {
          "hu": "`1`",
          "en": "`1`",
          "zh": "`1`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `cmp.Or` az első nem-zero argumentumot adja vissza, így ideális többszintű rendezési kulcsokhoz és fallback értékekhez.",
        "en": "`cmp.Or` returns the first non-zero argument—perfect for multi-key comparators and defaults.",
        "zh": "`cmp.Or` 返回首个非零参数，非常适合多级比较器与默认值回退。"
      }
    }
  },
  {
    "id": "go-45",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időjárás 6 (Capstone): Teljes Weather Report (`nil` vs 0°C)",
      "en": "Weather 6 (Capstone): Build the Weather Report",
      "zh": "气象实战 6（综合项目）：构建完整气象报告 (`nil` vs 0°C)"
    },
    "summary": {
      "hu": "Fagyhullám-, döntetlen- és áramszünet-biztos időjárás-jelentés idiomatikus Go 1.24-ben.",
      "en": "Cold-snap-, tie-, and outage-safe Weather Report in idiomatic Go 1.24.",
      "zh": "用现代 Go 1.24 编写寒潮、平局与全离线安全的气象报告综合实战。"
    },
    "agenticNote": {
      "hu": "Figyeld meg a `(*Station, bool)` visszatérési értéket: `nil` sosem csúszik át hamis `0°C`-ként — próbáld ki a Weather Lab-ban!",
      "en": "Returning `(*Station, bool)` makes total outages explicit—test cold snaps live in the Weather Lab!",
      "zh": "返回 `(*Station, bool)` 让全部离线状态显式可控——去互动实验场实测寒潮与零度场景！"
    },
    "code": "package main\n\nimport \"fmt\"\n\ntype Station struct {\n\tName string\n\tTemp *int\n}\n\nfunc ptr(v int) *int { return &v }\n\nfunc Warmest(list []Station) (*Station, bool) {\n\tvar best *Station\n\tfor i := range list {\n\t\ts := &list[i]\n\t\tif s.Temp == nil {\n\t\t\tcontinue\n\t\t}\n\t\tif best == nil || *s.Temp > *best.Temp {\n\t\t\tbest = s\n\t\t}\n\t}\n\treturn best, best != nil\n}\n\nfunc main() {\n\tstations := []Station{{Name: \"Hill\", Temp: ptr(-7)}, {Name: \"Park\", Temp: ptr(-2)}, {Name: \"Lake\", Temp: nil}}\n\tif w, ok := Warmest(stations); ok {\n\t\tfmt.Printf(\"Warmest: %s (%dC)\\n\", w.Name, *w.Temp)\n\t} else {\n\t\tfmt.Println(\"No active sensors\")\n\t}\n}",
    "steps": [
      {
        "line": 15,
        "state": [
          {
            "k": "skip",
            "v": "Lake (Temp == nil)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `if s.Temp == nil { continue }` kizárja az offline Lake állomást, miközben a `0°C`-os mérés aktív marad.",
          "en": "`if s.Temp == nil { continue }` skips offline Lake while keeping any `0°C` sensor active.",
          "zh": "`if s.Temp == nil { continue }` 跳过离线湖畔站，同时完整保留 `0°C` 站点。"
        }
      },
      {
        "line": 18,
        "state": [
          {
            "k": "best",
            "v": "Park (-2C)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `best == nil` feltétel biztosítja, hogy negatív fagyban (−7°C, −2°C) is pontosan Park nyerjen!",
          "en": "Checking `best == nil` ensures negative cold-snap readings (`-7`, `-2`) select Park accurately!",
          "zh": "先判断 `best == nil` 确保严寒负数读数（-7°C、-2°C）正确选出公园站！"
        }
      },
      {
        "line": 28,
        "state": [
          {
            "k": "ok",
            "v": "true"
          }
        ],
        "out": [
          "Warmest: Park (-2C)"
        ],
        "explain": {
          "hu": "Ha minden szenzor `nil`, a függvény `(nil, false)` értéket ad vissza panic nélkül.",
          "en": "If all sensors are `nil`, `Warmest` returns `(nil, false)` cleanly with zero panics.",
          "zh": "若全部传感器离线，返回 `(nil, false)` 绝不发生空指针崩溃。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történne `Warmest`-ben, ha `bestTemp := 0` kezdőértékkel hasonlítanál fagyhullámban (`-7°C`, `-2°C`, `nil`)?",
        "en": "What bug occurs if you initialize `bestTemp := 0` during a cold snap (`-7°C`, `-2°C`, `nil`)?",
        "zh": "如果在寒潮（`-7°C`, `-2°C`, `nil`）中把 `bestTemp` 初始化为 `0` 会导致什么缺陷？"
      },
      "opts": [
        {
          "hu": "Egyetlen valós fagyos mérés sem nagyobb 0-nál, így tévesen elveszne a `-2°C`-os győztes!",
          "en": "No negative reading beats `0`, so the true `-2°C` winner is lost!",
          "zh": "所有负数都不大于 `0`，导致真正的最暖站点 `-2°C` 被错误丢弃！"
        },
        {
          "hu": "A Go fordító hibát dobna",
          "en": "The Go compiler would reject it",
          "zh": "Go 编译器会直接报错"
        },
        {
          "hu": "Automatikusan átváltana Fahrenheitre",
          "en": "Automatically converts to Fahrenheit",
          "zh": "自动转为华氏度"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig az első aktív elemből inicializálj (`best == nil`), sose `0` mágikus számból!",
        "en": "Always seed the best candidate from the first online element (`best == nil`), never magic `0`!",
        "zh": "永远从首个在线元素初始化（`best == nil`），绝不用魔法数字 `0`！"
      }
    }
  },
  {
    "id": "go-46",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct & Tool-Calling ágens ciklus Go-ban",
      "en": "ReAct & Tool-Calling Agent Loop in Go",
      "zh": "Go 语言实现 ReAct 工具调用智能体循环"
    },
    "summary": {
      "hu": "Kontextus- és lépéskorlátos Reason → Act → Observe ciklus interfész-alapú eszközökkel.",
      "en": "Context- and step-bounded Reason → Act → Observe loop with interface tool registry.",
      "zh": "基于接口工具注册表与上下文步数双重上限的 ReAct 闭环。"
    },
    "agenticNote": {
      "hu": "A `ctx.Err() != nil` ellenőrzése minden ReAct lépés elején garantálja az azonnali megszakíthatóságot.",
      "en": "Checking `ctx.Err() != nil` at the top of each ReAct step makes agents instantly cancelable.",
      "zh": "每轮 ReAct 开头检查 `ctx.Err() != nil`，确保智能体随时可优雅中止。"
    },
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n)\n\ntype ToolFn func(ctx context.Context, arg string) (string, error)\n\nfunc runReAct(ctx context.Context, tools map[string]ToolFn, maxSteps int) (string, error) {\n\tfor step := 1; step <= maxSteps; step++ {\n\t\tif err := ctx.Err(); err != nil {\n\t\t\treturn \"\", err\n\t\t}\n\t\tobs, err := tools[\"weather\"](ctx, \"Budapest\")\n\t\tif err != nil {\n\t\t\treturn \"\", err\n\t\t}\n\t\treturn fmt.Sprintf(\"[step %d] %s\", step, obs), nil\n\t}\n\treturn \"max steps reached\", nil\n}\n\nfunc main() {\n\treg := map[string]ToolFn{\"weather\": func(_ context.Context, c string) (string, error) { return c + \": -2C\", nil }}\n\tout, _ := runReAct(context.Background(), reg, 4)\n\tfmt.Println(out)\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "ToolFn",
            "v": "func(ctx, arg) (string, error)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Minden eszköz elfogad `context.Context`-et és explicit `error`-t ad vissza.",
          "en": "Every tool accepts `context.Context` and returns an explicit `error`.",
          "zh": "每个工具均接收 `context.Context` 并显式返回 `error`。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "guard",
            "v": "ctx.Err() + maxSteps"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mind az időkeret (`ctx`), mind a lépésszám (`maxSteps`) védi a ciklust.",
          "en": "Both wall-clock (`ctx`) and `maxSteps` bound the reasoning loop.",
          "zh": "时间预算与最大步数双重保护推理循环。"
        }
      },
      {
        "line": 26,
        "state": [
          {
            "k": "result",
            "v": "[step 1] Budapest: -2C"
          }
        ],
        "out": [
          "[step 1] Budapest: -2C"
        ],
        "explain": {
          "hu": "Gyors, nulla külső függőségű Go ágens-mag.",
          "en": "Fast, dependency-free Go agent core.",
          "zh": "极速零外部依赖的 Go 智能体内核。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért vizsgáljuk a `ctx.Err()` értékét a ReAct ciklus minden iterációjában?",
        "en": "Why check `ctx.Err()` at the start of every ReAct loop iteration?",
        "zh": "为什么要在 ReAct 循环每次迭代开头检查 `ctx.Err()`？"
      },
      "opts": [
        {
          "hu": "Ha a felhasználó megszakította a kérést vagy lejárt a timeout, ne indítson újabb drága LLM/tool hívást",
          "en": "Stops launching another expensive LLM/tool call if the request was canceled or timed out",
          "zh": "在用户取消或超时后立即停止，避免继续发起昂贵的 LLM/工具调用"
        },
        {
          "hu": "Hogy törölje a `tools` map-et",
          "en": "To clear the `tools` map",
          "zh": "为了清空 `tools` 字典"
        },
        {
          "hu": "Mert Go-ban kötelező minden `for` ciklusban",
          "en": "Go requires it in every `for` loop",
          "zh": "Go 强制每个循环必须写"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A kooperatív leállítás a felhő-natív Go szolgáltatások alappillére.",
        "en": "Cooperative cancellation via `context` is fundamental to cloud-native Go services.",
        "zh": "基于 `context` 的协作式取消是云原生 Go 服务的核心原则。"
      }
    }
  },
  {
    "id": "go-47",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP szerver építése Go-ban (Stdio JSON-RPC 2.0)",
      "en": "Building an MCP Server in Go (JSON-RPC 2.0)",
      "zh": "用 Go 构建 MCP 服务器（Stdio JSON-RPC 2.0）"
    },
    "summary": {
      "hu": "Egyetlen statikus bináris MCP szerver `os.Stdin`/`os.Stdout` csatornán, `slog` naplóval `os.Stderr`-en.",
      "en": "Single-binary MCP stdio server over `os.Stdin`/`os.Stdout` with `slog` on `os.Stderr`.",
      "zh": "单文件二进制 Go MCP 服务器：`os.Stdin`/`os.Stdout` 走协议，`slog` 日志走 `os.Stderr`。"
    },
    "agenticNote": {
      "hu": "A Go MCP bináris 2 ms alatt indul el (nincs Python venv vagy Node `node_modules`!) — tökéletes Claude Desktop és IDE pluginokhoz!",
      "en": "A Go MCP binary cold-starts in ~2ms with zero venv or `node_modules`—ideal for IDE plugins!",
      "zh": "Go MCP 二进制约 2ms 冷启动，无需 venv 或 `node_modules`，是 IDE 插件的绝佳选择！"
    },
    "code": "package main\n\nimport (\n\t\"encoding/json\"\n\t\"fmt\"\n)\n\ntype RPCReq struct {\n\tJSONRPC string `json:\"jsonrpc\"`\n\tID      int    `json:\"id\"`\n\tMethod  string `json:\"method\"`\n}\n\ntype RPCResp struct {\n\tJSONRPC string `json:\"jsonrpc\"`\n\tID      int    `json:\"id\"`\n\tResult  any    `json:\"result,omitempty\"`\n}\n\nfunc dispatch(r RPCReq) RPCResp {\n\tif r.Method == \"tools/list\" {\n\t\treturn RPCResp{JSONRPC: \"2.0\", ID: r.ID, Result: map[string]any{\"tools\": []string{\"warmest_station\"}}}\n\t}\n\treturn RPCResp{JSONRPC: \"2.0\", ID: r.ID}\n}\n\nfunc main() {\n\tb, _ := json.Marshal(dispatch(RPCReq{JSONRPC: \"2.0\", ID: 1, Method: \"tools/list\"}))\n\tfmt.Println(string(b))\n}",
    "steps": [
      {
        "line": 7,
        "state": [
          {
            "k": "RPCReq",
            "v": "JSON-RPC 2.0 frame"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A szigorú JSON-RPC boríték tisztán leképezhető Go struct-okra.",
          "en": "JSON-RPC 2.0 envelopes map cleanly onto zero-allocation Go structs.",
          "zh": "JSON-RPC 2.0 协议帧可精准映射为 Go 结构体。"
        }
      },
      {
        "line": 19,
        "state": [
          {
            "k": "method",
            "v": "\"tools/list\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tools/list` visszaadja a szerver által kínált eszközöket.",
          "en": "`tools/list` advertises available server tools to the host.",
          "zh": "`tools/list` 向客户端宣告所有可用工具。"
        }
      },
      {
        "line": 27,
        "state": [
          {
            "k": "stdout",
            "v": "single-line JSON-RPC"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"tools\":[\"warmest_station\"]}}"
        ],
        "explain": {
          "hu": "Minden napló `slog.NewJSONHandler(os.Stderr, nil)`-re menjen!",
          "en": "Keep all logs strictly on `os.Stderr` via `slog`!",
          "zh": "务必通过 `slog` 将所有日志定向至 `os.Stderr`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi az egyik legnagyobb üzemi előnye egy Go-ban írt MCP szervernek?",
        "en": "What is a major operational advantage of writing an MCP server in Go?",
        "zh": "用 Go 编写 MCP 服务器的一大工程优势是什么？"
      },
      "opts": [
        {
          "hu": "Egyetlen statikus binárisként osztható szét, ~2 ms hidegindítással, külső futtatókörnyezet nélkül",
          "en": "Ships as a single static binary with ~2ms cold start and zero runtime/venv setup",
          "zh": "单文件静态二进制分发，约 2ms 冷启动且无需配置解释器或虚拟环境"
        },
        {
          "hu": "Automatikusan írja meg a CSS-t",
          "en": "Auto-generates CSS stylesheets",
          "zh": "自动编写 CSS 样式"
        },
        {
          "hu": "Nem igényel JSON-RPC protokollt",
          "en": "Bypasses JSON-RPC",
          "zh": "不需要 JSON-RPC"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A végfelhasználók egyetlen fájlt töltenek le és futtatnak — nincs függőség-ütközés!",
        "en": "Users drop in one executable with zero dependency or interpreter version conflicts!",
        "zh": "用户仅需单个可执行文件，彻底告别依赖冲突与解释器版本困扰！"
      }
    }
  },
  {
    "id": "go-48",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Többágenses goroutine hangszerelés & atomi költségkeret",
      "en": "Multi-Agent Goroutine Orchestration & Budgets",
      "zh": "多智能体 Goroutine 编排与原子预算"
    },
    "summary": {
      "hu": "Párhuzamos alágensek `context.WithCancel`, `sync.WaitGroup` és `atomic.Int64` token-őrszemmel.",
      "en": "Parallel subagents governed by `context.WithCancel`, `WaitGroup`, and `atomic.Int64` spend limits.",
      "zh": "用 `context.WithCancel`、`WaitGroup` 与 `atomic.Int64` 统一控制并发子智能体预算。"
    },
    "agenticNote": {
      "hu": "Amint az `atomic.Int64` átlépi a limitet, hívd meg a közös `cancel()`-t — minden párhuzamos goroutine azonnal leáll!",
      "en": "The instant `atomic.Int64` exceeds the budget, call the shared `cancel()` to halt every sibling goroutine!",
      "zh": "一旦 `atomic.Int64` 超出预算红线，立即触发共享 `cancel()` 熔断全部并发协程！"
    },
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"sync\"\n\t\"sync/atomic\"\n)\n\nfunc main() {\n\tctx, cancel := context.WithCancel(context.Background())\n\tdefer cancel()\n\tvar spent atomic.Int64\n\tconst limit int64 = 1000\n\tvar wg sync.WaitGroup\n\tfor _, role := range []string{\"research\", \"audit\"} {\n\t\twg.Add(1)\n\t\tgo func(r string) {\n\t\t\tdefer wg.Done()\n\t\t\tif ctx.Err() != nil {\n\t\t\t\treturn\n\t\t\t}\n\t\t\tif spent.Add(400) > limit {\n\t\t\t\tcancel()\n\t\t\t\treturn\n\t\t\t}\n\t\t\tfmt.Println(r, \"ok\")\n\t\t}(role)\n\t}\n\twg.Wait()\n\tfmt.Println(\"total spent:\", spent.Load())\n}",
    "steps": [
      {
        "line": 12,
        "state": [
          {
            "k": "spent",
            "v": "atomic.Int64 (limit=1000)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az atomi számláló lock-mentesen, versenyhelyzet nélkül összegzi a tokeneket.",
          "en": "Lock-free `atomic.Int64` tracks spend across concurrent subagents safely.",
          "zh": "无锁原子计数器在多协程间精准统计消耗。"
        }
      },
      {
        "line": 22,
        "state": [
          {
            "k": "breaker",
            "v": "spent > limit -> cancel()"
          }
        ],
        "out": [
          "research ok",
          "audit ok"
        ],
        "explain": {
          "hu": "Ha túllépés történne, a `cancel()` azonnal lezárja `ctx.Done()`-t mindenkinek.",
          "en": "Any breach invokes `cancel()`, instantly aborting all sibling workers.",
          "zh": "一旦越界立刻调用 `cancel()`，全员即时停止。"
        }
      },
      {
        "line": 30,
        "state": [
          {
            "k": "total",
            "v": "800 / 1000"
          }
        ],
        "out": [
          "research ok",
          "audit ok",
          "total spent: 800"
        ],
        "explain": {
          "hu": "Race-free, tiszta többágenses Go futás.",
          "en": "Race-free multi-agent execution within budget.",
          "zh": "零数据竞争，在预算内完成多智能体协同。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan állítasz le azonnal minden párhuzamos Go alágenst, ha az egyik túllépi a token-keretet?",
        "en": "How do you immediately halt all sibling Go subagents when one exceeds the token budget?",
        "zh": "当某个 Go 子智能体超出 token 预算时，如何立即停止所有兄弟协程？"
      },
      "opts": [
        {
          "hu": "Közös `context.WithCancel` `cancel()` hívásával és `ctx.Err()`/`<-ctx.Done()` figyeléssel",
          "en": "Call a shared `cancel()` from `context.WithCancel` while workers honor `ctx.Done()`",
          "zh": "调用共享的 `context.WithCancel` 的 `cancel()`，各协程监听 `ctx.Done()` 退出"
        },
        {
          "hu": "Kívülről kilövöd a goroutine ID-ját",
          "en": "Kill the goroutine by ID externally",
          "zh": "按 goroutine ID 强制杀死"
        },
        {
          "hu": "Nem lehet leállítani goroutine-okat",
          "en": "Goroutines can never be canceled",
          "zh": "goroutine 无法取消"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Go-ban nincs külső goroutine-kill; a kooperatív `context` leállítás tiszta erőforrás-felszabadítást garantál.",
        "en": "Go intentionally favors cooperative `context` cancellation so `defer` cleanup always runs.",
        "zh": "Go 刻意采用协作式 `context` 取消，确保每个 `defer` 资源清理完整执行。"
      }
    }
  },
  {
    "id": "go-49",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Önjavító Go ágensek: `go vet` + `go test -race` hurok",
      "en": "Compiler & Race-Detector Self-Healing Agents",
      "zh": "编译器与竞态检测闭环自愈智能体"
    },
    "summary": {
      "hu": "Milliszekundumos fordító- és adatverseny-visszacsatolás determinisztikus javító körökkel.",
      "en": "Millisecond compiler, `go vet`, and `-race` feedback loops for autonomous repair.",
      "zh": "由编译器、`go vet` 与 `-race` 毫秒级诊断驱动的确定性自愈闭环。"
    },
    "agenticNote": {
      "hu": "A Go fordító hibái rendkívül tömörek és pontosak (`file:line:col`) — ideális bemenet LLM önjavításhoz!",
      "en": "Go compiler errors are concise and exact (`file:line:col`), making self-healing loops remarkably accurate!",
      "zh": "Go 编译器报错精炼精准（`file:line:col`），是自愈智能体极佳的反馈输入！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nfunc heal(maxRounds int) string {\n\tfor r := 1; r <= maxRounds; r++ {\n\t\tdiag := \"\"\n\t\tif r == 1 {\n\t\t\tdiag = \"weather.go:19: invalid operation: nil deref\"\n\t\t}\n\t\tif diag == \"\" {\n\t\t\treturn fmt.Sprintf(\"GREEN on round %d (go vet + go test -race)\", r)\n\t\t}\n\t\tfmt.Printf(\"round %d repair -> %s\\n\", r, diag)\n\t}\n\treturn \"ESCALATE\"\n}\n\nfunc main() { fmt.Println(heal(3)) }",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "round 1",
            "v": "compiler diagnostic"
          }
        ],
        "out": [
          "round 1 repair -> weather.go:19: invalid operation: nil deref"
        ],
        "explain": {
          "hu": "Az 1. kör pontos fájl- és sorszámot ad vissza a javító modellnek.",
          "en": "Round 1 feeds exact file and line diagnostics back for repair.",
          "zh": "第 1 轮将精确的文件与行号报错回传模型修复。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "round 2",
            "v": "diag empty -> GREEN"
          }
        ],
        "out": [
          "round 1 repair -> weather.go:19: invalid operation: nil deref",
          "GREEN on round 2 (go vet + go test -race)"
        ],
        "explain": {
          "hu": "A 2. körben a `go vet` és `go test -race` zöldre vált.",
          "en": "Round 2 passes both `go vet` and `go test -race` cleanly.",
          "zh": "第 2 轮 `go vet` 与 `go test -race` 全部绿灯通过。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "cap",
            "v": "max 3 rounds"
          }
        ],
        "out": [
          "round 1 repair -> weather.go:19: invalid operation: nil deref",
          "GREEN on round 2 (go vet + go test -race)"
        ],
        "explain": {
          "hu": "Korlátozott körszám védi a költségkeretet.",
          "en": "Capped repair rounds keep retries bounded.",
          "zh": "限制最大修复轮次避免无效空转。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért különösen hatékony a Go az önjavító AI kódoló ágensek számára?",
        "en": "Why is Go especially effective for self-healing AI coding agents?",
        "zh": "为什么 Go 语言特别适合构建自愈 AI 编程智能体？"
      },
      "opts": [
        {
          "hu": "Villámgyors fordítás, tömör hibaüzenetek, beépített `go vet` és `-race` detektor",
          "en": "Sub-second builds, concise errors, built-in `go vet`, and `-race` detector",
          "zh": "亚秒级编译、精炼报错、内置 `go vet` 与 `-race` 竞态检测"
        },
        {
          "hu": "Mert nincs típusrendszere",
          "en": "Because Go has no type system",
          "zh": "因为 Go 没有类型系统"
        },
        {
          "hu": "Mert minden hiba automatikusan figyelmen kívül marad",
          "en": "Because Go ignores compile errors",
          "zh": "因为 Go 忽略编译错误"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A gyors és szigorú visszacsatolási hurok drasztikusan javítja az ágensek elsőre-jó kód arányát.",
        "en": "Fast, strict verification loops dramatically increase agent patch accuracy.",
        "zh": "快速而严格的校验闭环显著提升智能体补丁一次通过率。"
      }
    }
  },
  {
    "id": "go-50",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vektor RAG & Gyors Koszinusz Keresés Go-ban",
      "en": "[PRO] High-Speed Local Vector RAG in Go",
      "zh": "[PRO] Go 语言高性能本地向量 RAG 检索"
    },
    "summary": {
      "hu": "Allokációmentes koszinusz-hasonlóság `float64` szeleteken, nulla külső vektor-DB-vel.",
      "en": "Zero-allocation cosine similarity over `float64` slices with zero external vector DB.",
      "zh": "基于 `float64` 切片的零额外分配本地余弦检索引擎。"
    },
    "agenticNote": {
      "hu": "Go-ban 10 000 kódszelet koszinusz-keresése kevesebb mint 2 milliszekundum alatt lefut memóriában!",
      "en": "In Go, brute-force cosine search across 10,000 code chunks completes in under 2ms in-memory!",
      "zh": "在 Go 内存中对 1 万个代码切片做余弦相似度全扫描耗时不到 2 毫秒！"
    },
    "code": "package main\n\nimport (\n\t\"fmt\"\n\t\"math\"\n)\n\nfunc cosine(a, b []float64) float64 {\n\tvar dot, na, nb float64\n\tfor i := range a {\n\t\tdot += a[i] * b[i]\n\t\tna += a[i] * a[i]\n\t\tnb += b[i] * b[i]\n\t}\n\tif na == 0 || nb == 0 {\n\t\treturn 0\n\t}\n\treturn dot / (math.Sqrt(na) * math.Sqrt(nb))\n}\n\nfunc main() {\n\ts := cosine([]float64{0.9, 0.1}, []float64{0.85, 0.15})\n\tfmt.Printf(\"match weather.go#L12 score=%.4f\\n\", s)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "allocs",
            "v": "0 heap allocations"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Egyetlen bejárásban számoljuk a skaláris szorzatot és a normákat.",
          "en": "Single-pass loop computes dot product and norms with zero allocations.",
          "zh": "单遍循环同时计算点积与模长，零堆分配。"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "guard",
            "v": "zero-vector safe"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `na == 0 || nb == 0` védelem megelőzi a `NaN` értékeket.",
          "en": "Guarding zero norms prevents `NaN` scores from polluting ranking.",
          "zh": "零向量守卫防止 `NaN` 污染排序结果。"
        }
      },
      {
        "line": 22,
        "state": [
          {
            "k": "score",
            "v": "0.9985"
          }
        ],
        "out": [
          "match weather.go#L12 score=0.9985"
        ],
        "explain": {
          "hu": "Forráshivatkozással (`weather.go#L12`) együtt adható át az ágensnek.",
          "en": "Ready to cite `weather.go#L12` directly in the agent prompt.",
          "zh": "附带精确代码行引用注入智能体上下文。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `na == 0 || nb == 0` ellenőrzés koszinusz-hasonlóság számításakor?",
        "en": "Why guard `na == 0 || nb == 0` in cosine similarity?",
        "zh": "计算余弦相似度时为什么必须判断 `na == 0 || nb == 0`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a `0.0 / 0.0` osztásból származó `NaN` eredményt, ami elrontaná a rendezést",
          "en": "Prevents `0.0 / 0.0` `NaN` values that silently corrupt sorting and Top-K ranking",
          "zh": "防止 `0.0 / 0.0` 产生 `NaN` 从而破坏 Top-K 排序"
        },
        {
          "hu": "Gyorsítja a JSON írást",
          "en": "Speeds up JSON encoding",
          "zh": "加快 JSON 编码"
        },
        {
          "hu": "Mert a Go nem támogatja a lebegőpontos osztást",
          "en": "Go forbids float division",
          "zh": "Go 禁止浮点除法"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `NaN` minden összehasonlításra `false`-t ad, ezért megzavarja a rangsorolást.",
        "en": "`NaN` compares false against everything, breaking comparators and Top-K selection.",
        "zh": "`NaN` 与任意数值比较均为 `false`，会破坏排序算法。"
      }
    }
  },
  {
    "id": "go-51",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Homokozós (Sandboxed) Go ágens: `os.Root` + `CommandContext`",
      "en": "[PRO] Sandboxed Go Agent Execution",
      "zh": "[PRO] Go 沙箱化智能体安全执行"
    },
    "summary": {
      "hu": "Go 1.24 `os.Root` fájl-börtön, engedélylistás parancsok és szigorú memória/idő korlát.",
      "en": "Go 1.24 `os.Root` jail, command allowlists, and context-enforced execution budgets.",
      "zh": "结合 Go 1.24 `os.Root` 目录牢笼、白名单命令与上下文超时的零信任沙箱。"
    },
    "agenticNote": {
      "hu": "A parancsok nevét és gyökérkönyvtárát mindig szigorú engedélylistához kösd — csak `go vet` és `go test` fusson!",
      "en": "Restrict agent runner tools to an explicit allowlist (`go vet`, `go test`) inside `os.Root`!",
      "zh": "将智能体执行工具严格限定为白名单命令（`go vet`、`go test`）并锁定在 `os.Root` 内！"
    },
    "code": "package main\n\nimport \"fmt\"\n\nvar allowedCmds = map[string]bool{\"go\": true, \"git\": true}\n\nfunc checkPolicy(bin string) error {\n\tif !allowedCmds[bin] {\n\t\treturn fmt.Errorf(\"blocked binary: %s\", bin)\n\t}\n\treturn nil\n}\n\nfunc main() {\n\tfmt.Println(\"go allowed:\", checkPolicy(\"go\") == nil)\n\tfmt.Println(\"curl allowed:\", checkPolicy(\"curl\") == nil)\n}",
    "steps": [
      {
        "line": 4,
        "state": [
          {
            "k": "allowlist",
            "v": "go, git only"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A tiltólista könnyen megkerülhető — mindig szigorú engedélylistát (allowlist) használj!",
          "en": "Blocklists are easy to bypass—always enforce a tight allowlist!",
          "zh": "黑名单极易绕过，安全策略必须基于严格白名单！"
        }
      },
      {
        "line": 14,
        "state": [
          {
            "k": "go",
            "v": "permitted"
          }
        ],
        "out": [
          "go allowed: true"
        ],
        "explain": {
          "hu": "A `go` engedélyezett, és futtatáskor `exec.CommandContext` + üres `Env` korlátozza.",
          "en": "`go` is permitted and executed via `exec.CommandContext` with minimal `Env`.",
          "zh": "`go` 放行后仍配合 `exec.CommandContext` 与精简环境变量运行。"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "curl",
            "v": "DENIED"
          }
        ],
        "out": [
          "go allowed: true",
          "curl allowed: false"
        ],
        "explain": {
          "hu": "A kifelé irányuló adatszivárgási kísérlet (`curl`) azonnal elbukik.",
          "en": "Outbound exfiltration attempts (`curl`) are blocked immediately.",
          "zh": "外联数据渗出尝试（`curl`）在策略层直接拦截。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb az engedélylista (allowlist) a tiltólistánál (denylist) ágens-parancsfuttatókban?",
        "en": "Why is an allowlist safer than a denylist for agent command runners?",
        "zh": "为什么智能体命令执行器中白名单比黑名单更安全？"
      },
      "opts": [
        {
          "hu": "Alapból minden ismeretlen eszköz tiltott, csak a kifejezetten jóváhagyott binárisok futhatnak",
          "en": "Everything unknown is denied by default; only explicitly audited binaries can execute",
          "zh": "默认拒绝一切未知程序，仅放行经过审计的明确二进制"
        },
        {
          "hu": "Hosszabb listát kell karbantartani",
          "en": "Requires maintaining a longer list",
          "zh": "需要维护更长的列表"
        },
        {
          "hu": "Kikapcsolja a tűzfalat",
          "en": "Disables the firewall",
          "zh": "关闭防火墙"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Default-deny + `os.Root` + `CommandContext` + konténer = vállalati Zero-Trust sandbox.",
        "en": "Default-deny + `os.Root` + `CommandContext` + container isolation defines zero-trust execution.",
        "zh": "默认拒绝 + `os.Root` + `CommandContext` + 容器隔离构成企业级零信任沙箱。"
      }
    }
  },
  {
    "id": "go-52",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Benchmarkolás (`testing.B`), `pprof` & Zero-Alloc",
      "en": "[PRO] Benchmarking (`testing.B`), `pprof` & Zero-Alloc",
      "zh": "[PRO] 性能基准 (`testing.B`)、`pprof` 与零分配优化"
    },
    "summary": {
      "hu": "Allokációk mérése `-benchmem`-mel és `sync.Pool` puffer-újrahasznosítás.",
      "en": "Measure heap allocations with `-benchmem` and reuse buffers cleanly via `sync.Pool`.",
      "zh": "使用 `-benchmem` 定位堆分配热点，结合 `sync.Pool` 复用缓冲区。"
    },
    "agenticNote": {
      "hu": "Nagy forgalmú MCP/API proxykban a `sync.Pool` drámaian csökkenti a GC szüneteket és a p99 késleltetést.",
      "en": "In high-RPS Go MCP/API gateways, `sync.Pool` dramatically reduces GC pressure and p99 latency.",
      "zh": "在高并发 Go MCP/API 网关中，`sync.Pool` 可显著降低 GC 压力与 p99 尾延迟。"
    },
    "code": "package main\n\nimport (\n\t\"bytes\"\n\t\"fmt\"\n\t\"sync\"\n)\n\nvar bufPool = sync.Pool{New: func() any { return new(bytes.Buffer) }}\n\nfunc main() {\n\tb := bufPool.Get().(*bytes.Buffer)\n\tb.Reset()\n\tb.WriteString(\"zero-alloc-frame\")\n\tfmt.Println(b.String())\n\tbufPool.Put(b)\n}",
    "steps": [
      {
        "line": 8,
        "state": [
          {
            "k": "sync.Pool",
            "v": "reusable bytes.Buffer"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `sync.Pool` goroutine-biztosan újrahasznosítja az átmeneti puffereket.",
          "en": "`sync.Pool` recycles temporary buffers safely across goroutines.",
          "zh": "`sync.Pool` 并发安全地复用临时缓冲区。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "b.Reset()",
            "v": "mandatory clean slate"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Mindig hívd a `b.Reset()`-et használat előtt (vagy `Put` előtt), hogy ne szivárogjon adat előző kérésből!",
          "en": "Always call `b.Reset()` so stale bytes from prior requests never leak!",
          "zh": "务必调用 `b.Reset()` 清空旧数据，防止跨请求信息泄漏！"
        }
      },
      {
        "line": 15,
        "state": [
          {
            "k": "returned",
            "v": "bufPool.Put(b)"
          }
        ],
        "out": [
          "zero-alloc-frame"
        ],
        "explain": {
          "hu": "A `go test -bench=. -benchmem` azonnal igazolja a `0 allocs/op` eredményt.",
          "en": "`go test -bench=. -benchmem` verifies `0 allocs/op` objectively.",
          "zh": "运行 `go test -bench=. -benchmem` 可量化验证 `0 allocs/op`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező `b.Reset()` hívása egy `sync.Pool`-ból kivett `bytes.Buffer`-en?",
        "en": "Why must you call `b.Reset()` on a `bytes.Buffer` obtained from `sync.Pool`?",
        "zh": "从 `sync.Pool` 获取 `bytes.Buffer` 后为何必须调用 `b.Reset()`？"
      },
      "opts": [
        {
          "hu": "Különben a korábbi kérés maradék adatai hozzáfűződnek vagy kiszivárognak az új válaszba",
          "en": "Otherwise leftover bytes from a previous request remain and leak into the new response",
          "zh": "否则上次请求的残留数据会混入或泄漏到新响应中"
        },
        {
          "hu": "Különben nem fordul le",
          "en": "Otherwise it fails to compile",
          "zh": "否则编译失败"
        },
        {
          "hu": "Megduplázza a buffer méretét",
          "en": "Doubles buffer capacity",
          "zh": "使缓冲翻倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Reset()` 0-ra állítja a hosszt, miközben megtartja az előfoglalt háttér-kapacitást.",
        "en": "`Reset()` sets length to 0 while keeping the preallocated backing slice warm.",
        "zh": "`Reset()` 将长度归零同时保留底层预分配容量。"
      }
    }
  },
  {
    "id": "go-53",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Felhő-natív Graceful Shutdown (`signal.NotifyContext`)",
      "en": "[PRO] Cloud-Native Graceful Shutdown",
      "zh": "[PRO] 云原生优雅停机（`signal.NotifyContext`）"
    },
    "summary": {
      "hu": "Kubernetes SIGTERM kezelés és aktív kérések tiszta befejezése `srv.Shutdown(ctx)`-szel.",
      "en": "Handle Kubernetes `SIGTERM` cleanly so in-flight HTTP/agent requests finish gracefully.",
      "zh": "捕获 Kubernetes `SIGTERM` 信号，用 `srv.Shutdown(ctx)` 优雅排空在途请求。"
    },
    "agenticNote": {
      "hu": "A `signal.NotifyContext` Go egyik legtisztább cloud-native mintája — egyetlen kérés sem vész el deploy közben!",
      "en": "`signal.NotifyContext` ensures zero dropped agent requests during rolling deploys!",
      "zh": "`signal.NotifyContext` 保证滚动发布期间零请求中断！"
    },
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"os/signal\"\n\t\"syscall\"\n)\n\nfunc main() {\n\tctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)\n\tdefer stop()\n\tfmt.Println(\"Signal-aware context armed:\", ctx != nil)\n}",
    "steps": [
      {
        "line": 10,
        "state": [
          {
            "k": "signals",
            "v": "SIGINT, SIGTERM"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `signal.NotifyContext` OS-jelzésre automatikusan lezárja a `ctx.Done()` csatornát.",
          "en": "`signal.NotifyContext` cancels `ctx` automatically on `SIGINT` or `SIGTERM`.",
          "zh": "收到 `SIGINT` 或 `SIGTERM` 时自动触发上下文取消。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "defer stop()",
            "v": "restores OS handler"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `defer stop()` visszaállítja az alapértelmezett jelkezelést.",
          "en": "`defer stop()` unregisters the signal listener cleanly.",
          "zh": "`defer stop()` 及时注销信号监听。"
        }
      },
      {
        "line": 12,
        "state": [
          {
            "k": "shutdown",
            "v": "srv.Shutdown(10s)"
          }
        ],
        "out": [
          "Signal-aware context armed: true"
        ],
        "explain": {
          "hu": "Jelzéskor 10 másodperces lecsengési ablakot adunk a futó `http.Server.Shutdown`-nak.",
          "en": "On signal, hand a 10-second drain context to `http.Server.Shutdown`.",
          "zh": "捕获信号后给 `http.Server.Shutdown` 预留 10 秒排空在途请求。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `http.Server.Shutdown(ctx)` egy Go webszerver leállításakor?",
        "en": "What does `http.Server.Shutdown(ctx)` do during server stop?",
        "zh": "停机时调用 `http.Server.Shutdown(ctx)` 会执行什么操作？"
      },
      "opts": [
        {
          "hu": "Azonnal bezárja a fogadó portot, de megvárja az aktív kérések befejezését a `ctx` határidejéig",
          "en": "Stops accepting new connections while letting in-flight requests finish until `ctx` expires",
          "zh": "停止接收新连接，并等待在途请求完成直至 `ctx` 超时"
        },
        {
          "hu": "Azonnal megszakítja az összes nyitott TCP kapcsolatot",
          "en": "Abruptly kills all open TCP sockets immediately",
          "zh": "立即粗暴断开所有连接"
        },
        {
          "hu": "Törli a naplófájlokat",
          "en": "Deletes server logs",
          "zh": "删除日志文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ez teszi lehetővé a nulla-leállásos (zero-downtime) Kubernetes gördülő frissítéseket.",
        "en": "Graceful draining enables true zero-downtime Kubernetes rollouts.",
        "zh": "优雅排空是实现 Kubernetes 零停机滚动升级的关键。"
      }
    }
  },
  {
    "id": "go-54",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Záróprojekt: Autonóm Go Repo Auditor Ágens",
      "en": "[PRO] Capstone: Autonomous Go Repo Auditor Agent",
      "zh": "[PRO] 终极实战：自治 Go 仓库审计智能体"
    },
    "summary": {
      "hu": "Összeköti az `os.Root` sandboxot, `go vet`, `go test -race`, `slog` és a strukturált riportot.",
      "en": "Unites `os.Root` sandboxing, `go vet`, `go test -race`, `slog`, and structured release gates.",
      "zh": "融合 `os.Root` 沙箱、`go vet`、`go test -race` 与结构化发布门禁的终极自治审计智能体。"
    },
    "agenticNote": {
      "hu": "Gratulálunk! Ez a teljes, egyetlen binárisba fordítható vállalati Go ágens architektúra — nézd meg az Ágens Stúdió Blueprintjeit!",
      "en": "Congratulations! You now hold the complete single-binary Go agent architecture—copy the full kits in Agentic Studio!",
      "zh": "恭喜毕业！你已掌握单二进制企业级 Go 智能体全栈架构——快去智能体工坊获取完整模板！"
    },
    "code": "package main\n\nimport \"fmt\"\n\ntype Finding struct {\n\tCheck  string\n\tPassed bool\n}\n\nfunc audit(items []Finding) string {\n\tfor _, f := range items {\n\t\tif !f.Passed {\n\t\t\treturn \"BLOCK:\" + f.Check\n\t\t}\n\t}\n\treturn \"PASS\"\n}\n\nfunc main() {\n\tstatus := audit([]Finding{{\"os-root-jail\", true}, {\"go-vet\", true}, {\"go-test-race\", true}})\n\tfmt.Println(\"Go Repo Auditor:\", status)\n}",
    "steps": [
      {
        "line": 9,
        "state": [
          {
            "k": "checks",
            "v": "3 release gates"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kibocsátási kapu ellenőrzi a fájl-börtönt, a statikus `go vet`-et és a `-race` teszteket.",
          "en": "The release gate checks `os.Root` safety, `go vet`, and `-race` tests.",
          "zh": "发布门禁依次校验 `os.Root` 沙箱、`go vet` 与 `-race` 竞态测试。"
        }
      },
      {
        "line": 11,
        "state": [
          {
            "k": "fail-closed",
            "v": "any failure -> BLOCK"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Fail-closed elv: bármely sikertelen ellenőrzés blokkolja a kiadást.",
          "en": "Fail-closed policy: any single failure blocks release immediately.",
          "zh": "安全默认关闭（fail-closed）：任意检查不通过即拦截发布。"
        }
      },
      {
        "line": 20,
        "state": [
          {
            "k": "result",
            "v": "PASS"
          }
        ],
        "out": [
          "Go Repo Auditor: PASS"
        ],
        "explain": {
          "hu": "Minden Go 1.24 minőségi és biztonsági kapu zöld!",
          "en": "All Go 1.24 quality and safety gates are green!",
          "zh": "所有 Go 1.24 质量与安全门禁全部绿灯放行！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik 4 elem alkotja a produkciós Go Repo Auditor ágens magját?",
        "en": "Which 4 components form the core of a production Go Repo Auditor agent?",
        "zh": "生产级 Go 仓库审计智能体由哪四大核心支柱构成？"
      },
      "opts": [
        {
          "hu": "Go 1.24 `os.Root` jail, `exec.CommandContext` allowlist, `go vet && go test -race`, `slog` (`os.Stderr`)",
          "en": "Go 1.24 `os.Root` jail, `exec.CommandContext` allowlist, `go vet && go test -race`, and `slog` on `os.Stderr`",
          "zh": "Go 1.24 `os.Root` 牢笼、`exec.CommandContext` 白名单、`go vet && go test -race` 与 `os.Stderr` 日志"
        },
        {
          "hu": "`sh -c`, `nil` map írás, `http.DefaultClient` és `stdout` debug print",
          "en": "`sh -c`, `nil` map writes, `http.DefaultClient`, and `stdout` debug prints",
          "zh": "`sh -c`、写 `nil` map、`http.DefaultClient` 与 `stdout` 调试打印"
        },
        {
          "hu": "Csak manuális ellenőrzés",
          "en": "Manual code review only",
          "zh": "纯人工目测"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egyetlen gyors, biztonságos, reprodukálható bináris a teljes repó védelmére.",
        "en": "One fast, safe, reproducible binary guarding your entire codebase.",
        "zh": "一个极速、安全、可复现的静态二进制即可守护整个代码库。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
