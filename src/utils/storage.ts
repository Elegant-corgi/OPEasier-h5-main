export const dataCenterSetFn = (data: string) => {
  localStorage.setItem("dataCenterId", data);
};

export const dataCenterGetFn = () => {
  return localStorage.getItem("dataCenterId");
};

export const platformSetFn = (data: string) => {
  localStorage.setItem("platform", data);
};

export const platformGetFn = () => {
  return localStorage.getItem("platform");
};

export const environmentData = [
  {
    label: "智谱中卫",
    value: "zpzw",
  },
  {
    label: "宁夏电信",
    value: "nxdx",
  },
  {
    label: "智元银川",
    value: "zyyc",
  },
  {
    label: "算力小镇",
    value: "slxz",
  },
];

export const logoutFn = () => {
  localStorage.removeItem("platform");
  localStorage.removeItem("dataCenterId");
};
