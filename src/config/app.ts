export const appConfig = {
  name: "Nama Aplikasi",
  font: "inter" as "inter" | "poppins" | "custom",
  authEnabled: process.env.NEXT_PUBLIC_APP_MODE !== "static",
};
