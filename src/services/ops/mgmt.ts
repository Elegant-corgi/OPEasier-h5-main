import request from "@/utils/request";

/** 登录 登录 POST /mgmt/login */
export async function mgmtLogin(
  body: API.LoginParam,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 登出 登出 POST /mgmt/logout */
export async function mgmtLogout(options?: { [key: string]: any }) {
  return request<API.ResponseResult>("/mgmt/logout", {
    method: "POST",
    ...(options || {}),
  });
}

/** 修改角色 PUT /mgmt/role */
export async function mgmtRoleUpdate(
  body: API.UpdateRoleRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/role", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建角色 POST /mgmt/role */
export async function mgmtRoleCreate(
  body: API.CreateRoleRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/role", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除角色 DELETE /mgmt/role */
export async function mgmtRoleDelete(
  body: API.DeleteRoleRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/role", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 设置角色菜单权限 PUT /mgmt/role/menus */
export async function mgmtRoleMenusUpdate(
  body: API.UpdateRoleMenusReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/role/menus", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询角色权限 GET /mgmt/role/permissions */
export async function mgmtRolePermissionsGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtRolePermissionsGetParams,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult & { data?: API.GetRolePermissionsResp }>(
    "/mgmt/role/permissions",
    {
      method: "GET",
      params: {
        ...params,
      },
      ...(options || {}),
    }
  );
}

/** 设置角色权限 PUT /mgmt/role/permissions */
export async function mgmtRolePermissionsPut(
  body: API.SetRolePermissionsReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/role/permissions", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取角色列表信息 GET /mgmt/roles */
export async function mgmtRolesGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtRolesGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.Role[] } }
  >("/mgmt/roles", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取系统集成环境参数 GET /mgmt/si */
export async function mgmtSiGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.GetSIResp }>("/mgmt/si", {
    method: "GET",
    ...(options || {}),
  });
}

/** 修改系统集成环境参数 PUT /mgmt/si */
export async function mgmtSiUpdate(
  body: API.UpdateSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询钉钉集成环境 GET /mgmt/si/dingtalk */
export async function mgmtSiDingtalkGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtSiDingtalkGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.DingTalkSI[] } }
  >("/mgmt/si/dingtalk", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新钉钉集成环境 PUT /mgmt/si/dingtalk */
export async function mgmtSiDingtalkUpdate(
  body: API.UpdateDingTalkSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si/dingtalk", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 添加钉钉集成环境 POST /mgmt/si/dingtalk */
export async function mgmtSiDingtalkAdd(
  body: API.AddDingTalkSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si/dingtalk", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除钉钉集成环境 DELETE /mgmt/si/dingtalk */
export async function mgmtSiDingtalkDelete(
  body: API.DeleteDingTalkSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si/dingtalk", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询飞书集成环境 GET /mgmt/si/lark */
export async function mgmtSiLarkGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtSiLarkGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.LarkSI[] } }
  >("/mgmt/si/lark", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新飞书集成环境 PUT /mgmt/si/lark */
export async function mgmtSiLarkUpdate(
  body: API.UpdateLarkSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si/lark", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 添加飞书集成环境 POST /mgmt/si/lark */
export async function mgmtSiLarkAdd(
  body: API.AddLarkSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si/lark", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除飞书集成环境 DELETE /mgmt/si/lark */
export async function mgmtSiLarkDelete(
  body: API.DeleteLarkSIReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/si/lark", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 修改用户 PUT /mgmt/user */
export async function mgmtUserUpdate(
  body: API.UpdateUserRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 创建用户 POST /mgmt/user */
export async function mgmtUserCreate(
  body: API.CreateUserRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除用户 DELETE /mgmt/user */
export async function mgmtUserDelete(
  body: API.DeleteUserReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取操作日志 GET /mgmt/user/audit/oprecords */
export async function mgmtUserAuditOprecordsGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtUserAuditOprecordsGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.OperationRecord[] };
    }
  >("/mgmt/user/audit/oprecords", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取当前用户信息 GET /mgmt/user/current */
export async function mgmtUserCurrentGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.User }>(
    "/mgmt/user/current",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 绑定钉钉 PUT /mgmt/user/dingtalk */
export async function mgmtUserDingtalkBind(
  body: API.BindingDingTalkReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user/dingtalk", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 更新用户收藏夹菜单 PUT /mgmt/user/favoritemenus */
export async function mgmtUserFavoritemenusUpdate(
  body: API.UpdateUserFavoriteMenusReq,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user/favoritemenus", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 锁定用户 PUT /mgmt/user/lock */
export async function mgmtUserLock(
  body: API.UserOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user/lock", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取登录日志 GET /mgmt/user/loginrecords */
export async function mgmtUserLoginrecordsGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtUserLoginrecordsGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.LoginRecord[] };
    }
  >("/mgmt/user/loginrecords", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取操作日志 GET /mgmt/user/oprecords */
export async function mgmtUserOprecordsGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtUserOprecordsGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.OperationRecord[] };
    }
  >("/mgmt/user/oprecords", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新个人密码 PUT /mgmt/user/password */
export async function mgmtUserPassword(
  body: API.UpdatePasswordParam,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user/password", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 重置密码 PUT /mgmt/user/rstpwd */
export async function mgmtUserRstpwd(
  body: API.UserOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user/rstpwd", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取用户临时token GET /mgmt/user/token */
export async function mgmtUserTokenGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.UserLoginInfo }>(
    "/mgmt/user/token",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 解锁用户 PUT /mgmt/user/unlock */
export async function mgmtUserUnlock(
  body: API.UserOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/mgmt/user/unlock", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 获取用户列表信息 GET /mgmt/users */
export async function mgmtUsersGet(
  // 叠加生成的Param类型 (非body参数swagger默认没有生成对象)
  params: API.mgmtUsersGetParams,
  options?: { [key: string]: any }
) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: API.User[] } }
  >("/mgmt/users", {
    method: "GET",
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 查询版本号 GET /mgmt/version */
export async function mgmtVersionGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.GetVersionResp }>(
    "/mgmt/version",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}
