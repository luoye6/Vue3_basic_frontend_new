// @ts-ignore
/* eslint-disable */
import request from "@/utils/request";

/** addUserQuestionRecord POST /api/userQuestionRecord/add */
export async function addUserQuestionRecordUsingPost(
  body: API.UserQuestionRecordAddRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseLong_>("/api/userQuestionRecord/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** deleteUserQuestionRecord POST /api/userQuestionRecord/delete */
export async function deleteUserQuestionRecordUsingPost(
  body: API.DeleteRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/userQuestionRecord/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** editUserQuestionRecord POST /api/userQuestionRecord/edit */
export async function editUserQuestionRecordUsingPost(
  body: API.UserQuestionRecordEditRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/userQuestionRecord/edit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}

/** getUserQuestionRecordVOById GET /api/userQuestionRecord/get/vo */
export async function getUserQuestionRecordVoByIdUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getUserQuestionRecordVOByIdUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseUserQuestionRecordVO_>(
    "/api/userQuestionRecord/get/vo",
    {
      method: "GET",
      params: {
        ...params
      },
      ...(options || {})
    }
  );
}

/** listUserQuestionRecordByPage POST /api/userQuestionRecord/list/page */
export async function listUserQuestionRecordByPageUsingPost(
  body: API.UserQuestionRecordQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserQuestionRecord_>(
    "/api/userQuestionRecord/list/page",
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

/** listUserQuestionRecordVOByPage POST /api/userQuestionRecord/list/page/vo */
export async function listUserQuestionRecordVoByPageUsingPost(
  body: API.UserQuestionRecordQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserQuestionRecordVO_>(
    "/api/userQuestionRecord/list/page/vo",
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

/** listMyUserQuestionRecordVOByPage POST /api/userQuestionRecord/my/list/page/vo */
export async function listMyUserQuestionRecordVoByPageUsingPost(
  body: API.UserQuestionRecordQueryRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponsePageUserQuestionRecordVO_>(
    "/api/userQuestionRecord/my/list/page/vo",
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

/** getUserSignRecordsByYear GET /api/userQuestionRecord/records */
export async function getUserSignRecordsByYearUsingGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.getUserSignRecordsByYearUsingGETParams,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseListMapStringObject_>(
    "/api/userQuestionRecord/records",
    {
      method: "GET",
      params: {
        ...params
      },
      ...(options || {})
    }
  );
}

/** updateUserQuestionRecord POST /api/userQuestionRecord/update */
export async function updateUserQuestionRecordUsingPost(
  body: API.UserQuestionRecordUpdateRequest,
  options?: { [key: string]: any }
) {
  return request<API.BaseResponseBoolean_>("/api/userQuestionRecord/update", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    data: body,
    ...(options || {})
  });
}
