import request from "@/utils/request";

/** 查询集群详情 GET /cluster/web/details */
export async function clusterWebDetailsGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.ClusterDetails }>(
    "/cluster/web/details",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 集群加入成员 POST /cluster/web/member */
export async function clusterWebMemberAdd(
  body: API.MemberJoinRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/web/member", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 集群移除成员 DELETE /cluster/web/member */
export async function clusterWebMemberRemove(
  body: API.MemberOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/web/member", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 集群切换主节点 PUT /cluster/web/member/leader */
export async function clusterWebMemberLeaderMove(
  body: API.MemberOperationRequest,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/web/member/leader", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 查询Web集群成员列表 GET /cluster/web/members */
export async function clusterWebMembersGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.WebClusterMember[] };
    }
  >("/cluster/web/members", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询主机网卡列表 GET /cluster/web/nics */
export async function clusterWebNicsGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & { data?: API.ListResult & { list?: string[] } }
  >("/cluster/web/nics", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询Web集群服务列表 GET /cluster/web/services */
export async function clusterWebServicesGet(options?: { [key: string]: any }) {
  return request<
    API.ResponseResult & {
      data?: API.ListResult & { list?: API.WebClusterServiceCheck[] };
    }
  >("/cluster/web/services", {
    method: "GET",
    ...(options || {}),
  });
}

/** 查询Web虚拟IP GET /cluster/web/vip */
export async function clusterWebVipGet(options?: { [key: string]: any }) {
  return request<API.ResponseResult & { data?: API.WebVIP }>(
    "/cluster/web/vip",
    {
      method: "GET",
      ...(options || {}),
    }
  );
}

/** 更新Web虚拟IP PUT /cluster/web/vip */
export async function clusterWebVipUpdate(
  body: API.WebVIP,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/web/vip", {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 检查Web虚拟IP是否被占用 POST /cluster/web/vip/inuse */
export async function clusterWebVipInuse(
  body: API.WebVIP,
  options?: { [key: string]: any }
) {
  return request<API.ResponseResult>("/cluster/web/vip/inuse", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}
