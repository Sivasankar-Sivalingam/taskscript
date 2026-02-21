import React, { Children } from "react";

function Auth({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex justify-center align-middle items-center h-screen transition duration-500 transform-3d perpective-1000">
      {children}
    </div>
  );
}

export default Auth;
