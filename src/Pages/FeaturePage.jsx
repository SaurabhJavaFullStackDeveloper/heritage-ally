import React from "react";
import Breadcrum from "../Components/Breadcrum";
import Feature from "../Components/Feature";
import Faq from "../Components/Faq";

export default function FeaturePage() {
  return (
    <>
      <Breadcrum
        title="Our Feature"
        description="Experiance the best of Heritage Ally premium quality products,reliable service,secure payments, and fast delivery."
      />
      <Feature />
      <Faq />
    </>
  );
}
