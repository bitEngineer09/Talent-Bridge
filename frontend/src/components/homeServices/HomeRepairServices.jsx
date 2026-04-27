import React from "react";
import Plumber from "./Plumber";
import HomeCleaning from "./HomeCleaning";
import AcServices from "./AcServices";

const HomeRepairServices = () => {
  return (
    <div>
      <Plumber />
      <AcServices />
      <HomeCleaning />
    </div>
  );
};

export default HomeRepairServices;
