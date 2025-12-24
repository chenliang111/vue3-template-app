import type { UserConfig } from "@commitlint/types"

const Configuration: UserConfig = {
  /*
   * 从 node_modules 中解析并加载 @commitlint/config-conventional。
   * 所引用的包必须已安装。
   */
  extends: ["@commitlint/config-conventional"],
  /*
   * 从“node_modules”目录中解析并加载“conventional-changelog-atom”模块。
   * 所引用的包必须先进行安装。
   */
  parserPreset: "conventional-changelog-atom",
  /*
   * 从“node_modules”目录中解析并加载“conventional-changelog-atom”模块。
   * 所引用的包必须先进行安装。
   */
  formatter: "@commitlint/format",
  /*
   * 此处定义的任何规则都将优先于 @commitlint/config-conventional 中的规则。
   */
  rules: {
    // "type-enum": [2, "always", ["foo"]],
  },
  /*
   * Array of functions that return true if commitlint should ignore the given message.
   * Given array is merged with predefined functions, which consist of matchers like:
   *
   * - 'Merge pull request', 'Merge X into Y' or 'Merge branch X'
   * - 'Revert X'
   * - 'v1.2.3' (ie semver matcher)
   * - 'Automatic merge X' or 'Auto-merged X into Y'
   *
   * To see full list, check https://github.com/conventional-changelog/commitlint/blob/master/%40commitlint/is-ignored/src/defaults.ts.
   * To disable those ignores and run rules always, set `defaultIgnores: false` as shown below.
   */
  ignores: [(commit) => commit === ""],
  /*
   * Whether commitlint uses the default ignore rules, see the description above.
   */
  defaultIgnores: true,
  /*
   * Custom URL to show upon failure
   */
  helpUrl:
    "https://github.com/conventional-changelog/commitlint/#what-is-commitlint",
  /*
   * Custom prompt configs
   */
  prompt: {
    messages: {},
    questions: {
      type: {
        description: "please input type:",
      },
    },
  },
}

export default Configuration
