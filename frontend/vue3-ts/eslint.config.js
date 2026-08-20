import * as parserVue from 'vue-eslint-parser'
import { defineConfig, globalIgnores } from 'eslint/config'
import configPrettier from 'eslint-config-prettier'
import js from '@eslint/js'
import pluginPrettier from 'eslint-plugin-prettier'
import pluginVue from 'eslint-plugin-vue'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores([
    // 忽略所有隐藏文件，例如 `.eslintrc`、`.husky` 等。
    '**/.*',
    // 忽略构建产物目录，避免对打包结果做静态检查。
    'dist/*',
    // 忽略类型声明文件，这类文件通常由工具生成或只做类型扩展。
    '*.d.ts',
    // 忽略静态资源输出目录。
    'public/*',
    // 忽略图片、字体等资源文件目录。
    'src/assets/**'
  ]),
  {
    // 全局的配置
    ...js.configs.recommended,
    languageOptions: {
      globals: {
        // types/index.d.ts
        RefType: 'readonly',
        EmitType: 'readonly',
        TargetContext: 'readonly',
        ComponentRef: 'readonly',
        ElRef: 'readonly',
        ForDataType: 'readonly',
        AnyFunction: 'readonly',
        PropType: 'readonly',
        Writable: 'readonly',
        Nullable: 'readonly',
        NonNullable: 'readonly',
        Recordable: 'readonly',
        ReadonlyRecordable: 'readonly',
        Indexable: 'readonly',
        DeepPartial: 'readonly',
        Without: 'readonly',
        Exclusive: 'readonly',
        TimeoutHandle: 'readonly',
        IntervalHandle: 'readonly',
        Effect: 'readonly',
        ChangeEvent: 'readonly',
        WheelEvent: 'readonly',
        ImportMetaEnv: 'readonly',
        Fn: 'readonly',
        PromiseFn: 'readonly',
        ComponentElRef: 'readonly',
        parseInt: 'readonly',
        parseFloat: 'readonly'
      }
    },
    plugins: {
      prettier: pluginPrettier
    },
    // eslint 规则参考 https://eslint.org/docs/latest/rules
    rules: {
      // 关闭所有与 Prettier 格式化结果冲突的 ESLint 样式规则。
      ...configPrettier.rules,
      // 启用 prettier 插件推荐配置，让格式问题直接作为 ESLint 错误提示。
      ...pluginPrettier.configs.recommended.rules,
      // 允许保留 debugger，方便本地联调时临时打断点。
      'no-debugger': 'off',
      // 控制 console 使用：允许 `console.error` 和 `console.warn`，其余输出给出警告。
      'no-console': ['warn', { allow: ['error', 'warn'] }],
      // 禁止声明了但未使用的变量或参数；以下划线开头的变量视为“有意忽略”。
      'no-unused-vars': [
        'error',
        {
          // 函数参数以下划线开头时，不再报未使用错误。
          argsIgnorePattern: '^_',
          // 普通变量以下划线开头时，不再报未使用错误。
          varsIgnorePattern: '^_'
        }
      ],
      // 优先省略只有一条 return 语句的箭头函数大括号，保持写法简洁。
      'arrow-body-style': ['error', 'as-needed'],
      // 强制 if / else / for / while 等语句始终使用大括号，避免因为省略括号带来歧义。
      curly: ['error', 'all'],
      // 强制 import 语句内部成员顺序统一，例如先 `*`，再多成员，最后默认导入。
      'sort-imports': [
        'error',
        {
          // 导入排序区分大小写，保证排序结果稳定且可预期。
          ignoreCase: false,
          // 不忽略整个 import 声明的排序，会要求 import 语句本身有序。
          ignoreDeclarationSort: false,
          // 不忽略单条 import 内部成员的排序，会要求 `{ a, b }` 这类成员有序。
          ignoreMemberSort: false,
          // 约定 import 语法类型的排序顺序：无成员、全量导入、多成员、默认导入。
          memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
          // 允许用空行分组；分组之间保留人工语义，不强行打散重排。
          allowSeparatedGroups: true
        }
      ],
      // 控制语句之间的空行，让变量声明与后续逻辑之间保留可读性间距。
      'padding-line-between-statements': [
        'error',
        // 在变量声明后面补一个空行，和后续执行语句隔开。
        { blankLine: 'always', prev: ['const', 'let', 'var'], next: '*' },
        {
          // 连续的变量声明之间不强制插空行，避免同一组声明被拆散。
          blankLine: 'any',
          prev: ['const', 'let', 'var'],
          next: ['const', 'let', 'var']
        }
      ],
      // 如果 if 分支里已经 return，就不允许再写多余的 else，提高代码平直度。
      'no-else-return': ['error', { allowElseIf: false }],
      // 强制使用严格相等 `===` / `!==`，避免隐式类型转换带来的判断误差。
      eqeqeq: ['error', 'always'],
      // 让 Prettier 的格式要求通过 ESLint 报错，确保编辑器和命令行结果一致。
      'prettier/prettier': [
        'error',
        {
          // 统一使用 LF 换行符，避免跨平台换行差异。
          endOfLine: 'lf',
          // 模板 / JSX / HTML 属性一律一行一个，提升多属性节点的可读性。
          singleAttributePerLine: true
        }
      ]
    }
  },
  ...tseslint.config({
    // ts 的配置
    // 继承 typescript-eslint 官方推荐规则，覆盖常见的 TypeScript 代码问题。
    extends: [...tseslint.configs.recommended],
    // 仅对 TS / TSX / MTS / CTS 文件应用这一组规则。
    files: ['**/*.?([cm])ts', '**/*.?([cm])tsx'],
    rules: {
      // 禁止重复声明变量、类型或接口，避免名称冲突。
      '@typescript-eslint/no-redeclare': 'error',
      // 允许使用 `@ts-ignore`、`@ts-expect-error` 等注释，兼容渐进式迁移场景。
      '@typescript-eslint/ban-ts-comment': 'off',
      // 允许使用 `any`，降低历史项目和复杂业务迁移成本。
      '@typescript-eslint/no-explicit-any': 'off',
      // 优先使用 `as const` 保留字面量精确类型，但这里只给警告，不强制阻断。
      '@typescript-eslint/prefer-as-const': 'warn',
      // 允许空函数，方便占位实现、生命周期钩子或接口兼容。
      '@typescript-eslint/no-empty-function': 'off',
      // 允许使用非空断言 `!`，适配某些运行时已保证非空但类型系统无法推断的场景。
      '@typescript-eslint/no-non-null-assertion': 'off',
      // 允许未赋值副作用表达式，例如短路调用、可选链触发等写法。
      '@typescript-eslint/no-unused-expressions': 'off',
      // 允许直接使用宽泛的函数类型，减少老代码或第三方类型接入时的限制。
      '@typescript-eslint/no-unsafe-function-type': 'off',
      // 禁止会在运行时产生副作用的 type import，避免类型导入被错误编译成值导入。
      '@typescript-eslint/no-import-type-side-effects': 'error',
      // 不强制为导出的函数或方法显式声明返回类型，减少样板代码。
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      // 强制统一使用 type import，并允许在类型标注里内联修复成 `import { type Foo }` 风格。
      '@typescript-eslint/consistent-type-imports': [
        'error',
        // 允许在类型注解中混合使用类型导入；自动修复时采用内联 `type` 关键字风格。
        { disallowTypeAnnotations: false, fixStyle: 'inline-type-imports' }
      ],
      // 枚举成员优先使用字面量初始化值，允许位运算表达式这种特殊枚举场景。
      '@typescript-eslint/prefer-literal-enum-member': [
        'error',
        // 允许枚举值使用位掩码等位运算表达式。
        { allowBitwiseExpressions: true }
      ],
      // TypeScript 文件中同样禁止未使用变量；以下划线开头视为有意保留。
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          // 函数参数以下划线开头时，不再报未使用错误。
          argsIgnorePattern: '^_',
          // 普通变量以下划线开头时，不再报未使用错误。
          varsIgnorePattern: '^_'
        }
      ]
    }
  }),
  {
    // 为类型声明文件放宽一部分规则，避免对 ambient declaration 产生无意义限制。
    files: ['**/*.d.ts'],
    rules: {
      // 允许在声明文件里使用不带范围的 `eslint-disable`，兼容类型补丁场景。
      'eslint-comments/no-unlimited-disable': 'off',
      // 声明文件中允许重复导入，避免类型合并或重载声明被误报。
      'import/no-duplicates': 'off',
      // 关闭受限语法限制，声明文件常会出现不同于业务代码的语法组织方式。
      'no-restricted-syntax': 'off',
      // 声明文件中关闭未使用变量检查，很多类型占位本身不会在运行时代码中被引用。
      'unused-imports/no-unused-vars': 'off'
    }
  },
  {
    // JavaScript 文件沿用基础规则，但关闭仅适用于 TS 的 require 限制。
    files: ['**/*.?([cm])js'],
    rules: {
      // 允许在 JS / CJS 文件中继续使用 `require()`，兼容 Node 侧或旧模块代码。
      '@typescript-eslint/no-require-imports': 'off'
    }
  },
  {
    // Vue 单文件组件专用配置。
    files: ['**/*.vue'],
    languageOptions: {
      globals: {
        // 允许使用 Vue 宏语法的全局变量，避免被识别为未定义。
        $: 'readonly',
        $$: 'readonly',
        $computed: 'readonly',
        $customRef: 'readonly',
        $ref: 'readonly',
        $shallowRef: 'readonly',
        $toRef: 'readonly'
      },
      // 使用 vue-eslint-parser 解析 `.vue` 文件的 template + script 结构。
      parser: parserVue,
      parserOptions: {
        ecmaFeatures: {
          // 允许在 SFC 中解析 JSX / TSX 语法。
          jsx: true
        },
        // 额外声明 `.vue` 是需要被解析的扩展名。
        extraFileExtensions: ['.vue'],
        // `<script>` 部分交给 typescript-eslint 的解析器继续处理。
        parser: tseslint.parser,
        // 以 ES Module 方式解析脚本内容。
        sourceType: 'module'
      }
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      vue: pluginVue
    },
    processor: pluginVue.processors['.vue'],
    rules: {
      // 启用 Vue 插件基础规则，处理 `.vue` 文件的解析和最基础校验。
      ...pluginVue.configs.base.rules,
      // 启用 Vue 必要规则，避免明显的运行时错误或模板错误。
      ...pluginVue.configs.essential.rules,
      // 启用 Vue 推荐规则，统一常见组件书写规范。
      ...pluginVue.configs.recommended.rules,
      // Vue 模板中的变量由编译器注入，关闭 `no-undef` 以避免误报。
      'no-undef': 'off',
      // Vue 文件中仍然保留未使用变量检查，及时清理 script 内部无用声明。
      'no-unused-vars': 'error',
      // 允许使用 `v-html` 渲染富文本，交由业务自行控制内容安全。
      'vue/no-v-html': 'off',
      // 非必填 props 不强制声明默认值，减少组件样板代码。
      'vue/require-default-prop': 'off',
      // 不强制显式声明 emits，兼容现有组件写法。
      'vue/require-explicit-emits': 'off',
      // 关闭组件名必须多单词的限制，允许 `Index`、`Login` 这类单词组件名。
      'vue/multi-word-component-names': 'off',
      // 关闭 `setup` 中 props 解构响应性丢失检查，兼容现有组合式写法。
      'vue/no-setup-props-reactivity-loss': 'off',
      // 统一 HTML / 组件 / SVG / MathML 标签的自闭合风格。
      'vue/html-self-closing': [
        'error',
        {
          html: {
            // void 标签（如 img、input）始终使用自闭合写法。
            void: 'always',
            // 普通 HTML 标签也统一使用自闭合写法。
            normal: 'always',
            // Vue 组件标签统一使用自闭合写法。
            component: 'always'
          },
          // SVG 标签统一使用自闭合写法。
          svg: 'always',
          // MathML 标签统一使用自闭合写法。
          math: 'always'
        }
      ],
      // 限制单行和多行标签的属性数量，每行只放一个属性，减少横向拥挤。
      'vue/max-attributes-per-line': [
        'error',
        {
          // 单行标签最多一个属性。
          singleline: { max: 1 },
          // 多行标签的每一行也最多一个属性。
          multiline: { max: 1 }
        }
      ],
      // 要求相邻标签之间保留空行，提升 template 结构层次感。
      'vue/padding-line-between-tags': [
        'error',
        // 任意标签与下一个标签之间都强制保留一个空行。
        [{ blankLine: 'always', prev: '*', next: '*' }]
      ]
    }
  }
])
