<template>
  <div style="display: flex; justify-content: center">
    <el-card style="width: 100%">
      <el-row style="font-size: 28px"
        >欢迎使用智能 AI 编程面试刷题平台 🎉
      </el-row>
      <el-row style="font-size: 20px; margin: 40px 0"
        >智能 AI
        编程面试刷题平台！在这里，您可以通过我们强大的平台进行编程面试模拟，提升您的编程技能与面试表现。
        🛠
      </el-row>
      <!--      介绍-->
      <el-row>
        <el-row
          >😀
          作为用户您可以通过注册登录账户，浏览各种学习路线，在题库中收获知识，还可以查看他人分享的面经，与
          AI 进行智能面试，您还可以留言给平台提出建设性意见。
        </el-row>
        <el-row style="margin: 20px 0">
          💻
          作为管理者，我们提供了题库和学习路线的管理功能，另外负责审核用户的面经，管理
          AI 模型的使用次数，用 Echarts 图表进行热题分析。
        </el-row>
        <el-row>
          🤝
          我们提供多种精心设计的编程题库，帮助您全方位备战面试。您可以管理和跟踪每个题目的解答进度，实时分析并优化您的答题策略。无论是准备初级面试还是高阶挑战，我们都将为您提供最全面的学习支持。
        </el-row>
        <el-row style="margin: 20px 0">
          👌 我们还提供了刷题记录和每日一题推荐功能。
        </el-row>
        <el-row style="margin-bottom: 20px"
          >🏁 无论您是用户还是管理者，智能 AI
          编程面试刷题平台都致力于提供稳定、安全、高效的面试刷题服务，帮助您实现更快速、便捷的开发和调用体验。
        </el-row>
      </el-row>
      <el-row class="card_container" style="margin: 40px 0">
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold"
            >⭐全方位的面试题库
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px"
            >🐼平台提供丰富多样的编程题目，涵盖从初级到高级的面试题，帮助您全面提升编程能力，轻松应对面试挑战。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold"
            >⭐智能AI面试模拟
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px"
            >🐶️平台提供AI面试模拟功能，实时评估您的解题能力，分析答题思路，帮助您在面试中更好地表现。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold"
            >⭐个人学习进度跟踪
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px"
            >🐰️平台为您提供个性化的学习进度跟踪，自动记录您的答题情况，帮助您了解薄弱环节并针对性提升。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold"
            >⭐详尽的面试解析
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px"
            >🐨平台提供详细的题目解析，帮助您深入理解每道题的解题思路，让您不仅仅学会解题，更懂得解题的技巧。
          </el-row>
        </el-card>
        <el-card>
          <el-row style="margin: 15px 0; font-size: 20px; font-weight: bold"
            >⭐各种编程语言支持
          </el-row>
          <el-row style="font-size: 16px; font-weight: bold; line-height: 24px"
            >🐷平台支持多种编程语言的题库，您可以根据个人需求选择相应的编程语言进行练习，全面提升您的编程能力。
          </el-row>
        </el-card>
      </el-row>
    </el-card>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
a {
  text-decoration: none;
  color: rgb(37, 130, 255);
  font-weight: bold;
}

.card_container {
  display: flex;
  justify-content: space-between;
  align-items: center;

  .el-card {
    height: 250px;
    flex-basis: calc(20% - 1rem);
    margin: 0 0.5rem;
  }
}
</style>
