import React from "react";

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  return <main>{children}</main>;
};

export default ProtectedLayout;
