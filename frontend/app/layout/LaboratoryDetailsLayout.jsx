import React from "react";
import { useParams } from "react-router";

const LaboratoryDetailsLayout = () => {
  const { laboratoryId } = useParams();
  return <div>LaboratoryDetailsLayout {laboratoryId}</div>;
};

export default LaboratoryDetailsLayout;
