<template>
  <div class="personalHomePage">
    <el-card>
      <el-tabs v-model="activeName" class="demo-tabs">
        <el-tab-pane label="个人信息" name="first">
          <el-card style="margin-bottom: 20px">
            <template #header>
              <el-row>
                <el-col :span="22" style="font-weight: bold"
                  >个人信息设置
                </el-col>
                <el-col :span="2">
                  <el-button size="default" @click="updateUserInfo"
                    >提交修改
                  </el-button>
                </el-col>
              </el-row>
            </template>
            <el-row :gutter="20" style="margin-bottom: 20px">
              <el-col>
                用户头像：
                <img
                  v-if="user.userAvatar"
                  :src="user.userAvatar"
                  class="avatar"
                  style="height: 64px; width: 64px; border-radius: 50%"
                />
              </el-col>
            </el-row>
            <el-row>
              <el-col>
                修改用户头像：
                <el-input
                  style="margin: 10px 0"
                  placeholder="请输入一个http在线图片链接，例如:https://www.xiaobaitiao.top/logo.png"
                  v-model="newUserAvatar"
                ></el-input>
              </el-col>
            </el-row>
            <!--        id-->
            <el-row style="margin-bottom: 20px"> 用户ID: {{ user.id }}</el-row>
            <!--        昵称设置-->
            <el-row style="margin-bottom: 20px">
              <el-col>
                昵称:
                <el-text v-if="!isEditing">{{ user.userName }}</el-text>
                <el-input
                  v-else
                  v-model="newUserName"
                  style="width: 200px"
                  @blur="saveEdit"
                ></el-input>
                <el-button
                  style="margin-left: 10px"
                  size="small"
                  type="primary"
                  v-if="!isEditing"
                  icon="Edit"
                  @click="startEditing"
                ></el-button>
              </el-col>
            </el-row>

            <!--        用户简介-->
            <el-row style="margin-bottom: 20px">
              用户简介：
              <el-input
                type="textarea"
                v-model="user.userProfile"
                style="margin-top: 20px"
              ></el-input>
            </el-row>
            <!--        用户角色-->
            <!--        用户简介-->
            <el-row style="margin-bottom: 20px">
              用户身份：
              <el-input
                disabled
                v-model="user.userRole"
                style="margin-top: 20px"
              ></el-input>
            </el-row>
          </el-card>
        </el-tab-pane>
        <el-tab-pane label="收藏面经" name="second">
          <Post></Post>
        </el-tab-pane>
        <el-tab-pane label="我的评论" name="third">
          <MyComment></MyComment>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import { GET_ID } from "@/utils/token";
import Post from "@/components/Post/index.vue";
import MyComment from "@/components/MyComment/index.vue";
import {
  getUserVoByIdUsingGet,
  updateMyUserUsingPost
} from "@/api/userController";
import { ElMessage } from "element-plus";
import useUserStore from "@/store/modules/user";

// 定义响应式数据
const activeName = ref("first");
const userStore = useUserStore();
const newUserAvatar = ref();
const newUserName = ref("");
const isEditing = ref(false);
const user = ref({
  id: 0,
  userAvatar: "",
  userName: "",
  userProfile: "",
  userRole: ""
});
onMounted(() => {
  getUserInformationById();
});
const updateUserInfo = async () => {
  const res = await updateMyUserUsingPost({
    userAvatar: newUserAvatar.value || user.value.userAvatar,
    userName: user.value.userName,
    userProfile: user.value.userProfile
  });
  if (res.code !== 200) {
    return ElMessage.error({
      duration: 1000,
      message: "更新用户信息失败"
    });
  }
  // 调用 userStore 的 updateAvatar 方法
  await userStore.updateAvatar(newUserAvatar.value || user.value.userAvatar);
  ElMessage.success({
    duration: 1000,
    message: "更新用户信息成功"
  });
  await getUserInformationById();
};
const getUserInformationById = async () => {
  const id = GET_ID();
  let result: any = await getUserVoByIdUsingGet({
    id: id
  });
  if (result.code == 200) {
    user.value = result.data;
  }
};
const startEditing = () => {
  isEditing.value = true;
  newUserName.value = user.value.userName;
};
const saveEdit = () => {
  isEditing.value = false;
  user.value.userName = newUserName.value;
};
</script>

<style lang="scss">
.el-card__header {
  background-color: #fafafa;
}

.avatar-uploader .el-upload {
  border: 1px dashed var(--el-border-color);
  border-radius: 50%;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

.avatar-uploader .el-upload:hover {
  border-color: var(--el-color-primary);
}

.el-icon.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 96px;
  height: 96px;
  text-align: center;
}
</style>
