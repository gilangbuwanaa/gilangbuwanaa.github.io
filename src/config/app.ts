export const appConfig = {
  name: "Portfolio",
  font: "poppins" as "inter" | "poppins" | "custom",
  authEnabled: process.env.NEXT_PUBLIC_APP_MODE !== "static",
};
