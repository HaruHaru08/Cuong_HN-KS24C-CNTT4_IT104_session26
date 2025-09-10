// import React from "react";

import { useParams } from "react-router-dom";

export default function ProductDetail() {
  const param = useParams();
  return (
    <div>
      Trang san pham
      <p>Id:{param.ProductId}</p>
    </div>
  );
}
