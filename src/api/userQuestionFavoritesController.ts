// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addUserQuestionFavorites POST /api/userQuestionFavorites/add */
export async function addUserQuestionFavoritesUsingPost(
  body: API.UserQuestionFavoritesAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/userQuestionFavorites/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** deleteUserQuestionFavorites POST /api/userQuestionFavorites/delete */
export async function deleteUserQuestionFavoritesUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(
    "/api/userQuestionFavorites/delete",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** editUserQuestionFavorites POST /api/userQuestionFavorites/edit */
export async function editUserQuestionFavoritesUsingPost(
  body: API.UserQuestionFavoritesEditRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/userQuestionFavorites/edit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getUserQuestionFavoritesVOById GET /api/userQuestionFavorites/get/vo */
export async function getUserQuestionFavoritesVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getUserQuestionFavoritesVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseUserQuestionFavoritesVO_>(
    "/api/userQuestionFavorites/get/vo",
    {
      method: "GET",
      params: {
        ...params
      },
      ...(options || {})
    }
  );
}

/** listUserQuestionFavoritesByPage POST /api/userQuestionFavorites/list/page */
export async function listUserQuestionFavoritesByPageUsingPost(
  body: API.UserQuestionFavoritesQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserQuestionFavorites_>(
    "/api/userQuestionFavorites/list/page",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** listUserQuestionFavoritesVOByPage POST /api/userQuestionFavorites/list/page/vo */
export async function listUserQuestionFavoritesVoByPageUsingPost(
  body: API.UserQuestionFavoritesQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserQuestionFavoritesVO_>(
    "/api/userQuestionFavorites/list/page/vo",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** listMyFavourQuestionVoByPage POST /api/userQuestionFavorites/my/favour/list/page/vo */
export async function listMyFavourQuestionVoByPageUsingPost(
  body: API.UserQuestionFavoritesQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageQuestion_>(
    "/api/userQuestionFavorites/my/favour/list/page/vo",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** listMyUserQuestionFavoritesVOByPage POST /api/userQuestionFavorites/my/list/page/vo */
export async function listMyUserQuestionFavoritesVoByPageUsingPost(
  body: API.UserQuestionFavoritesQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserQuestionFavoritesVO_>(
    "/api/userQuestionFavorites/my/list/page/vo",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}

/** updateUserQuestionFavorites POST /api/userQuestionFavorites/update */
export async function updateUserQuestionFavoritesUsingPost(
  body: API.UserQuestionFavoritesUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>(
    "/api/userQuestionFavorites/update",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      data: body,
      ...(options || {})
    }
  );
}
