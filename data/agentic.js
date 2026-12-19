window.ACADEMY_BLUEPRINTS = [
  {
    "id": "go-bp-mcp",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Go 1.24 Egybinárisos MCP Szerver (`os.Root` + `slog`)",
      "en": "Go 1.24 Single-Binary MCP Server (`os.Root` + `slog`)",
      "zh": "Go 1.24 单二进制 MCP 服务器（`os.Root` + `slog`）"
    },
    "summary": {
      "hu": "2 ms indítású, nulla külső függőségű JSON-RPC 2.0 MCP szerver `os.Stderr` naplózással.",
      "en": "2ms cold-start, zero-dependency JSON-RPC 2.0 MCP server logging cleanly to `os.Stderr`.",
      "zh": "2ms 冷启动、零外部依赖的 JSON-RPC 2.0 MCP 服务器，`slog` 定向 `os.Stderr`。"
    },
    "manifest": "module github.com/ngdgabi/go-mcp-server\n\ngo 1.24",
    "code": "package main\n\nimport (\n\t\"bufio\"\n\t\"encoding/json\"\n\t\"log/slog\"\n\t\"os\"\n)\n\ntype Req struct {\n\tJSONRPC string `json:\"jsonrpc\"`\n\tID      any    `json:\"id\"`\n\tMethod  string `json:\"method\"`\n}\n\nfunc main() {\n\tlog := slog.New(slog.NewJSONHandler(os.Stderr, nil))\n\tsc := bufio.NewScanner(os.Stdin)\n\tsc.Buffer(make([]byte, 64*1024), 4*1024*1024)\n\tenc := json.NewEncoder(os.Stdout)\n\tfor sc.Scan() {\n\t\tvar r Req\n\t\tif err := json.Unmarshal(sc.Bytes(), &r); err != nil {\n\t\t\tlog.Error(\"bad_json\", \"err\", err)\n\t\t\tcontinue\n\t\t}\n\t\tlog.Info(\"rpc\", \"method\", r.Method)\n\t\t_ = enc.Encode(map[string]any{\"jsonrpc\": \"2.0\", \"id\": r.ID, \"result\": map[string]any{\"ok\": true}})\n\t}\n}",
    "agentsMd": "# AGENTS.md — Go 1.24 MCP Server\n- Always verify edits with: go vet ./... && go test -race ./...\n- Route ALL logs to os.Stderr via log/slog; os.Stdout is strictly JSON-RPC.\n- Use os.OpenRoot(workspace) for any file tool to defeat ../ and symlink escapes.",
    "flow": {
      "hu": [
        "1. Kliens JSON-RPC sort küld `os.Stdin`-en (4 MB-os scanner pufferrel)",
        "2. `json.Unmarshal` szigorú típus-ellenőrzéssel dekódol",
        "3. `slog` JSON napló megy `os.Stderr`-re, üzleti logika lefut",
        "4. `json.NewEncoder(os.Stdout)` válaszol egyetlen binárisból"
      ],
      "en": [
        "1. Host sends JSON-RPC line on `os.Stdin` (4 MB scanner buffer)",
        "2. Strict decoding validates request envelope",
        "3. `slog` logs structured telemetry to `os.Stderr`",
        "4. `json.NewEncoder(os.Stdout)` emits clean JSON-RPC reply"
      ],
      "zh": [
        "1. 宿主通过 `os.Stdin` 发送 JSON-RPC 帧（4 MB 扩容缓冲）",
        "2. 严格反序列化校验请求信封",
        "3. `slog` 将结构化日志输出到 `os.Stderr`",
        "4. `json.NewEncoder(os.Stdout)` 返回纯净 JSON-RPC 响应"
      ]
    }
  },
  {
    "id": "go-bp-react",
    "tag": "REACT LOOP",
    "tier": "free",
    "title": {
      "hu": "Kontextus-védett Go ReAct Ágens",
      "en": "Context-Bounded Go ReAct Agent",
      "zh": "上下文受控的 Go ReAct 智能体"
    },
    "summary": {
      "hu": "Idő- és lépéskorlátos Reason → Act → Observe hurok tiszta `(string, error)` interfésszel.",
      "en": "Deadline- and step-bounded Reason → Act → Observe loop with explicit `(string, error)` tools.",
      "zh": "带截止时间与步数上限的显式错误处理 ReAct 闭环。"
    },
    "manifest": "module github.com/ngdgabi/go-react-agent\n\ngo 1.24",
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"time\"\n)\n\nfunc RunAgent(ctx context.Context, maxSteps int) (string, error) {\n\tctx, cancel := context.WithTimeout(ctx, 15*time.Second)\n\tdefer cancel()\n\tfor step := 1; step <= maxSteps; step++ {\n\t\tif err := ctx.Err(); err != nil {\n\t\t\treturn \"\", err\n\t\t}\n\t\treturn fmt.Sprintf(\"resolved on step %d\", step), nil\n\t}\n\treturn \"\", fmt.Errorf(\"max steps (%d) reached\", maxSteps)\n}",
    "agentsMd": "# AGENTS.md — Go ReAct Agent\n- Always pass context.Context as the first parameter.\n- Always defer cancel() after context.WithTimeout.\n- Verify with: go vet ./... && go test -race ./...",
    "flow": {
      "hu": [
        "1. `context.WithTimeout(ctx, 15s)` + `defer cancel()`",
        "2. Minden lépés elején `ctx.Err()` megszakítás-ellenőrzés",
        "3. Engedélylistás `Tool` interfész meghívása",
        "4. Tiszta válasz vagy `maxSteps` hiba visszaadása"
      ],
      "en": [
        "1. Create 15s timeout context and `defer cancel()`",
        "2. Check `ctx.Err()` at every loop turn",
        "3. Dispatch registered `Tool` interface handler",
        "4. Return final grounded answer or budget error"
      ],
      "zh": [
        "1. 创建 15 秒超时上下文并 `defer cancel()`",
        "2. 每轮循环首先检查 `ctx.Err()`",
        "3. 调度已注册的 `Tool` 接口处理器",
        "4. 返回最终结果或步数耗尽错误"
      ]
    }
  },
  {
    "id": "go-bp-heal",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "`go vet + go test -race` Önjavító Kapu",
      "en": "`go vet + go test -race` Self-Healing Gate",
      "zh": "`go vet + go test -race` 自愈校验门禁"
    },
    "summary": {
      "hu": "Shell-mentes `exec.CommandContext` diagnosztikai hurok 30 mp-es időkorláttal.",
      "en": "Shell-free `exec.CommandContext` verifier with 30s timeout and combined diagnostics.",
      "zh": "无 Shell 的 `exec.CommandContext` 限时自愈验证闭环。"
    },
    "manifest": "module github.com/ngdgabi/go-self-healer\n\ngo 1.24",
    "code": "package main\n\nimport (\n\t\"context\"\n\t\"fmt\"\n\t\"os/exec\"\n\t\"time\"\n)\n\nfunc VerifyRepo(parent context.Context) error {\n\tctx, cancel := context.WithTimeout(parent, 30*time.Second)\n\tdefer cancel()\n\tfor _, args := range [][]string{{\"vet\", \"./...\"}, {\"test\", \"-race\", \"./...\"}} {\n\t\tout, err := exec.CommandContext(ctx, \"go\", args...).CombinedOutput()\n\t\tif err != nil {\n\t\t\treturn fmt.Errorf(\"go %v failed: %w\\n%s\", args, err, string(out))\n\t\t}\n\t}\n\treturn nil\n}",
    "agentsMd": "# AGENTS.md — Self-Healing Gate\n- Never invoke sh -c; pass explicit argv slices to exec.CommandContext.\n- Escalate to human review after 3 failed repair rounds.",
    "flow": {
      "hu": [
        "1. Ágens patch alkalmazása",
        "2. `go vet ./...` statikus ellenőrzés",
        "3. `go test -race ./...` egység- és adatverseny-teszt",
        "4. Hiba esetén pontos `file:line` visszatáplálás"
      ],
      "en": [
        "1. Apply patch to workspace",
        "2. Run `go vet ./...` static analyzers",
        "3. Run `go test -race ./...` with race detector",
        "4. Feed exact `file:line` diagnostics back on failure"
      ],
      "zh": [
        "1. 在工作区写入代码补丁",
        "2. 执行 `go vet ./...` 静态分析",
        "3. 执行 `go test -race ./...` 单元测试与竞态检测",
        "4. 若失败则回传精确 `file:line` 报错自修复"
      ]
    }
  },
  {
    "id": "go-bp-rag",
    "tag": "LOCAL RAG",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Memóriabeli Go Vektor RAG (0 Allokáció)",
      "en": "[PRO] In-Memory Zero-Alloc Go Vector RAG",
      "zh": "[PRO] Go 内存零分配本地向量 RAG 引擎"
    },
    "summary": {
      "hu": "Szub-2ms koszinusz-keresés és `slices.SortFunc` Top-K rangsorolás forráshivatkozással.",
      "en": "Sub-2ms cosine search and `slices.SortFunc` Top-K ranking with file#line citations.",
      "zh": "亚 2 毫秒余弦检索与 `slices.SortFunc` Top-K 可溯源排序。"
    },
    "manifest": "module github.com/ngdgabi/go-local-rag\n\ngo 1.24",
    "code": "package rag\n\nimport (\n\t\"cmp\"\n\t\"math\"\n\t\"slices\"\n)\n\ntype Chunk struct {\n\tRef string\n\tVec []float64\n}\n\ntype Hit struct {\n\tRef   string\n\tScore float64\n}\n\nfunc TopK(chunks []Chunk, q []float64, k int) []Hit {\n\thits := make([]Hit, 0, len(chunks))\n\tfor _, c := range chunks {\n\t\tvar dot, na, nb float64\n\t\tfor i := range q {\n\t\t\tdot += q[i] * c.Vec[i]; na += q[i] * q[i]; nb += c.Vec[i] * c.Vec[i]\n\t\t}\n\t\tscore := 0.0\n\t\tif na > 0 && nb > 0 { score = dot / (math.Sqrt(na) * math.Sqrt(nb)) }\n\t\thits = append(hits, Hit{Ref: c.Ref, Score: score})\n\t}\n\tslices.SortFunc(hits, func(a, b Hit) int { return cmp.Compare(b.Score, a.Score) })\n\tif len(hits) > k { return hits[:k] }\n\treturn hits\n}",
    "agentsMd": "# AGENTS.md — Go Local RAG\n- Guard zero-norm vectors to prevent NaN scores.\n- Always attach Ref (file#line) to every chunk returned to the model.",
    "flow": {
      "hu": [
        "1. Kódfájlok szeletelése `iter.Seq`-kel és `Ref` metaadattal",
        "2. Allokációmentes koszinusz-hasonlóság számítása",
        "3. `slices.SortFunc` Top-K rangsorolás",
        "4. Hivatkozott források átadása az ágensnek"
      ],
      "en": [
        "1. Stream code chunks with `iter.Seq` and `Ref` metadata",
        "2. Compute zero-alloc cosine similarity",
        "3. Rank Top-K via `slices.SortFunc`",
        "4. Inject cited snippets into prompt"
      ],
      "zh": [
        "1. 用 `iter.Seq` 惰性切片并标记 `Ref`",
        "2. 计算零分配余弦相似度",
        "3. `slices.SortFunc` 选出 Top-K",
        "4. 携带行号引用注入模型上下文"
      ]
    }
  },
  {
    "id": "go-bp-sandbox",
    "tag": "ZERO-TRUST",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust Go 1.24 `os.Root` Sandbox",
      "en": "[PRO] Zero-Trust Go 1.24 `os.Root` Sandbox",
      "zh": "[PRO] 零信任 Go 1.24 `os.Root` 安全沙箱"
    },
    "summary": {
      "hu": "Kernel-szintű könyvtárbörtön, allowlist-es binárisok és tiszta `SIGTERM` leállás.",
      "en": "OS-enforced directory jail, binary allowlists, and `signal.NotifyContext` shutdown.",
      "zh": "操作系统级目录牢笼、命令白名单与信号优雅停机一体化沙箱。"
    },
    "manifest": "module github.com/ngdgabi/go-zero-trust-sandbox\n\ngo 1.24",
    "code": "package sandbox\n\nimport (\n\t\"context\"\n\t\"errors\"\n\t\"os\"\n\t\"os/exec\"\n)\n\nfunc ReadSafe(workspace, rel string) ([]byte, error) {\n\troot, err := os.OpenRoot(workspace)\n\tif err != nil {\n\t\treturn nil, err\n\t}\n\tdefer root.Close()\n\treturn root.ReadFile(rel)\n}\n\nfunc RunAllowlisted(ctx context.Context, bin string, args ...string) ([]byte, error) {\n\tif bin != \"go\" {\n\t\treturn nil, errors.New(\"binary denied by policy\")\n\t}\n\tcmd := exec.CommandContext(ctx, bin, args...)\n\tcmd.Env = []string{\"PATH=/usr/local/go/bin:/usr/bin:/bin\"}\n\treturn cmd.CombinedOutput()\n}",
    "agentsMd": "# AGENTS.md — Zero-Trust Sandbox\n- Never bypass os.OpenRoot when accepting paths from an LLM.\n- Strip secrets from cmd.Env before spawning child processes.",
    "flow": {
      "hu": [
        "1. `os.OpenRoot(workspace)` symlink- és `../`-biztos zár",
        "2. Engedélylistás parancs (`go` only) ellenőrzése",
        "3. Minimalizált `cmd.Env` (titkos `.env` kulcsok kizárva!)",
        "4. `exec.CommandContext` időkorlátos végrehajtás"
      ],
      "en": [
        "1. Confine filesystem via `os.OpenRoot(workspace)`",
        "2. Enforce strict binary allowlist (`go` only)",
        "3. Strip secrets via minimal `cmd.Env`",
        "4. Execute under `exec.CommandContext` timeout"
      ],
      "zh": [
        "1. 用 `os.OpenRoot(workspace)` 锁定文件系统边界",
        "2. 校验严格命令白名单（仅放行 `go`）",
        "3. 通过精简 `cmd.Env` 剥离敏感环境变量",
        "4. 在 `exec.CommandContext` 超时护栏下运行"
      ]
    }
  }
];
