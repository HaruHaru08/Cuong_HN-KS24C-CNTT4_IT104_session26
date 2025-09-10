// import React from "react";

import { useState } from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute(props: any) {
  const [isAuthenticated] = useState<boolean>(true);
  if (!isAuthenticated) {
    return <Navigate to={"/login"}></Navigate>;
  }
  return props.element;
}
